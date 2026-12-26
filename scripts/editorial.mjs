import fs from 'node:fs';
import { mapping } from './mapping.mjs';
import { requireSource } from './source-integrity.mjs';
const inventories = new Map();
import { readyCase } from '../src/lib/server/progress.js';
const [kind, path] = process.argv.slice(2);
const records = JSON.parse(fs.readFileSync(path, 'utf8'));
const quote = (s) => "'" + String(s).replaceAll("'", "''") + "'";
if (!Array.isArray(records) || !records.length) throw Error('Expected review array');
const queries = records.map((r) => {
	if (kind === 'publish' && readyCase(r) && r.approval?.reviewer && r.approval?.date) {
		const game = Object.keys(mapping).find((k) => mapping[k] === r.pairId);
		if (!game) throw Error('Unknown source pair');
		if (!inventories.has(game)) {
			const rows = JSON.parse(
				fs.readFileSync('../game-demo/fieldlingo/json/' + mapping[game] + '.json', 'utf8')
			).cases;
			inventories.set(game, new Map(rows.map((c) => [c.id, c])));
		}
		const source = inventories.get(game).get(r.id);
		requireSource(source, r);
		return (
			'UPDATE field_editorial SET approval=' +
			quote(JSON.stringify(r)) +
			' WHERE id=' +
			quote(r.id) +
			' AND game=' +
			quote(game) +
			' AND draft=' +
			quote(JSON.stringify(source)) +
			';'
		);
	}
	if (
		kind === 'verdict' &&
		r.id &&
		typeof r.pass === 'boolean' &&
		r.feedback?.trim() &&
		r.reviewer?.trim()
	) {
		return (
			'UPDATE field_evidence SET reviewed_by=' +
			quote(r.reviewer) +
			',feedback=' +
			quote(r.feedback) +
			',verdict=' +
			Number(r.pass) +
			' WHERE id=' +
			quote(r.id) +
			' AND verdict IS NULL;'
		);
	}
	throw Error('Incomplete review ' + r.id);
});
console.log(queries.join('\n'));
