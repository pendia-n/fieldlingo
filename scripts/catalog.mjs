import fs from 'node:fs';
import path from 'node:path';
import { release, count, readyCase } from '../src/lib/server/progress.js';
const map = {
	en_da: 'english-danish',
	we_ir: 'welsh-irish',
	he_la: 'hebrew-ladino',
	ic_on: 'icelandic-old-norse',
	ca_ba: 'catalan-basque',
	es_na: 'esperanto-navajo',
	fa_op: 'farsi-old-persian',
	de_co: 'demotic-coptic',
	at_ko: 'attic-koine',
	ak_su: 'akkadian-sumerian'
};
const source = process.argv[2] || '../game-demo/fieldlingo/json';
const cases = {},
	report = {},
	ids = new Set();
for (const [game, file] of Object.entries(map)) {
	const rows = JSON.parse(fs.readFileSync(path.join(source, file + '.json'), 'utf8')).cases;
	if (rows.length !== count(game)) throw Error(file + ' case count');
	for (const c of rows) {
		if (!c.id || ids.has(c.id)) throw Error('Missing or duplicated case ' + c.id);
		ids.add(c.id);
		if (
			c.assessment === 'single_choice' &&
			(!c.answerOptions.includes(c.correctAnswer) ||
				new Set(c.answerOptions).size !== c.answerOptions.length)
		)
			throw Error('Invalid choices ' + c.id);
	}
	if (game === 'en_da')
		rows.sort((a, b) => {
			const order = (c) => {
				const n = Number(c.id.slice(-3));
				return n >= 191 && n <= 200 ? n + 32 : n;
			};
			return order(a) - order(b);
		});
	report[game] = {
		total: rows.length,
		ready: rows.filter(readyCase).length,
		draft: rows.filter((c) => c.reviewStatus === 'draft').length,
		pendingRights: rows.filter((c) => c.rightsStatus === 'pending').length
	};
	if (release(game, rows)) cases[game] = rows;
}
fs.writeFileSync('src/lib/server/catalog.json', JSON.stringify({ cases, report }, null, 2) + '\n');
console.log(
	ids.size + ' unique cases inspected, ' + Object.keys(cases).length + ' releasable campaigns'
);
