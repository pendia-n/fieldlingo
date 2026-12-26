import { ancient } from './ancient.js';
import { heritage } from './heritage.js';
import { living } from './living.js';

/** @typedef {{lang:string,label:string,url:string,read:string,write:string,check:string}} Reading */
/** @type {Record<string, Reading[]>} */
export const readings = { ...ancient, ...heritage, ...living };

/** @param {string} game @param {number} index */
export function isHistorical(game, index) {
	return (
		['at_ko', 'de_co', 'ak_su'].includes(game) ||
		(['ic_on', 'fa_op'].includes(game) && index % 2 === 1)
	);
}

/** @param {string} game @param {number} index */
export function practiceStage(game, index) {
	const stage = Math.floor(index / 2);
	return (
		isHistorical(game, index)
			? ['Read a form', 'Trace its context', 'Explain the evidence']
			: ['Short messages', 'Everyday tasks', 'Linked ideas', 'Explain a choice']
	)[stage];
}

/** Choose an optional exercise for the language just encountered. Let the player switch freely.
 * @param {string} game @param {number} passed @param {number} total @param {string} focus */
export function suggestedReading(game, passed, total, focus) {
	const levels = readings[game].length / 2;
	const stage = Math.min(
		levels - 1,
		Math.floor((Math.max(0, passed - 1) * levels) / Math.max(1, total))
	);
	return 2 * stage + (focus === 'A' ? 0 : focus === 'B' ? 1 : Math.max(0, passed - 1) % 2);
}

/** @param {string} game @param {unknown} key */
export function validReading(game, key) {
	return (
		typeof key === 'string' &&
		/^reading-[0-9]$/.test(key) &&
		Number(key.slice(8)) < (readings[game]?.length ?? 0)
	);
}
