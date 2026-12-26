// Offline only. Preserve all original fields and keep reference leads separate from approvals.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { mapping } from './mapping.mjs';
import { count } from '../src/lib/server/progress.js';
const out = process.argv[2];
if (!out) throw Error('Choose a new private worksheet directory outside the web root.');
const seen = new Set();
const packs = Object.entries(mapping).map(([game, pair]) => {
	const data = JSON.parse(readFileSync('../game-demo/fieldlingo/json/' + pair + '.json', 'utf8'));
	const refs = new Map(Object.values(data.researchDrafts?.sources ?? {}).map((r) => [r.id, r]));
	if (data.cases.length !== count(game)) throw Error(pair);
	const items = data.cases.map((source) => {
		if (seen.has(source.id) || source.pairId !== pair) throw Error(source.id);
		seen.add(source.id);
		const ids = source.sourceIds?.length
			? source.sourceIds
			: (source.editorialLead?.candidateSourceIds ?? []);
		const leads = ids.map((id) => refs.get(id));
		if (game !== 'en_da' && (!leads.length || leads.some((r) => !r?.url))) throw Error(source.id);
		return {
			source,
			unverifiedLeads: leads,
			review: {
				locator: '',
				evidence: '',
				scoringRule: '',
				explanation: '',
				languageReviewer: '',
				rightsReference: '',
				communityReference: '',
				decision: ''
			}
		};
	});
	return [pair, items];
});
mkdirSync(out);
for (const [pair, items] of packs)
	writeFileSync(join(out, pair + '.json'), JSON.stringify(items, null, 2), { flag: 'wx' });
console.log(seen.size, 'private review records prepared.');
