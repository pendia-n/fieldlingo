const strands = {
	en_da: [
		'A torn ledger corner bears a carpenter’s seal.',
		'Two nail holes match a passenger’s baggage tag.',
		'The missing sheet is blank except for six circular impressions.',
		'Six coins from the customs clock fit the marks. Who sent them?',
		'Basket seal · The market, orchard, bakery and inn supplied the voyage.',
		'Pen seal · Teachers, printers and messengers kept their own copies.',
		'Compass seal · Two maps trace the railway and harbour routes.',
		'Lamp seal · The square’s song and the lighthouse welcomed the crew.',
		'Picture seal · A photograph proves the sheet travelled blank on purpose.',
		'Boat seal · The courier carried a travelling signature sheet.',
		'Bind the six seals into the town ledger. The doors open and each family finds its own entry.'
	],
	we_ir: [
		'Record the valley’s Welsh place names.',
		'Rebuild the radio schedule from Irish broadcasts.',
		'Match the market notes to their speakers.',
		'Trace each contribution back to a named community archive.',
		'Open the touring exhibition and let visitors follow both voices.'
	],
	he_la: [
		'Catalogue the Jerusalem manuscript room.',
		'Trace a printer’s journey to Salonika.',
		'Compare the scripts on two print collections.',
		'Follow the migration records of the families who kept them.',
		'Assemble a travelling exhibition that respects each collection’s origins.'
	],
	de_co: [
		'Log the temple storeroom finds.',
		'Follow a papyrus from the Nile valley to conservation.',
		'Compare documentary scripts and catalogue dates.',
		'Reconnect the museum records without inventing missing provenance.',
		'Present the provenance and script gallery.'
	],
	ic_on: [
		'Collect coastal settlement records.',
		'Trace the saga manuscripts between farms.',
		'Identify the shipwright’s sources.',
		'Compare archive readings with modern usage.',
		'Present a settlement charter with the reconstructed ship.'
	],
	ca_ba: [
		'Mark the passes on the border map.',
		'Find the merchants’ records.',
		'Compare local place names.',
		'Attach the oral accounts to the councils that hold them.',
		'Open the two-language route atlas without claiming shared ancestry.'
	],
	fa_op: [
		'Index the modern dictionary room.',
		'Trace the inscription casts to the museum.',
		'Compare writing systems at the inscription desk.',
		'Mark the Middle Persian evidence and the gaps.',
		'Arrange the historical corridor with its uncertainties visible.'
	],
	at_ko: [
		'Collect the civic record.',
		'Date the inscriptions in the courtyard.',
		'Trace a cargo through the port register.',
		'Compare papyri with the literary editions.',
		'Open a timeline that shows where each variety was used.'
	],
	ak_su: [
		'Take inventory in the scribal school.',
		'Restore the tablet drawers.',
		'Compare lexical lists by context.',
		'Reconcile museum numbers with digital editions.',
		'Mount the bilingual evidence wall with each tablet’s provenance.'
	],
	es_na: [
		'Map the language-planning archive.',
		'Catalogue the education collection.',
		'Ask which community records may be shared.',
		'Separate documented histories from restricted materials.',
		'Present two independent histories with attribution and permission.'
	]
};
export function timeline(game, rows) {
	const ends =
		game === 'en_da'
			? [10, 20, 30, 40, 80, 120, 150, 170, 190, 212, 222]
			: [75, 190, 325, 470, 555];
	// Interleave the four reconciliation tasks with reverse readings in each dispatch.
	const ordered = rows.slice();
	if (game === 'en_da' && rows[0]?.id === 'english-danish-001' && rows[0].reviewStatus === 'published') {
		for (const start of [...Array.from({ length: 19 }, (_, i) => 10 * i), 212]) {
			const order = [0, 1, 2, 6, 4, 8, 3, 7, 5, 9];
			order.forEach((offset, i) => {
				ordered[start + i] = rows[start + offset];
			});
		}
	}
	return ordered.map((row, i) => ({ ...row, milestone: strands[game][ends.indexOf(i + 1)] }));
}
