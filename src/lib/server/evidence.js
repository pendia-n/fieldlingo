/**
 * @typedef {{
 *   prompt?: string,
 *   responseFields: string[],
 *   minimumRecords: number
 * }} EvidencePractice
 * @typedef {{
 *   assessment?: string,
 *   languagePractice?: EvidencePractice,
 *   sourceIds?: unknown,
 *   evidenceTarget?: string,
 *   evidence_target?: string,
 *   teachingCue?: string,
 *   languageFocus?: string,
 *   playerBrief?: string
 * }} EvidenceCase
 */

/**
 * A source ID can be a catalogue identifier instead of a link.
 * @param {unknown} value
 * @returns {value is string}
 */
function isSourceLink(value) {
	if (typeof value !== 'string' || !value.startsWith('https://')) return false;
	try {
		const url = new URL(value);
		return !!url.hostname && !url.username && !url.password;
	} catch {
		return false;
	}
}

/**
 * Only send the parts of a source case that can be shown before submission.
 * @param {EvidenceCase} c
 */
export function evidenceCard(c) {
	if (c.assessment !== 'evidence_submission') return {};
	const practice = c.languagePractice;
	return {
		sources: Array.isArray(c.sourceIds) ? c.sourceIds.filter(isSourceLink) : [],
		prompt: practice?.prompt,
		fields: practice?.responseFields,
		requiredRecords: practice?.minimumRecords,
		target: c.evidenceTarget || c.evidence_target,
		cue: c.teachingCue,
		focus: c.languageFocus,
		brief: c.playerBrief
	};
}

/**
 * Check completeness only. A reviewer evaluates the submitted material.
 * @param {EvidenceCase} c
 * @param {{response?: unknown, records?: unknown}} b
 */
export function evidenceResponse(c, b) {
	const form = c.languagePractice;
	if (typeof b.response !== 'string' || !b.response.trim() || b.response.length > 5000) {
		throw Error('Explain your finding and its limits in up to 5,000 characters.');
	}
	const finding = b.response.trim();
	if (!form) return finding;
	if (!Array.isArray(b.records) || b.records.length !== form.minimumRecords) {
		throw Error('Complete all required records.');
	}
	const records = Array.from(b.records, (record) => {
		if (!record || typeof record !== 'object' || Array.isArray(record)) {
			throw Error('Complete all required records.');
		}
		/** @type {Record<string, string>} */
		const result = {};
		for (const field of form.responseFields) {
			const value = record[field];
			if (typeof value !== 'string' || !value.trim() || value.length > 600) {
				throw Error('Enter ' + field + ' in up to 600 characters.');
			}
			result[field] = value.trim();
		}
		return result;
	});
	return JSON.stringify({ finding, records });
}
