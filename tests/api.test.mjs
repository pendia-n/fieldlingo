import { test } from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { play } from '../src/lib/server/play.js';
import { selection, accessFor } from '../src/lib/server/billing.js';
import { plans } from '../src/lib/plans.js';
import assert from 'node:assert/strict';
const mk = () => {
	const sqlite = new DatabaseSync(':memory:');
	for (const path of ['schema.sql', 'campaign.sql']) sqlite.exec(readFileSync(path, 'utf8'));
	sqlite.exec("INSERT INTO players VALUES('test','','')");
	return {
		sqlite,
		DB: {
			prepare(sql) {
				const stmt = sqlite.prepare(sql);
				return {
					bind(...args) {
						return {
							first: () => stmt.get(...args),
							all: () => ({ results: stmt.all(...args) }),
							run: () => ({ meta: stmt.run(...args) })
						};
					}
				};
			}
		}
	};
};
const fixture = () =>
	Array.from({ length: 222 }, (_, i) => ({
		id: String(i),
		rpg_location: 'Harbour',
		assessment: 'single_choice',
		question: 'Test',
		answerOptions: ['one', 'two'],
		correctAnswer: 'two',
		explanation: 'corrected'
	}));
test('Worker state machine with D1-shaped SQLite, replay protection, device lease, review gate and end exhibit', async () => {
	const env = mk(),
		rows = fixture(),
		inv = { en_da: rows };
	const send = (action, data = {}, now = 0, sid = 'A') =>
		play(env, 'test', sid, { game: 'en_da', action, ...data }, inv, now);
	await assert.rejects(play(env, 'test', 'A', { game: 'en_da', action: 'activate' }, {}));
	let s = await send('activate');
	assert(!s.task.correctAnswer);
	await assert.rejects(send('journey', {}, 0, 'B'));
	await assert.rejects(send('finish'));
	let answers = 0;
	for (let d = 0; d < 74; d++) {
		const now = d * 86400000;
		s = await send('journey', {}, now);
		for (let j = 0; j < 3; j++) {
			const response = { appearance: s.task.appearance, answer: 'two' };
			s = await send('answer', response, now);
			assert.equal(s.passed, ++answers);
			if (!j) assert.equal((await send('answer', response, now)).passed, answers);
		}
		assert.equal(s.task, null);
	}
	assert.equal(s.book.length, 222);
	assert.equal(s.ending, true);
	assert.equal(s.unlocked.length, 11);
	assert.equal((await send('finish', {}, 75 * 86400000)).exhibited, true);
});
test('open cases require reviewer decision and are charged once', async () => {
	const env = mk(),
		rows = fixture();
	rows[0].assessment = 'evidence_submission';
	const send = (action, data = {}) =>
		play(env, 'test', 'A', { game: 'en_da', action, ...data }, { en_da: rows }, 0);
	const start = await send('activate');
	const state = await send('answer', {
		appearance: start.task.appearance,
		response: 'Observation and evidence'
	});
	assert.equal(state.waiting, true);
	assert.equal(state.passed, 0);
	assert.equal(state.remaining, 2);
	env.sqlite.exec(
		"UPDATE field_evidence SET verdict=1, reviewed_by='fixture',feedback='confirmed'"
	);
	const next = await send('journey');
	assert.equal(next.passed, 1);
	assert.equal(next.remaining, 2);
});
test('commercial rules validate ownership and restore entitlements by account', async () => {
	const env = mk();
	assert.throws(() => selection(plans[3], ['he_la', 'he_la', 'we_ir']));
	assert.throws(() => selection(plans[3], ['he_la', 'en_da', 'we_ir']));
	const chosen = selection(plans[3], ['he_la', 'ic_on', 'we_ir']);
	env.sqlite
		.prepare("INSERT INTO field_licenses VALUES('test','test','keep3',?,'example','paid',NULL,0)")
		.run(JSON.stringify(chosen));
	assert.deepEqual((await accessFor(env.DB, 'test')).permanent, chosen);
	assert.deepEqual((await accessFor(env.DB, 'other')).permanent, []);
});
