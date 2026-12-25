export const pairs = [
	'en_da',
	'we_ir',
	'he_la',
	'de_co',
	'ic_on',
	'ca_ba',
	'fa_op',
	'at_ko',
	'ak_su',
	'es_na'
];
export const count = (game) => (game === 'en_da' ? 222 : 555);
export function plan(total, draw = Math.random) {
	const sizes = [];
	while (total > 0) {
		const next = Math.min(total, 2 + Math.floor(draw() * 4));
		sizes.push(next);
		total -= next;
	}
	return sizes;
}
export function allowance(game, access) {
	if (!pairs.includes(game)) throw Error('Unknown campaign');

	if (access.permanent.includes(game)) return 15;
	return access.plan === 'free' ? 3 : 5;
}
export function newProfile() {
	return { slots: ['en_da'], runs: {}, days: {}, events: {} };
}
function event(profile, key) {
	profile.events[key] = (profile.events[key] || 0) + 1;
}
export function activate(profile, game, access, replace, expectedRun, total = count(game)) {
	syncSlots(profile, access);
	if (replace === 'en_da' && !paid(access)) throw Error('English–Danish is required on Free.');
	if (game === 'en_da') profile.hideStarter = false;
	if (!pairs.includes(game)) throw Error('Unknown campaign');
	const { slots, runs } = profile;
	const permanent = access.permanent.includes(game);
	if (!permanent && !(game === 'en_da' && access.permanent.length)) {
		const limit = { free: 4, monthly: 7, annual: 9 }[access.plan];
		if (!limit) throw Error('Invalid plan');
		const active = slots.filter((g) => !access.permanent.includes(g));
		if (!active.slice(0, limit).includes(game)) {
			if (active.length >= limit) {
				if (!active.slice(0, limit).includes(replace) || runs[replace]?.id !== expectedRun)
					throw Error('Confirm the exact campaign to replace');
				if (access.plan === 'free' && !runs[replace]?.protected) {
					delete runs[replace];
					event(profile, 'resets');
				}
				profile.slots = slots.filter((g) => g !== game);
				profile.slots[profile.slots.indexOf(replace)] = game;
				event(profile, 'switches');
			} else slots.push(game);
		}
	}
	if (!runs[game]) {
		runs[game] = {
			id: crypto.randomUUID(),
			sizes: plan(total),
			round: 0,
			success: 0,
			passed: [],
			missed: {},
			history: [],
			completed: false
		};
		event(profile, 'starts');
	}
	if (access.plan !== 'free' || permanent || (game === 'en_da' && access.permanent.length))
		runs[game].protected = true;
	return runs[game];
}
export function remaining(profile, game, access, day) {
	const used = profile.days[game];
	return Math.max(0, allowance(game, access) - (used?.day === day ? used.used : 0));
}
export function nextIndex(run, day) {
	const passed = new Set(run.passed);
	// Story evidence stays ordered even when a missed case must wait for another round.
	const total = run.sizes.reduce((a, b) => a + b, 0);
	for (let i = 0; i < total; i++)
		if (!passed.has(i) && (!run.missed[i] || run.missed[i].round < run.round)) return i;
	// Only a completely exhausted pool permits a fresh appearance on a later UTC day.
	return (
		Object.keys(run.missed)
			.map(Number)
			.find((i) => run.missed[i].day < day) ?? -1
	);
}
export function offer(profile, game, access, day) {
	const run = profile.runs[game];
	if (
		!allowed(profile, game, access) ||
		!run ||
		!remaining(profile, game, access, day) ||
		run.completed
	)
		return null;
	const index = nextIndex(run, day);
	if (index < 0) return null;
	return { index, appearance: run.id + '-' + run.history.length + '-' + index + '-' + day };
}
export function submit(profile, game, access, day, appearance, ok, reviewed = false) {
	const run = profile.runs[game];
	const previous = run.history.find((h) => h.appearance === appearance);
	if (previous) return previous;
	const current = reviewed ? run.waiting : offer(profile, game, access, day);
	if (!current || current.appearance !== appearance || typeof ok !== 'boolean')
		throw Error('Expired or unavailable case');
	const { index } = current;
	const record = { index, appearance, day, round: run.round, ok };
	if (run.missed[index]) event(profile, 'returns');
	run.history.push(record);
	const used = profile.days[game];
	if (!reviewed) profile.days[game] = { day, used: 1 + (used?.day === day ? used.used : 0) };
	event(profile, ok ? 'correct' : 'incorrect');
	if (ok) {
		delete run.missed[index];
		run.passed.push(index);
		if (++run.success === run.sizes[run.round]) {
			run.round++;
			run.success = 0;
			event(profile, 'rounds');
		}
		if (
			run.passed.length === run.sizes.reduce((a, b) => a + b, 0) &&
			run.round === run.sizes.length
		) {
			run.completed = true;
			event(profile, 'completions');
		}
	} else run.missed[index] = { round: run.round, day };
	if (!remaining(profile, game, access, day)) event(profile, 'limits');
	return record;
}

export function allowed(profile, game, access) {
	return (
		(game === 'en_da' && (access.permanent.length ? !profile.hideStarter : !paid(access))) ||
		access.permanent.includes(game) ||
		profile.slots
			.filter((g) => !access.permanent.includes(g))
			.slice(0, { free: 4, monthly: 7, annual: 9 }[access.plan])
			.includes(game)
	);
}
export function readyCase(c) {
	const ok =
		c.reviewStatus === 'published' &&
		['cleared', 'not-required'].includes(c.rightsStatus) &&
		!c.releaseBlockers?.length &&
		!!c.question &&
		!!c.explanation &&
		!!c.id;
	if (!ok) return false;
	if (c.sourceKind !== 'fictional' && !(c.sourceIds?.length && c.locator && c.approval))
		return false;
	if (c.assessment === 'single_choice')
		return (
			Array.isArray(c.answerOptions) &&
			c.answerOptions.length >= 2 &&
			new Set(c.answerOptions).size === c.answerOptions.length &&
			c.answerOptions.includes(c.correctAnswer)
		);
	return (
		c.assessment === 'evidence_submission' && !!c.rubric?.length && !!c.scoringRule && !!c.evidence
	);
}
export function release(game, rows) {
	return (
		pairs.includes(game) &&
		rows.length === count(game) &&
		new Set(rows.map((c) => c.id)).size === rows.length &&
		rows.every(readyCase)
	);
}
export function chapterMap(run, cases) {
	const ids = new Set(run.passed);
	let verified = 0;
	while (ids.has(verified)) verified++;
	const unlocked = cases
		.slice(0, verified)
		.filter((c) => c.milestone)
		.map((c) => c.milestone);
	return { unlocked, verified, ending: run.completed && verified === cases.length };
}

export const paid = (a) => a.plan !== 'free' || a.permanent.length > 0;
export function syncSlots(p, a) {
	if (!paid(a)) {
		p.hideStarter = false;
		p.slots = ['en_da', ...p.slots.filter((g) => g !== 'en_da')];
	}
	if (a.permanent.length) {
		if (!p.hasBundle) p.hideStarter = false;
		p.hasBundle = true;
		p.slots = p.slots.filter((g) => g !== 'en_da');
	} else p.hasBundle = false;
}
export function deselect(p, a) {
	if (!paid(a)) throw Error('English–Danish is required on Free.');
	p.slots = p.slots.filter((g) => g !== 'en_da');
	p.hideStarter = true;
}
