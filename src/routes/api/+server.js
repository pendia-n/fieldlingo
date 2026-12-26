import { play } from '#lib/server/play';
import { lifetime } from '#lib/handoff';
import { env } from 'cloudflare:workers';
import { json } from '@sveltejs/kit';
import { pbkdf2Sync, randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { Buffer } from 'node:buffer';
import { valid, strength } from '#lib/rules';
const random = () => randomBytes(32).toString('hex');
const hash = (s) => createHash('sha256').update(s).digest('hex');
const derive = (pwd, salt) => pbkdf2Sync(pwd, salt, 600000, 32, 'sha256');
const reply = (data, status = 200) =>
	json(data, { status, headers: { 'cache-control': 'no-store' } });
const fail = (error, status = 400) => reply({ error }, status);
export async function POST({ request, cookies, url }) {
	if (
		request.headers.get('origin') !== url.origin ||
		request.headers.get('content-type') !== 'application/json'
	)
		return fail('Invalid origin', 403);
	const { DB, LIMITER } = env;
	const b = await request.json().catch(() => null);
	if (!b || typeof b.action !== 'string') return fail('Invalid request');
	const { action } = b,
		now = Date.now(),
		sid = hash(cookies.get('fl_session') || '');
	const query = (sql, ...args) => DB.prepare(sql).bind(...args);
	if (['available', 'signup', 'login', 'continue'].includes(action)) {
		const linked = action === 'continue' ? await env.ACCOUNTS.redeem(b.code, url.origin) : null;
		if (action === 'continue' && !linked) return fail('Expired sign-in.', 401);
		const name = String(linked?.username || b.name || '')
				.trim()
				.toLowerCase(),
			pwd = b.password;
		if (!valid(name)) return fail('Use 3–24 letters, numbers or underscores.');
		const ip = request.headers.get('CF-Connecting-IP') || 'local';
		if (
			LIMITER &&
			!(await LIMITER.limit({ key: (action === 'available' ? 'lookup' : 'auth') + ip })).success
		)
			return fail('Please wait a minute and try again.', 429);
		const player = await query('SELECT salt,digest FROM players WHERE name=?', name).first();
		if (action === 'available') return reply({ available: await env.ACCOUNTS.available(name) });
		if (!linked && (typeof pwd !== 'string' || pwd.length > 256)) return fail('Invalid password');
		if (linked) {
			if (player?.salt !== 'j:' + linked.id) return fail('Account not linked.', 403);
		} else if (action === 'signup') {
			if (!strength(pwd, name))
				return fail('Use 6+ characters including a digit (maximum 72 bytes).');
			const result = await env.ACCOUNTS.register(name, pwd);
			if (!result.id) return fail(result.error, 409);
		} else {
			const ok =
				player &&
				(player.salt.startsWith('j:')
					? await env.ACCOUNTS.authenticate(name, pwd, player.salt)
					: timingSafeEqual(derive(pwd, player.salt), Buffer.from(player.digest, 'hex')));
			if (!ok) return fail('Incorrect username or password.', 401);
		}
		const token = random(),
			maxAge = lifetime();
		await DB.batch([
			query('DELETE FROM sessions WHERE expires<=? OR id=?', now, sid),
			query('INSERT INTO sessions VALUES(?,?,?)', hash(token), name, now + maxAge * 1000)
		]);
		cookies.set('fl_session', token, {
			path: '/',
			httpOnly: true,
			sameSite: 'lax',
			secure: url.protocol === 'https:',
			maxAge
		});
		return reply({ name });
	}
	if (action === 'logout') {
		await query('DELETE FROM sessions WHERE id=?', sid).run();
		cookies.delete('fl_session', { path: '/' });
		return reply({});
	}
	const name = (await query('SELECT name FROM sessions WHERE id=? AND expires>?', sid, now).first())
		?.name;
	if (action === 'me') return reply({ name: name || '' });
	if(['showCode','resetPassword','changePassword'].includes(action)){
		const recovery=action==='resetPassword';
		const who=recovery?String(b.name??'').trim().toLowerCase():name;
		const denied=()=>fail('Check your credentials or try later. Two-factor accounts recover through Jothable.',403);
		if(!who||!valid(who))return denied();
		const ip=request.headers.get('CF-Connecting-IP')||'local';
		if(!LIMITER||!(await LIMITER.limit({key:'security:'+ip})).success)return fail('Try again later.',429);
		if(action!=='showCode'&&(typeof b.next!=='string'||!strength(b.next)))return fail('Use 6+ characters with a digit, up to 72 bytes.');
		const p=await query('SELECT salt,digest,seed FROM players JOIN field_recovery USING(name) WHERE name=?',who).first();
		if(!p)return denied();
		const linked=p.salt.startsWith('j:');
		const bytes=createHash('sha256').update(p.seed+':'+p.digest).digest();
		const code=Array.from(bytes.subarray(0,4),v=>'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'[v&63]).join('');
		if(recovery){
			const limit=await query('UPDATE field_recovery SET attempts=CASE WHEN until_ms<=? THEN 1 ELSE attempts+1 END,until_ms=CASE WHEN until_ms<=? THEN ? ELSE until_ms END WHERE name=? AND seed=? AND (attempts<5 OR until_ms<=?)',now,now,now+86400000,who,p.seed,now).run();
			if(!limit.meta.changes||typeof b.code!=='string'||!timingSafeEqual(Buffer.from(hash(b.code)),Buffer.from(hash(code))))return denied();
		}else{
			if(typeof b.current!=='string'||b.current.length>256)return denied();
			const ok=linked?await env.ACCOUNTS.authenticate(who,b.current,p.salt):timingSafeEqual(derive(b.current,p.salt),Buffer.from(p.digest,'hex'));
			if(!ok)return denied();
			if(action==='showCode')return reply({code});
		}
		const lock=await query('UPDATE field_recovery SET seed=hex(randomblob(32)),attempts=0,until_ms=0 WHERE name=? AND seed=?',who,p.seed).run();
		if(!lock.meta.changes)return denied();
		if(linked){
			if(!await env.ACCOUNTS.fieldPassword(who,p.salt,p.digest,b.next,recovery))return denied();
		}else{
			const salt=random();
			await DB.batch([query('UPDATE players SET salt=?,digest=? WHERE name=?',salt,derive(b.next,salt).toString('hex'),who),query('DELETE FROM sessions WHERE name=?',who)]);
		}
		return reply({saved:true});
	}
	if (
		[
			'atlas',
			'activate',
			'deselect',
			'journey',
			'writing',
			'practice',
			'saveWriting',
			'answer',
			'note',
			'finish',
			'leave',
			'purchase',
			'portal'
		].includes(action)
	) {
		try {
			return reply(await play(env, name, sid, b));
		} catch (e) {
			return fail(
				e.message?.length < 100 && !/D1|SQL|stripe|key|token|secret/i.test(e.message)
					? e.message
					: 'Unable to sync. Please try again.',
				409
			);
		}
	}
	return fail('Unknown action', 400);
}
