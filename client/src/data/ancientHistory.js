// Ancient Indian history (Harappa to c. 750 CE) for SSC / state PSC / railway
// style exams. Feeds the Study screen and src/lib/ancientQuestions.js.
//
// Conventions:
// - MCQS: `options[0]` is always the correct answer (options are shuffled).
// - Table rows become generated questions; ruler notes must not give away the
//   dynasty (so rulers whose names contain it are left to the MCQs).

export const TOPICS = [
  {
    id: "harappa",
    emoji: "🏺",
    title: "Indus Valley (Harappan) Civilisation",
    short: "Indus Valley",
    period: "c. 2600 – 1900 BCE",
    summary:
      "A Bronze Age urban civilisation of planned cities, drainage, standard weights and an undeciphered script, spread over present-day Pakistan and north-west India.",
    points: [
      "Harappa (on the Ravi) was excavated first, by Daya Ram Sahni in 1921; Mohenjo-daro (on the Indus) by R.D. Banerji in 1922. John Marshall was then Director-General of the ASI.",
      "It was a Bronze Age civilisation: copper, bronze, gold and silver were known, but not iron.",
      "Cities were laid out in a grid with a raised citadel and a lower town, burnt-brick houses and covered drains.",
      "Mohenjo-daro: Great Bath, Great Granary, Pashupati seal, bronze 'dancing girl' and the bearded 'priest-king' statue.",
      "Lothal (Gujarat, on the Bhogava) had a dockyard; Kalibangan (Rajasthan) shows a ploughed field and fire altars; Dholavira (Gujarat) had water reservoirs and a large signboard.",
      "Chanhudaro was a bead-making centre and the only city without a citadel; Banawali gave a toy plough; Rakhigarhi (Haryana) is the largest Harappan site in India.",
      "The script is pictographic, written right to left, and still undeciphered.",
      "Trade reached Mesopotamia, where the Indus region is called 'Meluhha'.",
      "Dholavira became a UNESCO World Heritage Site in 2021.",
    ],
    timeline: [
      { year: "c. 2600 BCE", event: "Mature Harappan phase begins" },
      { year: "1921", event: "Daya Ram Sahni excavates Harappa" },
      { year: "1922", event: "R.D. Banerji excavates Mohenjo-daro" },
      { year: "1955", event: "Excavation of Lothal begins (S.R. Rao)" },
      { year: "c. 1900 BCE", event: "Decline of the cities begins" },
      { year: "2021", event: "Dholavira inscribed as a UNESCO World Heritage Site" },
    ],
  },
  {
    id: "vedic",
    emoji: "🔥",
    title: "Vedic Age",
    short: "Vedic Age",
    period: "c. 1500 – 600 BCE",
    summary:
      "The Rigvedic (early) and Later Vedic periods: the four Vedas, tribal assemblies, the spread from the Punjab to the Ganga plains and the rise of iron and kingdoms.",
    points: [
      "The four Vedas: Rigveda (hymns, oldest), Samaveda (chants — origin of Indian music), Yajurveda (sacrificial formulas) and Atharvaveda (charms, spells and medicine).",
      "The Rigveda has 10 mandalas and 1,028 hymns. The Gayatri Mantra (to Savitri) is in the 3rd mandala; the Purusha Sukta in the 10th mandala first mentions the four varnas.",
      "Indra was the most important Rigvedic god, followed by Agni and Varuna.",
      "The Battle of Ten Kings (Dasarajna) was fought on the Parushni (Ravi); Sudas of the Bharata clan won.",
      "Sabha, Samiti and Vidatha were tribal assemblies; the king was called rajan and the tribe jana.",
      "The Saraswati is called 'Naditama' (best of rivers) in the Rigveda.",
      "In the Later Vedic period iron (krishna ayas, 'black metal') came into use and the centre moved to the Ganga–Yamuna doab.",
      "The Upanishads (Vedanta) discuss the soul (atman) and the absolute (brahman); 'Satyameva Jayate' comes from the Mundaka Upanishad.",
    ],
    timeline: [
      { year: "c. 1500 BCE", event: "Early Vedic period; Rigveda composed" },
      { year: "c. 1000 BCE", event: "Later Vedic period; iron in use" },
      { year: "c. 800 BCE", event: "Painted Grey Ware culture in the Ganga plains" },
      { year: "c. 600 BCE", event: "Rise of the Mahajanapadas" },
    ],
  },
  {
    id: "religions",
    emoji: "☸️",
    title: "Buddhism & Jainism",
    short: "Buddhism & Jainism",
    period: "6th century BCE onwards",
    summary:
      "Gautama Buddha and Vardhamana Mahavira taught paths to liberation outside Vedic ritual; their councils, sects and texts are exam favourites.",
    points: [
      "Buddha (Siddhartha, of the Shakya clan) was born at Lumbini, attained enlightenment at Bodh Gaya, gave his first sermon at Sarnath (Dharmachakra Pravartana) and died at Kushinagar (Mahaparinirvana).",
      "Buddhism teaches the Four Noble Truths and the Eightfold Path; its three jewels are the Buddha, Dhamma and Sangha.",
      "The Tripitaka (Sutta, Vinaya and Abhidhamma Pitaka) is in Pali.",
      "Buddhist councils: Rajagriha (Ajatashatru), Vaishali (Kalashoka), Pataliputra (Ashoka) and Kashmir (Kanishka) — the fourth split Buddhism into Hinayana and Mahayana.",
      "Mahavira, the 24th Tirthankara, was born at Kundagrama near Vaishali, attained kaivalya on the banks of the Rijupalika and died at Pawapuri. Rishabhanatha was the first and Parshvanatha the 23rd Tirthankara.",
      "Jain Triratna: right faith, right knowledge and right conduct. Mahavira added brahmacharya to Parshvanatha's four vows.",
      "Jainism split into Digambaras (led by Bhadrabahu, who went south) and Shvetambaras (led by Sthulabhadra).",
      "Jain councils: Pataliputra (Sthulabhadra) and Vallabhi (Devardhi Kshamasramana), where the Agamas were written down in Ardhamagadhi Prakrit.",
    ],
    timeline: [
      { year: "c. 563 BCE", event: "Birth of the Buddha (traditional date)" },
      { year: "c. 540 BCE", event: "Birth of Mahavira (traditional date)" },
      { year: "c. 483 BCE", event: "Mahaparinirvana of the Buddha; First Buddhist Council" },
      { year: "c. 250 BCE", event: "Third Buddhist Council at Pataliputra" },
      { year: "1st century CE", event: "Fourth Buddhist Council in Kashmir" },
    ],
  },
  {
    id: "mauryan",
    emoji: "🦁",
    title: "Mahajanapadas & the Mauryan Empire",
    short: "Mauryas",
    period: "c. 600 – 185 BCE",
    summary:
      "Sixteen Mahajanapadas gave way to Magadha's rise under the Haryankas, Shishunagas and Nandas, and then to India's first great empire under the Mauryas.",
    points: [
      "The Anguttara Nikaya lists 16 Mahajanapadas; Magadha, Kosala, Vatsa and Avanti were the most powerful.",
      "Magadha's capital moved from Rajagriha (Girivraja) to Pataliputra, founded by Udayin at the meeting of the Ganga and Son.",
      "Mahapadma Nanda founded the Nanda dynasty; Dhana Nanda was overthrown by Chandragupta Maurya with Chanakya's help (c. 321 BCE).",
      "Alexander invaded in 326 BCE and defeated Porus at the Battle of the Hydaspes (Jhelum).",
      "Megasthenes, ambassador of Seleucus Nicator, wrote Indica about Chandragupta's court. Chandragupta later became a Jain and died at Shravanabelagola.",
      "Kautilya's Arthashastra is a treatise on statecraft and administration.",
      "Ashoka fought the Kalinga war (c. 261 BCE), described in Major Rock Edict XIII, and then spread dhamma. James Prinsep deciphered his Brahmi inscriptions in 1837.",
      "Ashoka calls himself 'Devanampiya Piyadasi'; he is named 'Ashoka' in the Maski edict. The Sarnath Lion Capital is India's National Emblem.",
    ],
    timeline: [
      { year: "c. 544 BCE", event: "Bimbisara becomes king of Magadha" },
      { year: "326 BCE", event: "Alexander defeats Porus at the Hydaspes" },
      { year: "c. 321 BCE", event: "Chandragupta Maurya founds the Mauryan empire" },
      { year: "c. 268 BCE", event: "Ashoka becomes emperor" },
      { year: "c. 261 BCE", event: "Kalinga war" },
      { year: "c. 185 BCE", event: "Pushyamitra Shunga kills Brihadratha, the last Maurya" },
    ],
  },
  {
    id: "postmauryan",
    emoji: "🪙",
    title: "Post-Mauryan Age & Sangam Period",
    short: "Post-Mauryan & Sangam",
    period: "c. 200 BCE – 300 CE",
    summary:
      "Shungas, Satavahanas, Indo-Greeks, Shakas and Kushans in the north and Deccan; Cheras, Cholas and Pandyas in the Tamil Sangam age.",
    points: [
      "Pushyamitra Shunga founded the Shunga dynasty; Patanjali (Mahabhashya) lived in this period.",
      "Kharavela of Kalinga is known from the Hathigumpha inscription near Bhubaneswar.",
      "Satavahanas ruled the Deccan from Pratishthana (Paithan), issued lead coins and made land grants to Brahmins and Buddhists.",
      "Indo-Greek king Menander (Milinda) discussed Buddhism with Nagasena in the Milindapanho.",
      "Rudradaman I's Junagadh inscription is the first long inscription in Sanskrit.",
      "Kanishka (Kushan), with his capital at Purushapura (Peshawar), held the Fourth Buddhist Council and is linked to the Saka era of 78 CE. Ashvaghosha and Charaka were at his court.",
      "Gandhara art blended Indian and Greek styles; Mathura art used spotted red sandstone and was indigenous.",
      "Sangam assemblies were patronised by the Pandyas at Madurai. Muziris was the Chera port; Arikamedu (Puducherry) traded with Rome.",
    ],
    timeline: [
      { year: "c. 185 BCE", event: "Shunga dynasty founded" },
      { year: "c. 150 BCE", event: "Menander rules from Sakala" },
      { year: "1st century BCE", event: "Kharavela's Hathigumpha inscription" },
      { year: "78 CE", event: "Saka era begins" },
      { year: "150 CE", event: "Rudradaman I's Junagadh inscription" },
    ],
  },
  {
    id: "gupta",
    emoji: "🌕",
    title: "The Gupta Age",
    short: "Gupta Age",
    period: "c. 320 – 550 CE",
    summary:
      "Often called the 'Golden Age': imperial expansion, Sanskrit literature, science, temples and gold coinage.",
    points: [
      "Sri Gupta founded the dynasty; Chandragupta I began the Gupta era (319–320 CE).",
      "Samudragupta's conquests are recorded in the Prayag Prashasti (Allahabad pillar) by Harishena; V.A. Smith called him the 'Napoleon of India'. His coins show him playing the veena.",
      "Chandragupta II (Vikramaditya) defeated the Shakas; Fa-Hien visited in his reign, and the Navaratnas, including Kalidasa, adorned his court. The Mehrauli iron pillar is linked to him.",
      "Kumaragupta I founded Nalanda; Skandagupta repelled the Hunas.",
      "Aryabhata (Aryabhatiya) said the earth rotates on its axis; Varahamihira wrote the Brihat Samhita and Panchasiddhantika.",
      "Literature: Kalidasa (Abhijnanashakuntalam, Meghaduta), Shudraka (Mrichchhakatika), Vishakhadatta (Mudrarakshasa), Amarasimha (Amarakosha), Vishnu Sharma (Panchatantra).",
      "The Guptas issued the largest number of gold coins (dinara). The Dashavatara temple at Deogarh is an early Gupta temple.",
    ],
    timeline: [
      { year: "319–320 CE", event: "Chandragupta I begins the Gupta era" },
      { year: "c. 335 CE", event: "Samudragupta becomes king" },
      { year: "c. 380 CE", event: "Chandragupta II becomes king" },
      { year: "c. 405–411 CE", event: "Fa-Hien in India" },
      { year: "c. 455 CE", event: "Skandagupta repels the Hunas" },
      { year: "c. 550 CE", event: "Decline of the Gupta empire" },
    ],
  },
  {
    id: "postgupta",
    emoji: "🛕",
    title: "Harsha & the Early South",
    short: "Harsha & the South",
    period: "c. 550 – 750 CE",
    summary:
      "Harshavardhana in the north; the Chalukyas of Badami and the Pallavas of Kanchi in the south, with the first great stone temples.",
    points: [
      "Harsha (606–647) moved his capital from Thanesar to Kannauj; Banabhatta wrote his biography, Harshacharita.",
      "Hiuen Tsang (Xuanzang) visited during Harsha's reign; Harsha held an assembly at Kannauj (643) in his honour and a great assembly every five years at Prayag.",
      "Harsha himself wrote three Sanskrit plays: Nagananda, Ratnavali and Priyadarshika.",
      "Pulakeshin II of the Badami Chalukyas stopped Harsha on the Narmada; his Aihole inscription was composed by Ravikirti.",
      "Pallava capital: Kanchipuram. Mahendravarman I wrote Mattavilasa Prahasana; Narasimhavarman I (Mamalla) captured Vatapi ('Vatapikonda') and built the rathas at Mahabalipuram.",
      "The Shore Temple at Mahabalipuram and the Kailasanatha temple at Kanchi were built by Narasimhavarman II (Rajasimha).",
      "The Virupaksha temple at Pattadakal was built by Queen Lokamahadevi of the Chalukyas.",
    ],
    timeline: [
      { year: "606", event: "Harsha becomes king" },
      { year: "Before 634", event: "Pulakeshin II stops Harsha on the Narmada (recorded at Aihole)" },
      { year: "634", event: "Aihole inscription" },
      { year: "c. 642", event: "Narasimhavarman I captures Vatapi" },
      { year: "643", event: "Harsha's assembly at Kannauj" },
      { year: "647", event: "Death of Harsha" },
    ],
  },
];

export const TOPIC_IDS = TOPICS.map((t) => t.id);

// ───────────────────────── exam-style MCQs ─────────────────────────
// options[0] is the correct answer.

export const MCQS = [
  // harappa
  { topic: "harappa", q: "Who first excavated Harappa in 1921?", options: ["Daya Ram Sahni", "R.D. Banerji", "John Marshall", "Mortimer Wheeler"], explain: "Daya Ram Sahni excavated Harappa in 1921; R.D. Banerji found Mohenjo-daro in 1922." },
  { topic: "harappa", q: "Mohenjo-daro was discovered in 1922 by —", options: ["R.D. Banerji", "Daya Ram Sahni", "S.R. Rao", "B.B. Lal"], explain: "R.D. Banerji discovered Mohenjo-daro in Sindh." },
  { topic: "harappa", q: "The Great Bath was found at —", options: ["Mohenjo-daro", "Harappa", "Lothal", "Kalibangan"], explain: "The Great Bath is the best-known structure at Mohenjo-daro." },
  { topic: "harappa", q: "Which Harappan site had a dockyard?", options: ["Lothal", "Dholavira", "Banawali", "Ropar"], explain: "Lothal in Gujarat had a brick dockyard linked to the Bhogava river." },
  { topic: "harappa", q: "Evidence of a ploughed field has been found at —", options: ["Kalibangan", "Mohenjo-daro", "Chanhudaro", "Surkotada"], explain: "Kalibangan in Rajasthan shows furrows of a ploughed field and fire altars." },
  { topic: "harappa", q: "Which metal was NOT known to the Harappans?", options: ["Iron", "Copper", "Bronze", "Gold"], explain: "The Harappan civilisation was a Bronze Age culture; iron came much later." },
  { topic: "harappa", q: "The bronze 'dancing girl' was found at —", options: ["Mohenjo-daro", "Harappa", "Lothal", "Rakhigarhi"], explain: "The bronze dancing girl figurine comes from Mohenjo-daro." },
  { topic: "harappa", q: "Which statement about the Harappan script is correct?", options: ["It is pictographic and still undeciphered", "It was deciphered by James Prinsep", "It is an early form of Brahmi", "It was written left to right in Greek letters"], explain: "The Indus script is pictographic, written right to left, and has not been deciphered." },
  { topic: "harappa", q: "Harappa is located on the banks of which river?", options: ["Ravi", "Indus", "Sutlej", "Ghaggar"], explain: "Harappa is on the Ravi; Mohenjo-daro is on the Indus." },
  { topic: "harappa", q: "Lothal is situated on which river?", options: ["Bhogava", "Sabarmati", "Mahi", "Narmada"], explain: "Lothal lies on the Bhogava, a tributary of the Sabarmati." },
  { topic: "harappa", q: "Which is the largest Harappan site in India?", options: ["Rakhigarhi", "Lothal", "Kalibangan", "Banawali"], explain: "Rakhigarhi in Haryana is the largest Harappan site in India." },
  { topic: "harappa", q: "Dholavira was declared a UNESCO World Heritage Site in —", options: ["2021", "2014", "2019", "2023"], explain: "Dholavira (Gujarat) was inscribed in 2021." },
  { topic: "harappa", q: "In Mesopotamian records, the Indus region is called —", options: ["Meluhha", "Dilmun", "Magan", "Sumer"], explain: "Meluhha refers to the Indus region; Dilmun (Bahrain) and Magan (Oman) were trading stations." },

  // vedic
  { topic: "vedic", q: "Which is the oldest of the four Vedas?", options: ["Rigveda", "Samaveda", "Yajurveda", "Atharvaveda"], explain: "The Rigveda is the oldest Veda." },
  { topic: "vedic", q: "How many mandalas does the Rigveda have?", options: ["10", "8", "12", "18"], explain: "The Rigveda has 10 mandalas and 1,028 hymns." },
  { topic: "vedic", q: "The Gayatri Mantra is found in the —", options: ["Rigveda", "Samaveda", "Yajurveda", "Atharvaveda"], explain: "It is in the 3rd mandala of the Rigveda, addressed to Savitri." },
  { topic: "vedic", q: "Which Veda contains charms and spells?", options: ["Atharvaveda", "Rigveda", "Samaveda", "Yajurveda"], explain: "The Atharvaveda contains magic formulas, charms and remedies." },
  { topic: "vedic", q: "Indian classical music traces its origin to the —", options: ["Samaveda", "Rigveda", "Yajurveda", "Atharvaveda"], explain: "The Samaveda is a collection of chants (saman)." },
  { topic: "vedic", q: "'Satyameva Jayate' is taken from the —", options: ["Mundaka Upanishad", "Katha Upanishad", "Rigveda", "Bhagavad Gita"], explain: "India's national motto comes from the Mundaka Upanishad." },
  { topic: "vedic", q: "The Battle of Ten Kings (Dasarajna) was fought on the banks of the —", options: ["Parushni (Ravi)", "Saraswati", "Vipas (Beas)", "Sindhu (Indus)"], explain: "Sudas of the Bharata clan won on the Parushni." },
  { topic: "vedic", q: "Which god has the largest number of hymns in the Rigveda?", options: ["Indra", "Agni", "Varuna", "Soma"], explain: "About 250 hymns are addressed to Indra, followed by Agni (about 200)." },
  { topic: "vedic", q: "The four varnas are first mentioned in the —", options: ["Purusha Sukta of the Rigveda", "Manusmriti", "Atharvaveda", "Chandogya Upanishad"], explain: "The Purusha Sukta is in the 10th mandala of the Rigveda." },
  { topic: "vedic", q: "Which river is called 'Naditama' (best of rivers) in the Rigveda?", options: ["Saraswati", "Sindhu", "Ganga", "Yamuna"], explain: "The Saraswati is praised as Naditama." },
  { topic: "vedic", q: "In the Later Vedic period, 'krishna ayas' referred to —", options: ["Iron", "Copper", "Bronze", "Silver"], explain: "Krishna ayas ('black metal') is iron; copper was 'lohita ayas'." },
  { topic: "vedic", q: "Sabha and Samiti in the Vedic age were —", options: ["Popular assemblies", "Tax officials", "Sacrificial rituals", "Units of land"], explain: "Sabha and Samiti were tribal assemblies that checked the king's power." },
  { topic: "vedic", q: "The Upanishads are also known as —", options: ["Vedanta", "Vedanga", "Aranyaka", "Smriti"], explain: "They come at the end of the Vedic texts, hence Vedanta." },

  // religions
  { topic: "religions", q: "Where was Gautama Buddha born?", options: ["Lumbini", "Kapilavastu", "Bodh Gaya", "Kushinagar"], explain: "He was born at Lumbini (in present-day Nepal), near Kapilavastu." },
  { topic: "religions", q: "Buddha delivered his first sermon at —", options: ["Sarnath", "Bodh Gaya", "Rajagriha", "Shravasti"], explain: "The first sermon at Sarnath is called Dharmachakra Pravartana." },
  { topic: "religions", q: "Where did the Buddha attain Mahaparinirvana?", options: ["Kushinagar", "Sarnath", "Vaishali", "Lumbini"], explain: "He died at Kushinagar." },
  { topic: "religions", q: "The Buddhist Tripitaka is written in —", options: ["Pali", "Sanskrit", "Ardhamagadhi", "Prakrit (Kharosthi script)"], explain: "The Tripitaka is in Pali." },
  { topic: "religions", q: "Mahavira was the — Tirthankara of Jainism.", options: ["24th", "1st", "23rd", "22nd"], explain: "Mahavira was the 24th and last Tirthankara." },
  { topic: "religions", q: "Who was the first Tirthankara of Jainism?", options: ["Rishabhanatha", "Parshvanatha", "Neminatha", "Mahavira"], explain: "Rishabhanatha (Adinatha) was the first; Parshvanatha the 23rd." },
  { topic: "religions", q: "Mahavira died (attained nirvana) at —", options: ["Pawapuri", "Kundagrama", "Shravanabelagola", "Rajagriha"], explain: "Pawapuri in Bihar is where Mahavira died." },
  { topic: "religions", q: "Mahavira was born at —", options: ["Kundagrama", "Lumbini", "Pawapuri", "Pataliputra"], explain: "Kundagrama near Vaishali (Bihar)." },
  { topic: "religions", q: "'Triratna' in Jainism refers to —", options: ["Right faith, right knowledge and right conduct", "The Buddha, the Dhamma and the Sangha", "Truth, non-violence and non-stealing", "The three Jain councils"], explain: "Buddhism's three jewels are the Buddha, Dhamma and Sangha — a common distractor." },
  { topic: "religions", q: "The Digambara sect of Jainism is associated with —", options: ["Bhadrabahu", "Sthulabhadra", "Parshvanatha", "Devardhi Kshamasramana"], explain: "Bhadrabahu led the monks who went south; Sthulabhadra's followers became Shvetambaras." },
  { topic: "religions", q: "Buddhism split into Hinayana and Mahayana at the —", options: ["Fourth Buddhist Council", "First Buddhist Council", "Second Buddhist Council", "Third Buddhist Council"], explain: "The Fourth Council in Kashmir under Kanishka." },
  { topic: "religions", q: "The early Jain texts (Agamas) were compiled in —", options: ["Ardhamagadhi Prakrit", "Pali", "Classical Sanskrit", "Tamil"], explain: "They were written down at the Vallabhi council in Ardhamagadhi." },
  { topic: "religions", q: "Which Tirthankara's symbol is the lion?", options: ["Mahavira", "Rishabhanatha", "Parshvanatha", "Neminatha"], explain: "Mahavira — lion; Rishabhanatha — bull; Parshvanatha — snake; Neminatha — conch." },
  { topic: "religions", q: "The Buddha belonged to which clan?", options: ["Shakya", "Licchavi", "Jnatrika", "Malla"], explain: "Siddhartha was a Shakya prince; Mahavira belonged to the Jnatrika clan." },

  // mauryan
  { topic: "mauryan", q: "How many Mahajanapadas are listed in the Anguttara Nikaya?", options: ["16", "12", "18", "10"], explain: "The Buddhist text Anguttara Nikaya lists sixteen Mahajanapadas." },
  { topic: "mauryan", q: "Who founded the city of Pataliputra?", options: ["Udayin", "Bimbisara", "Ajatashatru", "Mahapadma Nanda"], explain: "Udayin built Pataliputra at the confluence of the Ganga and Son." },
  { topic: "mauryan", q: "Who founded the Nanda dynasty?", options: ["Mahapadma Nanda", "Dhana Nanda", "Kalashoka", "Shishunaga"], explain: "Mahapadma Nanda; Dhana Nanda was the last Nanda king." },
  { topic: "mauryan", q: "Alexander fought Porus at the Battle of the Hydaspes in —", options: ["326 BCE", "321 BCE", "305 BCE", "261 BCE"], explain: "The Hydaspes is the Jhelum." },
  { topic: "mauryan", q: "Who was the Greek ambassador at the court of Chandragupta Maurya?", options: ["Megasthenes", "Deimachus", "Seleucus Nicator", "Ptolemy"], explain: "Megasthenes was sent by Seleucus Nicator and wrote Indica. Deimachus came to Bindusara's court." },
  { topic: "mauryan", q: "Chandragupta Maurya spent his last days as a Jain monk at —", options: ["Shravanabelagola", "Pawapuri", "Mount Abu", "Pataliputra"], explain: "He went south with Bhadrabahu to Shravanabelagola (Karnataka)." },
  { topic: "mauryan", q: "Which Mauryan ruler was called 'Amitraghata' (slayer of foes)?", options: ["Bindusara", "Ashoka", "Chandragupta Maurya", "Brihadratha"], explain: "Greek writers call Bindusara 'Amitrochates'." },
  { topic: "mauryan", q: "Ashoka's Kalinga war was fought in about —", options: ["261 BCE", "273 BCE", "232 BCE", "305 BCE"], explain: "The war is described in Major Rock Edict XIII." },
  { topic: "mauryan", q: "Who deciphered Ashoka's Brahmi inscriptions?", options: ["James Prinsep", "Alexander Cunningham", "William Jones", "John Marshall"], explain: "James Prinsep deciphered Brahmi in 1837." },
  { topic: "mauryan", q: "India's National Emblem is adapted from —", options: ["The Lion Capital of Sarnath", "The Rampurva bull capital", "The Sanchi stupa gateway", "The Lauriya Nandangarh pillar"], explain: "The Ashokan Lion Capital at Sarnath." },
  { topic: "mauryan", q: "Which Major Rock Edict describes the Kalinga war?", options: ["Rock Edict XIII", "Rock Edict I", "Rock Edict XII", "Rock Edict II"], explain: "Rock Edict XIII records Ashoka's remorse after Kalinga." },
  { topic: "mauryan", q: "Ashoka is mentioned by name in which inscription?", options: ["Maski", "Girnar", "Dhauli", "Kalsi"], explain: "Elsewhere he is 'Devanampiya Piyadasi'; Maski names him Ashoka." },
  { topic: "mauryan", q: "Most of Ashoka's inscriptions are written in which script?", options: ["Brahmi", "Kharosthi", "Greek", "Aramaic"], explain: "Brahmi; the north-western edicts use Kharosthi, and some are in Greek and Aramaic." },
  { topic: "mauryan", q: "The original capital of Magadha was —", options: ["Rajagriha", "Pataliputra", "Vaishali", "Champa"], explain: "Rajagriha (Girivraja); later Pataliputra." },

  // postmauryan
  { topic: "postmauryan", q: "Who killed the last Mauryan ruler Brihadratha?", options: ["Pushyamitra Shunga", "Vasudeva Kanva", "Kharavela", "Simuka"], explain: "His commander Pushyamitra founded the Shunga dynasty." },
  { topic: "postmauryan", q: "The Hathigumpha inscription belongs to —", options: ["Kharavela", "Ashoka", "Rudradaman I", "Gautamiputra Satakarni"], explain: "Kharavela of Kalinga, near Bhubaneswar (Udayagiri)." },
  { topic: "postmauryan", q: "The Saka era, used in India's national calendar, began in —", options: ["78 CE", "57 BCE", "320 CE", "606 CE"], explain: "78 CE, traditionally linked to Kanishka. Vikram Samvat began in 57 BCE." },
  { topic: "postmauryan", q: "The Gandhara school of art flourished under the —", options: ["Kushans", "Guptas", "Satavahanas", "Shungas"], explain: "Gandhara art combined Indian themes with Greek style." },
  { topic: "postmauryan", q: "Which school of art used spotted red sandstone?", options: ["Mathura", "Gandhara", "Amaravati", "Sarnath"], explain: "Mathura art was indigenous and used red sandstone." },
  { topic: "postmauryan", q: "The first long inscription in Sanskrit is the Junagadh inscription of —", options: ["Rudradaman I", "Samudragupta", "Kanishka", "Kharavela"], explain: "Rudradaman I (c. 150 CE) recorded the repair of the Sudarshana lake." },
  { topic: "postmauryan", q: "Which dynasty issued coins mostly of lead?", options: ["Satavahanas", "Kushans", "Indo-Greeks", "Guptas"], explain: "Satavahana coins were mostly lead and potin." },
  { topic: "postmauryan", q: "The Sangam assemblies were patronised by the —", options: ["Pandyas", "Cholas", "Cheras", "Pallavas"], explain: "The three Sangams were held under Pandya patronage, the last at Madurai." },
  { topic: "postmauryan", q: "The ancient port of Muziris belonged to the —", options: ["Cheras", "Cholas", "Pandyas", "Satavahanas"], explain: "Muziris on the Kerala coast was the main Chera port." },
  { topic: "postmauryan", q: "Ashvaghosha was the court poet of —", options: ["Kanishka", "Harsha", "Chandragupta II", "Menander"], explain: "Ashvaghosha wrote the Buddhacharita." },
  { topic: "postmauryan", q: "The Milindapanho is a dialogue between Menander and —", options: ["Nagasena", "Nagarjuna", "Ashvaghosha", "Vasumitra"], explain: "Indo-Greek king Menander (Milinda) and the monk Nagasena." },
  { topic: "postmauryan", q: "Kanishka's capital was —", options: ["Purushapura", "Mathura", "Taxila", "Sakala"], explain: "Purushapura is modern Peshawar." },
  { topic: "postmauryan", q: "Arikamedu, near Puducherry, was known for trade with —", options: ["Rome", "China", "Persia", "Egypt under the Pharaohs"], explain: "Roman pottery and coins have been found at Arikamedu." },

  // gupta
  { topic: "gupta", q: "Who started the Gupta era in 319–320 CE?", options: ["Chandragupta I", "Sri Gupta", "Samudragupta", "Chandragupta II"], explain: "Chandragupta I; Sri Gupta founded the family." },
  { topic: "gupta", q: "Who called Samudragupta the 'Napoleon of India'?", options: ["V.A. Smith", "R.C. Majumdar", "James Mill", "D.D. Kosambi"], explain: "Historian Vincent A. Smith." },
  { topic: "gupta", q: "The Prayag Prashasti (Allahabad Pillar inscription) was composed by —", options: ["Harishena", "Ravikirti", "Kalidasa", "Banabhatta"], explain: "Harishena, court poet of Samudragupta." },
  { topic: "gupta", q: "Which Gupta ruler took the title 'Vikramaditya'?", options: ["Chandragupta II", "Samudragupta", "Kumaragupta I", "Skandagupta"], explain: "Chandragupta II, after defeating the Western Kshatrapas (Shakas)." },
  { topic: "gupta", q: "The Chinese pilgrim Fa-Hien visited India during the reign of —", options: ["Chandragupta II", "Harsha", "Samudragupta", "Kumaragupta I"], explain: "Fa-Hien was in India c. 405–411 CE." },
  { topic: "gupta", q: "Nalanda University was founded by —", options: ["Kumaragupta I", "Harsha", "Dharmapala", "Chandragupta II"], explain: "Kumaragupta I founded Nalanda; Harsha and the Palas were later patrons." },
  { topic: "gupta", q: "Which Gupta ruler repelled the Huna invasions?", options: ["Skandagupta", "Kumaragupta I", "Budhagupta", "Chandragupta I"], explain: "Skandagupta's Bhitari inscription records his victory." },
  { topic: "gupta", q: "Who first stated that the earth rotates on its axis?", options: ["Aryabhata", "Varahamihira", "Brahmagupta", "Bhaskara I"], explain: "Aryabhata, in the Aryabhatiya." },
  { topic: "gupta", q: "The iron pillar at Mehrauli is associated with —", options: ["Chandragupta II", "Ashoka", "Samudragupta", "Skandagupta"], explain: "Its inscription refers to a king Chandra, identified with Chandragupta II." },
  { topic: "gupta", q: "Gupta gold coins were called —", options: ["Dinara", "Karshapana", "Nishka", "Tanka"], explain: "The Guptas issued the largest number of gold coins, called dinara." },
  { topic: "gupta", q: "The Dashavatara temple at Deogarh belongs to the —", options: ["Gupta period", "Mauryan period", "Pallava period", "Chola period"], explain: "One of the earliest Hindu stone temples with a shikhara." },
  { topic: "gupta", q: "Samudragupta is shown on some of his coins playing the —", options: ["Veena", "Flute", "Mridangam", "Sitar"], explain: "His lyrist-type coins show him playing the veena." },

  // postgupta
  { topic: "postgupta", q: "Harsha moved his capital from Thanesar to —", options: ["Kannauj", "Prayag", "Pataliputra", "Ujjain"], explain: "Kannauj became the imperial city of north India." },
  { topic: "postgupta", q: "Hiuen Tsang visited India during the reign of —", options: ["Harsha", "Chandragupta II", "Pulakeshin I", "Ashoka"], explain: "Xuanzang stayed in India from c. 630 to 645." },
  { topic: "postgupta", q: "Who defeated Harsha on the banks of the Narmada?", options: ["Pulakeshin II", "Narasimhavarman I", "Shashanka", "Mahendravarman I"], explain: "The Badami Chalukya king Pulakeshin II." },
  { topic: "postgupta", q: "The Aihole inscription was composed by —", options: ["Ravikirti", "Harishena", "Banabhatta", "Bharavi"], explain: "Ravikirti, court poet of Pulakeshin II (634 CE)." },
  { topic: "postgupta", q: "Harsha held a great religious assembly every five years at —", options: ["Prayag", "Kannauj", "Nalanda", "Varanasi"], explain: "The Prayag assembly where he gave away his wealth." },
  { topic: "postgupta", q: "The rathas (monolithic temples) at Mahabalipuram were built under —", options: ["Narasimhavarman I", "Narasimhavarman II", "Mahendravarman I", "Pulakeshin II"], explain: "Narasimhavarman I (Mamalla); Mahabalipuram is also called Mamallapuram." },
  { topic: "postgupta", q: "The Shore Temple at Mahabalipuram was built by —", options: ["Narasimhavarman II", "Narasimhavarman I", "Rajaraja I", "Mahendravarman I"], explain: "Narasimhavarman II (Rajasimha) also built the Kailasanatha temple at Kanchi." },
  { topic: "postgupta", q: "The capital of the Pallavas was —", options: ["Kanchipuram", "Madurai", "Vatapi", "Thanjavur"], explain: "Kanchipuram; Vatapi (Badami) was the Chalukya capital." },
  { topic: "postgupta", q: "Which Pallava king took the title 'Vatapikonda'?", options: ["Narasimhavarman I", "Mahendravarman I", "Nandivarman II", "Simhavishnu"], explain: "He captured Vatapi and killed Pulakeshin II (c. 642)." },
  { topic: "postgupta", q: "The Virupaksha temple at Pattadakal was built by —", options: ["Queen Lokamahadevi", "Pulakeshin II", "Krishna I", "Narasimhavarman II"], explain: "She built it to mark her husband Vikramaditya II's victory over the Pallavas." },
  { topic: "postgupta", q: "Banabhatta was the court poet of —", options: ["Harsha", "Pulakeshin II", "Chandragupta II", "Kanishka"], explain: "He wrote Harshacharita and Kadambari." },
  { topic: "postgupta", q: "Who killed Harsha's elder brother Rajyavardhana?", options: ["Shashanka", "Pulakeshin II", "Mihirakula", "Devagupta"], explain: "Shashanka, king of Gauda (Bengal)." },
];

// ───────────────────────── Harappan sites ─────────────────────────
// `location`: present-day region. `find`: what the site is best known for.

export const SITES = [
  { name: "Harappa", location: "Punjab (Pakistan)", find: "rows of granaries and the first excavation (1921)", topic: "harappa", note: "On the Ravi." },
  { name: "Mohenjo-daro", location: "Sindh (Pakistan)", find: "the Great Bath", topic: "harappa", note: "On the Indus; 'mound of the dead'." },
  { name: "Lothal", location: "Gujarat", find: "a dockyard", topic: "harappa", note: "On the Bhogava; excavated by S.R. Rao." },
  { name: "Dholavira", location: "Gujarat", find: "water reservoirs and a large signboard", topic: "harappa", note: "UNESCO World Heritage Site (2021)." },
  { name: "Kalibangan", location: "Rajasthan", find: "a ploughed field and fire altars", topic: "harappa", note: "On the Ghaggar; name means 'black bangles'." },
  { name: "Banawali", location: "Haryana", find: "a toy plough", topic: "harappa", note: "Excavated by R.S. Bisht." },
  { name: "Rakhigarhi", location: "Haryana", find: "being the largest Harappan site in India", topic: "harappa", note: "Largest site in India." },
  { name: "Chanhudaro", location: "Sindh (Pakistan)", find: "bead-making and having no citadel", topic: "harappa", note: "Excavated by N.G. Majumdar." },
  { name: "Ropar", location: "Punjab (India)", find: "a dog buried with a human", topic: "harappa", note: "On the Sutlej." },
  { name: "Surkotada", location: "Gujarat", find: "remains of a horse", topic: "harappa", note: "Excavated by J.P. Joshi." },
  { name: "Alamgirpur", location: "Uttar Pradesh", find: "being the easternmost site", topic: "harappa", note: "On the Hindon, near Meerut." },
  { name: "Sutkagendor", location: "Balochistan (Pakistan)", find: "being the westernmost site", topic: "harappa", note: "Near the Iran border." },
];

// ───────────────────────── Rigvedic rivers ─────────────────────────

export const RIVERS = [
  { ancient: "Vitasta", modern: "Jhelum", topic: "vedic" },
  { ancient: "Askini", modern: "Chenab", topic: "vedic" },
  { ancient: "Parushni", modern: "Ravi", topic: "vedic" },
  { ancient: "Vipas", modern: "Beas", topic: "vedic" },
  { ancient: "Sutudri", modern: "Sutlej", topic: "vedic" },
  { ancient: "Sindhu", modern: "Indus", topic: "vedic" },
  { ancient: "Kubha", modern: "Kabul", topic: "vedic" },
  { ancient: "Kramu", modern: "Kurram", topic: "vedic" },
  { ancient: "Gomati", modern: "Gomal", topic: "vedic" },
];

// ───────────────────────── religious councils ─────────────────────────

export const COUNCILS = [
  { name: "First Buddhist Council", place: "Rajagriha", year: "c. 483 BCE", patron: "Ajatashatru", president: "Mahakassapa", topic: "religions" },
  { name: "Second Buddhist Council", place: "Vaishali", year: "c. 383 BCE", patron: "Kalashoka", president: "Sabakami", topic: "religions" },
  { name: "Third Buddhist Council", place: "Pataliputra", year: "c. 250 BCE", patron: "Ashoka", president: "Moggaliputta Tissa", topic: "religions" },
  { name: "Fourth Buddhist Council", place: "Kundalvana (Kashmir)", year: "1st century CE", patron: "Kanishka", president: "Vasumitra", topic: "religions" },
  { name: "First Jain Council", place: "Pataliputra", year: "c. 300 BCE", patron: null, president: "Sthulabhadra", topic: "religions" },
  { name: "Second Jain Council", place: "Vallabhi", year: "5th century CE", patron: null, president: "Devardhi Kshamasramana", topic: "religions" },
];

// ───────────────────────── rulers → dynasty ─────────────────────────

export const RULERS = [
  { name: "Bimbisara", dynasty: "Haryanka", topic: "mauryan", note: "Magadhan king and contemporary of the Buddha; expanded through marriage alliances." },
  { name: "Ajatashatru", dynasty: "Haryanka", topic: "mauryan", note: "Patron of the First Buddhist Council at Rajagriha." },
  { name: "Udayin", dynasty: "Haryanka", topic: "mauryan", note: "Founded Pataliputra." },
  { name: "Kalashoka", dynasty: "Shishunaga", topic: "mauryan", note: "The Second Buddhist Council met at Vaishali in his reign." },
  { name: "Bindusara", dynasty: "Maurya", topic: "mauryan", note: "Called Amitraghata; father of Ashoka." },
  { name: "Ashoka", dynasty: "Maurya", topic: "mauryan", note: "Fought the Kalinga war and spread dhamma." },
  { name: "Dasharatha", dynasty: "Maurya", topic: "mauryan", note: "Ashoka's grandson; gave the Nagarjuni caves to the Ajivikas." },

  { name: "Agnimitra", dynasty: "Shunga", topic: "postmauryan", note: "Hero of Kalidasa's play Malavikagnimitram." },
  { name: "Kharavela", dynasty: "Mahameghavahana (Chedi)", topic: "postmauryan", note: "King of Kalinga known from the Hathigumpha inscription." },
  { name: "Simuka", dynasty: "Satavahana", topic: "postmauryan", note: "Founder of a Deccan dynasty ruling from Pratishthana." },
  { name: "Gautamiputra Satakarni", dynasty: "Satavahana", topic: "postmauryan", note: "Nashik inscription calls him the destroyer of the Shakas." },
  { name: "Kanishka", dynasty: "Kushan", topic: "postmauryan", note: "Fourth Buddhist Council; capital Purushapura." },
  { name: "Kujula Kadphises", dynasty: "Kushan", topic: "postmauryan", note: "First ruler to unite the Yuezhi tribes." },
  { name: "Rudradaman I", dynasty: "Western Kshatrapa (Shaka)", topic: "postmauryan", note: "Junagadh inscription; repaired the Sudarshana lake." },
  { name: "Menander", dynasty: "Indo-Greek", topic: "postmauryan", note: "Buddhist convert ruling from Sakala (Sialkot)." },
  { name: "Gondophares", dynasty: "Indo-Parthian", topic: "postmauryan", note: "St Thomas is said to have visited his court." },
  { name: "Karikala", dynasty: "Chola", topic: "postmauryan", note: "Sangam-age king who built the Kallanai (Grand Anicut) on the Kaveri." },
  { name: "Senguttuvan", dynasty: "Chera", topic: "postmauryan", note: "'Red' king who started the Pattini (Kannagi) cult." },
  { name: "Nedunjeliyan", dynasty: "Pandya", topic: "postmauryan", note: "Sangam-age victor of Talaiyalanganam." },

  { name: "Toramana", dynasty: "Huna", topic: "gupta", note: "Central Asian invader who conquered Malwa." },
  { name: "Mihirakula", dynasty: "Huna", topic: "gupta", note: "Persecuted Buddhists; defeated by Yashodharman." },
  { name: "Yashodharman", dynasty: "Aulikara", topic: "gupta", note: "Malwa king whose Mandsaur inscription claims victory over Mihirakula." },
  { name: "Pravarasena II", dynasty: "Vakataka", topic: "gupta", note: "Deccan king, grandson of Chandragupta II; wrote Setubandha in Prakrit." },

  { name: "Harsha", dynasty: "Pushyabhuti", topic: "postgupta", note: "Ruled from Kannauj; wrote Nagananda." },
  { name: "Prabhakaravardhana", dynasty: "Pushyabhuti", topic: "postgupta", note: "Ruler of Thanesar and father of Harsha." },
  { name: "Pulakeshin II", dynasty: "Chalukya (Badami)", topic: "postgupta", note: "Stopped Harsha at the Narmada." },
  { name: "Mahendravarman I", dynasty: "Pallava", topic: "postgupta", note: "Wrote Mattavilasa Prahasana; built rock-cut temples." },
  { name: "Narasimhavarman I", dynasty: "Pallava", topic: "postgupta", note: "Title Mamalla; captured Vatapi." },
  { name: "Shashanka", dynasty: "Gauda", topic: "postgupta", note: "King of Bengal and rival of Harsha." },
  { name: "Grahavarman", dynasty: "Maukhari", topic: "postgupta", note: "Ruler of Kannauj and husband of Harsha's sister Rajyashri." },
];

// ───────────────────────── books → author ─────────────────────────

export const BOOKS = [
  { title: "Kalpa Sutra", author: "Bhadrabahu", topic: "religions", note: "Biographies of the Jain Tirthankaras." },

  { title: "Arthashastra", author: "Kautilya", topic: "mauryan", note: "Treatise on statecraft." },
  { title: "Indica", author: "Megasthenes", topic: "mauryan", note: "Account of Mauryan India." },
  { title: "Ashtadhyayi", author: "Panini", topic: "mauryan", note: "Sanskrit grammar." },

  { title: "Mahabhashya", author: "Patanjali", topic: "postmauryan", note: "Commentary on Panini; Shunga period." },
  { title: "Buddhacharita", author: "Ashvaghosha", topic: "postmauryan", note: "Life of the Buddha in Sanskrit." },
  { title: "Charaka Samhita", author: "Charaka", topic: "postmauryan", note: "Ayurvedic medicine; Charaka was at Kanishka's court." },
  { title: "Tirukkural", author: "Thiruvalluvar", topic: "postmauryan", note: "The 'Tamil Veda'." },
  { title: "Tolkappiyam", author: "Tolkappiyar", topic: "postmauryan", note: "Earliest Tamil grammar." },
  { title: "Silappatikaram", author: "Ilango Adigal", topic: "postmauryan", note: "Tamil epic of Kannagi and Kovalan." },
  { title: "Manimekalai", author: "Sittalai Sattanar", topic: "postmauryan", note: "Tamil Buddhist epic, sequel to Silappatikaram." },

  { title: "Abhijnanashakuntalam", author: "Kalidasa", topic: "gupta", note: "Sanskrit play." },
  { title: "Mrichchhakatika", author: "Shudraka", topic: "gupta", note: "'The Little Clay Cart'." },
  { title: "Mudrarakshasa", author: "Vishakhadatta", topic: "gupta", note: "Play about Chanakya and Chandragupta Maurya." },
  { title: "Aryabhatiya", author: "Aryabhata", topic: "gupta", note: "Mathematics and astronomy." },
  { title: "Brihat Samhita", author: "Varahamihira", topic: "gupta", note: "Encyclopaedic work on astronomy and more." },
  { title: "Amarakosha", author: "Amarasimha", topic: "gupta", note: "Sanskrit thesaurus." },
  { title: "Panchatantra", author: "Vishnu Sharma", topic: "gupta", note: "Animal fables." },
  { title: "Fo-kuo-ki (Record of Buddhist Kingdoms)", author: "Fa-Hien", topic: "gupta", note: "Travels in Gupta India." },

  { title: "Harshacharita", author: "Banabhatta", topic: "postgupta", note: "Biography of Harsha." },
  { title: "Nagananda", author: "Harsha", topic: "postgupta", note: "Sanskrit play; Harsha also wrote Ratnavali and Priyadarshika." },
  { title: "Si-yu-ki", author: "Hiuen Tsang", topic: "postgupta", note: "Record of travels in Harsha's India." },
  { title: "Kiratarjuniya", author: "Bharavi", topic: "postgupta", note: "Sanskrit epic poem." },
  { title: "Mattavilasa Prahasana", author: "Mahendravarman I", topic: "postgupta", note: "Sanskrit farce by a Pallava king." },
];
