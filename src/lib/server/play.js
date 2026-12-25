import catalog from './catalog.json' with { type: 'json' };
import { timeline } from './story.js';
import {
	newProfile,
	activate,
	allowed,
	offer,
	submit,
	chapterMap,
	remaining,
	allowance,
	count,
	pairs
} from './progress.js';
import { accessFor, checkout, forSale } from './billing.js';
export async function play(env, name, sid, b, inventory = catalog.cases, now = Date.now()) {
	const { game, action } = b,
		db = env.DB;
	const query = (sql, ...args) => db.prepare(sql).bind(...args);
	const day = new Date(now).toISOString().slice(0, 10);
	const access = name ? await accessFor(db, name) : { plan: 'free', permanent: [] };
	const row = name ? await query('SELECT * FROM field_profiles WHERE name=?', name).first() : null;
	const profile = row ? JSON.parse(row.body) : newProfile();
	if (action === 'atlas') {
		const runs = Object.entries(profile.runs).map(([id, r]) => ({
			game: id,
			id: r.id,
			passed: r.passed.length,
			active: allowed(profile, id, access),
			protected: !!r.protected,
			remaining: remaining(profile, id, access, day)
		}));
		return { access, runs, ready: Object.keys(inventory), forSale: forSale(env) };
	}
	if (!name) throw Error('Sign in first.');
	if (['purchase', 'portal'].includes(action)) {
		const { url } = await checkout(env, name, b);
		return { url };
	}
	if (!pairs.includes(game) || !inventory[game]) throw Error('This campaign is under review.');
	const rows = timeline(game, inventory[game]);
	if (row?.active_session && row.active_session !== sid && now - row.touched < 90000)
		throw Error('Another device has an active journey. Close it and wait 90 seconds.');
	if (action === 'activate') {
		activate(profile, game, access, b.replace, b.expectedRun);
		if (access.plan !== 'free') for (const run of Object.values(profile.runs)) run.protected = true;
	}
	const run = profile.runs[game];
	if (!run || !allowed(profile, game, access)) throw Error('Select this campaign first.');
	if (!run.ids) run.ids = rows.map((c) => c.id);
	if (run.ids.some((id, i) => rows[i]?.id !== id))
		throw Error('This edition needs a save migration.');
	let feedback = null;
	const current = offer(profile, game, access, day);
	if (action === 'answer') {
		const prior = run.history.find((h) => h.appearance === b.appearance);
		if (run.waiting?.appearance === b.appearance)
			return play(env, name, sid, { game, action: 'journey' }, inventory, now);
		if (run.waiting) throw Error('Evidence is being reviewed.');
		if (!prior && (!current || current.appearance !== b.appearance))
			throw Error('This case is closed. Refresh the trail.');
		const index = prior?.index ?? current.index,
			c = rows[index];
		if (!prior && c.assessment === 'evidence_submission') {
			if (typeof b.response !== 'string' || !b.response.trim() || b.response.length > 5000)
				throw Error('Include your evidence and source locator.');
			await query(
				'INSERT OR IGNORE INTO field_evidence(id,name,game,case_id,response,submitted) VALUES(?,?,?,?,?,?)',
				current.appearance,
				name,
				game,
				c.id,
				b.response,
				now
			).run();
			run.waiting = { ...current, day };
			const used = profile.days[game];
			profile.days[game] = { day, used: 1 + (used?.day === day ? used.used : 0) };
		} else {
			if (!prior && !c.answerOptions.includes(b.answer)) throw Error('Select an answer.');
			const entry =
				prior || submit(profile, game, access, day, b.appearance, b.answer === c.correctAnswer);
			feedback = { ok: entry.ok, why: c.explanation, transfer: c.reinforcement };
		}
	}
	if (run.waiting) {
		const w = run.waiting;
		const review = await query(
			'SELECT verdict,feedback,reviewed_by FROM field_evidence WHERE id=? AND name=?',
			w.appearance,
			name
		).first();
		if (review?.reviewed_by && [0, 1].includes(review.verdict)) {
			const entry = submit(profile, game, access, w.day, w.appearance, !!review.verdict, true);
			feedback = { ok: entry.ok, why: review.feedback, transfer: rows[w.index].reinforcement };
			delete run.waiting;
		}
	}
	if (action === 'leave' && run.success > 0)
		profile.events.pauses = (profile.events.pauses || 0) + 1;
	const { unlocked, ending } = chapterMap(run, rows);
	if (action === 'finish') {
		if (!ending) throw Error('Finish every chapter first.');
		if (!run.exhibited) profile.events.exhibits = (profile.events.exhibits || 0) + 1;
		run.exhibited = true;
	}
	if (action === 'note') {
		if (typeof b.text !== 'string' || b.text.length > 2000)
			throw Error('Keep notes under 2,000 characters.');
		run.note = b.text;
	}
	const next = run.waiting ? null : offer(profile, game, access, day);
	let task = null;
	if (next && action !== 'leave' && run.shown !== next.appearance) {
		run.shown = next.appearance;
		profile.events.shown = (profile.events.shown || 0) + 1;
	}
	if (next) {
		const c = rows[next.index];
		task = {
			...next,
			id: c.id,
			location: c.rpg_location,
			action: c.playerAction,
			question: c.question,
			evidence: c.evidence,
			options: c.answerOptions,
			hint: c.lesson || 'Read the evidence before choosing. Check the speaker, place and quantity.',
			rubric: c.rubric,
			locator: c.locator
		};
	}
	const rev = row?.revision || 0;
	const session = action === 'leave' ? null : sid;
	const update = row
		? query(
				'UPDATE field_profiles SET revision=revision+1,body=?,active_session=?,touched=? WHERE name=? AND revision=?',
				JSON.stringify(profile),
				session,
				now,
				name,
				rev
			)
		: query(
				'INSERT OR IGNORE INTO field_profiles VALUES(?,1,?,?,?)',
				name,
				JSON.stringify(profile),
				session,
				now
			);
	if (!(await update.run()).meta.changes) throw Error('Your journey changed. Reopen to sync.');
	const book = run.history
		.filter((h) => h.ok)
		.map((h) => {
			const c = rows[h.index];
			return {
				id: c.id,
				round: h.round,
				location: c.rpg_location,
				question: c.question,
				why: c.explanation,
				locator: c.locator || c.source_hint
			};
		});
	return {
		book,
		unlocked,
		ending,
		exhibited: !!run.exhibited,
		note: run.note || '',
		feedback,
		task,
		waiting: !!run.waiting,
		round: Math.min(run.round + 1, run.sizes.length),
		rounds: run.sizes.length,
		required: run.sizes[run.round] || 0,
		success: run.success,
		passed: run.passed.length,
		total: count(game),
		returning: Object.keys(run.missed).length,
		remaining: remaining(profile, game, access, day),
		daily: allowance(game, access)
	};
}
