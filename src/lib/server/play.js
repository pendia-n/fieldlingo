import catalog from './catalog.json' with { type: 'json' };
import openings from './openings.json' with { type: 'json' };
import { release, syncSlots, deselect } from './progress.js';
const library = { ...openings, ...catalog.cases };
export const gameDay = (now) => new Date(now + 175 * 60000).toISOString().slice(0, 10);
import { timeline } from './story.js';
import { evidenceCard, evidenceResponse } from './evidence.js';
import { practice } from './practice.js';
import { validReading } from '../reading/index.js';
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
export async function play(env, name, sid, b, inventory = library, now = Date.now()) {
	const { game, action } = b,
		db = env.DB;
	const query = (sql, ...args) => db.prepare(sql).bind(...args);
	const day = gameDay(now);
	const access = name ? await accessFor(db, name) : { plan: 'free', permanent: [] };
	const row = name ? await query('SELECT * FROM field_profiles WHERE name=?', name).first() : null;
	const profile = row ? JSON.parse(row.body) : newProfile();
	syncSlots(profile, access);
	if (action === 'atlas') {
		const totals = Object.fromEntries(
			Object.entries(inventory).map(([id, rows]) => [id, rows.length])
		);
		if (inventory === library) {
			const workbooks = await query(
				'SELECT game,count(*) total FROM field_editorial GROUP BY game'
			).all();
			for (const w of workbooks.results)
				if (w.game !== 'en_da' && pairs.includes(w.game) && w.total === count(w.game))
					totals[w.game] = w.total;
			const result = await query(
				'SELECT game,count(*) total FROM field_editorial WHERE approval IS NOT NULL GROUP BY game'
			).all();
			for (const r of result.results)
				if (pairs.includes(r.game) && r.total === count(r.game)) totals[r.game] = r.total;
		}
		const runs = Object.entries(profile.runs).map(([id, r]) => ({
			game: id,
			id: r.id,
			round: Math.min(r.round+1,r.sizes.length),
			rounds:r.sizes.length,
			returning:Object.keys(r.missed).length,
			daily:allowance(id,access),
			finished:r.completed,
			passed: r.passed.length,
			active: allowed(profile, id, access),
			protected: !!r.protected,
			remaining: remaining(profile, id, access, day)
		}));
		if (!profile.runs.en_da && allowed(profile, 'en_da', access))
			runs.push({
				game: 'en_da',
				active: true,
				passed: 0,
				remaining: remaining(profile, 'en_da', access, day)
			});
		for(const id of access.permanent)if(!runs.some(r=>r.game===id))runs.push({game:id,active:true,passed:0,remaining:remaining(profile,id,access,day),daily:allowance(id,access)});
		return { access, runs, totals, ready: Object.keys(inventory), forSale: forSale(env) };
	}
	if (!name) throw Error('Sign in first.');
	if (['purchase', 'portal'].includes(action)) {
		const { url } = await checkout(env, name, b);
		return { url };
	}
	if (!pairs.includes(game) || !inventory[game]) throw Error('This campaign is under review.');
	if (action === 'practice') {
		if (!profile.runs[game] || !allowed(profile, game, access))
			throw Error('Select this campaign first.');
		return practice(query, name, game, b, now);
	}
	if (action === 'writing' || action === 'saveWriting') {
		if (!profile.runs[game] || !allowed(profile, game, access))
			throw Error('Select this campaign first.');
		if (action === 'writing') {
			const rows = await query(
				'SELECT exercise,text,revision FROM field_writing WHERE name=? AND game=?',
				name,
				game
			).all();
			return { notes: rows.results };
		}
		if (
			typeof b.text !== 'string' ||
			b.text.length > 2000 ||
			!validReading(game, b.exercise) ||
			!Number.isSafeInteger(b.revision) ||
			b.revision < 0
		)
			throw Error('Invalid exercise or note.');
		const result =
			b.revision === 0
				? await query(
						'INSERT OR IGNORE INTO field_writing(name,game,exercise,text,revision,updated) VALUES(?,?,?,?,1,?)',
						name,
						game,
						b.exercise,
						b.text,
						now
					).run()
				: await query(
						'UPDATE field_writing SET text=?,revision=revision+1,updated=? WHERE name=? AND game=? AND exercise=? AND revision=?',
						b.text,
						now,
						name,
						game,
						b.exercise,
						b.revision
					).run();
		if (!result.meta.changes)
			throw Error('This note has changed on another device. Copy your text before reloading.');
		return { revision: b.revision + 1 };
	}
	let independent = false;
	if (inventory === library) {
		const approved = await query(
			'SELECT id,approval FROM field_editorial WHERE game=? AND approval IS NOT NULL ORDER BY position',
			game
		).all();
		if (approved.results.length === count(game)) {
			const full = approved.results.map((r) => JSON.parse(r.approval));
			if (!release(game, full) || full.some((r, i) => r.id !== approved.results[i].id))
				throw Error('The campaign edition is inconsistent.');
			inventory = { ...inventory, [game]: full };
		} else if (game !== 'en_da') {
			// A personal field journal has its own story. Never write these results to the evidence review queue.
			const workbook = await query(
				"SELECT id,position,json_extract(draft,'$.question') AS question,json_extract(draft,'$.rpg_location') AS rpg_location,json_extract(draft,'$.languageFocus') AS languageFocus,json_extract(draft,'$.reinforcement') AS reinforcement FROM field_editorial WHERE game=? ORDER BY position",
				game
			).all();
			if (
				workbook.results.length !== count(game) ||
				workbook.results.some((r, i) => r.position !== i)
			)
				throw Error('Could not load the complete journey.');
			independent = true;
			inventory = { ...inventory, [game]: workbook.results };
		}
	}
	const rows =
		inventory[game] === openings[game] ? openings[game] : timeline(game, inventory[game]);
	if (row?.active_session && row.active_session !== sid && now - row.touched < 90000)
		throw Error('Another device has an active journey. Close it and wait 90 seconds.');
	if (action === 'deselect') {
		if (game==='en_da')deselect(profile, access);
		else {
			const current=profile.runs[game];
			if(!current||current.id!==b.expectedRun||access.permanent.includes(game)||!allowed(profile,game,access))throw Error('Refresh your journeys.');
			profile.slots=profile.slots.filter(id=>id!==game);
			if(access.plan==='free'&&!current.protected)delete profile.runs[game];
		}
		const result = row
			? await query(
					'UPDATE field_profiles SET revision=revision+1,body=? WHERE name=? AND revision=?',
					JSON.stringify(profile),
					name,
					row.revision
				).run()
			: await query(
					'INSERT OR IGNORE INTO field_profiles VALUES(?,1,?,NULL,?)',
					name,
					JSON.stringify(profile),
					now
				).run();
		if (!result.meta.changes) throw Error('Reload your atlas.');
		return { saved: true };
	}
	if (action === 'activate') {
		const before = profile.runs[game];
		if (
			(before?.ids?.length === openings[game].length && rows.length === count(game)) ||
			(before?.independent && !independent)
		) {
			profile.archives ??= {};
			profile.archives[game] = before;
			delete profile.runs[game];
		}
		const started = activate(profile, game, access, b.replace, b.expectedRun, rows.length);
		if (independent) started.independent = true;
		if (game === 'en_da' && before && before !== started && profile.archives?.[game] === before) {
			started.protected ||= before.protected;
			for (const oldIndex of before.passed) {
				const old = openings[game][oldIndex];
				const index = rows.findIndex(
					(c) =>
						c.id === before.ids[oldIndex] &&
						old?.id === c.id &&
						c.correctAnswer === old.correctAnswer
				);
				if (index < 0 || started.passed.includes(index)) continue;
				started.passed.push(index);
				started.history.push({
					index,
					round: started.round,
					ok: true,
					imported: true,
					appearance: 'ledger-' + index
				});
				if (++started.success === started.sizes[started.round]) {
					started.round++;
					started.success = 0;
				}
			}
		}
		// Old saves only apply to the opening edition, never to paid campaign scores.
		profile.imported ??= {};
		if (rows === openings[game] && !profile.imported[game] && !started.ids) {
			const old = await query(
				'SELECT state FROM journeys WHERE name=? AND game=? AND json_valid(state)',
				name,
				game
			).first();
			const done = old && JSON.parse(old.state)?.done;
			if (Array.isArray(done)) {
				for (const [index, c] of rows.entries()) {
					if (!done.includes(c.id)) continue;
					started.passed.push(index);
					started.history.push({
						index,
						round: started.round,
						ok: true,
						imported: true,
						appearance: 'archive-' + index
					});
					if (++started.success === started.sizes[started.round]) {
						started.round++;
						started.success = 0;
					}
				}
				started.completed = started.passed.length === rows.length;
			}
			profile.imported[game] = true;
		}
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
		if (independent) {
			let entry = prior;
			if (!entry) {
				if (typeof b.metCriteria !== 'boolean') throw Error('Choose a self-assessment.');
				const source = await query(
					'SELECT draft FROM field_editorial WHERE game=? AND id=?',
					game,
					c.id
				).first();
				const exercise = JSON.parse(source.draft);
				const response = evidenceResponse(exercise, b);
				await query(
					'INSERT INTO field_practice(name,game,case_id,response,completed,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(name,game,case_id) DO UPDATE SET response=excluded.response,completed=excluded.completed,updated=excluded.updated',
					name,
					game,
					c.id,
					response,
					Number(b.metCriteria),
					now
				).run();
				entry = submit(profile, game, access, day, b.appearance, b.metCriteria);
			}
			feedback = {
				ok: entry.ok,
				why: entry.ok
					? 'Self-assessed · Finding filed in your journal.'
					: 'Your finding is saved for another attempt.',
				transfer: c.reinforcement,
				focus: c.languageFocus
			};
		} else if (!prior && c.assessment === 'evidence_submission') {
			const response = evidenceResponse(c, b);
			await query(
				'INSERT OR IGNORE INTO field_evidence(id,name,game,case_id,response,submitted) VALUES(?,?,?,?,?,?)',
				current.appearance,
				name,
				game,
				c.id,
				response,
				now
			).run();
			run.waiting = { ...current, day };
			const used = profile.days[game];
			profile.days[game] = { day, used: 1 + (used?.day === day ? used.used : 0) };
		} else {
			if (!prior && !c.answerOptions.includes(b.answer)) throw Error('Select an answer.');
			const entry =
				prior || submit(profile, game, access, day, b.appearance, b.answer === c.correctAnswer);
			feedback = {
				ok: entry.ok,
				why: c.explanation,
				transfer: c.reinforcement,
				focus: c.languageFocus
			};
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
			feedback = {
				ok: entry.ok,
				why: review.feedback,
				transfer: rows[w.index].reinforcement,
				focus: rows[w.index].languageFocus
			};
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
		const exercise = independent
			? await practice(query, name, game, { position: next.index }, now)
			: null;
		task = {
			...next,
			...evidenceCard(c),
			scene: c.scene ?? {
				room: Math.min(2, Math.floor((next.index * 3) / rows.length)),
				lead: openings[game][Math.min(2, Math.floor((next.index * 3) / rows.length)) * 5].scene
					.lead,
				title: c.rpg_location,
				intro:
					exercise?.action || c.playerAction || 'Follow the gold marker and inspect the record.',
				context: c.objective || ''
			},
			id: c.id,
			focus: c.languageFocus,
			location: c.rpg_location,
			independent,
			...(exercise
				? {
						sources: exercise.sources,
						fields: exercise.fields,
						requiredRecords: exercise.requiredRecords,
						prompt: exercise.prompt,
						cue: exercise.cue,
						brief: exercise.brief
					}
				: {}),
			action: c.playerAction,
			question: c.question,
			evidence: c.evidence,
			options: c.answerOptions,
			hint:
				c.lesson ||
				c.hint ||
				c.teachingCue ||
				'Read the evidence before choosing. Check the speaker, place and quantity.',
			rubric: exercise?.rubric ?? c.rubric,
			locator: c.locator
		};
	}
	const rev = row?.revision || 0;
	const session = action === 'leave'||b.selectOnly ? null : sid;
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
				focus: c.languageFocus,
				why: c.explanation,
				evidence: c.evidence,
				options: c.answerOptions,
				solution: c.correctAnswer,
				transfer: c.reinforcement,
				room: c.scene?.room ?? Math.min(2, Math.floor((h.index * 3) / rows.length)),
				...evidenceCard(c),
				locator: c.locator || c.source_hint
			};
		});
	return {
		book,
		edition: independent
			? 'Personal expedition · self-assessed'
			: rows === openings[game]
				? game === 'en_da'
					? 'Opening journey'
					: 'Vocabulary practice'
				: game === 'en_da'
					? 'Campaign · AI-edited fiction'
					: 'Campaign',
		archive: profile.archives?.[game]?.passed?.length || 0,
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
		total: rows.length,
		returning: Object.keys(run.missed).length,
		remaining: remaining(profile, game, access, day),
		daily: allowance(game, access)
	};
}
