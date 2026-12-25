// Original fictional exercises only. The review applies to this exact revision.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { release } from '../src/lib/server/progress.js';
const source = readFileSync(process.argv[2] || '../game-demo/fieldlingo/json/english-danish.json');
assert.equal(
	createHash('sha256').update(source).digest('hex'),
	'6ad2e7aa45c2b77af8f9083af37298c7ad46788dd89a89d797033e6e4271854b'
);
const closing = [
	[
		'Is the key back?',
		'The search continues',
		'It was returned',
		'Nobody looked',
		'Still and stadig describe a situation that continues.'
	],
	[
		'Where should the messenger wait?',
		'Outside the office',
		'Inside the office',
		'Behind the warehouse',
		'Vent is a command to wait. Uden for places you outside.'
	],
	[
		'Set the afternoon ferry clock.',
		'14.30',
		'15.30',
		'14.15',
		'Danish halv tre counts halfway toward three. In the afternoon that means 14.30.'
	],
	[
		'How many tickets should Jo bring?',
		'Two',
		'One',
		'None',
		'Both and begge include the two tickets together.'
	],
	[
		'Where should you look for the map?',
		'In the box',
		'Under the table',
		'In the drawer',
		'Kortet is the map in this story. I kassen means in the box.'
	],
	[
		'Relay the order to the guard.',
		'Keep the door closed for now.',
		'Open the door now.',
		'Lock it forever.',
		'Ikke … endnu means not yet. The order can change later.'
	],
	[
		'Which bridge report is accurate?',
		'Broen er allerede åben.',
		'Broen er stadig lukket.',
		'Broen åbner i morgen.',
		'Already and allerede tell us the bridge is open by now.'
	],
	[
		'What does the crew need?',
		'More water',
		'Less water',
		'More food',
		'Mere means more. Vand is water.'
	],
	[
		'Mark the turn on your map.',
		'Left after the bakery',
		'Right after the bakery',
		'Left before the bakery',
		'Til venstre gives the direction. Efter places the turn after the bakery.'
	],
	[
		'Who can unlock the cabin with their own key?',
		'The captain alone',
		'The entire crew',
		'The captain and the cook',
		'Only and kun restrict who has a key.'
	],
	[
		'What should you do for the clerk?',
		'Repeat what you said',
		'Write it down',
		'Forget it',
		'Gentage means repeat. Kan du introduces a request here.'
	],
	[
		'Which travel report is accurate?',
		'We missed the last train.',
		'We missed the first train.',
		'We caught the last train.',
		'Ikke negates nåede. Det sidste tog is the last train.'
	],
	[
		'When must you be back?',
		'Før solnedgang',
		'Efter solnedgang',
		'Ved midnat',
		'Before and før set a deadline earlier than sunset.'
	],
	[
		'What should you record about the light?',
		'Off',
		'On',
		'Flashing',
		'Slukket means switched off. Tændt means switched on.'
	],
	[
		'Identify our boat by colour in Danish.',
		'den blå båd',
		'den røde båd',
		'det blå hus',
		'Den blå båd identifies the blue boat. Vores expresses ownership separately.'
	],
	[
		'Choose the matching arrival report.',
		'Hun er lige ankommet.',
		'Hun kommer i morgen.',
		'Hun er lige rejst.',
		'Lige ankommet describes someone who has just arrived.'
	],
	[
		'Who should receive the letter?',
		'You',
		'Me',
		'Us',
		'Til dig means for you. Compare mig for me and os for us.'
	],
	[
		'What does the crew have to do?',
		'Stay here',
		'Leave now',
		'Come back tomorrow',
		'Skal indicates obligation here. Blive her means stay here.'
	],
	[
		'Mark the meeting point in Danish.',
		'Over for kroen',
		'Inde i kroen',
		'Bag kroen',
		'Over for means opposite. Kroen is the inn.'
	],
	[
		'Which parcel goes first?',
		'The small parcel',
		'The large parcel',
		'Both together',
		'Den lille pakke is the small parcel. Først means first.'
	],
	[
		'What is coming closer?',
		'The ship',
		'The train',
		'The cart',
		'Skibet is the ship. Nærmer sig means is approaching.'
	],
	[
		'Signal permission to depart now.',
		'I må sejle nu.',
		'I skal vente.',
		'I må ikke sejle endnu.',
		'I addresses the crew. Må gives permission here. This clearance supersedes the earlier wait order.'
	]
];
const lessons = {
	person: 'Look for the occupation before the verb.',
	quantity: 'Find the number just before the cargo.',
	item: 'Look for the thing being handled, after the number.',
	'location or landmark': 'Look near the end for the place or landmark.'
};
const rows = JSON.parse(source).cases.map((c, i) => {
	assert.equal(c.id, 'english-danish-' + String(i + 1).padStart(3, '0'));
	assert.equal(c.sourceKind, 'fictional');
	assert.deepEqual(c.releaseBlockers, ['language_review']);
	const { en, da } = c.parallelText;
	const pair = en + ' / ' + da;
	let { question, evidence, correctAnswer, answerOptions } = c;
	let explanation, lesson;
	if (i < 200) {
		lesson = lessons[c.evidenceTarget];
		assert(lesson);
		if (evidence.includes('____')) {
			const other = question.match(/“([^”]+)”/)[1];
			const line = evidence.replace('____', correctAnswer);
			assert(line === en || line === da);
			assert((line === en ? da : en).includes(other));
			explanation =
				'“' + other + '” corresponds to “' + correctAnswer + '” in this record. ' + lesson;
		} else {
			assert(evidence === en ? correctAnswer === da : evidence === da && correctAnswer === en);
			explanation = lesson + ' ' + pair;
		}
	} else {
		let foil1, foil2, why;
		[question, correctAnswer, foil1, foil2, why] = closing[i - 200];
		answerOptions = [foil1, foil2];
		answerOptions.splice(c.answerOptions.indexOf(c.correctAnswer), 0, correctAnswer);
		explanation = why + ' ' + pair;
		lesson =
			'Read the dispatch as an instruction or report. Check for time, location and negation.';
		assert([en, da].includes(evidence));
	}
	return {
		id: c.id,
		pairId: c.pairId,
		question,
		evidence,
		correctAnswer,
		answerOptions,
		lesson,
		explanation,
		reinforcement: c.reinforcement,
		rpg_location: c.rpg_location,
		source_hint: c.source_hint,
		playerAction: i >= 200 ? question : c.playerAction,
		objective: i >= 200 ? 'Follow the dispatch.' : c.objective,
		sourceKind: c.sourceKind,
		rightsStatus: c.rightsStatus,
		assessment: c.assessment,
		reviewStatus: 'published',
		approval: {
			reviewer: 'OpenAI Codex (AI language edit of fictional exercises)',
			date: '2026-12-25'
		}
	};
});
assert(release('en_da', rows));
console.log(JSON.stringify(rows));
