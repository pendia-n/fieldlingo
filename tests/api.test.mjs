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
test('Actual bilingual edition preserves opening credits and finishes the 222-case ledger', async () => {
	const env = mk();
	let day = 0;
	const send = (action, data = {}) =>
		play(env, 'test', 'device', { game: 'en_da', action, ...data }, undefined, day * 86400000);
	let s = await send('activate');
	assert.equal(s.total, 15);
	await send('answer', { appearance: s.task.appearance, answer: 'sailor' });
	const cases = JSON.parse(readFileSync('tests/ledger.json', 'utf8'));
	const add = env.sqlite.prepare(
		"INSERT INTO field_editorial(id,game,position,draft,approval) VALUES(?,'en_da',?,'{}',?)"
	);
	for (const c of cases) {
		const n = Number(c.id.slice(-3));
		add.run(c.id, n >= 191 && n <= 200 ? n + 32 : n, JSON.stringify(c));
	}
	assert.equal((await send('atlas')).totals.en_da, 222);
	s = await send('activate');
	assert.equal(s.passed, 1);
	assert.equal(s.remaining, 2);
	const seen = new Set(['english-danish-001']);
	while (!s.ending) {
		if (!s.task) {
			assert(++day < 75);
			s = await send('journey');
			continue;
		}
		assert(!seen.has(s.task.id));
		seen.add(s.task.id);
		const answer = JSON.parse(
			env.sqlite.prepare('SELECT approval FROM field_editorial WHERE id=?').get(s.task.id).approval
		).correctAnswer;
		assert(s.task.options.includes(answer));
		assert(!s.task.correctAnswer);
		s = await send('answer', { appearance: s.task.appearance, answer });
	}
	assert.equal(seen.size, 222);
	assert.equal(s.unlocked.length, 11);
	assert.equal(s.book.length, 222);
	assert((await send('finish')).exhibited);
});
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
test('reading desk isolates accounts, validates exercise IDs and protects newer drafts', async () => {
	const env = mk();
	env.sqlite.exec("INSERT INTO players VALUES('second','','')");
	const send = (name, action, data = {}) =>
		play(env, name, 'device', { game: 'he_la', action, ...data });
	const note = { exercise: 'reading-0', text: 'שלום', revision: 0 };
	await assert.rejects(send('test', 'saveWriting', note));
	const start = await send('test', 'activate');
	await send('second', 'activate');
	await assert.rejects(send('test', 'saveWriting', { ...note, exercise: 'reading-6' }));
	assert.equal((await send('test', 'saveWriting', note)).revision, 1);
	await assert.rejects(send('test', 'saveWriting', note));
	assert.equal((await send('second', 'writing')).notes.length, 0);
	assert.equal((await send('test', 'writing')).notes[0].text, note.text);
	assert.equal((await send('test', 'journey')).remaining, start.remaining);
	env.sqlite.close();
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
	assert.equal(forSale({}), false);
	assert.equal(forSale({ STRIPE_SECRET_KEY: 'fixture' }), false);
	assert.equal(forSale({ STRIPE_WEBHOOK_SECRET: 'fixture' }), false);
	assert.equal(forSale(env), true);
	assert.equal((await play(env, 'test', 'A', { action: 'atlas' })).forSale, true);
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
import { checkoutParams } from '../src/lib/server/billing.js';
import { gameDay } from '../src/lib/server/play.js';
import openings from '../src/lib/server/openings.json' with { type: 'json' };
test('all ten opening journeys can be completed without shipping answer keys', async () => {
	for (const [game, rows] of Object.entries(openings)) {
		const env = mk();
		const send = (action, i, fields = {}) =>
			play(
				env,
				'test',
				'sid',
				{ action, game, ...fields },
				undefined,
				Math.floor(i / 3) * 86400000
			);
		let state = await send('activate', 0);
		for (const [i, row] of rows.entries()) {
			if (!state.task) state = await send('journey', i);
			assert.equal(state.task.id, row.id);
			assert.equal(state.task.correctAnswer, undefined);
			assert.ok(state.task.options.includes(row.correctAnswer));
			state = await send('answer', i, {
				appearance: state.task.appearance,
				answer: row.correctAnswer
			});
		}
		assert.equal(state.ending, true);
		assert.equal(state.unlocked.length, 3);
	}
});
test('matching archived discoveries import once and a free replacement still resets', async () => {
	const env = mk();
	env.sqlite
		.prepare('INSERT INTO journeys VALUES(?,?,?)')
		.run('test', 'we_ir', JSON.stringify({ done: [openings.we_ir[0].id, 'unrelated'] }));
	const start = (game, replace, expectedRun) =>
		play(env, 'test', 'sid', { action: 'activate', game, replace, expectedRun });
	const id = async (game) =>
		(await play(env, 'test', 'sid', { action: 'atlas' })).runs.find((r) => r.game === game).id;
	assert.equal((await start('we_ir')).passed, 1);
	await start('he_la');
	await start('ic_on');
	await start('ca_ba', 'we_ir', await id('we_ir'));
	assert.equal((await start('we_ir', 'ca_ba', await id('ca_ba'))).passed, 0);
});
test('starter counts towards four, paid opt out, expiration restores without losing saves', async () => {
	const e = mk(),
		send = (action, game = 'en_da', extra = {}) =>
			play(e, 'test', 'sid', { action, game, ...extra });
	assert.deepEqual(
		(await send('atlas')).runs.map((r) => r.game),
		['en_da']
	);
	for (const id of ['we_ir', 'ic_on', 'he_la']) await send('activate', id);
	await assert.rejects(send('activate', 'ca_ba'), /Confirm/);
	await assert.rejects(send('activate', 'ca_ba', { replace: 'en_da' }), /required/);
	await assert.rejects(send('deselect'), /required/);
	e.sqlite.exec(
		"INSERT INTO field_licenses VALUES('sub','test','monthly','[]','cus','active',4000000000000,1)"
	);
	await send('deselect');
	assert.equal((await send('atlas')).runs.length, 3);
	e.sqlite.exec('UPDATE field_licenses SET until=0');
	assert.equal((await send('atlas')).runs.length, 4);
	e.sqlite.exec(
		`INSERT INTO field_licenses VALUES('cs','test','keep3','["he_la","de_co","ic_on"]','cus','paid',NULL,2)`
	);
	assert.equal((await send('atlas')).runs.find((r) => r.game === 'en_da').active, true);
	await send('deselect');
	assert.equal(
		(await send('atlas')).runs.some((r) => r.game === 'en_da'),
		false
	);
	await send('activate');
	assert.equal((await send('atlas')).runs.find((r) => r.game === 'en_da').active, true);
});
test('checkout modes, prices, selections and daily boundary', () => {
	for (const p of plans.slice(1)) {
		const chosen = selection(
			p,
			['we_ir', 'he_la', 'de_co', 'ic_on', 'ca_ba', 'fa_op', 'at_ko', 'ak_su', 'es_na'].slice(
				0,
				p.slots
			)
		);
		const c = checkoutParams('test', p, chosen);
		assert.equal(c.mode, p.interval ? 'subscription' : 'payment');
		assert.equal(c.line_items[0].price_data.unit_amount, p.amount * 100);
		assert.equal(c.line_items[0].price_data.recurring?.interval, p.interval);
		assert.equal(
			(c.subscription_data || c.payment_intent_data).metadata.selected,
			chosen.join(',')
		);
	}
	assert.equal(gameDay(Date.parse('2026-01-01T21:04:59Z')), '2026-01-01');
	assert.equal(gameDay(Date.parse('2026-01-01T21:05:00Z')), '2026-01-02');
});
