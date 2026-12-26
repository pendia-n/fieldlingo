// Offline worksheet only. No publishing or database access.
import { readFileSync } from 'node:fs';
import { readyCase } from '../src/lib/server/progress.js';
import assert from 'node:assert/strict';
const refs = {
	T: [
		'British Museum · EA 95852 · Muhs and Vorderstrasse, Talbot Papyrus',
		'https://www.britishmuseum.org/sites/default/files/2021-06/Egypt_Sudan_Newsletter_2020-2021.pdf#page=9'
	],
	P: [
		'The Met · 14.1.165 · Pesynthius to Peter',
		'https://www.metmuseum.org/art/collection/search/473400'
	],
	R: [
		'British Museum · Hieroglyphs exhibition guide · Rosetta Stone',
		'https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum.pdf#page=22'
	],
	W: [
		'Coptic Dictionary Online · C2165 · water, etymology',
		'https://coptic-dictionary.org/entry/C2165'
	]
};
const rows = [
	[
		1,
		'T',
		'Which drawer receives the Talbot document?',
		'The debt agreement is written on a papyrus sheet in Demotic. Sort by purpose and material.',
		'Contract · papyrus',
		'Contract · pottery',
		'Letter · papyrus',
		'The promise to repay makes this a contract. Papyrus is the writing surface.'
	],
	[
		2,
		'T',
		'What explains the loan date?',
		'The scribe counted ten years into Cleopatra III’s reign. The editors equate the date to 21 November 109 BCE.',
		'A regnal date converted by editors',
		'The year the museum acquired it',
		'An estimate from handwriting',
		'Regnal years count from a ruler’s reign. The modern calendar conversion is editorial.'
	],
	[
		3,
		'T',
		'Which pin can Meri safely place at Djeme?',
		'The notary prepared the agreement at Djeme. The location of its recovery is uncertain.',
		'Place of writing',
		'Confirmed excavation site',
		'Home of the lender',
		'A place of execution does not establish a findspot or a home address.'
	],
	[
		8,
		'T',
		'Which desk should verify the wheat figures?',
		'A borrower undertakes to return money and 46 artabas of wheat to a lender.',
		'Loan agreements',
		'Harvest forecasts',
		'Completed deliveries',
		'A future obligation between two parties belongs in a loan record. There is no receipt here.'
	],
	[
		10,
		'RT',
		'Which script label belongs on the remaining tag?',
		'The decree has three scripts. The Greek and hieroglyphic tags are attached. The missing tag belongs to the Egyptian documentary script used in the Talbot loan.',
		'Demotic',
		'Sahidic Coptic',
		'Latin',
		'The three scripts on the stone are Greek, Demotic and hieroglyphic.'
	],
	[
		16,
		'P',
		'Which material should go on the letter’s storage tray?',
		'The ink survives on a broken pot. Peter was asked to fetch skins for a book.',
		'Pottery',
		'Skin',
		'Papyrus',
		'The surviving letter is an ostrakon. The requested book material is a separate object.'
	],
	[
		17,
		'P',
		'Which date should the label give for the writing?',
		'The catalogue dates the piece to 580–640 CE. Its acquisition credit lists 1914.',
		'580–640 CE',
		'1914 CE',
		'Exactly 580 CE',
		'The catalogue supplies a range. The fund credit concerns acquisition.'
	],
	[
		18,
		'P',
		'Where should the production pin go?',
		'The object is kept in New York. Its geography field places its manufacture in Thebes in Byzantine Egypt.',
		'Thebes',
		'New York',
		'Unknown because the object moved',
		'Thebes is the recorded production location. New York is the present collection location.'
	],
	[
		21,
		'W',
		'Which headword should Meri file under water?',
		'The dictionary relates Demotic mw to a Coptic form spelled mu, omicron, omicron, upsilon. The two middle letters are both ⲟ.',
		'ⲙⲟⲟⲩ',
		'ⲙⲟⲩ',
		'ⲙⲩⲟⲟ',
		'Entry C2165 records ⲙⲟⲟⲩ. Keep the repeated omicron when copying the form.'
	],
	[
		23,
		'P',
		'What kind of writing is this fragment?',
		'Pesynthius addresses Peter and asks him to bring suitable skins so one can be chosen for a book.',
		'A request sent by letter',
		'A price list',
		'A completed book page',
		'A named recipient receives a practical instruction. Mentioning a book does not make the fragment a page from it.'
	],
	[
		31,
		'TP',
		'Which entry has the more precise date?',
		'The loan is dated to a particular November day in 109 BCE. The pottery letter is assigned to 580–640 CE.',
		'The loan',
		'The letter',
		'Both equally precise',
		'A particular day gives a narrower time interval than a range of decades.'
	],
	[
		35,
		'R',
		'How many independent decrees does this stone establish?',
		'The same priestly decision was inscribed in three scripts for different readers.',
		'One',
		'Two',
		'Three',
		'The versions repeat one decree. Counting scripts gives a different result from counting decisions.'
	],
	[
		37,
		'W',
		'What justifies placing mw and ⲙⲟⲟⲩ together?',
		'A dictionary traces the Coptic word for water to Demotic mw. The catalogue gives no sound recording.',
		'A documented lexical relationship',
		'Identical spelling',
		'A verified sound recording',
		'The etymology supports a historical relationship. It does not supply an ancient voice sample.'
	],
	[
		38,
		'TP',
		'Which pair of actions distinguishes these documents?',
		'In the first, the borrower promises repayment. In the second, Peter is asked to fetch materials.',
		'Undertaking and request',
		'Two completed purchases',
		'Two requests for repayment',
		'The contract records an obligation. The letter asks someone to do an errand.'
	],
	[
		39,
		'TP',
		'Which conservation note is supported for both items?',
		'One text survives on papyrus and the other on pottery. Only the latter is described here as a broken vessel fragment.',
		'They use different supports',
		'Both are broken pottery',
		'Both are sheets from the same book',
		'The shared feature is written communication. Their physical supports differ.'
	],
	[
		41,
		'RTP',
		'Arrange these records from earliest to latest.',
		'Decree 196 BCE · loan 109 BCE · letter 580–640 CE.',
		'Decree, loan, letter',
		'Loan, decree, letter',
		'Letter, loan, decree',
		'BCE years count down toward the common era. Both BCE records precede the letter.'
	],
	[
		44,
		'T',
		'How should the archive describe the earlier loan?',
		'The same parties and notary appear in a document a year earlier. The editors suggest a possible extension.',
		'A possible renewal',
		'A proven renewal',
		'Proof that the debt was paid',
		'Shared participants make the proposal plausible. The evidence leaves the link uncertain.'
	]
];
const source = JSON.parse(
	readFileSync(process.argv[2] || '../game-demo/fieldlingo/json/demotic-coptic.json')
).cases;
const cases = structuredClone(source);
for (const [i, [n, s, question, evidence, correctAnswer, b, c, explanation]] of rows.entries()) {
	const src = source[n - 1];
	assert.equal(src.id, 'demotic-coptic-' + String(n).padStart(3, '0'));
	const answerOptions = [b, c];
	answerOptions.splice((i * 7 + Math.floor(i / 3)) % 3, 0, correctAnswer);
	const sources = Array.from(s, (k) => refs[k]);
	assert(sources.every((r) => r?.[1].startsWith('https://')));
	const draft = cases[n - 1];
	assert(!Object.hasOwn(src, 'researchSupplement'));
	draft.researchSupplement = {
		reviewStatus: 'draft',
		rightsStatus: 'pending',
		references: sources.map(([locator, url]) => ({ locator, url })),
		optionalPractice: { question, evidence, answerOptions, correctAnswer, explanation }
	};
	assert(!readyCase(draft));
	assert.equal(new Set(answerOptions).size, 3);
	assert.equal(answerOptions.filter((a) => a === correctAnswer).length, 1);
}
assert.deepEqual(
	cases.map(({ researchSupplement, ...original }) => original),
	source
);
assert.equal(cases.filter((c) => c.researchSupplement).length, rows.length);
assert.equal(new Set(cases.map((c) => c.id)).size, cases.length);
console.log(JSON.stringify(cases, null, 2));
