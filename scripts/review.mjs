import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const source = process.argv[2] || '../game-demo/fieldlingo/json';
const out = path.join(source, '..', 'review');
fs.mkdirSync(out, { recursive: true });
const summary = [
	'# Fieldlingo editorial inventory',
	'',
	'The source JSON remains unchanged. Each CSV contains one row per top-level case. A structural check tests formatting and answer consistency. It cannot certify language, provenance, community approval or rights.',
	'',
	'|Inventory|Cases|Distinct prompts|Pending checks|',
	'|---|---:|---:|---|'
];
const quote = (s) =>
	'"' +
	String(s ?? '')
		.replace(/^[=+@-]/, "'$&")
		.replaceAll('"', '""') +
	'"';
for (const file of fs.readdirSync(source).filter((x) => x.endsWith('.json'))) {
	const rows = JSON.parse(fs.readFileSync(path.join(source, file), 'utf8')).cases;
	const checks = new Set(rows.flatMap((r) => r.releaseBlockers || []));
	const columns = [
		'ID',
		'Location',
		'Prompt',
		'Evidence',
		'English',
		'Danish',
		'Options',
		'Key',
		'Rubric',
		'Lead',
		'Pending',
		'Exact locator',
		'Reviewer',
		'Decision',
		'Reason',
		'Permission reference'
	];
	const lines = [columns.map(quote).join(',')];
	for (const c of rows) {
		assert(c.id && c.question && c.rpg_location);
		if (c.assessment === 'single_choice') {
			assert(c.answerOptions.filter((o) => o === c.correctAnswer).length === 1);
			if (c.mode === 'read' && c.evidence.includes('____'))
				assert(
					Object.values(c.parallelText).includes(c.evidence.replace('____', c.correctAnswer)),
					c.id
				);
			if (c.mode === 'compare' && parseInt(c.id.slice(-3)) <= 200)
				assert(Object.values(c.parallelText).includes(c.correctAnswer), c.id);
		} else assert(c.rubric?.length);
		lines.push(
			[
				c.id,
				c.rpg_location,
				c.question,
				c.evidence,
				c.parallelText?.en,
				c.parallelText?.da,
				c.answerOptions?.join(' / '),
				c.correctAnswer,
				c.rubric?.join(' · '),
				c.source_hint,
				c.releaseBlockers?.join(', '),
				'',
				'',
				'',
				'',
				''
			]
				.map(quote)
				.join(',')
		);
	}
	const target = file.replace('.json', '.csv');
	fs.writeFileSync(path.join(out, target), '\ufeff' + lines.join('\r\n') + '\r\n');
	summary.push(
		'|[' +
			file.replace('.json', '') +
			'](' +
			target +
			')|' +
			rows.length +
			'|' +
			new Set(rows.map((r) => r.question)).size +
			'|' +
			[...checks].join(', ') +
			'|'
	);
}
summary.push(
	'',
	'## English–Danish notes',
	'',
	'The first 200 questions use 20 bilingual incidents. Each incident supports ten readings. Distribute practice across objects, quantities, place and role. Keep full paired lines out of pre-answer hints. For case 203, explain after submission that Danish half-hours count toward the next hour. In case 215, clarify that the selected noun phrase identifies the boat by colour, while the possessive itself is outside the available options. For case 222, keep the affirmative clearance separate from the earlier order to wait.',
	'',
	'## Specialist evidence',
	'',
	'The source lead is a starting point. Record a precise witness and the permitted excerpt or item. Check that the question, language variety, date, translation and scoring rule match it. Attach a rights reference and any necessary community approval. An answer must be reviewed against that evidence. Never grade it by length.',
	''
);
fs.writeFileSync(path.join(out, 'README.md'), summary.join('\n'));
console.log('Review index written');
