// Offline preflight. Never infer a decision from a source lead or promote a draft.
import { isDeepStrictEqual } from 'node:util';
import { readFileSync } from 'node:fs';
import { mapping } from './mapping.mjs';
import { count } from '../src/lib/server/progress.js';

const root = process.argv[2] ?? '../game-demo/fieldlingo/review/worksheets';
let pending = 0;
const missing = new Map();
for (const [game, pair] of Object.entries(mapping)) {
	if (game === 'en_da') continue;
	const originals = JSON.parse(
		readFileSync('../game-demo/fieldlingo/json/' + pair + '.json')
	).cases;
	const rows = JSON.parse(readFileSync(root + '/' + pair + '.json'));
	const byId = new Map(rows.map((row) => [row.source.id, row]));
	if (rows.length !== count(game) || byId.size !== rows.length || originals.length !== rows.length)
		throw Error(pair + ' count mismatch');
	for (const source of originals) {
		const row = byId.get(source.id);
		if (!isDeepStrictEqual(row?.source, source))
			throw Error('Missing or changed original ' + source.id);
		const fields = [
			'locator',
			'evidence',
			'scoringRule',
			'explanation',
			'languageReviewer',
			'rightsReference'
		];
		if (source.releaseBlockers.includes('community_review')) fields.push('communityReference');
		const gaps = fields.filter((k) => typeof row.review?.[k] !== 'string' || !row.review[k].trim());
		if (row.review?.decision !== 'approved') gaps.push('decision');
		if (gaps.length) pending++;
		for (const key of gaps) missing.set(key, (missing.get(key) || 0) + 1);
	}
}
console.log({ pending, missing: Object.fromEntries(missing) });
if (pending) process.exitCode = 1;
