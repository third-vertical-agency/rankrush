// Modern Indian history (1498 – 1947) for SSC / state PSC / railway style
// exams. Feeds the Study screen and src/lib/modernQuestions.js.
//
// Conventions:
// - MCQS: `options[0]` is always the correct answer (options are shuffled).
// - Table rows become generated questions; keep answer values spelled the same
//   way everywhere so distractors stay distinct.

export const TOPICS = [
  {
    id: "company",
    emoji: "⛵",
    title: "Europeans & the Rise of Company Rule",
    short: "Company rule",
    period: "1498 – 1856",
    summary:
      "Portuguese, Dutch, English and French traders arrived; the English East India Company won Bengal at Plassey and Buxar and expanded through wars, the Subsidiary Alliance and the Doctrine of Lapse.",
    points: [
      "Vasco da Gama reached Calicut in 1498, where the ruler was the Zamorin. Afonso de Albuquerque captured Goa in 1510.",
      "Order of arrival: Portuguese (1498), Dutch (1602 company), English (1600 charter from Queen Elizabeth I), Danes (1616) and French (1664, under Louis XIV).",
      "Battle of Plassey (1757): Robert Clive defeated Siraj-ud-Daulah. Battle of Buxar (1764): Hector Munro defeated Mir Qasim, Shuja-ud-Daulah and Shah Alam II.",
      "Treaty of Allahabad (1765): Shah Alam II granted the Diwani of Bengal, Bihar and Orissa to the Company; Clive set up the Dual Government.",
      "Anglo-Mysore wars: Treaty of Madras (1769), Mangalore (1784), Seringapatam (1792); Tipu Sultan died in 1799 defending Seringapatam.",
      "Anglo-Maratha wars: Treaty of Salbai (1782) ended the first; Treaty of Bassein (1802) was signed by Peshwa Baji Rao II; the third war (1817–18) ended the Peshwaship.",
      "Wellesley's Subsidiary Alliance (1798) — the Nizam of Hyderabad accepted it first.",
      "Dalhousie's Doctrine of Lapse annexed Satara (1848, first), Jaitpur, Sambalpur, Udaipur, Jhansi and Nagpur; Awadh was annexed in 1856 for alleged misgovernance.",
      "Maharaja Ranjit Singh signed the Treaty of Amritsar (1809) with the British; Punjab was annexed after the Second Anglo-Sikh War (1849).",
    ],
    timeline: [
      { year: "1498", event: "Vasco da Gama reaches Calicut" },
      { year: "1600", event: "English East India Company chartered" },
      { year: "1757", event: "Battle of Plassey" },
      { year: "1764", event: "Battle of Buxar" },
      { year: "1765", event: "Treaty of Allahabad — Company gets the Diwani" },
      { year: "1799", event: "Fall of Seringapatam; death of Tipu Sultan" },
      { year: "1818", event: "End of the Peshwaship" },
      { year: "1849", event: "Annexation of Punjab" },
      { year: "1856", event: "Annexation of Awadh" },
    ],
  },
  {
    id: "admin",
    emoji: "📜",
    title: "British Administration, Acts & Land Revenue",
    short: "Acts & administration",
    period: "1773 – 1935",
    summary:
      "From the Regulating Act to the Government of India Act 1935: how Parliament controlled the Company and the Crown governed India, plus land revenue and education policy.",
    points: [
      "Regulating Act 1773: Governor of Bengal became Governor-General of Bengal (Warren Hastings); Supreme Court set up at Calcutta (1774).",
      "Pitt's India Act 1784 created the Board of Control.",
      "Charter Act 1813 ended the Company's trade monopoly (except tea and the China trade); 1833 made the Governor-General of Bengal the Governor-General of India (Bentinck); 1853 introduced open competition for the civil services.",
      "Government of India Act 1858 ended Company rule; the Secretary of State for India was created and the Governor-General became Viceroy.",
      "Indian Councils Acts 1861, 1892 and 1909 (Morley–Minto: separate electorates for Muslims). Government of India Act 1919 (Montagu–Chelmsford) brought dyarchy to the provinces.",
      "Government of India Act 1935: provincial autonomy, a proposed federation, and the Federal Court (1937).",
      "Land revenue: Permanent Settlement (Cornwallis, 1793, Bengal), Ryotwari (Thomas Munro, Madras), Mahalwari (Holt Mackenzie, 1822, North-Western Provinces).",
      "Education: Macaulay's Minute (1835); Wood's Despatch (1854), the 'Magna Carta of English education in India'.",
      "Cornwallis is called the father of the Indian Civil Services. The first railway ran from Bombay to Thane in 1853.",
    ],
    timeline: [
      { year: "1773", event: "Regulating Act" },
      { year: "1784", event: "Pitt's India Act" },
      { year: "1793", event: "Permanent Settlement of Bengal" },
      { year: "1833", event: "Charter Act — Governor-General of India" },
      { year: "1854", event: "Wood's Despatch" },
      { year: "1858", event: "Government of India Act — Crown rule" },
      { year: "1909", event: "Morley–Minto reforms" },
      { year: "1919", event: "Montagu–Chelmsford reforms (dyarchy)" },
      { year: "1935", event: "Government of India Act 1935" },
    ],
  },
  {
    id: "revolt",
    emoji: "🔥",
    title: "The Revolt of 1857",
    short: "Revolt of 1857",
    period: "1857 – 1858",
    summary:
      "A widespread uprising of sepoys, peasants and dispossessed rulers that ended Company rule and brought India under the Crown.",
    points: [
      "Immediate cause: greased cartridges of the new Enfield rifle. Mangal Pandey attacked officers at Barrackpore on 29 March 1857.",
      "The revolt began at Meerut on 10 May 1857; the rebels marched to Delhi and proclaimed Bahadur Shah Zafar emperor.",
      "Leaders: Bakht Khan (Delhi), Nana Saheb and Tantia Tope (Kanpur), Begum Hazrat Mahal (Lucknow), Rani Lakshmibai (Jhansi), Kunwar Singh (Jagdishpur, Bihar), Khan Bahadur Khan (Bareilly), Maulvi Ahmadullah (Faizabad).",
      "Rani Lakshmibai died fighting near Gwalior in June 1858. Tantia Tope's real name was Ramchandra Pandurang.",
      "Bahadur Shah Zafar was exiled to Rangoon, where he died in 1862.",
      "Queen Victoria's Proclamation was read by Lord Canning at Allahabad on 1 November 1858.",
      "V.D. Savarkar called it 'The Indian War of Independence'; R.C. Majumdar said it was 'neither first, nor national, nor a war of independence'.",
    ],
    timeline: [
      { year: "29 Mar 1857", event: "Mangal Pandey's revolt at Barrackpore" },
      { year: "10 May 1857", event: "Outbreak at Meerut" },
      { year: "Sep 1857", event: "British recapture Delhi" },
      { year: "Jun 1858", event: "Rani Lakshmibai dies near Gwalior" },
      { year: "1 Nov 1858", event: "Queen Victoria's Proclamation" },
    ],
  },
  {
    id: "reform",
    emoji: "🪔",
    title: "Socio-Religious Reform Movements",
    short: "Reform movements",
    period: "1815 – 1930",
    summary:
      "Reformers fought sati, caste, child marriage and superstition and promoted education — from the Brahmo Samaj to anti-caste movements in the south and west.",
    points: [
      "Raja Ram Mohan Roy, 'father of the Indian Renaissance', founded the Atmiya Sabha (1815) and the Brahmo Samaj (1828); sati was abolished in 1829 under Bentinck. The title 'Raja' was given by Mughal emperor Akbar II.",
      "Ishwar Chandra Vidyasagar campaigned for the Hindu Widows' Remarriage Act, 1856.",
      "Swami Dayanand Saraswati founded the Arya Samaj (1875) — 'Go back to the Vedas', Satyarth Prakash, the Shuddhi movement.",
      "Swami Vivekananda spoke at the Parliament of Religions in Chicago (1893) and founded the Ramakrishna Mission (1897).",
      "Jyotiba Phule wrote Gulamgiri, founded the Satyashodhak Samaj (1873) and, with Savitribai Phule, opened a girls' school in Pune (1848).",
      "Sir Syed Ahmad Khan led the Aligarh Movement and founded the MAO College (1875).",
      "Theosophical Society: founded in New York (1875) by Madame Blavatsky and Colonel Olcott; headquarters at Adyar, Madras; Annie Besant later led it.",
      "Sri Narayana Guru ('One caste, one religion, one God for man') founded the SNDP Yogam (1903). The Vaikom Satyagraha (1924) in Travancore fought for temple-road access. Periyar started the Self-Respect Movement (1925).",
    ],
    timeline: [
      { year: "1828", event: "Brahmo Samaj founded" },
      { year: "1829", event: "Sati abolished" },
      { year: "1856", event: "Hindu Widows' Remarriage Act" },
      { year: "1873", event: "Satyashodhak Samaj founded" },
      { year: "1875", event: "Arya Samaj founded" },
      { year: "1893", event: "Vivekananda at Chicago" },
      { year: "1897", event: "Ramakrishna Mission founded" },
      { year: "1924", event: "Vaikom Satyagraha" },
    ],
  },
  {
    id: "congress",
    emoji: "📢",
    title: "Rise of Nationalism",
    short: "Early nationalism",
    period: "1876 – 1917",
    summary:
      "The founding of the Congress, the Moderates and Extremists, the partition of Bengal and Swadeshi, the Muslim League, revolutionaries abroad and Home Rule.",
    points: [
      "The Indian National Congress was founded in 1885 by A.O. Hume; the first session at Bombay was presided over by W.C. Bonnerjee.",
      "Moderates (Naoroji, Gokhale, Pherozeshah Mehta) petitioned; Dadabhai Naoroji's 'drain theory' is in Poverty and Un-British Rule in India.",
      "Lord Curzon partitioned Bengal (effective 16 October 1905), which sparked the Swadeshi and Boycott movement. The partition was annulled in 1911, when the capital moved to Delhi.",
      "Extremists — Lal, Bal and Pal (Lala Lajpat Rai, Bal Gangadhar Tilak, Bipin Chandra Pal). Tilak: 'Swaraj is my birthright and I shall have it.'",
      "The All-India Muslim League was founded at Dhaka in 1906. The Congress split at Surat in 1907.",
      "The Ghadar Party (1913) was based in San Francisco; the Komagata Maru incident happened at Vancouver in 1914.",
      "Home Rule Leagues (1916): Tilak's at Poona (April) and Annie Besant's at Madras (September). The Lucknow Pact (1916) united the Congress and the Muslim League.",
      "Gokhale was Gandhi's political guru and founded the Servants of India Society (1905).",
    ],
    timeline: [
      { year: "1885", event: "Indian National Congress founded" },
      { year: "1905", event: "Partition of Bengal; Swadeshi movement" },
      { year: "1906", event: "Muslim League founded at Dhaka" },
      { year: "1907", event: "Surat split" },
      { year: "1911", event: "Partition annulled; capital to Delhi announced" },
      { year: "1913", event: "Ghadar Party founded" },
      { year: "1916", event: "Home Rule Leagues; Lucknow Pact" },
    ],
  },
  {
    id: "gandhi",
    emoji: "🧵",
    title: "The Gandhian Era",
    short: "Gandhian era",
    period: "1915 – 1934",
    summary:
      "Gandhi's early satyagrahas, Jallianwala Bagh, Non-Cooperation and Khilafat, the revolutionaries, the Simon Commission, Purna Swaraj, the Dandi March and the Round Table Conferences.",
    points: [
      "Gandhi returned from South Africa on 9 January 1915 (now Pravasi Bharatiya Divas).",
      "First satyagrahas: Champaran (1917, indigo), Ahmedabad mill strike (1918, first hunger strike) and Kheda (1918, revenue).",
      "Rowlatt Act (1919) — 'no vakil, no appeal, no daleel'. Jallianwala Bagh massacre, Amritsar, 13 April 1919, by General Dyer; Tagore gave up his knighthood.",
      "The Non-Cooperation Movement (1920) was withdrawn after Chauri Chaura (Gorakhpur, February 1922).",
      "C.R. Das and Motilal Nehru formed the Swaraj Party (1923). The Kakori train action (1925) was by the HRA (Ram Prasad Bismil, Ashfaqulla Khan).",
      "The Simon Commission (1928) had no Indian member; Lala Lajpat Rai died after a lathi charge at Lahore. Bhagat Singh and B.K. Dutt threw bombs in the Central Legislative Assembly (1929).",
      "Lahore session (1929, Nehru): Purna Swaraj; 26 January 1930 celebrated as Independence Day.",
      "Dandi March: 12 March – 6 April 1930, from Sabarmati Ashram with 78 followers. Gandhi attended only the Second Round Table Conference (1931).",
      "Communal Award (1932) by Ramsay MacDonald; the Poona Pact (1932) between Gandhi and Ambedkar gave reserved seats in place of separate electorates.",
    ],
    timeline: [
      { year: "1915", event: "Gandhi returns to India" },
      { year: "1917", event: "Champaran Satyagraha" },
      { year: "1919", event: "Rowlatt Act; Jallianwala Bagh massacre" },
      { year: "1920", event: "Non-Cooperation and Khilafat movements" },
      { year: "1922", event: "Chauri Chaura; movement withdrawn" },
      { year: "1928", event: "Simon Commission arrives" },
      { year: "1929", event: "Purna Swaraj resolution at Lahore" },
      { year: "1930", event: "Dandi March; Civil Disobedience" },
      { year: "1931", event: "Gandhi–Irwin Pact; Second Round Table Conference" },
      { year: "1932", event: "Communal Award; Poona Pact" },
    ],
  },
  {
    id: "freedom",
    emoji: "🕊️",
    title: "Towards Independence",
    short: "Towards independence",
    period: "1935 – 1950",
    summary:
      "Provincial ministries, the Second World War, Cripps, Quit India, Subhas Bose and the INA, the Cabinet Mission and the partition and independence of India.",
    points: [
      "The Muslim League's Lahore Resolution (1940) demanded separate states for Muslims. The August Offer (1940) came from Lord Linlithgow; Vinoba Bhave was the first individual satyagrahi (1940).",
      "Cripps Mission (1942) — Gandhi called it 'a post-dated cheque'.",
      "Quit India resolution: Bombay (Gowalia Tank), 8 August 1942 — 'Do or Die'.",
      "Subhas Chandra Bose formed the Forward Bloc (1939) and the Azad Hind government at Singapore (1943). The INA was first organised by Mohan Singh.",
      "INA trials at the Red Fort (1945) — defended by Bhulabhai Desai, Nehru and Tej Bahadur Sapru. The Royal Indian Navy mutiny broke out at Bombay (1946).",
      "C.R. Formula (1944), Wavell Plan and Shimla Conference (1945). The Cabinet Mission (1946) was led by Lord Pethick-Lawrence with Stafford Cripps and A.V. Alexander.",
      "Direct Action Day: 16 August 1946. Nehru headed the Interim Government (September 1946).",
      "Attlee announced in February 1947 that Britain would leave by June 1948. The 3 June Plan led to the Indian Independence Act (July 1947). Cyril Radcliffe drew the boundaries.",
      "C. Rajagopalachari was the only Indian Governor-General (1948–50).",
    ],
    timeline: [
      { year: "1937", event: "Provincial elections under the 1935 Act" },
      { year: "1940", event: "Lahore Resolution; August Offer" },
      { year: "1942", event: "Cripps Mission; Quit India Movement" },
      { year: "1943", event: "Azad Hind government at Singapore" },
      { year: "1946", event: "RIN mutiny; Cabinet Mission; Direct Action Day" },
      { year: "3 Jun 1947", event: "Partition plan announced" },
      { year: "15 Aug 1947", event: "Independence" },
    ],
  },
];

export const TOPIC_IDS = TOPICS.map((t) => t.id);

// ───────────────────────── exam-style MCQs ─────────────────────────
// options[0] is the correct answer.

export const MCQS = [
  // company
  { topic: "company", q: "Vasco da Gama reached Calicut in —", options: ["1498", "1492", "1510", "1600"], explain: "He landed at Calicut in May 1498; the local ruler was the Zamorin." },
  { topic: "company", q: "Who captured Goa for the Portuguese in 1510?", options: ["Afonso de Albuquerque", "Francisco de Almeida", "Vasco da Gama", "Nino da Cunha"], explain: "Albuquerque took Goa from the Bijapur sultanate." },
  { topic: "company", q: "The English East India Company received its charter in 1600 from —", options: ["Queen Elizabeth I", "James I", "Charles II", "Queen Victoria"], explain: "Elizabeth I granted the charter on 31 December 1600." },
  { topic: "company", q: "Which Mughal emperor granted the Diwani of Bengal, Bihar and Orissa to the Company in 1765?", options: ["Shah Alam II", "Aurangzeb", "Farrukhsiyar", "Bahadur Shah Zafar"], explain: "By the Treaty of Allahabad, after the Battle of Buxar." },
  { topic: "company", q: "Which ruler was the first to accept Wellesley's Subsidiary Alliance?", options: ["The Nizam of Hyderabad", "Tipu Sultan", "The Peshwa", "The Nawab of Awadh"], explain: "The Nizam signed in 1798." },
  { topic: "company", q: "The first state annexed under the Doctrine of Lapse was —", options: ["Satara", "Jhansi", "Nagpur", "Awadh"], explain: "Satara in 1848. Awadh (1856) was annexed for 'misgovernance', not lapse." },
  { topic: "company", q: "The Treaty of Seringapatam (1792) ended the —", options: ["Third Anglo-Mysore War", "First Anglo-Mysore War", "Second Anglo-Mysore War", "Fourth Anglo-Mysore War"], explain: "Tipu Sultan gave up half his kingdom." },
  { topic: "company", q: "The Treaty of Salbai (1782) ended the —", options: ["First Anglo-Maratha War", "Second Anglo-Maratha War", "Third Anglo-Maratha War", "Second Anglo-Mysore War"], explain: "Salbai brought twenty years of peace with the Marathas." },
  { topic: "company", q: "The Treaty of Bassein (1802) was signed by —", options: ["Peshwa Baji Rao II", "Mahadji Scindia", "Nana Phadnavis", "Yashwantrao Holkar"], explain: "Baji Rao II accepted the Subsidiary Alliance." },
  { topic: "company", q: "Tipu Sultan died in the —", options: ["Fourth Anglo-Mysore War", "Third Anglo-Mysore War", "Battle of Porto Novo", "Battle of Wandiwash"], explain: "He died defending Seringapatam in 1799." },
  { topic: "company", q: "The Treaty of Amritsar (1809) was signed between the British and —", options: ["Maharaja Ranjit Singh", "Duleep Singh", "Kharak Singh", "Gulab Singh"], explain: "It fixed the Sutlej as the boundary of Ranjit Singh's kingdom." },
  { topic: "company", q: "Awadh was annexed in 1856 on the ground of —", options: ["Misgovernance", "Doctrine of Lapse", "Failure to pay subsidy", "Rebellion"], explain: "Dalhousie annexed Awadh, accusing Wajid Ali Shah of misrule." },

  // admin
  { topic: "admin", q: "The Regulating Act of 1773 set up a Supreme Court at —", options: ["Calcutta", "Bombay", "Madras", "Delhi"], explain: "Established in 1774 with Elijah Impey as Chief Justice." },
  { topic: "admin", q: "The Board of Control was created by —", options: ["Pitt's India Act, 1784", "Regulating Act, 1773", "Charter Act, 1813", "Charter Act, 1833"], explain: "It supervised the Company's civil and military affairs." },
  { topic: "admin", q: "Which Act ended the East India Company's trade monopoly in India (except tea and the China trade)?", options: ["Charter Act, 1813", "Charter Act, 1833", "Charter Act, 1853", "Pitt's India Act, 1784"], explain: "The 1833 Act later ended its commercial activities altogether." },
  { topic: "admin", q: "Which Act made the Governor-General of Bengal the Governor-General of India?", options: ["Charter Act, 1833", "Regulating Act, 1773", "Charter Act, 1813", "Government of India Act, 1858"], explain: "Lord William Bentinck became the first Governor-General of India." },
  { topic: "admin", q: "Open competition for the civil services was introduced by the —", options: ["Charter Act, 1853", "Charter Act, 1833", "Indian Councils Act, 1861", "Government of India Act, 1858"], explain: "Patronage was replaced by competitive examination." },
  { topic: "admin", q: "Separate electorates for Muslims were introduced by the —", options: ["Indian Councils Act, 1909", "Indian Councils Act, 1892", "Government of India Act, 1919", "Government of India Act, 1935"], explain: "The Morley–Minto reforms." },
  { topic: "admin", q: "Dyarchy in the provinces was introduced by the —", options: ["Government of India Act, 1919", "Government of India Act, 1935", "Indian Councils Act, 1909", "Government of India Act, 1858"], explain: "The Montagu–Chelmsford reforms." },
  { topic: "admin", q: "Provincial autonomy was introduced by the —", options: ["Government of India Act, 1935", "Government of India Act, 1919", "Indian Independence Act, 1947", "Indian Councils Act, 1909"], explain: "The 1935 Act replaced provincial dyarchy with autonomy." },
  { topic: "admin", q: "The Ryotwari system was introduced in Madras by —", options: ["Thomas Munro", "Lord Cornwallis", "Holt Mackenzie", "Lord Wellesley"], explain: "Munro (with Alexander Read) settled revenue directly with the ryots." },
  { topic: "admin", q: "The Mahalwari system was introduced by —", options: ["Holt Mackenzie", "Thomas Munro", "Lord Cornwallis", "John Shore"], explain: "In the North-Western Provinces in 1822; the village (mahal) was the unit." },
  { topic: "admin", q: "Which is called the 'Magna Carta of English education in India'?", options: ["Wood's Despatch, 1854", "Macaulay's Minute, 1835", "Hunter Commission, 1882", "Sadler Commission, 1917"], explain: "Charles Wood's Despatch laid out a full education system." },
  { topic: "admin", q: "Who is known as the father of the Indian Civil Services?", options: ["Lord Cornwallis", "Warren Hastings", "Lord Wellesley", "Lord Macaulay"], explain: "Cornwallis reorganised and Europeanised the civil service." },
  { topic: "admin", q: "India's first passenger railway (1853) ran between —", options: ["Bombay and Thane", "Calcutta and Raniganj", "Madras and Arcot", "Delhi and Agra"], explain: "On 16 April 1853, under Lord Dalhousie." },

  // revolt
  { topic: "revolt", q: "The Revolt of 1857 began on 10 May 1857 at —", options: ["Meerut", "Barrackpore", "Delhi", "Kanpur"], explain: "Sepoys at Meerut rose and marched to Delhi." },
  { topic: "revolt", q: "Mangal Pandey attacked British officers at —", options: ["Barrackpore", "Meerut", "Lucknow", "Ambala"], explain: "On 29 March 1857, near Calcutta." },
  { topic: "revolt", q: "The greased cartridges of 1857 were for which rifle?", options: ["Enfield rifle", "Brown Bess musket", "Lee–Enfield", "Martini–Henry"], explain: "The Pattern 1853 Enfield rifle." },
  { topic: "revolt", q: "After 1857, Bahadur Shah Zafar was exiled to —", options: ["Rangoon", "Andaman Islands", "Mandalay", "Colombo"], explain: "He died in Rangoon in 1862." },
  { topic: "revolt", q: "Who called the Revolt of 1857 'The Indian War of Independence'?", options: ["V.D. Savarkar", "R.C. Majumdar", "S.N. Sen", "Jawaharlal Nehru"], explain: "In his book 'The Indian War of Independence, 1857' (1909)." },
  { topic: "revolt", q: "Who said the 1857 revolt was 'neither first, nor national, nor a war of independence'?", options: ["R.C. Majumdar", "V.D. Savarkar", "S.B. Chaudhuri", "Benjamin Disraeli"], explain: "Historian R.C. Majumdar." },
  { topic: "revolt", q: "Queen Victoria's Proclamation was read at Allahabad on —", options: ["1 November 1858", "10 May 1857", "2 August 1858", "1 January 1877"], explain: "Read by Lord Canning at a durbar in Allahabad." },
  { topic: "revolt", q: "What was Tantia Tope's real name?", options: ["Ramchandra Pandurang", "Dhondu Pant", "Manikarnika Tambe", "Gangadhar Rao"], explain: "Dhondu Pant was Nana Saheb; Manikarnika was Rani Lakshmibai." },
  { topic: "revolt", q: "Rani Lakshmibai died fighting near —", options: ["Gwalior", "Jhansi", "Kalpi", "Kanpur"], explain: "At Kotah-ki-Serai near Gwalior, June 1858." },

  // reform
  { topic: "reform", q: "Who is called the 'father of the Indian Renaissance'?", options: ["Raja Ram Mohan Roy", "Swami Vivekananda", "Ishwar Chandra Vidyasagar", "Dayanand Saraswati"], explain: "Ram Mohan Roy founded the Brahmo Samaj and fought sati." },
  { topic: "reform", q: "The Hindu Widows' Remarriage Act, 1856 is associated with —", options: ["Ishwar Chandra Vidyasagar", "Raja Ram Mohan Roy", "Keshab Chandra Sen", "Jyotiba Phule"], explain: "Vidyasagar campaigned for the Act." },
  { topic: "reform", q: "Who gave the call 'Go back to the Vedas'?", options: ["Dayanand Saraswati", "Swami Vivekananda", "Raja Ram Mohan Roy", "Sri Aurobindo"], explain: "Founder of the Arya Samaj; author of Satyarth Prakash." },
  { topic: "reform", q: "Swami Vivekananda addressed the Parliament of Religions in 1893 at —", options: ["Chicago", "London", "New York", "Paris"], explain: "His Chicago address began 'Sisters and brothers of America'." },
  { topic: "reform", q: "'Gulamgiri' was written by —", options: ["Jyotiba Phule", "B.R. Ambedkar", "Periyar", "Sri Narayana Guru"], explain: "Phule's 1873 book attacked caste slavery." },
  { topic: "reform", q: "The Shuddhi movement was started by the —", options: ["Arya Samaj", "Brahmo Samaj", "Prarthana Samaj", "Ramakrishna Mission"], explain: "To bring converts back into Hinduism." },
  { topic: "reform", q: "The Indian headquarters of the Theosophical Society was at —", options: ["Adyar", "Pune", "Calcutta", "Varanasi"], explain: "Adyar, in Madras (Chennai)." },
  { topic: "reform", q: "The Vaikom Satyagraha (1924–25) took place in present-day —", options: ["Kerala", "Tamil Nadu", "Karnataka", "Maharashtra"], explain: "In Travancore, for lower castes' use of roads near the Vaikom temple." },
  { topic: "reform", q: "'One caste, one religion, one God for man' was the message of —", options: ["Sri Narayana Guru", "Periyar", "Ayyankali", "Chattampi Swamikal"], explain: "He founded the SNDP Yogam in 1903." },
  { topic: "reform", q: "Ram Mohan Roy received the title 'Raja' from —", options: ["Akbar II", "Bahadur Shah Zafar", "Lord William Bentinck", "Shah Alam II"], explain: "Mughal emperor Akbar II sent him to England as his envoy." },
  { topic: "reform", q: "Pandita Ramabai founded the —", options: ["Sharada Sadan", "Satyashodhak Samaj", "Seva Sadan", "Bharat Stree Mahamandal"], explain: "Sharada Sadan (1889), a home and school for widows." },
  { topic: "reform", q: "The first girls' school in Pune (1848) was started by —", options: ["Jyotiba and Savitribai Phule", "Pandita Ramabai", "Dhondo Keshav Karve", "Mahadev Govind Ranade"], explain: "Savitribai Phule is regarded as India's first woman teacher." },

  // congress
  { topic: "congress", q: "Who founded the Indian National Congress in 1885?", options: ["A.O. Hume", "W.C. Bonnerjee", "Dadabhai Naoroji", "Surendranath Banerjee"], explain: "Allan Octavian Hume, a retired civil servant; Bonnerjee presided over the first session." },
  { topic: "congress", q: "The 'drain theory' was put forward by —", options: ["Dadabhai Naoroji", "R.C. Dutt", "G.K. Gokhale", "M.G. Ranade"], explain: "In 'Poverty and Un-British Rule in India'." },
  { topic: "congress", q: "The partition of Bengal came into effect on —", options: ["16 October 1905", "15 August 1905", "12 December 1911", "7 August 1905"], explain: "7 August 1905 was the day the boycott resolution was passed in Calcutta." },
  { topic: "congress", q: "The partition of Bengal was annulled in —", options: ["1911", "1909", "1906", "1919"], explain: "At the Delhi Durbar of 1911." },
  { topic: "congress", q: "'Swaraj is my birthright and I shall have it' — who said this?", options: ["Bal Gangadhar Tilak", "Lala Lajpat Rai", "Bipin Chandra Pal", "Aurobindo Ghosh"], explain: "Tilak, the 'Lokmanya'." },
  { topic: "congress", q: "Where was the All-India Muslim League founded in 1906?", options: ["Dhaka", "Lucknow", "Aligarh", "Lahore"], explain: "At Dhaka, during the Muhammadan Educational Conference." },
  { topic: "congress", q: "The Lucknow Pact (1916) was between —", options: ["The Congress and the Muslim League", "The Moderates and the British", "Gandhi and Ambedkar", "Tilak and Annie Besant"], explain: "The Moderates and Extremists also reunited at the Lucknow session." },
  { topic: "congress", q: "Who was Gandhi's political guru?", options: ["G.K. Gokhale", "Bal Gangadhar Tilak", "Dadabhai Naoroji", "Pherozeshah Mehta"], explain: "Gopal Krishna Gokhale." },
  { topic: "congress", q: "The Ghadar Party was headquartered at —", options: ["San Francisco", "London", "Berlin", "Tokyo"], explain: "Founded in 1913 by Lala Har Dayal and others." },
  { topic: "congress", q: "The Komagata Maru incident (1914) took place at —", options: ["Vancouver", "Singapore", "San Francisco", "Hong Kong"], explain: "Canada refused entry to the ship's Indian passengers." },
  { topic: "congress", q: "Which event led to the Swadeshi Movement?", options: ["Partition of Bengal", "Jallianwala Bagh massacre", "Rowlatt Act", "Morley–Minto reforms"], explain: "The 1905 partition sparked Swadeshi and boycott." },
  { topic: "congress", q: "Who among the following was NOT part of the 'Lal, Bal, Pal' trio?", options: ["G.K. Gokhale", "Lala Lajpat Rai", "Bal Gangadhar Tilak", "Bipin Chandra Pal"], explain: "Gokhale was a Moderate; Lal, Bal and Pal were Extremist leaders." },

  // gandhi
  { topic: "gandhi", q: "Gandhi's first satyagraha in India was at —", options: ["Champaran", "Kheda", "Ahmedabad", "Bardoli"], explain: "Champaran (Bihar), 1917, against forced indigo cultivation." },
  { topic: "gandhi", q: "Gandhi's first hunger strike in India was during the —", options: ["Ahmedabad mill strike", "Champaran Satyagraha", "Kheda Satyagraha", "Rowlatt Satyagraha"], explain: "1918, for higher wages for mill workers." },
  { topic: "gandhi", q: "The Jallianwala Bagh massacre took place on —", options: ["13 April 1919", "6 April 1919", "13 April 1920", "26 January 1930"], explain: "At Amritsar, ordered by General Dyer." },
  { topic: "gandhi", q: "Who gave up his knighthood in protest against the Jallianwala Bagh massacre?", options: ["Rabindranath Tagore", "Jawaharlal Nehru", "Mahatma Gandhi", "C.F. Andrews"], explain: "Gandhi returned his Kaiser-i-Hind medal later, in 1920." },
  { topic: "gandhi", q: "Gandhi withdrew the Non-Cooperation Movement after the incident at —", options: ["Chauri Chaura", "Jallianwala Bagh", "Peshawar", "Dandi"], explain: "Chauri Chaura, Gorakhpur district, February 1922." },
  { topic: "gandhi", q: "The Simon Commission was boycotted because —", options: ["It had no Indian member", "It proposed partition", "It was led by the Viceroy", "It banned the Congress"], explain: "All seven members were British MPs." },
  { topic: "gandhi", q: "The Dandi March began on 12 March 1930 from —", options: ["Sabarmati Ashram", "Sevagram Ashram", "Wardha", "Porbandar"], explain: "Gandhi walked with 78 followers and broke the salt law on 6 April." },
  { topic: "gandhi", q: "Gandhi took part in which Round Table Conference?", options: ["Second", "First", "Third", "All three"], explain: "Only the Second (1931), after the Gandhi–Irwin Pact." },
  { topic: "gandhi", q: "The Poona Pact (1932) was signed between Gandhi and —", options: ["B.R. Ambedkar", "Muhammad Ali Jinnah", "Lord Irwin", "Ramsay MacDonald"], explain: "Reserved seats replaced separate electorates for the depressed classes." },
  { topic: "gandhi", q: "Bhagat Singh and B.K. Dutt threw bombs in the Central Legislative Assembly in —", options: ["1929", "1928", "1931", "1925"], explain: "On 8 April 1929, to 'make the deaf hear'." },
  { topic: "gandhi", q: "The Kakori train action (1925) was carried out by the —", options: ["Hindustan Republican Association", "Ghadar Party", "Anushilan Samiti", "Indian Independence League"], explain: "Led by Ram Prasad Bismil and Ashfaqulla Khan." },
  { topic: "gandhi", q: "The Communal Award (1932) was announced by —", options: ["Ramsay MacDonald", "Lord Irwin", "Winston Churchill", "Lord Willingdon"], explain: "The British Prime Minister." },
  { topic: "gandhi", q: "Who is known as 'Frontier Gandhi'?", options: ["Khan Abdul Ghaffar Khan", "Maulana Abul Kalam Azad", "Hakim Ajmal Khan", "Mukhtar Ahmed Ansari"], explain: "He led the Khudai Khidmatgars." },
  { topic: "gandhi", q: "Lala Lajpat Rai died after a lathi charge during protests against the Simon Commission at —", options: ["Lahore", "Amritsar", "Delhi", "Lucknow"], explain: "He died in November 1928." },
  { topic: "gandhi", q: "Gandhi returned to India from South Africa on —", options: ["9 January 1915", "2 October 1915", "15 August 1914", "26 January 1917"], explain: "9 January is now celebrated as Pravasi Bharatiya Divas." },

  // freedom
  { topic: "freedom", q: "Which mission did Gandhi call 'a post-dated cheque'?", options: ["Cripps Mission", "Cabinet Mission", "Simon Commission", "Wavell Plan"], explain: "The Cripps Mission of 1942 offered dominion status after the war." },
  { topic: "freedom", q: "The Quit India resolution was passed on 8 August 1942 at —", options: ["Bombay", "Wardha", "Delhi", "Calcutta"], explain: "At Gowalia Tank Maidan; Gandhi gave the call 'Do or Die'." },
  { topic: "freedom", q: "Subhas Chandra Bose formed the Azad Hind government in 1943 at —", options: ["Singapore", "Rangoon", "Tokyo", "Berlin"], explain: "Proclaimed on 21 October 1943." },
  { topic: "freedom", q: "The INA trials were held at —", options: ["The Red Fort", "Lahore Fort", "Fort William", "Andaman Cellular Jail"], explain: "Bhulabhai Desai led the defence in 1945." },
  { topic: "freedom", q: "The Royal Indian Navy mutiny of 1946 began at —", options: ["Bombay", "Karachi", "Calcutta", "Madras"], explain: "On HMIS Talwar in February 1946." },
  { topic: "freedom", q: "Who led the Cabinet Mission (1946)?", options: ["Lord Pethick-Lawrence", "Stafford Cripps", "A.V. Alexander", "Lord Wavell"], explain: "Pethick-Lawrence led; Cripps and Alexander were members." },
  { topic: "freedom", q: "The Muslim League observed Direct Action Day on —", options: ["16 August 1946", "23 March 1940", "3 June 1947", "14 August 1947"], explain: "It led to large-scale riots in Calcutta." },
  { topic: "freedom", q: "Which British Prime Minister announced that Britain would leave India by June 1948?", options: ["Clement Attlee", "Winston Churchill", "Ramsay MacDonald", "Neville Chamberlain"], explain: "Attlee announced it on 20 February 1947." },
  { topic: "freedom", q: "Who chaired the boundary commissions that drew the India–Pakistan border?", options: ["Cyril Radcliffe", "Lord Mountbatten", "Stafford Cripps", "John Simon"], explain: "The Radcliffe Line." },
  { topic: "freedom", q: "Who was the first individual satyagrahi in 1940?", options: ["Vinoba Bhave", "Jawaharlal Nehru", "Brahma Datt", "Sardar Patel"], explain: "Nehru was second, Brahma Datt third." },
  { topic: "freedom", q: "The Muslim League passed its Lahore (Pakistan) Resolution in —", options: ["1940", "1930", "1946", "1942"], explain: "On 23 March 1940." },
  { topic: "freedom", q: "The 'C.R. Formula' (1944) was proposed by —", options: ["C. Rajagopalachari", "C.R. Das", "Chittaranjan Ray", "C. Rangarajan"], explain: "A plan for Congress–League cooperation." },
  { topic: "freedom", q: "Who headed the Interim Government formed in September 1946?", options: ["Jawaharlal Nehru", "Sardar Patel", "Rajendra Prasad", "Lord Wavell"], explain: "Nehru was Vice-President of the Executive Council." },
];

// ───────────────────────── Governors-General & Viceroys ─────────────────────────
// One row per event; `name` was in office when it happened.

export const GOVERNORS = [
  { name: "Robert Clive", post: "Governor of Bengal", event: "the Dual Government system was set up in Bengal (1765)", topic: "company" },
  { name: "Lord Wellesley", post: "Governor-General", event: "the Subsidiary Alliance system was introduced (1798)", topic: "company" },
  { name: "Lord Wellesley", post: "Governor-General", event: "Tipu Sultan was killed in the Fourth Anglo-Mysore War (1799)", topic: "company" },
  { name: "Lord Hastings", post: "Governor-General", event: "the Third Anglo-Maratha War ended the Peshwaship (1818)", topic: "company" },
  { name: "Lord Dalhousie", post: "Governor-General", event: "the Doctrine of Lapse annexed Satara, Jhansi and Nagpur", topic: "company" },

  { name: "Warren Hastings", post: "Governor-General of Bengal", event: "the Regulating Act made the Governor of Bengal the Governor-General (1773)", topic: "admin" },
  { name: "Lord Cornwallis", post: "Governor-General", event: "the Permanent Settlement of Bengal was introduced (1793)", topic: "admin" },
  { name: "Lord William Bentinck", post: "Governor-General", event: "English was made the medium of higher education after Macaulay's Minute (1835)", topic: "admin" },
  { name: "Lord Dalhousie", post: "Governor-General", event: "the first railway line opened from Bombay to Thane (1853)", topic: "admin" },
  { name: "Lord Ripon", post: "Viceroy", event: "the resolution on local self-government was passed (1882)", topic: "admin" },

  { name: "Lord Canning", post: "Governor-General", event: "the Revolt of 1857 broke out", topic: "revolt" },

  { name: "Lord William Bentinck", post: "Governor-General", event: "sati was abolished (1829)", topic: "reform" },

  { name: "Lord Lytton", post: "Viceroy", event: "the Vernacular Press Act was passed (1878)", topic: "congress" },
  { name: "Lord Ripon", post: "Viceroy", event: "the Ilbert Bill controversy broke out (1883)", topic: "congress" },
  { name: "Lord Dufferin", post: "Viceroy", event: "the Indian National Congress was founded (1885)", topic: "congress" },
  { name: "Lord Curzon", post: "Viceroy", event: "Bengal was partitioned (1905)", topic: "congress" },
  { name: "Lord Minto", post: "Viceroy", event: "the Muslim League was founded (1906)", topic: "congress" },
  { name: "Lord Hardinge", post: "Viceroy", event: "the capital was shifted from Calcutta to Delhi (1911)", topic: "congress" },

  { name: "Lord Chelmsford", post: "Viceroy", event: "the Jallianwala Bagh massacre took place (1919)", topic: "gandhi" },
  { name: "Lord Reading", post: "Viceroy", event: "the Chauri Chaura incident took place (1922)", topic: "gandhi" },
  { name: "Lord Irwin", post: "Viceroy", event: "the Simon Commission came to India (1928)", topic: "gandhi" },
  { name: "Lord Irwin", post: "Viceroy", event: "the Dandi March began (1930)", topic: "gandhi" },
  { name: "Lord Willingdon", post: "Viceroy", event: "the Poona Pact was signed (1932)", topic: "gandhi" },

  { name: "Lord Linlithgow", post: "Viceroy", event: "the Quit India Movement was launched (1942)", topic: "freedom" },
  { name: "Lord Linlithgow", post: "Viceroy", event: "the August Offer was made (1940)", topic: "freedom" },
  { name: "Lord Wavell", post: "Viceroy", event: "the Shimla Conference was held (1945)", topic: "freedom" },
  { name: "Lord Wavell", post: "Viceroy", event: "the Cabinet Mission visited India (1946)", topic: "freedom" },
  { name: "Lord Mountbatten", post: "Viceroy", event: "the 3 June 1947 partition plan was announced", topic: "freedom" },
  { name: "C. Rajagopalachari", post: "Governor-General", event: "an Indian first held the office of Governor-General (1948)", topic: "freedom" },
];

// ───────────────────────── INC sessions ─────────────────────────

export const SESSIONS = [
  { year: "1885", place: "Bombay", president: "W.C. Bonnerjee", note: "First session, 72 delegates.", topic: "congress" },
  { year: "1886", place: "Calcutta", president: "Dadabhai Naoroji", note: "Second session.", topic: "congress" },
  { year: "1887", place: "Madras", president: "Badruddin Tyabji", note: "First Muslim president.", topic: "congress" },
  { year: "1888", place: "Allahabad", president: "George Yule", note: "First English president.", topic: "congress" },
  { year: "1905", place: "Banaras", president: "G.K. Gokhale", note: "Supported Swadeshi after the partition of Bengal.", topic: "congress" },
  { year: "1907", place: "Surat", president: "Rash Behari Ghosh", note: "Split between Moderates and Extremists.", topic: "congress" },
  { year: "1916", place: "Lucknow", president: "A.C. Majumdar", note: "Moderates and Extremists reunited; Lucknow Pact.", topic: "congress" },
  { year: "1917", place: "Calcutta", president: "Annie Besant", note: "First woman president.", topic: "congress" },

  { year: "1920", place: "Nagpur", president: "C. Vijayaraghavachariar", note: "Non-Cooperation resolution ratified.", topic: "gandhi" },
  { year: "1924", place: "Belgaum", president: "Mahatma Gandhi", note: "The only session Gandhi presided over.", topic: "gandhi" },
  { year: "1925", place: "Kanpur", president: "Sarojini Naidu", note: "First Indian woman president.", topic: "gandhi" },
  { year: "1929", place: "Lahore", president: "Jawaharlal Nehru", note: "Purna Swaraj resolution.", topic: "gandhi" },
  { year: "1931", place: "Karachi", president: "Vallabhbhai Patel", note: "Resolution on Fundamental Rights and economic policy.", topic: "gandhi" },

  { year: "1938", place: "Haripura", president: "Subhas Chandra Bose", note: "National Planning Committee set up.", topic: "freedom" },
  { year: "1940", place: "Ramgarh", president: "Maulana Abul Kalam Azad", note: "Azad then presided until 1946.", topic: "freedom" },
  { year: "1946", place: "Meerut", president: "J.B. Kripalani", note: "Last session before independence.", topic: "freedom" },
];

// ───────────────────────── 1857 centres ─────────────────────────

export const CENTRES = [
  { place: "Delhi", leader: "Bakht Khan", note: "Commanded the rebel army in Bahadur Shah Zafar's name.", topic: "revolt" },
  { place: "Kanpur", leader: "Nana Saheb", note: "Adopted son of the last Peshwa, Baji Rao II.", topic: "revolt" },
  { place: "Lucknow", leader: "Begum Hazrat Mahal", note: "Led the revolt in Awadh for her son Birjis Qadr.", topic: "revolt" },
  { place: "Jhansi", leader: "Rani Lakshmibai", note: "Died fighting near Gwalior in 1858.", topic: "revolt" },
  { place: "Jagdishpur (Bihar)", leader: "Kunwar Singh", note: "Zamindar who fought despite being about 80.", topic: "revolt" },
  { place: "Bareilly", leader: "Khan Bahadur Khan", note: "Set up a government in Rohilkhand.", topic: "revolt" },
  { place: "Faizabad", leader: "Maulvi Ahmadullah", note: "Fought across Awadh.", topic: "revolt" },
];

// ───────────────────────── founders: organisations & newspapers ─────────────────────────
// `type`: "org" | "paper"

export const ORGS = [
  { name: "Bengal Gazette", type: "paper", founder: "James Augustus Hicky", year: "1780", topic: "company", note: "India's first newspaper." },

  { name: "Brahmo Samaj", type: "org", founder: "Raja Ram Mohan Roy", year: "1828", topic: "reform", note: "Monotheism; against idol worship and sati." },
  { name: "Arya Samaj", type: "org", founder: "Swami Dayanand Saraswati", year: "1875", topic: "reform", note: "Founded at Bombay." },
  { name: "Ramakrishna Mission", type: "org", founder: "Swami Vivekananda", year: "1897", topic: "reform", note: "Named after his guru Ramakrishna Paramahamsa." },
  { name: "Prarthana Samaj", type: "org", founder: "Atmaram Pandurang", year: "1867", topic: "reform", note: "Bombay; M.G. Ranade was a leading member." },
  { name: "Satyashodhak Samaj", type: "org", founder: "Jyotiba Phule", year: "1873", topic: "reform", note: "Against caste discrimination." },
  { name: "Young Bengal Movement", type: "org", founder: "Henry Louis Vivian Derozio", year: "1820s", topic: "reform", note: "Radical students of Hindu College." },
  { name: "Tattvabodhini Sabha", type: "org", founder: "Debendranath Tagore", year: "1839", topic: "reform", note: "Spread Ram Mohan Roy's ideas." },
  { name: "Muhammadan Anglo-Oriental College", type: "org", founder: "Sir Syed Ahmad Khan", year: "1875", topic: "reform", note: "Became Aligarh Muslim University in 1920." },
  { name: "SNDP Yogam", type: "org", founder: "Sri Narayana Guru", year: "1903", topic: "reform", note: "Uplift of the Ezhava community in Kerala." },
  { name: "Self-Respect Movement", type: "org", founder: "E.V. Ramasamy (Periyar)", year: "1925", topic: "reform", note: "Against caste and Brahminical dominance." },
  { name: "Samvad Kaumudi", type: "paper", founder: "Raja Ram Mohan Roy", year: "1821", topic: "reform", note: "Bengali weekly." },

  { name: "East India Association", type: "org", founder: "Dadabhai Naoroji", year: "1866", topic: "congress", note: "Founded in London." },
  { name: "Indian Association", type: "org", founder: "Surendranath Banerjee", year: "1876", topic: "congress", note: "With Anand Mohan Bose, in Calcutta." },
  { name: "Servants of India Society", type: "org", founder: "G.K. Gokhale", year: "1905", topic: "congress", note: "Trained national workers." },
  { name: "Ghadar Party", type: "org", founder: "Lala Har Dayal", year: "1913", topic: "congress", note: "With Sohan Singh Bhakna, in San Francisco." },
  { name: "Abhinav Bharat", type: "org", founder: "V.D. Savarkar", year: "1904", topic: "congress", note: "Secret revolutionary society." },
  { name: "Kesari", type: "paper", founder: "Bal Gangadhar Tilak", year: "1881", topic: "congress", note: "Marathi paper; Maratha was its English counterpart." },
  { name: "Al-Hilal", type: "paper", founder: "Maulana Abul Kalam Azad", year: "1912", topic: "congress", note: "Urdu weekly." },
  { name: "Bande Mataram", type: "paper", founder: "Aurobindo Ghosh", year: "1906", topic: "congress", note: "English daily of the Extremists." },
  { name: "New India", type: "paper", founder: "Annie Besant", year: "1914", topic: "congress", note: "Home Rule campaign paper." },

  { name: "Swaraj Party", type: "org", founder: "C.R. Das and Motilal Nehru", year: "1923", topic: "gandhi", note: "Entered the councils to obstruct them." },
  { name: "Hindustan Republican Association", type: "org", founder: "Sachindra Nath Sanyal", year: "1924", topic: "gandhi", note: "Became the HSRA in 1928." },
  { name: "Khudai Khidmatgar", type: "org", founder: "Khan Abdul Ghaffar Khan", year: "1929", topic: "gandhi", note: "'Red Shirts' of the North-West Frontier." },
  { name: "Bahishkrit Hitakarini Sabha", type: "org", founder: "B.R. Ambedkar", year: "1924", topic: "gandhi", note: "For the depressed classes." },
  { name: "Young India", type: "paper", founder: "Mahatma Gandhi", year: "1919", topic: "gandhi", note: "Gandhi took it over in 1919; also ran Navajivan and Harijan." },

  { name: "Forward Bloc", type: "org", founder: "Subhas Chandra Bose", year: "1939", topic: "freedom", note: "Formed after he left the Congress presidency." },
  { name: "Congress Socialist Party", type: "org", founder: "Jayaprakash Narayan and Acharya Narendra Dev", year: "1934", topic: "freedom", note: "Socialist group inside the Congress." },
  { name: "National Herald", type: "paper", founder: "Jawaharlal Nehru", year: "1938", topic: "freedom", note: "Published from Lucknow." },
];

// ───────────────────────── battles ─────────────────────────
// `winner` defeated `loser`.

export const BATTLES = [
  { name: "Battle of Colachel", year: "1741", winner: "Marthanda Varma of Travancore", loser: "The Dutch", topic: "company" },
  { name: "Battle of Plassey", year: "1757", winner: "Robert Clive", loser: "Siraj-ud-Daulah", topic: "company" },
  { name: "Battle of Wandiwash", year: "1760", winner: "Eyre Coote", loser: "The French under Count de Lally", topic: "company" },
  { name: "Battle of Buxar", year: "1764", winner: "Hector Munro", loser: "Mir Qasim, Shuja-ud-Daulah and Shah Alam II", topic: "company" },
  { name: "Battle of Porto Novo", year: "1781", winner: "Eyre Coote", loser: "Hyder Ali", topic: "company" },
  { name: "Siege of Seringapatam", year: "1799", winner: "General George Harris", loser: "Tipu Sultan", topic: "company" },
  { name: "Battle of Assaye", year: "1803", winner: "Arthur Wellesley", loser: "The Scindia and Bhonsle armies", topic: "company" },
  { name: "Battle of Sobraon", year: "1846", winner: "Hugh Gough", loser: "The Sikh Khalsa army", topic: "company" },
];
