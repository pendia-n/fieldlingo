import { isDeepStrictEqual } from 'node:util';
// An edition can add evidence and review metadata, but cannot change the assigned work.
export function requireSource(source, record) {
	if (!source || !record) throw Error('Missing source or candidate');
	for (const field of [
		'id',
		'pairId',
		'question',
		'assessment',
		'answerOptions',
		'correctAnswer',
		'rubric',
		'languagePractice',
		'languageFocus',
		'mode',
		'objective',
		'playerAction',
		'evidenceTarget',
		'rpg_location',
		'plotRole'
	]) {
		if (!isDeepStrictEqual(source[field], record[field]))
			throw Error('Changed source ' + source.id + ' field ' + field);
	}
	if (source.evidence && record.evidence !== source.evidence)
		throw Error('Changed evidence ' + source.id);
	if (record.researchSupplement?.reviewStatus === 'draft')
		throw Error('Unreviewed supplement ' + source.id);
}
