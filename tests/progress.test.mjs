import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
	plan,
	pairs,
	count,
	activate,
	allowance,
	newProfile,
	offer,
	submit,
	remaining,
	release,
	chapterMap
} from '../src/lib/server/progress.js';
const free = { plan: 'free', permanent: [] },
	monthly = { plan: 'monthly', permanent: [] },
	annual = { plan: 'annual', permanent: [] };
test('ten saved routes with terminal remainder', () => {
	for (const g of pairs)
		for (let k = 0; k < 100; k++) {
			const p = plan(count(g));
			assert.equal(
				p.reduce((a, b) => a + b),
				count(g)
			);
			assert.ok(p.slice(0, -1).every((n) => n >= 2 && n <= 5));
			assert.ok(p.at(-1) >= 1 && p.at(-1) <= 5);
		}
});
test('miss consumes one, network replay consumes nothing, allowance survives login', () => {
	const p = newProfile(),
		g = 'en_da',
		run = activate(p, g, free),
		day = '2026-01-05';
	run.sizes = [5, ...plan(217)];
	const a = offer(p, g, free, day);
	submit(p, g, free, day, a.appearance, false);
	submit(p, g, free, day, a.appearance, true);
	assert.equal(remaining(p, g, free, day), 2);
	assert.equal(run.success, 0);
	for (let i = 1; i <= 2; i++) {
		const b = offer(p, g, free, day);
		assert.equal(b.index, i);
		submit(p, g, free, day, b.appearance, true);
	}
	assert.equal(offer(p, g, free, day), null);
	assert.deepEqual(activate(JSON.parse(JSON.stringify(p)), g, free), run);
	for (let i = 3; i <= 5; i++) {
		const b = offer(p, g, free, '2026-01-06');
		assert.equal(b.index, i);
		submit(p, g, free, '2026-01-06', b.appearance, true);
	}
	assert.equal(offer(p, g, free, '2026-01-07').index, 0);
});
test('only replaced free run restarts, upgrade retains current run, permanent adds independent slots', () => {
	const p = newProfile(),
		g = pairs.slice(1);
	g.slice(0, 4).forEach((id) => activate(p, id, free));
	const before = structuredClone(p.runs);
	assert.throws(() => activate(p, g[4], free, g[2], 'stale'));
	activate(p, g[4], free, g[2], before[g[2]].id);
	assert(!p.runs[g[2]]);
	assert.deepEqual(p.runs[g[1]], before[g[1]]);
	const run = activate(p, g[1], monthly);
	assert.equal(run.id, before[g[1]].id);
	for (const id of g.slice(5, 8)) activate(p, id, monthly);
	activate(p, g[8], monthly, g[1], run.id);
	assert.equal(p.runs[g[1]], run);
	const paid = { ...free, permanent: [g[2]] };
	activate(p, g[2], paid);
	assert.equal(allowance(g[2], paid), 15);
	assert.equal(allowance(g[0], monthly), 5);
	assert.equal(allowance(g[0], annual), 5);
});
test('all ten inventory lengths complete, including a miss on final case', () => {
	for (const g of pairs) {
		const p = newProfile(),
			run = activate(p, g, annual);
		let day = 1,
			missed = false;
		for (let n = 0; !run.completed && n < 1000; n++) {
			const a = offer(p, g, annual, day);
			if (!a) {
				day++;
				continue;
			}
			const ok = missed || a.index !== count(g) - 1;
			submit(p, g, annual, day, a.appearance, ok);
			if (!ok) {
				assert.equal(offer(p, g, annual, day), null);
				missed = true;
			}
		}
		assert.equal(new Set(run.passed).size, count(g));
		assert.ok(run.completed);
		assert.equal(run.round, run.sizes.length);
		assert.equal(offer(p, g, annual, day + 1), null);
	}
});
test('hidden reveals and incomplete, draft or restricted inventories stay locked', () => {
	const cases = Array.from({ length: 222 }, (_, i) => ({
		id: String(i),
		sourceKind: 'fictional',
		assessment: 'single_choice',
		answerOptions: ['a', 'b'],
		correctAnswer: 'b',
		reviewStatus: 'published',
		rightsStatus: 'not-required',
		question: '?',
		explanation: 'x',
		milestone: i === 1 ? 'seal' : null
	}));
	assert.equal(release('en_da', cases), true);
	assert.equal(release('en_da', cases.slice(1)), false);
	cases[0].reviewStatus = 'draft';
	assert.equal(release('en_da', cases), false);
	assert.deepEqual(chapterMap({ passed: [1] }, cases).unlocked, []);
	assert.deepEqual(chapterMap({ passed: [1, 0] }, cases).unlocked, ['seal']);
});
