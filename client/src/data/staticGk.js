// Static GK for SSC / railway / banking style exams: facts that don't change
// from year to year. Feeds the Study screen and src/lib/staticGkQuestions.js.
//
// Conventions:
// - MCQS: `options[0]` is always the correct answer (options are shuffled).
// - Table rows become generated questions; answer values must be unambiguous
//   (no row whose answer could also be right for another row's question).

export const TOPICS = [
  {
    id: "parks",
    emoji: "🐅",
    title: "National Parks & Wildlife",
    short: "Parks & wildlife",
    period: "Conservation",
    summary:
      "Famous national parks and sanctuaries, the animals they protect, and India's main conservation projects and laws.",
    points: [
      "Jim Corbett (Uttarakhand), set up in 1936 as Hailey National Park, is India's first national park. Hemis (Ladakh) is the largest.",
      "Kaziranga (Assam): one-horned rhinoceros. Gir (Gujarat): the only home of the Asiatic lion.",
      "Keibul Lamjao (Manipur), on Loktak lake, is the world's only floating national park and home of the sangai deer.",
      "Sundarbans (West Bengal): the largest mangrove forest, with the Royal Bengal tiger.",
      "Kanha (Madhya Pradesh): barasingha; Dachigam (J&K): hangul; Eravikulam (Kerala): Nilgiri tahr; Desert National Park (Rajasthan): great Indian bustard.",
      "Wildlife (Protection) Act 1972; Project Tiger 1973; Project Elephant 1992.",
      "Madhya Pradesh had the most tigers in the 2022 tiger census. Gahirmatha (Odisha) is famous for the mass nesting of Olive Ridley turtles; the Chambal sanctuary protects gharials.",
    ],
    timeline: [
      { year: "1936", event: "Hailey (Jim Corbett) National Park — India's first" },
      { year: "1972", event: "Wildlife (Protection) Act" },
      { year: "1973", event: "Project Tiger launched" },
      { year: "1992", event: "Project Elephant launched" },
    ],
  },
  {
    id: "culture",
    emoji: "💃",
    title: "Dance, Music & Painting",
    short: "Dance & music",
    period: "Art & culture",
    summary:
      "The eight classical dances, folk dances by state, famous musicians and their instruments, and traditional painting styles.",
    points: [
      "The Sangeet Natak Akademi recognises 8 classical dances: Bharatanatyam (Tamil Nadu), Kathak (Uttar Pradesh), Kathakali and Mohiniyattam (Kerala), Kuchipudi (Andhra Pradesh), Odissi (Odisha), Manipuri (Manipur) and Sattriya (Assam, added in 2000).",
      "Bharata Muni's Natya Shastra is the ancient text on drama and dance.",
      "Folk dances: Bihu (Assam), Garba (Gujarat), Bhangra and Giddha (Punjab), Ghoomar and Kalbelia (Rajasthan), Lavani (Maharashtra), Yakshagana (Karnataka), Cheraw (Mizoram).",
      "Chhau, a masked dance, is performed in Jharkhand, Odisha and West Bengal.",
      "Carnatic music: Purandara Dasa is its father; the Trinity are Tyagaraja, Muthuswami Dikshitar and Syama Sastri. Dhrupad is the oldest surviving form of Hindustani vocal music.",
      "Instruments: Ravi Shankar (sitar), Bismillah Khan (shehnai), Zakir Hussain (tabla), Hariprasad Chaurasia (flute), Amjad Ali Khan (sarod), Shivkumar Sharma (santoor).",
      "Paintings: Madhubani (Bihar), Warli (Maharashtra), Pattachitra (Odisha), Kalamkari (Andhra Pradesh), Tanjore (Tamil Nadu), Phad (Rajasthan), Gond (Madhya Pradesh).",
    ],
    timeline: [
      { year: "1952", event: "Sangeet Natak Akademi set up" },
      { year: "2000", event: "Sattriya recognised as a classical dance" },
      { year: "1999", event: "Ravi Shankar awarded the Bharat Ratna" },
      { year: "2001", event: "Bismillah Khan awarded the Bharat Ratna" },
    ],
  },
  {
    id: "rivers",
    emoji: "🏞️",
    title: "Rivers, Dams & Lakes",
    short: "Rivers & dams",
    period: "Geography",
    summary:
      "India's major rivers and the cities on them, the big dams and the lakes that exams ask about.",
    points: [
      "The Ganga is India's longest river; it forms at Devprayag where the Bhagirathi and Alaknanda meet. The Godavari, the 'Dakshin Ganga', is the longest peninsular river.",
      "The Narmada and Tapi flow west into the Arabian Sea and form estuaries, not deltas.",
      "The Brahmaputra is called the Tsangpo in Tibet and the Jamuna in Bangladesh.",
      "Dams: Tehri (Bhagirathi) is the highest; Hirakud (Mahanadi) is the longest; Bhakra Nangal is on the Sutlej; Sardar Sarovar on the Narmada.",
      "Lakes: Wular (J&K) is the largest freshwater lake; Chilika (Odisha) the largest brackish-water lake; Loktak (Manipur) has floating phumdis.",
      "The Indus Waters Treaty with Pakistan was signed in 1960.",
    ],
    timeline: [
      { year: "1957", event: "Hirakud dam completed" },
      { year: "1960", event: "Indus Waters Treaty" },
      { year: "1963", event: "Bhakra dam dedicated to the nation" },
      { year: "2006", event: "Tehri dam commissioned" },
      { year: "2017", event: "Sardar Sarovar dam inaugurated" },
    ],
  },
  {
    id: "festivals",
    emoji: "🪔",
    title: "Festivals & Fairs",
    short: "Festivals",
    period: "Culture",
    summary: "Regional festivals and fairs, and the states they are celebrated in.",
    points: [
      "Harvest festivals: Onam (Kerala), Pongal (Tamil Nadu), Bihu (Assam), Baisakhi and Lohri (Punjab), Nuakhai (Odisha), Wangala (Meghalaya).",
      "Onam remembers the homecoming of King Mahabali. Pongal falls in the Tamil month of Thai.",
      "North-east: Hornbill (Nagaland), Chapchar Kut (Mizoram), Lai Haraoba (Manipur), Kharchi Puja (Tripura), Losoong (Sikkim), Mopin (Arunachal Pradesh).",
      "The Kumbh Mela rotates between Prayagraj, Haridwar, Ujjain and Nashik.",
      "Rath Yatra is held at Puri; the Pushkar fair (Rajasthan) is famous for camel trading; the Hemis festival (Ladakh) honours Guru Padmasambhava.",
      "Chhath (Bihar) worships the Sun god; Bathukamma and Bonalu are Telangana festivals.",
    ],
    timeline: [
      { year: "January", event: "Pongal, Lohri, Bhogali Bihu" },
      { year: "April", event: "Baisakhi, Rongali Bihu" },
      { year: "Aug–Sep", event: "Onam" },
      { year: "1–10 December", event: "Hornbill Festival, Nagaland" },
    ],
  },
  {
    id: "firsts",
    emoji: "🥇",
    title: "Firsts in India",
    short: "Firsts",
    period: "People & milestones",
    summary: "The first Indians — and first Indian women — to hold offices and reach milestones.",
    points: [
      "Rajendra Prasad was the first President, Jawaharlal Nehru the first Prime Minister, and C. Rajagopalachari the only Indian Governor-General.",
      "Women: Indira Gandhi (first woman PM and first woman Bharat Ratna), Pratibha Patil (first woman President), Sarojini Naidu (first woman Governor), Sucheta Kripalani (first woman CM), Fathima Beevi (first woman Supreme Court judge), Kiran Bedi (first woman IPS).",
      "Rabindranath Tagore was the first Indian Nobel laureate (1913); C.V. Raman won the Physics prize in 1930.",
      "Rakesh Sharma was the first Indian in space (1984); Bachendri Pal was the first Indian woman to climb Everest (1984).",
      "Abhinav Bindra won India's first individual Olympic gold (2008); Karnam Malleswari was the first Indian woman Olympic medallist (2000).",
      "Raja Harishchandra (1913) was the first Indian feature film; Alam Ara (1931) the first talkie.",
      "Aryabhata (1975) was India's first satellite; the first nuclear test was at Pokhran in 1974; Dakshin Gangotri was the first Antarctic station.",
    ],
    timeline: [
      { year: "1913", event: "Tagore's Nobel; Raja Harishchandra released" },
      { year: "1931", event: "Alam Ara, the first Indian talkie" },
      { year: "1975", event: "Aryabhata satellite launched" },
      { year: "1984", event: "Rakesh Sharma in space; Bachendri Pal on Everest" },
      { year: "2008", event: "Abhinav Bindra's Olympic gold" },
    ],
  },
  {
    id: "sports",
    emoji: "🏆",
    title: "Sports: Trophies & Terms",
    short: "Sports",
    period: "Sports GK",
    summary: "Which trophy belongs to which sport, sport-specific terms, team sizes and India's landmark wins.",
    points: [
      "Cricket: Ranji, Duleep, Irani, Deodhar and Vijay Hazare trophies. Football: Durand Cup, Santosh Trophy, Subroto Cup.",
      "Badminton: Thomas Cup (men), Uber Cup (women), Sudirman Cup (mixed). Table tennis: Swaythling Cup (men), Corbillon Cup (women). Tennis: Davis Cup. Golf: Ryder Cup.",
      "Hockey: Aga Khan Cup, Beighton Cup, Sultan Azlan Shah Cup. India won its first Olympic hockey gold in 1928 (Amsterdam).",
      "Team sizes: kabaddi 7, volleyball 6, basketball 5, polo 4, hockey and football 11.",
      "National Sports Day (29 August) marks the birthday of Major Dhyan Chand, the 'Wizard of hockey'.",
      "Wimbledon is played on grass and the French Open on clay. A cricket pitch is 22 yards long.",
      "Neeraj Chopra won javelin gold at the Tokyo Olympics (held 2021). Delhi hosted the 2010 Commonwealth Games.",
    ],
    timeline: [
      { year: "1928", event: "First Olympic hockey gold (Amsterdam)" },
      { year: "1983", event: "India wins the Cricket World Cup" },
      { year: "2010", event: "Commonwealth Games in Delhi" },
      { year: "2021", event: "Neeraj Chopra's Olympic javelin gold" },
    ],
  },
  {
    id: "symbols",
    emoji: "🌐",
    title: "National Symbols, Awards & Organisations",
    short: "Symbols & orgs",
    period: "General awareness",
    summary: "India's national symbols, major awards and their fields, and where international organisations are headquartered.",
    points: [
      "National symbols: tiger (animal), peacock (bird), lotus (flower), banyan (tree), mango (fruit), Ganges river dolphin (aquatic animal), elephant (heritage animal), Ganga (river).",
      "Jana Gana Mana (Tagore) takes 52 seconds and was first sung at the Calcutta Congress session of 1911. Vande Mataram is from Bankim Chandra Chattopadhyay's Anandamath.",
      "The national flag (ratio 3:2) was designed by Pingali Venkayya; the Ashoka Chakra has 24 spokes. The Saka calendar was adopted on 22 March 1957.",
      "Awards: Dadasaheb Phalke (cinema), Jnanpith (literature), Dronacharya (sports coaching), Pritzker (architecture), Abel and Fields (mathematics), Kalinga (popularising science).",
      "Headquarters: UN and UNICEF (New York), UNESCO (Paris), WHO, WTO and ILO (Geneva), FAO (Rome), IMF and World Bank (Washington, D.C.), ICJ (The Hague), SAARC (Kathmandu), ASEAN (Jakarta).",
    ],
    timeline: [
      { year: "1911", event: "Jana Gana Mana first sung" },
      { year: "1950", event: "National Anthem and Emblem adopted (24–26 January)" },
      { year: "1957", event: "Saka calendar adopted" },
      { year: "1972", event: "Tiger declared the national animal (replacing the lion)" },
    ],
  },
];

export const TOPIC_IDS = TOPICS.map((t) => t.id);

// ───────────────────────── exam-style MCQs ─────────────────────────
// options[0] is the correct answer.

export const MCQS = [
  // parks
  { topic: "parks", q: "Which was India's first national park?", options: ["Jim Corbett National Park", "Kaziranga National Park", "Gir National Park", "Kanha National Park"], explain: "Set up in 1936 as Hailey National Park, Uttarakhand." },
  { topic: "parks", q: "Project Tiger was launched in —", options: ["1973", "1972", "1980", "1992"], explain: "It began at Jim Corbett National Park." },
  { topic: "parks", q: "Which is the largest national park in India?", options: ["Hemis", "Jim Corbett", "Sundarbans", "Gir"], explain: "Hemis National Park in Ladakh." },
  { topic: "parks", q: "Which is the world's only floating national park?", options: ["Keibul Lamjao", "Sundarbans", "Loktak Wetland Reserve", "Kaziranga"], explain: "It floats on phumdis on Loktak lake, Manipur." },
  { topic: "parks", q: "The Wildlife (Protection) Act was passed in —", options: ["1972", "1980", "1986", "1991"], explain: "It created schedules of protected species." },
  { topic: "parks", q: "Project Elephant was launched in —", options: ["1992", "1973", "1985", "2002"], explain: "To protect elephants and their corridors." },
  { topic: "parks", q: "Which state had the most tigers in the 2022 tiger census?", options: ["Madhya Pradesh", "Karnataka", "Uttarakhand", "Maharashtra"], explain: "Madhya Pradesh (785), followed by Karnataka and Uttarakhand." },
  { topic: "parks", q: "The National Chambal Sanctuary is best known for protecting —", options: ["Gharials", "Tigers", "Great Indian bustards", "Asiatic lions"], explain: "It spans Rajasthan, Madhya Pradesh and Uttar Pradesh." },
  { topic: "parks", q: "Gahirmatha in Odisha is famous for —", options: ["Mass nesting of Olive Ridley turtles", "Asiatic lions", "Flamingo colonies", "Snow leopards"], explain: "Arribada (mass nesting) on the beach." },

  // culture
  { topic: "culture", q: "How many classical dances does the Sangeet Natak Akademi recognise?", options: ["8", "6", "9", "11"], explain: "The Ministry of Culture also lists Chhau, making 9." },
  { topic: "culture", q: "The Natya Shastra was written by —", options: ["Bharata Muni", "Kalidasa", "Panini", "Patanjali"], explain: "The ancient treatise on drama, dance and music." },
  { topic: "culture", q: "Who is NOT one of the Trinity of Carnatic music?", options: ["Purandara Dasa", "Tyagaraja", "Muthuswami Dikshitar", "Syama Sastri"], explain: "Purandara Dasa is called the father of Carnatic music." },
  { topic: "culture", q: "Who is called the father of Carnatic music?", options: ["Purandara Dasa", "Tyagaraja", "Annamacharya", "Swati Tirunal"], explain: "He devised the basic lessons still taught." },
  { topic: "culture", q: "Sattriya was recognised as a classical dance in —", options: ["2000", "1958", "1985", "2010"], explain: "It comes from the sattras (monasteries) of Assam." },
  { topic: "culture", q: "Which is the oldest surviving form of Hindustani vocal music?", options: ["Dhrupad", "Khayal", "Thumri", "Ghazal"], explain: "Dhrupad; Khayal became dominant later." },
  { topic: "culture", q: "Chhau dance is performed in —", options: ["Jharkhand, Odisha and West Bengal", "Kerala and Tamil Nadu", "Assam and Manipur", "Punjab and Haryana"], explain: "Seraikela, Mayurbhanj and Purulia styles." },

  // rivers
  { topic: "rivers", q: "Which is the longest river in India?", options: ["Ganga", "Godavari", "Brahmaputra", "Indus"], explain: "About 2,525 km." },
  { topic: "rivers", q: "Which river is called the 'Dakshin Ganga'?", options: ["Godavari", "Krishna", "Kaveri", "Mahanadi"], explain: "The longest peninsular river." },
  { topic: "rivers", q: "Which two rivers form estuaries instead of deltas?", options: ["Narmada and Tapi", "Krishna and Godavari", "Ganga and Brahmaputra", "Mahanadi and Kaveri"], explain: "They flow west through rift valleys into the Arabian Sea." },
  { topic: "rivers", q: "Which is India's largest freshwater lake?", options: ["Wular", "Dal", "Loktak", "Chilika"], explain: "Wular in Jammu and Kashmir; Chilika is brackish." },
  { topic: "rivers", q: "Which is India's largest brackish-water lake?", options: ["Chilika", "Pulicat", "Sambhar", "Vembanad"], explain: "Chilika in Odisha." },
  { topic: "rivers", q: "The Ganga is formed at Devprayag by the meeting of —", options: ["Bhagirathi and Alaknanda", "Alaknanda and Mandakini", "Bhagirathi and Yamuna", "Pindar and Alaknanda"], explain: "Below Devprayag the river is called the Ganga." },
  { topic: "rivers", q: "In Tibet, the Brahmaputra is called the —", options: ["Tsangpo", "Jamuna", "Dihang", "Siang"], explain: "It becomes the Siang/Dihang in Arunachal and the Jamuna in Bangladesh." },
  { topic: "rivers", q: "Which is the highest dam in India?", options: ["Tehri Dam", "Bhakra Dam", "Hirakud Dam", "Sardar Sarovar Dam"], explain: "Tehri, on the Bhagirathi in Uttarakhand." },
  { topic: "rivers", q: "Which is the longest dam in India?", options: ["Hirakud Dam", "Tehri Dam", "Bhakra Dam", "Nagarjuna Sagar Dam"], explain: "Hirakud on the Mahanadi, Odisha." },
  { topic: "rivers", q: "The Indus Waters Treaty with Pakistan was signed in —", options: ["1960", "1947", "1972", "1965"], explain: "Brokered by the World Bank." },
  { topic: "rivers", q: "Loktak lake is in —", options: ["Manipur", "Assam", "Meghalaya", "Mizoram"], explain: "Famous for its floating phumdis." },

  // festivals
  { topic: "festivals", q: "Which of these is NOT a Kumbh Mela site?", options: ["Varanasi", "Prayagraj", "Ujjain", "Nashik"], explain: "The four sites are Prayagraj, Haridwar, Ujjain and Nashik." },
  { topic: "festivals", q: "Onam celebrates the homecoming of King —", options: ["Mahabali", "Marthanda Varma", "Cheraman Perumal", "Rama"], explain: "Onam is Kerala's harvest festival." },
  { topic: "festivals", q: "Pongal is celebrated in the Tamil month of —", options: ["Thai", "Chithirai", "Aadi", "Margazhi"], explain: "Mid-January." },
  { topic: "festivals", q: "The famous Rath Yatra is held at —", options: ["Puri", "Konark", "Dwarka", "Mathura"], explain: "Of Lord Jagannath, Odisha." },
  { topic: "festivals", q: "The Hemis festival honours —", options: ["Guru Padmasambhava", "Gautama Buddha", "Milarepa", "Dalai Lama"], explain: "Held at Hemis monastery, Ladakh." },
  { topic: "festivals", q: "The Pushkar fair in Rajasthan is famous for —", options: ["Camel trading", "Boat races", "Kite flying", "Elephant processions"], explain: "Held in the month of Kartik." },
  { topic: "festivals", q: "Losar is the —", options: ["Tibetan New Year", "Sikh New Year", "Assamese harvest festival", "Bengali New Year"], explain: "Celebrated in Ladakh, Sikkim and Arunachal Pradesh." },
  { topic: "festivals", q: "Chhath Puja is dedicated to —", options: ["The Sun god", "Goddess Durga", "Lord Shiva", "Lord Ganesha"], explain: "Mainly celebrated in Bihar, Jharkhand and eastern Uttar Pradesh." },

  // firsts
  { topic: "firsts", q: "India's first satellite was —", options: ["Aryabhata", "Bhaskara", "Rohini", "INSAT-1A"], explain: "Launched in 1975 by a Soviet rocket." },
  { topic: "firsts", q: "Who was the first woman to receive the Bharat Ratna?", options: ["Indira Gandhi", "Mother Teresa", "Lata Mangeshkar", "M.S. Subbulakshmi"], explain: "Awarded in 1971." },
  { topic: "firsts", q: "The first Indian sound film (talkie) was —", options: ["Alam Ara", "Raja Harishchandra", "Kisan Kanya", "Devdas"], explain: "Released in 1931." },
  { topic: "firsts", q: "The first Indian feature film was —", options: ["Raja Harishchandra", "Alam Ara", "Pundalik", "Mother India"], explain: "Made by Dadasaheb Phalke in 1913." },
  { topic: "firsts", q: "India's first nuclear test (1974) was code-named —", options: ["Smiling Buddha", "Operation Shakti", "Operation Vijay", "Agni"], explain: "At Pokhran, Rajasthan. Operation Shakti was 1998." },
  { topic: "firsts", q: "India's first research station in Antarctica was —", options: ["Dakshin Gangotri", "Maitri", "Bharati", "Himadri"], explain: "Set up in 1983. Himadri is in the Arctic." },
  { topic: "firsts", q: "Who was the first Indian to win the Nobel Prize in Physics?", options: ["C.V. Raman", "Homi Bhabha", "S. Chandrasekhar", "Jagadish Chandra Bose"], explain: "In 1930, for the Raman effect." },

  // sports
  { topic: "sports", q: "How many players are there on a side in kabaddi?", options: ["7", "6", "9", "11"], explain: "Volleyball has 6, basketball 5, polo 4." },
  { topic: "sports", q: "National Sports Day (29 August) is the birthday of —", options: ["Major Dhyan Chand", "Milkha Singh", "Sachin Tendulkar", "P.T. Usha"], explain: "The 'Wizard of hockey'." },
  { topic: "sports", q: "India won its first Olympic gold in hockey in —", options: ["1928", "1932", "1936", "1948"], explain: "At Amsterdam." },
  { topic: "sports", q: "Wimbledon is played on —", options: ["Grass courts", "Clay courts", "Hard courts", "Carpet courts"], explain: "The French Open is on clay." },
  { topic: "sports", q: "The length of a cricket pitch is —", options: ["22 yards", "20 yards", "24 yards", "26 yards"], explain: "About 20.12 metres." },
  { topic: "sports", q: "Neeraj Chopra won Olympic gold in javelin at —", options: ["Tokyo", "Rio de Janeiro", "London", "Paris"], explain: "The Tokyo Games, held in 2021." },
  { topic: "sports", q: "Which city hosted the 2010 Commonwealth Games?", options: ["Delhi", "Glasgow", "Melbourne", "Gold Coast"], explain: "Delhi, India." },
  { topic: "sports", q: "How many rings are there in the Olympic symbol?", options: ["5", "4", "6", "7"], explain: "Representing the five inhabited continents." },

  // symbols
  { topic: "symbols", q: "The National Song 'Vande Mataram' was written by —", options: ["Bankim Chandra Chattopadhyay", "Rabindranath Tagore", "Sarojini Naidu", "Muhammad Iqbal"], explain: "It is from his novel Anandamath." },
  { topic: "symbols", q: "The full version of the National Anthem takes about —", options: ["52 seconds", "20 seconds", "60 seconds", "75 seconds"], explain: "A short version of about 20 seconds also exists." },
  { topic: "symbols", q: "The National Anthem was first sung at the Congress session of —", options: ["Calcutta, 1911", "Bombay, 1885", "Lahore, 1929", "Lucknow, 1916"], explain: "On 27 December 1911." },
  { topic: "symbols", q: "What is India's national aquatic animal?", options: ["Ganges river dolphin", "Dugong", "Olive Ridley turtle", "Gharial"], explain: "Declared in 2009." },
  { topic: "symbols", q: "Who designed India's national flag?", options: ["Pingali Venkayya", "Nandalal Bose", "Sister Nivedita", "Madam Bhikaji Cama"], explain: "His design was adapted in 1947." },
  { topic: "symbols", q: "How many spokes does the Ashoka Chakra on the flag have?", options: ["24", "12", "16", "32"], explain: "Navy blue, 24 spokes." },
  { topic: "symbols", q: "The ratio of width to length of the national flag is —", options: ["2:3", "1:2", "3:5", "1:1"], explain: "Length to width is 3:2." },
  { topic: "symbols", q: "What is India's national heritage animal?", options: ["Elephant", "Tiger", "Lion", "One-horned rhinoceros"], explain: "Declared in 2010." },
  { topic: "symbols", q: "The Saka calendar was adopted as the national calendar on —", options: ["22 March 1957", "26 January 1950", "15 August 1947", "1 April 1952"], explain: "Alongside the Gregorian calendar." },
];

// ───────────────────────── national parks ─────────────────────────
// `known`: what the park is famous for (only where it is distinctive).

export const PARKS = [
  { name: "Jim Corbett", state: "Uttarakhand", known: null, topic: "parks" },
  { name: "Kaziranga", state: "Assam", known: "the one-horned rhinoceros", topic: "parks" },
  { name: "Gir", state: "Gujarat", known: "Asiatic lions", topic: "parks" },
  { name: "Sundarbans", state: "West Bengal", known: "mangrove forests and the Royal Bengal tiger", topic: "parks" },
  { name: "Ranthambore", state: "Rajasthan", known: null, topic: "parks" },
  { name: "Kanha", state: "Madhya Pradesh", known: "the barasingha (swamp deer)", topic: "parks" },
  { name: "Bandhavgarh", state: "Madhya Pradesh", known: null, topic: "parks" },
  { name: "Periyar", state: "Kerala", known: null, topic: "parks" },
  { name: "Keoladeo", state: "Rajasthan", known: "migratory birds such as the Siberian crane", topic: "parks" },
  { name: "Hemis", state: "Ladakh", known: "snow leopards", topic: "parks" },
  { name: "Keibul Lamjao", state: "Manipur", known: "the sangai (brow-antlered deer)", topic: "parks" },
  { name: "Silent Valley", state: "Kerala", known: "the lion-tailed macaque", topic: "parks" },
  { name: "Dachigam", state: "Jammu and Kashmir", known: "the hangul (Kashmir stag)", topic: "parks" },
  { name: "Eravikulam", state: "Kerala", known: "the Nilgiri tahr", topic: "parks" },
  { name: "Desert National Park", state: "Rajasthan", known: "the great Indian bustard", topic: "parks" },
  { name: "Bandipur", state: "Karnataka", known: null, topic: "parks" },
  { name: "Simlipal", state: "Odisha", known: null, topic: "parks" },
  { name: "Great Himalayan", state: "Himachal Pradesh", known: null, topic: "parks" },
  { name: "Namdapha", state: "Arunachal Pradesh", known: null, topic: "parks" },
  { name: "Dudhwa", state: "Uttar Pradesh", known: null, topic: "parks" },
  { name: "Mudumalai", state: "Tamil Nadu", known: null, topic: "parks" },
  { name: "Sanjay Gandhi", state: "Maharashtra", known: null, topic: "parks" },
];

// ───────────────────────── dances & paintings → state ─────────────────────────
// `kind`: "classical dance" | "folk dance" | "painting"

export const ART_FORMS = [
  { name: "Bharatanatyam", state: "Tamil Nadu", kind: "classical dance", topic: "culture" },
  { name: "Kathak", state: "Uttar Pradesh", kind: "classical dance", topic: "culture" },
  { name: "Kathakali", state: "Kerala", kind: "classical dance", topic: "culture" },
  { name: "Kuchipudi", state: "Andhra Pradesh", kind: "classical dance", topic: "culture" },
  { name: "Odissi", state: "Odisha", kind: "classical dance", topic: "culture" },
  { name: "Manipuri", state: "Manipur", kind: "classical dance", topic: "culture" },
  { name: "Sattriya", state: "Assam", kind: "classical dance", topic: "culture" },
  { name: "Bihu", state: "Assam", kind: "folk dance", topic: "culture" },
  { name: "Garba", state: "Gujarat", kind: "folk dance", topic: "culture" },
  { name: "Bhangra", state: "Punjab", kind: "folk dance", topic: "culture" },
  { name: "Ghoomar", state: "Rajasthan", kind: "folk dance", topic: "culture" },
  { name: "Lavani", state: "Maharashtra", kind: "folk dance", topic: "culture" },
  { name: "Yakshagana", state: "Karnataka", kind: "folk dance", topic: "culture" },
  { name: "Cheraw", state: "Mizoram", kind: "folk dance", topic: "culture" },
  { name: "Hojagiri", state: "Tripura", kind: "folk dance", topic: "culture" },
  { name: "Rouf", state: "Jammu and Kashmir", kind: "folk dance", topic: "culture" },
  { name: "Nati", state: "Himachal Pradesh", kind: "folk dance", topic: "culture" },
  { name: "Raut Nacha", state: "Chhattisgarh", kind: "folk dance", topic: "culture" },
  { name: "Dekhni", state: "Goa", kind: "folk dance", topic: "culture" },
  { name: "Madhubani", state: "Bihar", kind: "painting", topic: "culture" },
  { name: "Warli", state: "Maharashtra", kind: "painting", topic: "culture" },
  { name: "Pattachitra", state: "Odisha", kind: "painting", topic: "culture" },
  { name: "Kalamkari", state: "Andhra Pradesh", kind: "painting", topic: "culture" },
  { name: "Tanjore", state: "Tamil Nadu", kind: "painting", topic: "culture" },
  { name: "Phad", state: "Rajasthan", kind: "painting", topic: "culture" },
  { name: "Gond", state: "Madhya Pradesh", kind: "painting", topic: "culture" },
];

// ───────────────────────── musicians → instrument ─────────────────────────

export const MUSICIANS = [
  { name: "Ravi Shankar", instrument: "Sitar", topic: "culture" },
  { name: "Bismillah Khan", instrument: "Shehnai", topic: "culture" },
  { name: "Zakir Hussain", instrument: "Tabla", topic: "culture" },
  { name: "Hariprasad Chaurasia", instrument: "Flute (bansuri)", topic: "culture" },
  { name: "Amjad Ali Khan", instrument: "Sarod", topic: "culture" },
  { name: "Shivkumar Sharma", instrument: "Santoor", topic: "culture" },
  { name: "Lalgudi Jayaraman", instrument: "Violin", topic: "culture" },
  { name: "U. Srinivas", instrument: "Mandolin", topic: "culture" },
  { name: "Ram Narayan", instrument: "Sarangi", topic: "culture" },
  { name: "T.H. Vinayakram", instrument: "Ghatam", topic: "culture" },
  { name: "Asad Ali Khan", instrument: "Rudra veena", topic: "culture" },
];

// ───────────────────────── dams & cities → river ─────────────────────────

export const DAMS = [
  { name: "Bhakra Nangal Dam", river: "Sutlej", topic: "rivers" },
  { name: "Hirakud Dam", river: "Mahanadi", topic: "rivers" },
  { name: "Tehri Dam", river: "Bhagirathi", topic: "rivers" },
  { name: "Sardar Sarovar Dam", river: "Narmada", topic: "rivers" },
  { name: "Nagarjuna Sagar Dam", river: "Krishna", topic: "rivers" },
  { name: "Mettur Dam", river: "Kaveri", topic: "rivers" },
  { name: "Gandhi Sagar Dam", river: "Chambal", topic: "rivers" },
  { name: "Idukki Dam", river: "Periyar", topic: "rivers" },
  { name: "Salal Dam", river: "Chenab", topic: "rivers" },
  { name: "Pong Dam", river: "Beas", topic: "rivers" },
  { name: "Ukai Dam", river: "Tapi", topic: "rivers" },
  { name: "Farakka Barrage", river: "Ganga", topic: "rivers" },
  { name: "Panchet Dam", river: "Damodar", topic: "rivers" },
];

export const CITY_RIVERS = [
  { city: "Ahmedabad", river: "Sabarmati", topic: "rivers" },
  { city: "Surat", river: "Tapi", topic: "rivers" },
  { city: "Jabalpur", river: "Narmada", topic: "rivers" },
  { city: "Lucknow", river: "Gomti", topic: "rivers" },
  { city: "Hyderabad", river: "Musi", topic: "rivers" },
  { city: "Srinagar", river: "Jhelum", topic: "rivers" },
  { city: "Guwahati", river: "Brahmaputra", topic: "rivers" },
  { city: "Cuttack", river: "Mahanadi", topic: "rivers" },
  { city: "Vijayawada", river: "Krishna", topic: "rivers" },
  { city: "Nashik", river: "Godavari", topic: "rivers" },
  { city: "Ludhiana", river: "Sutlej", topic: "rivers" },
  { city: "Ayodhya", river: "Sarayu", topic: "rivers" },
  { city: "Ujjain", river: "Shipra", topic: "rivers" },
  { city: "Kota", river: "Chambal", topic: "rivers" },
  { city: "Tiruchirappalli", river: "Kaveri", topic: "rivers" },
  { city: "Kolkata", river: "Hooghly", topic: "rivers" },
];

// ───────────────────────── festivals → state ─────────────────────────

export const FESTIVALS = [
  { name: "Onam", state: "Kerala", topic: "festivals" },
  { name: "Thrissur Pooram", state: "Kerala", topic: "festivals" },
  { name: "Pongal", state: "Tamil Nadu", topic: "festivals" },
  { name: "Bihu", state: "Assam", topic: "festivals" },
  { name: "Ambubachi Mela", state: "Assam", topic: "festivals" },
  { name: "Hornbill Festival", state: "Nagaland", topic: "festivals" },
  { name: "Sekrenyi", state: "Nagaland", topic: "festivals" },
  { name: "Chapchar Kut", state: "Mizoram", topic: "festivals" },
  { name: "Wangala", state: "Meghalaya", topic: "festivals" },
  { name: "Lai Haraoba", state: "Manipur", topic: "festivals" },
  { name: "Kharchi Puja", state: "Tripura", topic: "festivals" },
  { name: "Losoong", state: "Sikkim", topic: "festivals" },
  { name: "Mopin", state: "Arunachal Pradesh", topic: "festivals" },
  { name: "Nuakhai", state: "Odisha", topic: "festivals" },
  { name: "Chhath", state: "Bihar", topic: "festivals" },
  { name: "Gudi Padwa", state: "Maharashtra", topic: "festivals" },
  { name: "Baisakhi", state: "Punjab", topic: "festivals" },
  { name: "Pushkar Fair", state: "Rajasthan", topic: "festivals" },
  { name: "Bathukamma", state: "Telangana", topic: "festivals" },
  { name: "Hareli", state: "Chhattisgarh", topic: "festivals" },
  { name: "Hemis Festival", state: "Ladakh", topic: "festivals" },
];

// ───────────────────────── firsts ─────────────────────────
// `title` follows "Who was ...?".

export const FIRSTS = [
  { title: "the first President of India", person: "Rajendra Prasad", topic: "firsts" },
  { title: "the first Prime Minister of India", person: "Jawaharlal Nehru", topic: "firsts" },
  { title: "the first woman Prime Minister of India", person: "Indira Gandhi", topic: "firsts" },
  { title: "the first woman President of India", person: "Pratibha Patil", topic: "firsts" },
  { title: "the first and only Indian Governor-General", person: "C. Rajagopalachari", topic: "firsts" },
  { title: "the first woman Governor of an Indian state", person: "Sarojini Naidu", topic: "firsts" },
  { title: "the first woman Chief Minister in India", person: "Sucheta Kripalani", topic: "firsts" },
  { title: "the first Indian to win a Nobel Prize", person: "Rabindranath Tagore", topic: "firsts" },
  { title: "the first Indian in space", person: "Rakesh Sharma", topic: "firsts" },
  { title: "the first Indian-born woman in space", person: "Kalpana Chawla", topic: "firsts" },
  { title: "the first Indian woman to climb Mount Everest", person: "Bachendri Pal", topic: "firsts" },
  { title: "the first woman IPS officer", person: "Kiran Bedi", topic: "firsts" },
  { title: "the first woman judge of the Supreme Court", person: "Fathima Beevi", topic: "firsts" },
  { title: "the first Indian woman to win an Olympic medal", person: "Karnam Malleswari", topic: "firsts" },
  { title: "the first Indian to win an individual Olympic gold", person: "Abhinav Bindra", topic: "firsts" },
  { title: "the first Indian Miss World", person: "Reita Faria", topic: "firsts" },
  { title: "the first woman Speaker of the Lok Sabha", person: "Meira Kumar", topic: "firsts" },
  { title: "the first Chief Election Commissioner", person: "Sukumar Sen", topic: "firsts" },
  { title: "the first Field Marshal of the Indian Army", person: "Sam Manekshaw", topic: "firsts" },
  { title: "the first Indian Commander-in-Chief of the Army", person: "K.M. Cariappa", topic: "firsts" },
  { title: "the first Indian chess Grandmaster", person: "Viswanathan Anand", topic: "firsts" },
  { title: "the first Indian to win an Oscar", person: "Bhanu Athaiya", topic: "firsts" },
];

// ───────────────────────── sports ─────────────────────────

export const TROPHIES = [
  { name: "Durand Cup", sport: "Football", topic: "sports" },
  { name: "Santosh Trophy", sport: "Football", topic: "sports" },
  { name: "Subroto Cup", sport: "Football", topic: "sports" },
  { name: "Ranji Trophy", sport: "Cricket", topic: "sports" },
  { name: "Duleep Trophy", sport: "Cricket", topic: "sports" },
  { name: "Irani Cup", sport: "Cricket", topic: "sports" },
  { name: "Thomas Cup", sport: "Badminton", topic: "sports" },
  { name: "Uber Cup", sport: "Badminton", topic: "sports" },
  { name: "Sudirman Cup", sport: "Badminton", topic: "sports" },
  { name: "Davis Cup", sport: "Tennis", topic: "sports" },
  { name: "Ryder Cup", sport: "Golf", topic: "sports" },
  { name: "Aga Khan Cup", sport: "Hockey", topic: "sports" },
  { name: "Beighton Cup", sport: "Hockey", topic: "sports" },
  { name: "Sultan Azlan Shah Cup", sport: "Hockey", topic: "sports" },
  { name: "Swaythling Cup", sport: "Table tennis", topic: "sports" },
  { name: "Corbillon Cup", sport: "Table tennis", topic: "sports" },
  { name: "America's Cup", sport: "Sailing", topic: "sports" },
  { name: "Stanley Cup", sport: "Ice hockey", topic: "sports" },
];

export const TERMS = [
  { term: "Checkmate", sport: "Chess", topic: "sports" },
  { term: "Gambit", sport: "Chess", topic: "sports" },
  { term: "Googly", sport: "Cricket", topic: "sports" },
  { term: "Popping crease", sport: "Cricket", topic: "sports" },
  { term: "Bully-off", sport: "Hockey", topic: "sports" },
  { term: "Penalty corner", sport: "Hockey", topic: "sports" },
  { term: "Birdie", sport: "Golf", topic: "sports" },
  { term: "Caddie", sport: "Golf", topic: "sports" },
  { term: "Scrum", sport: "Rugby", topic: "sports" },
  { term: "Slam dunk", sport: "Basketball", topic: "sports" },
  { term: "Clean and jerk", sport: "Weightlifting", topic: "sports" },
  { term: "Butterfly stroke", sport: "Swimming", topic: "sports" },
  { term: "Raider", sport: "Kabaddi", topic: "sports" },
];

// ───────────────────────── organisations & awards ─────────────────────────

export const HQS = [
  { org: "United Nations", city: "New York", topic: "symbols" },
  { org: "UNESCO", city: "Paris", topic: "symbols" },
  { org: "World Health Organization", city: "Geneva", topic: "symbols" },
  { org: "International Monetary Fund", city: "Washington, D.C.", topic: "symbols" },
  { org: "Food and Agriculture Organization", city: "Rome", topic: "symbols" },
  { org: "International Court of Justice", city: "The Hague", topic: "symbols" },
  { org: "SAARC", city: "Kathmandu", topic: "symbols" },
  { org: "ASEAN", city: "Jakarta", topic: "symbols" },
  { org: "Interpol", city: "Lyon", topic: "symbols" },
  { org: "International Atomic Energy Agency", city: "Vienna", topic: "symbols" },
  { org: "Amnesty International", city: "London", topic: "symbols" },
  { org: "WWF (World Wide Fund for Nature)", city: "Gland", topic: "symbols" },
  { org: "NATO", city: "Brussels", topic: "symbols" },
  { org: "African Union", city: "Addis Ababa", topic: "symbols" },
  { org: "BIMSTEC", city: "Dhaka", topic: "symbols" },
  { org: "Asian Development Bank", city: "Manila", topic: "symbols" },
  { org: "New Development Bank (BRICS)", city: "Shanghai", topic: "symbols" },
  { org: "International Solar Alliance", city: "Gurugram", topic: "symbols" },
];

export const AWARDS = [
  { name: "Dadasaheb Phalke Award", field: "Cinema", topic: "symbols" },
  { name: "Jnanpith Award", field: "Literature", topic: "symbols" },
  { name: "Dronacharya Award", field: "Sports coaching", topic: "symbols" },
  { name: "Pritzker Prize", field: "Architecture", topic: "symbols" },
  { name: "Abel Prize", field: "Mathematics", topic: "symbols" },
  { name: "Pulitzer Prize", field: "Journalism", topic: "symbols" },
  { name: "Kalinga Prize", field: "Popularisation of science", topic: "symbols" },
  { name: "Grammy Award", field: "Music", topic: "symbols" },
  { name: "Ramon Magsaysay Award", field: "Public service in Asia", topic: "symbols" },
];
