// Reading prompts only. Learners consult the linked editions for the original texts.
const grammar =
	'https://isac.uchicago.edu/publications/thus-wrote-onchsheshonqy-introductory-grammar-demotic';
const farm = 'https://etcsl.orinst.ox.ac.uk/section5/c563.htm';
const rolls = 'https://papyri.info/current/1924';

export const ancient = {
	de_co: [
		{
			lang: 'Demotic Egyptian',
			label: 'Chicago · Johnson, Demotic grammar, lesson 1',
			url: grammar,
			read: 'Open the PDF at the alphabet. Pick two signs you could mix up.',
			write: 'Draw each sign from memory and add its transliteration.',
			check: 'Compare the strokes with the printed examples. Circle one difference.'
		},
		{
			lang: 'Sahidic Coptic',
			label: 'Coptic Dictionary Online · C2165',
			url: 'https://coptic-dictionary.org/entry/C2165',
			read: 'Find the noun for water in a Sahidic example. Count its letters.',
			write: 'Label a water jar from memory. Put the label next to the dictionary form.',
			check: 'Look carefully at the repeated middle letter. Revise any missed letters.'
		},
		{
			lang: 'Demotic Egyptian',
			label: 'Chicago · Johnson, Demotic grammar, lesson 2',
			url: grammar,
			read: 'In the PDF, find a noun with an article. Trace the boundary between them.',
			write: 'Make a two-column catalogue slip with the article on one side and noun on the other.',
			check: 'Rejoin them in source order. Use the grammar to check the number of the noun.'
		},
		{
			lang: 'Sahidic Coptic',
			label: 'Coptic Dictionary Online · C2166',
			url: 'https://coptic-dictionary.org/entry/C2166',
			read: 'Look for the word for water inside this longer form. What does the beginning add?',
			write: 'Write the short and long forms as a pair and gloss each in English.',
			check: 'Use the desert example to decide which form indicates an absence of water.'
		},
		{
			lang: 'Demotic Egyptian',
			label: 'Chicago · Johnson, Demotic grammar, lesson 7',
			url: grammar,
			read: 'Find a command in the imperative section of the PDF. Locate the action word.',
			write:
				'Reconstruct the command in transliteration. Add a plain English instruction for the clerk.',
			check:
				'Check the verb form and the intended action against the example. Mark uncertain signs.'
		},
		{
			lang: 'Sahidic Coptic',
			label: 'Coptic Dictionary Online · C3121',
			url: 'https://coptic-dictionary.org/entry/C3121',
			read: 'Find the noun meaning name in two Sahidic examples. Compare the words before it.',
			write: 'Make two short labels using the noun and its immediate context. Gloss each label.',
			check:
				'Mark where the noun starts in both examples. Keep a separate note of the historical form.'
		}
	],
	ak_su: [
		{
			lang: 'Old Babylonian Akkadian',
			label: 'eHammurabi · §239',
			url: 'https://ehammurabi.org/law/239',
			read: 'Find the boatman in the normalized line. Use the translation to locate his pay.',
			write: 'Make a wage slip with the occupation, quantity and time period.',
			check: 'Check the unit against the translation. Is the pay for a day or a year?'
		},
		{
			lang: 'Sumerian',
			label: 'Oxford ETCSL · The farmer’s instructions, line 1',
			url: farm,
			read: 'Read the opening line. Follow its number to the glossary and locate the family relationship.',
			write: 'Copy the word for the recipient and identify the speaker and listener in English.',
			check: 'Use the translation link to verify who is giving advice to whom.'
		},
		{
			lang: 'Old Babylonian Akkadian',
			label: 'eHammurabi · §276',
			url: 'https://ehammurabi.org/law/276',
			read: 'Find the rowing boat and the time period in this rental rule.',
			write: 'Write a rental tag using the normalized boat term and the fee. Preserve the unit.',
			check: 'Distinguish the duration from the amount of silver. Check your fraction.'
		},
		{
			lang: 'Sumerian',
			label: 'Oxford ETCSL · The farmer’s instructions, lines 2–7',
			url: farm,
			read: 'Find the repeated field term in lines 2, 4 and 6. Check its gloss.',
			write: 'Write the term from memory and add two irrigation instructions in English.',
			check:
				'Check both instructions against the translation. Which one warns against excess water?'
		},
		{
			lang: 'Old Babylonian Akkadian',
			label: 'eHammurabi · §277',
			url: 'https://ehammurabi.org/law/277',
			read: 'Find the vessel’s capacity, hire period and payment. Compare the two script renderings.',
			write: 'Prepare a three-part shipping record. Put each numeral beside its own measure.',
			check: 'Explain which number describes the boat and which sets its rental charge.'
		},
		{
			lang: 'Sumerian',
			label: 'Oxford ETCSL · The farmer’s instructions, lines 8–13',
			url: farm,
			read: 'Use the glosses to find a tool and its weight. Compare the actions before and after it.',
			write: 'Make a three-step field checklist in English with a Sumerian term beside each step.',
			check: 'Follow the translation link. Check the sequence and flag any doubtful readings.'
		}
	],
	at_ko: [
		{
			lang: 'Attic Greek',
			label: 'UT Austin · Thucydides, Book 1',
			url: 'https://lrc.la.utexas.edu/eieol/grkol/10',
			read: 'In Reading and Textual Analysis, compare the first verb with its dictionary form.',
			write: 'Write the two forms side by side. Mark the ending that changes.',
			check: 'Check person, number and tense against the grammatical note.'
		},
		{
			lang: 'Koine Greek',
			label: 'Papyri.info · P.Mich. 1 22, line 1',
			url: rolls,
			read: 'Find two names and a greeting at the start of the letter.',
			write: 'Rebuild the address in Greek. Label the sender and recipient below it.',
			check: 'Compare with the English translation. Which name is in the dative?'
		},
		{
			lang: 'Attic Greek',
			label: 'UT Austin · Xenophon, Anabasis',
			url: 'https://lrc.la.utexas.edu/eieol/grkol/60',
			read: 'Locate the opening movement verb and the phrase describing the destination.',
			write:
				'Make a route card with the Greek verb and destination phrase. Give a brief English gloss.',
			check:
				'Use the analysis to check how many people move and the case following the preposition.'
		},
		{
			lang: 'Koine Greek',
			label: 'Papyri.info · P.Mich. 1 22, lines 3–6',
			url: rolls,
			read: 'Find the requested goods and their quantity. Trace the request across the line breaks.',
			write: 'Write the quantity and goods in Greek on a dispatch label. Add the requester’s name.',
			check:
				'Check the quantity against the translation. Distinguish the writer from the person who placed the order.'
		},
		{
			lang: 'Attic Greek',
			label: 'UT Austin · Plato, Republic VI',
			url: 'https://lrc.la.utexas.edu/eieol/grkol/80',
			read: 'Find the negative particle and the connector in the opening of the annotated passage.',
			write:
				'Reconstruct the first clause and give a one-sentence English paraphrase that keeps its negative sense.',
			check: 'Compare your phrasing with the word notes. Mark the action or claim being denied.'
		},
		{
			lang: 'Koine Greek',
			label: 'Papyri.info · P.Mich. 1 22, recto and verso',
			url: rolls,
			read: 'Read the delivery instructions on the front and compare the short note on the back.',
			write:
				'Draft a Greek docket using the sender and goods. Add an English handover note naming the carrier.',
			check:
				'Use the translation to distinguish the addressee from the carrier. Which details disappeared on the back?'
		}
	],
	ic_on: [
		{
			lang: 'Modern Icelandic',
			label: 'City of Reykjavík · Hafnarhús',
			url: 'https://reykjavik.is/hafnarhus',
			read: 'Read Opnunartími. Find the weekday with a later closing time.',
			write:
				'Invite a friend in Icelandic. Include a weekday, meeting time and the museum address.',
			check: 'Check your proposed time against that weekday’s hours and any holiday exceptions.'
		},
		{
			lang: 'Old Norse',
			label: 'UT Austin · Ari Þorgilsson, settlement of Iceland',
			url: 'https://lrc.la.utexas.edu/eieol/norol/10',
			read: 'Find the book title and the first verb in the annotated text.',
			write: 'Write the two forms from memory. Under the verb, indicate who is speaking.',
			check: 'Check the verb’s person and tense. Preserve the vowel marks in the title.'
		},
		{
			lang: 'Modern Icelandic',
			label: 'City of Reykjavík · Ljósmyndasafn Reykjavíkur',
			url: 'https://reykjavik.is/ljosmyndasafn-reykjavikur',
			read: 'Read the sections on hours and groups. Plan a visit for twelve friends.',
			write:
				'Draft a short Icelandic booking request. Ask whether the group can come on Saturday and suggest a time.',
			check: 'Mention your group size, ask for confirmation and check weekend hours.'
		},
		{
			lang: 'Old Norse',
			label: 'UT Austin · Njáls saga',
			url: 'https://lrc.la.utexas.edu/eieol/norol/40',
			read: 'In the annotated reading, identify a building and the name of the person it belongs to.',
			write:
				'Label the building in Old Norse. Underneath, add the owner’s name in dictionary form.',
			check: 'Compare the possessive ending with the dictionary ending in the gloss.'
		},
		{
			lang: 'Modern Icelandic',
			label: 'Veitingageirinn · Íslenskar pönnukökur',
			url: 'https://veitingageirinn.is/islenskar-ponnukokur/',
			read: 'Find the egg quantity, the mixing steps and the point where the pan is heated.',
			write:
				'Write three Icelandic directions for a friend making pancakes. Finish with a serving suggestion.',
			check:
				'Check the sequence, quantity and command forms. Can your friend tell what goes into the bowl first?'
		},
		{
			lang: 'Old Norse',
			label: 'UT Austin · Egils saga',
			url: 'https://lrc.la.utexas.edu/eieol/norol/50',
			read: 'Locate the first speech verb and the person speaking. Follow the exchange to the next turn.',
			write:
				'Create a two-line speaker log with each name and reporting verb. Paraphrase the exchange in English.',
			check:
				'Use the annotations to check who spoke first and whether each reporting verb is present or past.'
		}
	]
};
