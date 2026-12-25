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
import Stripe from 'stripe';
import { webhook, forSale } from '../src/lib/server/billing.js';
test('Stripe test events require valid signatures, paid status and a matching amount; retries do not duplicate ownership', async () => {
	const env = mk();
	env.STRIPE_SECRET_KEY = crypto.randomUUID();
	env.STRIPE_WEBHOOK_SECRET = crypto.randomUUID();
	assert.equal(forSale(env), false);
	env.DB.batch = (stmts) => stmts.map((stmt) => stmt.run());
	const api = new Stripe(env.STRIPE_SECRET_KEY);
	const event = {
		id: 'evt_fixture',
		created: (Date.now() / 1000) | 0,
		type: 'checkout.session.completed',
		data: {
			object: {
				mode: 'payment',
				customer: 'customer',
				id: 'purchase',
				amount_total: 9000,
				currency: 'usd',
				payment_status: 'paid',
				metadata: {
					app: 'fieldlingo',
					name: 'test',
					product: 'keep3',
					selected: 'we_ir,ca_ba,ic_on'
				}
			}
		}
	};
	const send = (changes = {}, valid = true) => {
		const payload = JSON.stringify({
			...event,
			data: { object: { ...event.data.object, ...changes } }
		});
		const signature = api.webhooks.generateTestHeaderString({
			payload,
			secret: valid ? env.STRIPE_WEBHOOK_SECRET : crypto.randomUUID()
		});
		return webhook(
			env,
			new Request('https://example.test', {
				method: 'POST',
				body: payload,
				headers: { 'stripe-signature': signature }
			})
		);
	};
	assert.equal((await send({}, false)).status, 400);
	await send({ amount_total: 1 });
	await send({ payment_status: 'unpaid' });
	assert.deepEqual((await accessFor(env.DB, 'test')).permanent, []);
	await send();
	await send();
	assert.deepEqual((await accessFor(env.DB, 'test')).permanent, ['we_ir', 'ca_ba', 'ic_on']);
	assert.equal(env.sqlite.prepare('select count(*) n from field_events').get().n, 1);
	env.sqlite.exec(readFileSync('scripts/metrics.sql', 'utf8'));
});
test('editorial simulation replays all 222 actual English–Danish dispatches without publishing drafts', async (t) => {
	const file = '../game-demo/fieldlingo/json/english-danish.json';
	if (!existsSync(file)) return t.skip('Authoring inventory unavailable');
	const env = mk(),
		rows = JSON.parse(readFileSync(file, 'utf8')).cases;
	rows.sort((a, b) => {
		const order = (c) => {
			const n = Number(c.id.slice(-3));
			return n >= 191 && n <= 200 ? n + 32 : n;
		};
		return order(a) - order(b);
	});
	const request = (action, data, day) =>
		play(
			env,
			'test',
			'device',
			{ game: 'en_da', action, ...data },
			{ en_da: rows },
			day * 86400000
		);
	let state = await request('activate', {}, 0);
	for (let i = 0; i < 222; i++) {
		const day = Math.floor(i / 3);
		if (!state.task) state = await request('journey', {}, day);
		const task = state.task;
		assert.equal(task.id, rows[i].id);
		assert(!('correctAnswer' in task));
		state = await request(
			'answer',
			{ appearance: task.appearance, answer: rows[i].correctAnswer },
			day
		);
		assert.equal(state.passed, i + 1);
	}
	assert.equal(state.ending, true);
	assert.equal(state.book.at(-1).id, 'english-danish-200');
});
import { existsSync } from 'node:fs';
