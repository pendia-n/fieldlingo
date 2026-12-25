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
	const { action, game, state } = b,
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
	if (
		[
			'atlas',
			'activate',
			'journey',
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
	if (!name || name !== b.name) return fail('Please sign in again.', 401);
	if (action === 'summaries') {
		const { results } = await query(
			"SELECT game,json_array_length(state,'$.done') solved, json_extract(state,'$.ch')+1 chapter FROM journeys WHERE name=? AND json_valid(state)",
			name
		).all();
		return reply({
			summaries: Object.fromEntries(
				results.map((r) => [r.game, { solved: r.solved, chapter: r.chapter }])
			)
		});
	}
	if (
		![
			'en_da',
			'we_ir',
			'ak_su',
			'at_ko',
			'ca_ba',
			'de_co',
			'es_na',
			'fa_op',
			'he_la',
			'ic_on'
		].includes(game)
	)
		return fail('Unknown game');
	if (action === 'load')
		return reply({
			state: (await query('SELECT state FROM journeys WHERE name=? AND game=?', name, game).first())
				?.state
		});
	if (action !== 'save' || typeof state !== 'string' || state.length > 4096)
		return fail('Invalid save');
	const p = JSON.parse(state);
	if (
		!p ||
		![0, 1, 2].includes(p.ch) ||
		![p.x, p.z, p.turn, p.used].every(Number.isFinite) ||
		!['opened', 'held', 'done', 'chests'].every((k) => Array.isArray(p[k])) ||
		!p.chests.every((i) => [0, 1, 2].includes(i)) ||
		!p.opened.every((v) => typeof v === 'boolean') ||
		(![null, 0, 1, 2].includes(p.carried) &&
			!(game === 'en_da' && typeof p.carried === 'string' && p.carried.length <= 80))
	)
		return fail('Invalid progress');
	await query(
		'INSERT INTO journeys VALUES(?,?,?) ON CONFLICT(name,game) DO UPDATE SET state=excluded.state',
		name,
		game,
		state
	).run();
	return reply({ saved: true });
}
