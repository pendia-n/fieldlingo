import fs from 'node:fs';
import { count, readyCase, pairs } from '../src/lib/server/progress.js';
import { mapping } from './mapping.mjs';
const source = process.argv[2] || '../game-demo/fieldlingo/json';
const destination = process.argv[3];
if (!destination) throw Error('Provide an output path for the staging migration');
const quote = (s) => "'" + s.replaceAll("'", "''") + "'";
const sql = [
	'CREATE TABLE IF NOT EXISTS field_editorial(id TEXT PRIMARY KEY, game TEXT NOT NULL, position INTEGER NOT NULL, draft TEXT NOT NULL, approval TEXT, UNIQUE(game,position));',
	'CREATE INDEX IF NOT EXISTS field_editorial_game ON field_editorial(game,position);'
];
const seen = new Set();
for (const game of pairs) {
	const rows = JSON.parse(fs.readFileSync(source + '/' + mapping[game] + '.json', 'utf8')).cases;
	if (rows.length !== count(game)) throw Error(game + ' count');
	if (game === 'en_da') {
		const order = (c) => {
			const n = Number(c.id.slice(-3));
			return n >= 191 && n <= 200 ? n + 32 : n;
		};
		rows.sort((a, b) => order(a) - order(b));
	}
	for (const [position, c] of rows.entries()) {
		if (!c.id || seen.has(c.id) || !c.question) throw Error('Invalid entry ' + c.id);
		seen.add(c.id);
		const row = JSON.stringify(c);
		sql.push(
			'INSERT INTO field_editorial(id,game,position,draft) VALUES(' +
				[quote(c.id), quote(game), position, quote(row)].join(',') +
				') ON CONFLICT(id) DO UPDATE SET draft=excluded.draft,approval=NULL WHERE field_editorial.draft<>excluded.draft;'
		);
		if (readyCase(c))
			sql.push('UPDATE field_editorial SET approval=draft WHERE id=' + quote(c.id) + ';');
	}
	console.log(game, rows.length, rows.filter(readyCase).length + ' ready');
}
fs.writeFileSync(destination, sql.join('\n') + '\n');
console.log(seen.size + ' records');
