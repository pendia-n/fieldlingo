import { test } from 'node:test';
import assert from 'node:assert/strict';
import { requireSource } from '../scripts/source-integrity.mjs';
import { mapping } from '../scripts/mapping.mjs';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const directory = '../game-demo/fieldlingo/json/';
test('A matching ID cannot replace the original question or rubric', () => {
	const item = {
		id: 'a',
		question: 'Which line?',
		assessment: 'evidence_submission',
		rubric: ['locator']
	};
	for (const patch of [
		{ question: 'Which colour?' },
		{ assessment: 'single_choice' },
		{ rubric: [] },
		{ answerOptions: ['one', 'two'] },
		{ researchSupplement: { reviewStatus: 'draft' } }
	])
		assert.throws(() => requireSource(item, { ...item, ...patch }));
	requireSource(item, { ...item, sourceIds: ['record'] });
});
test(
	'All source inventories preserve their assessment and the Reed supplement is additive',
	{ skip: !existsSync(directory) },
	() => {
		let total = 0;
		for (const [game, name] of Object.entries(mapping)) {
			const rows = JSON.parse(readFileSync(directory + name + '.json')).cases;
			assert.equal(rows.length, game === 'en_da' ? 222 : 555);
			const tool = { de_co: 'editorial/reed-drafts.mjs', en_da: 'scripts/ledger.mjs' }[game];
			const candidates = tool
				? JSON.parse(execFileSync(process.execPath, [tool], { maxBuffer: 10_000_000 }))
				: structuredClone(rows);
			for (const [i, c] of candidates.entries()) {
				const { researchSupplement, ...base } = c;
				assert.deepEqual(rows[i], base);
				requireSource(rows[i], base);
				if (researchSupplement) assert.throws(() => requireSource(rows[i], c));
				total++;
			}
		}
		assert.equal(total, 5217);
	}
);
