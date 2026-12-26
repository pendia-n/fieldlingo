// Run with node --test tests/inventory.mjs beside the game-demo checkout.
// Simulates the Worker with injected original drafts. This exercises the state
// machine only. No network, content approval, or production database is involved.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { mapping } from '../scripts/mapping.mjs';
import { play } from '../src/lib/server/play.js';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

function fixture() {
	const sqlite = new DatabaseSync(':memory:');
	sqlite.exec(read('../schema.sql'));
	sqlite.exec(read('../campaign.sql'));
	sqlite.exec("INSERT INTO players VALUES('fixture','','')");
	const statements = new Map();
	const DB = {
		prepare(sql) {
			if (!statements.has(sql)) statements.set(sql, sqlite.prepare(sql));
			const stmt = statements.get(sql);
			return {
				bind: (...args) => ({
					first: () => stmt.get(...args),
					all: () => ({ results: stmt.all(...args) }),
					run: () => ({ meta: stmt.run(...args) })
				})
			};
		}
	};
	return { sqlite, DB };
}

test('all 5,217 original cases through injected play() with simulated in-memory reviews', async (t) => {
	const inventory = {};
	const seen = new Set();
	let reviews = 0;
	const started = performance.now();
	for (const [game, pair] of Object.entries(mapping)) {
		const { cases } = JSON.parse(read('../../game-demo/fieldlingo/json/' + pair + '.json'));
		assert.equal(cases.length, game === 'en_da' ? 222 : 555);
		inventory[game] = cases;
	}
	assert.equal(Object.keys(inventory).length, 10);
	for (const [game, rows] of Object.entries(inventory)) {
		const start = performance.now();
		const { sqlite, DB } = fixture();
		try {
			const lookup = sqlite.prepare('SELECT * FROM field_evidence WHERE id=?');
			const simulate = sqlite.prepare(
				"UPDATE field_evidence SET verdict=1, reviewed_by='fixture', feedback='test only' " +
					"WHERE id=? AND name='fixture' AND game=? AND case_id=? AND verdict IS NULL"
			);
			let day = 0;
			const send = (action, data = {}) =>
				play({ DB }, 'fixture', 'test', { game, action, ...data }, inventory, day * 86400000);
			let state = await send('activate');
			assert.equal(state.total, rows.length);
			assert.equal(state.daily, 3);
			await assert.rejects(send('finish'), /Finish every chapter/);
			const plan = () =>
				JSON.parse(
					sqlite.prepare("SELECT body FROM field_profiles WHERE name='fixture'").get().body
				).runs[game].sizes;
			const sizes = plan();
			assert.equal(
				sizes.reduce((a, b) => a + b),
				rows.length
			);
			assert(sizes.every((x, i) => x <= 5 && x >= (i === sizes.length - 1 ? 1 : 2)));
			for (const [index, row] of rows.entries()) {
				if (index && index % 3 === 0) {
					assert.equal(state.remaining, 0);
					assert.equal((await send('journey')).task, null);
					day++;
					state = await send('journey');
				}
				assert.equal(state.remaining, 3 - (index % 3));
				assert.equal(state.ending, false);
				const task = state.task;
				assert.equal(task.id, row.id);
				assert.equal(task.question, row.question, row.id);
				assert(!seen.has(task.id), task.id);
				assert(!Object.hasOwn(task, 'correctAnswer'));
				seen.add(task.id);
				const { appearance } = task;
				if (game === 'en_da') {
					assert.equal(row.assessment, 'single_choice');
					assert.deepEqual(task.options, row.answerOptions);
					assert(task.options.includes(row.correctAnswer));
					state = await send('answer', { appearance, answer: row.correctAnswer });
				} else {
					assert.equal(row.assessment, 'evidence_submission');
					assert.deepEqual(task.rubric, row.rubric);
					assert.equal(task.prompt, row.languagePractice.prompt);
					assert.deepEqual(task.fields, row.languagePractice.responseFields);
					assert.equal(task.requiredRecords, row.languagePractice.minimumRecords);
					const records = Array.from({ length: task.requiredRecords }, (_, i) =>
						Object.fromEntries(task.fields.map((field) => [field, 'fixture ' + i + ' ' + field]))
					);
					const response = 'Test-only placeholder for ' + task.id;
					if (index === 0) {
						await assert.rejects(send('answer', { appearance, response, records: [] }));
						assert.equal(lookup.get(appearance), undefined);
					}
					state = await send('answer', { appearance, records, response });
					assert.equal(state.waiting, true);
					assert.equal(state.task, null);
					assert.equal(state.passed, index);
					assert.equal(state.remaining, 2 - (index % 3));
					const stored = lookup.get(appearance);
					assert.equal(stored.verdict, null);
					assert.deepEqual(JSON.parse(stored.response), { finding: response, records });
					assert.equal(simulate.run(appearance, game, task.id).changes, 1);
					reviews++;
					state = await send('journey');
					assert.equal(state.feedback.why, 'test only');
				}
				assert.equal(state.feedback.ok, true);
				assert.equal(state.waiting, false);
				assert.equal(state.passed, index + 1);
				assert.equal(state.remaining, 2 - (index % 3));
				assert.equal(state.book.at(-1).id, row.id);
				assert.equal(state.book.at(-1).question, row.question);
			}
			assert.deepEqual(plan(), sizes);
			assert.equal(day + 1, rows.length / 3);
			assert.equal(state.book.length, rows.length);
			assert.equal(state.ending, true);
			assert.equal(state.task, null);
			assert.equal(state.unlocked.length, game === 'en_da' ? 11 : 5);
			assert.equal((await send('finish')).exhibited, true);
			assert.equal(sqlite.prepare('SELECT count(*) n FROM field_editorial').get().n, 0);
			t.diagnostic(
				game + ' · ' + state.passed + ' cases · ' + Math.round(performance.now() - start) + ' ms'
			);
		} finally {
			sqlite.close();
		}
	}
	assert.equal(reviews, 4995);
	assert.equal(seen.size, 5217);
	t.diagnostic('Total simulated play time ' + Math.round(performance.now() - started) + ' ms');
});
