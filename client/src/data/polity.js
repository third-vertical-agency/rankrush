// Indian Polity & Constitution for SSC / state PSC / railway style exams.
// Feeds the Study screen and src/lib/polityQuestions.js.
//
// Conventions:
// - MCQS: `options[0]` is always the correct answer (options are shuffled).
// - Table rows become generated questions (both directions for articles and
//   schedules), so subjects must be unique and read well after "deals with".

export const TOPICS = [
  {
    id: "making",
    emoji: "🖋️",
    title: "Making of the Constitution",
    short: "Making & sources",
    period: "1946 – 1950",
    summary:
      "The Constituent Assembly, the Drafting Committee, the features borrowed from other constitutions and the twelve Schedules.",
    points: [
      "The Constituent Assembly was formed under the Cabinet Mission Plan (1946) and first met on 9 December 1946. Sachchidananda Sinha was the temporary chairman; Rajendra Prasad was elected permanent President.",
      "Nehru moved the Objectives Resolution on 13 December 1946; it became the basis of the Preamble.",
      "B.R. Ambedkar chaired the Drafting Committee; B.N. Rau was the constitutional adviser.",
      "The Constitution was adopted on 26 November 1949 (Constitution Day) and came into force on 26 January 1950. It took 2 years, 11 months and 18 days.",
      "The original Constitution had 395 Articles, 22 Parts and 8 Schedules; it now has 12 Schedules. Prem Behari Narain Raizada hand-wrote the original.",
      "Borrowed features: parliamentary system and rule of law (Britain), Fundamental Rights and judicial review (USA), DPSP (Ireland), emergency provisions (Germany), Fundamental Duties (USSR), Concurrent List (Australia), strong centre (Canada), amendment procedure (South Africa).",
      "Article 1: 'India, that is Bharat, shall be a Union of States.' Article 3 lets Parliament form new states and change boundaries.",
    ],
    timeline: [
      { year: "1946", event: "Cabinet Mission Plan; Constituent Assembly formed" },
      { year: "9 Dec 1946", event: "First meeting of the Constituent Assembly" },
      { year: "13 Dec 1946", event: "Objectives Resolution moved by Nehru" },
      { year: "29 Aug 1947", event: "Drafting Committee set up under Ambedkar" },
      { year: "26 Nov 1949", event: "Constitution adopted" },
      { year: "26 Jan 1950", event: "Constitution comes into force" },
    ],
  },
  {
    id: "rights",
    emoji: "⚖️",
    title: "Preamble, Citizenship & Fundamental Rights",
    short: "Fundamental Rights",
    period: "Parts II – III",
    summary:
      "The Preamble's ideals, citizenship, and the six Fundamental Rights (Articles 12–35) with the writs that protect them.",
    points: [
      "The Preamble declares India a Sovereign, Socialist, Secular, Democratic Republic; 'Socialist', 'Secular' and 'Integrity' were added by the 42nd Amendment (1976).",
      "The Preamble is part of the Constitution (Kesavananda Bharati, 1973). K.M. Munshi called it the 'political horoscope'.",
      "Citizenship is in Part II (Articles 5–11); Parliament made the Citizenship Act, 1955. India has single citizenship.",
      "Fundamental Rights are in Part III. Six rights: equality (14–18), freedom (19–22), against exploitation (23–24), religion (25–28), cultural and educational (29–30), constitutional remedies (32).",
      "The right to property was removed from Part III by the 44th Amendment (1978); it is now a legal right under Article 300A.",
      "Ambedkar called Article 32 the 'heart and soul' of the Constitution.",
      "Writs: habeas corpus (produce the body), mandamus (we command), prohibition, certiorari, quo warranto (by what authority).",
      "Article 21A (right to education, ages 6–14) was added by the 86th Amendment (2002). The Maneka Gandhi case (1978) widened Article 21.",
    ],
    timeline: [
      { year: "1955", event: "Citizenship Act" },
      { year: "1973", event: "Kesavananda Bharati — basic structure" },
      { year: "1976", event: "42nd Amendment changes the Preamble" },
      { year: "1978", event: "44th Amendment; Maneka Gandhi case" },
      { year: "2002", event: "86th Amendment — right to education" },
    ],
  },
  {
    id: "dpsp",
    emoji: "🧭",
    title: "Directive Principles & Fundamental Duties",
    short: "DPSP & Duties",
    period: "Parts IV – IVA",
    summary:
      "Non-justiciable guidelines for the state (Articles 36–51) and the citizen's Fundamental Duties (Article 51A).",
    points: [
      "Directive Principles of State Policy are in Part IV (Articles 36–51), borrowed from Ireland. Courts cannot enforce them, but they are fundamental in governance.",
      "They include socialist (39, 39A, 41–43), Gandhian (40, 43, 46, 47, 48) and liberal-intellectual (44, 45, 48A, 49–51) principles.",
      "Article 40: village panchayats; Article 44: uniform civil code; Article 48A: environment and wildlife; Article 50: separate judiciary from executive.",
      "The Minerva Mills case (1980) held that the balance between Fundamental Rights and DPSP is part of the basic structure.",
      "Fundamental Duties (Part IVA, Article 51A) were added by the 42nd Amendment on the Swaran Singh Committee's advice; they come from the USSR.",
      "There were 10 duties originally; the 11th — parents to give children aged 6–14 the chance of education — was added by the 86th Amendment (2002).",
    ],
    timeline: [
      { year: "1976", event: "Swaran Singh Committee; 42nd Amendment adds Fundamental Duties" },
      { year: "1980", event: "Minerva Mills judgment" },
      { year: "2002", event: "86th Amendment adds the 11th duty" },
    ],
  },
  {
    id: "executive",
    emoji: "🏛️",
    title: "Union Executive",
    short: "President & PM",
    period: "Articles 52 – 78",
    summary:
      "The President, Vice-President, Prime Minister, Council of Ministers and Attorney General.",
    points: [
      "The President is elected by an electoral college of the elected members of both Houses of Parliament and of the state assemblies (including Delhi and Puducherry). Minimum age 35, term 5 years.",
      "The Chief Justice of India administers the oath; the President resigns to the Vice-President and is removed by impeachment (Article 61). Election disputes go to the Supreme Court.",
      "The President has a pocket veto (keeping a bill pending indefinitely) — used by Zail Singh in 1986 on the Indian Post Office (Amendment) Bill.",
      "The Vice-President is ex-officio Chairman of the Rajya Sabha. Rajendra Prasad was the first President and S. Radhakrishnan the first Vice-President.",
      "The Council of Ministers is collectively responsible to the Lok Sabha (Article 75). Its size is capped at 15% of the Lok Sabha by the 91st Amendment.",
      "The Attorney General (Article 76) is the highest law officer and can speak in Parliament without being a member.",
    ],
    timeline: [
      { year: "1950", event: "Rajendra Prasad becomes the first President" },
      { year: "1952", event: "S. Radhakrishnan becomes the first Vice-President" },
      { year: "1986", event: "Pocket veto on the Indian Post Office Bill" },
      { year: "2003", event: "91st Amendment caps the Council of Ministers" },
    ],
  },
  {
    id: "parliament",
    emoji: "🗳️",
    title: "Parliament",
    short: "Parliament",
    period: "Articles 79 – 123",
    summary:
      "The President, Lok Sabha and Rajya Sabha; bills, the budget, joint sittings and parliamentary procedure.",
    points: [
      "Parliament = President + Lok Sabha + Rajya Sabha (Article 79).",
      "Rajya Sabha: up to 250 members (238 elected + 12 nominated), a permanent House; members serve 6 years, one-third retire every 2 years. Minimum age 30 (25 for the Lok Sabha).",
      "A Money Bill (Article 110) can be introduced only in the Lok Sabha; the Speaker certifies it; the Rajya Sabha can delay it for at most 14 days.",
      "Joint sittings (Article 108) are presided over by the Speaker. There have been three: 1961 (Dowry Prohibition), 1978 (Banking Service Commission repeal) and 2002 (Prevention of Terrorism).",
      "The Union Budget is the Annual Financial Statement (Article 112). The President's ordinance power is Article 123.",
      "Quorum is one-tenth of the total membership. Zero Hour, an Indian innovation, comes right after Question Hour.",
      "G.V. Mavalankar was the first Speaker of the Lok Sabha.",
    ],
    timeline: [
      { year: "1952", event: "First Lok Sabha; G.V. Mavalankar Speaker" },
      { year: "1961", event: "First joint sitting (Dowry Prohibition Bill)" },
      { year: "1978", event: "Second joint sitting" },
      { year: "2002", event: "Third joint sitting (Prevention of Terrorism Bill)" },
      { year: "2023", event: "New Parliament building inaugurated" },
    ],
  },
  {
    id: "judiciary",
    emoji: "👨‍⚖️",
    title: "Judiciary",
    short: "Judiciary",
    period: "Articles 124 – 147, 214 – 231",
    summary:
      "The Supreme Court and High Courts: jurisdiction, judges, landmark cases and judicial review.",
    points: [
      "The Supreme Court was inaugurated on 28 January 1950; H.J. Kania was the first Chief Justice.",
      "Judges retire at 65 (Supreme Court) and 62 (High Courts); they are removed by Parliament by a special majority for proved misbehaviour or incapacity.",
      "Jurisdiction: original (Article 131), writ (Article 32; High Courts under 226), appellate, advisory (Article 143), review (Article 137); court of record (Article 129).",
      "Basic structure doctrine: Kesavananda Bharati (1973). Collegium system: Second Judges case (1993).",
      "Public Interest Litigation was pioneered by Justices P.N. Bhagwati and V.R. Krishna Iyer.",
      "There are 25 High Courts; the Punjab and Haryana High Court sits at Chandigarh. Lok Adalats got statutory status under the Legal Services Authorities Act, 1987.",
    ],
    timeline: [
      { year: "28 Jan 1950", event: "Supreme Court inaugurated" },
      { year: "1973", event: "Kesavananda Bharati case" },
      { year: "1987", event: "Legal Services Authorities Act" },
      { year: "1993", event: "Second Judges case — collegium" },
    ],
  },
  {
    id: "states",
    emoji: "🏘️",
    title: "States, Local Government & Emergency",
    short: "States & panchayats",
    period: "Parts VI, IX, IXA, XVIII",
    summary:
      "The Governor and state legislature, Panchayati Raj and municipalities, and the three kinds of emergency.",
    points: [
      "The Governor is appointed by the President (Article 155); minimum age 35. The Governor can issue ordinances (Article 213) and grant pardons (Article 161).",
      "Six states have Legislative Councils: Andhra Pradesh, Telangana, Uttar Pradesh, Bihar, Maharashtra and Karnataka. Parliament can create or abolish them (Article 169).",
      "The Balwant Rai Mehta Committee (1957) recommended three-tier Panchayati Raj; it began at Nagaur, Rajasthan, on 2 October 1959.",
      "The 73rd and 74th Amendments (1992) gave panchayats (Part IX, 11th Schedule) and municipalities (Part IXA, 12th Schedule) constitutional status, with at least one-third seats for women and 5-year terms.",
      "Emergencies: national (Article 352 — declared in 1962, 1971 and 1975), President's Rule (Article 356) and financial (Article 360 — never declared).",
      "The 44th Amendment replaced 'internal disturbance' with 'armed rebellion' as a ground for national emergency.",
      "The Sarkaria Commission (1983) examined Centre–state relations.",
    ],
    timeline: [
      { year: "1957", event: "Balwant Rai Mehta Committee" },
      { year: "2 Oct 1959", event: "Panchayati Raj begins at Nagaur" },
      { year: "1962", event: "First national emergency (China war)" },
      { year: "1975", event: "Internal emergency declared" },
      { year: "1983", event: "Sarkaria Commission set up" },
      { year: "1992", event: "73rd and 74th Amendments" },
    ],
  },
  {
    id: "bodies",
    emoji: "🏢",
    title: "Constitutional Bodies & Amendments",
    short: "Bodies & amendments",
    period: "Articles 148, 280, 315, 324, 368",
    summary:
      "The Election Commission, CAG, Finance Commission and UPSC, how the Constitution is amended, and the amendments examiners ask about most.",
    points: [
      "Election Commission (Article 324): the Chief Election Commissioner and two Election Commissioners. Sukumar Sen was the first CEC.",
      "The Comptroller and Auditor General (Article 148) is the guardian of the public purse.",
      "The Finance Commission (Article 280) is set up every five years to divide taxes between the Centre and states.",
      "UPSC and state PSCs: Article 315. Hindi in Devanagari is the official language of the Union (Article 343).",
      "Statutory, not constitutional: NITI Aayog (replaced the Planning Commission in 2015) and the National Human Rights Commission (1993).",
      "Article 368 sets out the amendment procedure. The 42nd Amendment (1976) is called the 'mini-Constitution'.",
      "The GST Council (Article 279A, 101st Amendment) is chaired by the Union Finance Minister.",
    ],
    timeline: [
      { year: "1950", event: "Election Commission set up" },
      { year: "1951", event: "1st Amendment" },
      { year: "1976", event: "42nd Amendment" },
      { year: "1992", event: "73rd and 74th Amendments" },
      { year: "2016", event: "101st Amendment — GST" },
      { year: "2023", event: "106th Amendment — women's reservation" },
    ],
  },
];

export const TOPIC_IDS = TOPICS.map((t) => t.id);

// ───────────────────────── exam-style MCQs ─────────────────────────
// options[0] is the correct answer.

export const MCQS = [
  // making
  { topic: "making", q: "The Constituent Assembly first met on —", options: ["9 December 1946", "26 November 1949", "15 August 1947", "26 January 1950"], explain: "Sachchidananda Sinha was the temporary chairman." },
  { topic: "making", q: "Who was the permanent President of the Constituent Assembly?", options: ["Rajendra Prasad", "B.R. Ambedkar", "Sachchidananda Sinha", "Jawaharlal Nehru"], explain: "He was elected on 11 December 1946." },
  { topic: "making", q: "Who chaired the Drafting Committee?", options: ["B.R. Ambedkar", "Rajendra Prasad", "K.M. Munshi", "B.N. Rau"], explain: "Ambedkar is called the chief architect of the Constitution." },
  { topic: "making", q: "Who moved the Objectives Resolution in the Constituent Assembly?", options: ["Jawaharlal Nehru", "B.R. Ambedkar", "Sardar Patel", "Rajendra Prasad"], explain: "On 13 December 1946; it became the Preamble." },
  { topic: "making", q: "The Constitution was adopted on —", options: ["26 November 1949", "26 January 1950", "15 August 1947", "9 December 1946"], explain: "26 November is observed as Constitution Day (Samvidhan Divas)." },
  { topic: "making", q: "The Constituent Assembly was formed under the —", options: ["Cabinet Mission Plan", "Cripps Mission", "Mountbatten Plan", "Government of India Act, 1935"], explain: "The Cabinet Mission Plan of 1946." },
  { topic: "making", q: "Who was the constitutional adviser to the Constituent Assembly?", options: ["B.N. Rau", "K.M. Munshi", "Alladi Krishnaswamy Iyer", "H.V. Kamath"], explain: "Sir Benegal Narsing Rau prepared the first draft." },
  { topic: "making", q: "How long did the Constituent Assembly take to frame the Constitution?", options: ["2 years, 11 months, 18 days", "3 years, 2 months, 10 days", "2 years, 6 months", "1 year, 11 months"], explain: "From 9 December 1946 to 26 November 1949." },
  { topic: "making", q: "The original Constitution (1950) had how many Schedules?", options: ["8", "12", "10", "22"], explain: "395 Articles, 22 Parts and 8 Schedules; now 12 Schedules." },
  { topic: "making", q: "Who hand-wrote (calligraphed) the original Constitution?", options: ["Prem Behari Narain Raizada", "Nandalal Bose", "Beohar Rammanohar Sinha", "Raja Ravi Varma"], explain: "Nandalal Bose and his students decorated the pages." },

  // rights
  { topic: "rights", q: "Which words were added to the Preamble by the 42nd Amendment?", options: ["Socialist, Secular and Integrity", "Sovereign, Democratic and Republic", "Justice, Liberty and Equality", "Fraternity, Dignity and Unity"], explain: "The 42nd Amendment (1976) is the only one to change the Preamble." },
  { topic: "rights", q: "In which case did the Supreme Court hold that the Preamble is part of the Constitution?", options: ["Kesavananda Bharati", "Berubari Union", "Golaknath", "Minerva Mills"], explain: "Berubari (1960) had said it was not; Kesavananda (1973) reversed this." },
  { topic: "rights", q: "Who called the Preamble the 'political horoscope' of India?", options: ["K.M. Munshi", "B.R. Ambedkar", "Ernest Barker", "Thakurdas Bhargava"], explain: "K.M. Munshi." },
  { topic: "rights", q: "The right to property is now a —", options: ["Legal right under Article 300A", "Fundamental Right under Article 31", "Directive Principle", "Fundamental Duty"], explain: "The 44th Amendment (1978) removed it from Part III." },
  { topic: "rights", q: "Fundamental Rights are in which Part of the Constitution?", options: ["Part III", "Part IV", "Part II", "Part IVA"], explain: "Part III, Articles 12–35." },
  { topic: "rights", q: "Who called Article 32 the 'heart and soul' of the Constitution?", options: ["B.R. Ambedkar", "Jawaharlal Nehru", "Rajendra Prasad", "Alladi Krishnaswamy Iyer"], explain: "Article 32 is the right to constitutional remedies." },
  { topic: "rights", q: "Which writ orders that a detained person be produced before the court?", options: ["Habeas corpus", "Mandamus", "Certiorari", "Quo warranto"], explain: "Habeas corpus means 'to have the body'." },
  { topic: "rights", q: "The writ meaning 'we command' is —", options: ["Mandamus", "Prohibition", "Habeas corpus", "Certiorari"], explain: "Mandamus orders a public official to do their duty." },
  { topic: "rights", q: "Which writ asks 'by what authority' a person holds a public office?", options: ["Quo warranto", "Mandamus", "Prohibition", "Certiorari"], explain: "Quo warranto." },
  { topic: "rights", q: "The right to education under Article 21A covers children aged —", options: ["6 to 14 years", "5 to 15 years", "3 to 12 years", "6 to 18 years"], explain: "Added by the 86th Amendment (2002)." },
  { topic: "rights", q: "How many Fundamental Rights does the Constitution now guarantee?", options: ["Six", "Seven", "Five", "Eight"], explain: "Originally seven; the right to property was removed." },
  { topic: "rights", q: "Which case widened the meaning of 'personal liberty' under Article 21?", options: ["Maneka Gandhi v. Union of India", "A.K. Gopalan v. State of Madras", "Shankari Prasad case", "S.R. Bommai case"], explain: "Maneka Gandhi (1978) required a 'just, fair and reasonable' procedure." },

  // dpsp
  { topic: "dpsp", q: "Directive Principles of State Policy are in —", options: ["Part IV", "Part III", "Part IVA", "Part V"], explain: "Articles 36–51." },
  { topic: "dpsp", q: "Directive Principles are —", options: ["Not enforceable by courts", "Enforceable by the Supreme Court only", "Enforceable by High Courts only", "Suspended during an emergency"], explain: "They are non-justiciable but fundamental in governance (Article 37)." },
  { topic: "dpsp", q: "Fundamental Duties were added on the recommendation of the —", options: ["Swaran Singh Committee", "Sarkaria Commission", "Balwant Rai Mehta Committee", "Verma Committee"], explain: "By the 42nd Amendment, 1976." },
  { topic: "dpsp", q: "Fundamental Duties are listed in —", options: ["Article 51A", "Article 51", "Article 32", "Article 368"], explain: "Part IVA has a single Article, 51A." },
  { topic: "dpsp", q: "How many Fundamental Duties are there now?", options: ["11", "10", "12", "9"], explain: "The 86th Amendment added the 11th." },
  { topic: "dpsp", q: "Which Fundamental Duty was added by the 86th Amendment?", options: ["Parents to give children aged 6–14 opportunities for education", "To protect the environment", "To pay taxes", "To vote in elections"], explain: "Added in 2002 along with Article 21A." },
  { topic: "dpsp", q: "Which case held that the balance between Fundamental Rights and DPSP is a basic feature of the Constitution?", options: ["Minerva Mills", "Kesavananda Bharati", "Golaknath", "Champakam Dorairajan"], explain: "Minerva Mills v. Union of India (1980)." },
  { topic: "dpsp", q: "Which of these is a Gandhian Directive Principle?", options: ["Organisation of village panchayats", "Uniform civil code", "Separation of judiciary from executive", "Promotion of international peace"], explain: "Article 40; the others are liberal-intellectual principles." },

  // executive
  { topic: "executive", q: "The minimum age to be elected President of India is —", options: ["35 years", "30 years", "25 years", "40 years"], explain: "Article 58." },
  { topic: "executive", q: "Who administers the oath of office to the President?", options: ["The Chief Justice of India", "The Vice-President", "The Speaker of the Lok Sabha", "The Prime Minister"], explain: "In the CJI's absence, the senior-most Supreme Court judge." },
  { topic: "executive", q: "The President submits his resignation to the —", options: ["Vice-President", "Chief Justice of India", "Prime Minister", "Speaker of the Lok Sabha"], explain: "Article 56." },
  { topic: "executive", q: "The Vice-President is the ex-officio Chairman of the —", options: ["Rajya Sabha", "Lok Sabha", "NITI Aayog", "Inter-State Council"], explain: "Article 64." },
  { topic: "executive", q: "Who elects the President of India?", options: ["Elected MPs and elected MLAs of states and Delhi/Puducherry", "All members of Parliament only", "The people directly", "The Lok Sabha only"], explain: "Nominated members do not vote in the presidential election." },
  { topic: "executive", q: "The Council of Ministers is collectively responsible to the —", options: ["Lok Sabha", "Rajya Sabha", "President", "Parliament as a whole"], explain: "Article 75(3)." },
  { topic: "executive", q: "Who is the highest law officer of the Government of India?", options: ["Attorney General", "Solicitor General", "Chief Justice of India", "Law Minister"], explain: "Article 76." },
  { topic: "executive", q: "Disputes about the election of the President are decided by the —", options: ["Supreme Court", "Election Commission", "Parliament", "Delhi High Court"], explain: "Article 71." },
  { topic: "executive", q: "Which President used the pocket veto on the Indian Post Office (Amendment) Bill, 1986?", options: ["Zail Singh", "R. Venkataraman", "Neelam Sanjiva Reddy", "Fakhruddin Ali Ahmed"], explain: "He neither signed nor returned the bill." },
  { topic: "executive", q: "Who was the first Vice-President of India?", options: ["S. Radhakrishnan", "Zakir Husain", "V.V. Giri", "Rajendra Prasad"], explain: "1952–62; he later became President." },

  // parliament
  { topic: "parliament", q: "The Parliament of India consists of —", options: ["The President, Lok Sabha and Rajya Sabha", "Lok Sabha and Rajya Sabha only", "Lok Sabha, Rajya Sabha and the Prime Minister", "The President and Lok Sabha only"], explain: "Article 79." },
  { topic: "parliament", q: "The maximum strength of the Rajya Sabha is —", options: ["250", "245", "238", "552"], explain: "238 elected + 12 nominated." },
  { topic: "parliament", q: "Members of the Rajya Sabha are elected for —", options: ["6 years", "5 years", "4 years", "Life"], explain: "One-third retire every two years." },
  { topic: "parliament", q: "Who certifies whether a bill is a Money Bill?", options: ["The Speaker of the Lok Sabha", "The President", "The Finance Minister", "The Chairman of the Rajya Sabha"], explain: "The Speaker's decision is final." },
  { topic: "parliament", q: "A joint sitting of Parliament is presided over by the —", options: ["Speaker of the Lok Sabha", "President", "Vice-President", "Prime Minister"], explain: "Article 108 and Article 118(4)." },
  { topic: "parliament", q: "For how long can the Rajya Sabha withhold a Money Bill?", options: ["14 days", "30 days", "6 months", "3 months"], explain: "After 14 days it is deemed passed." },
  { topic: "parliament", q: "The quorum for a sitting of either House is —", options: ["One-tenth of the total members", "One-third of the total members", "One-half of the total members", "One-fourth of the total members"], explain: "Article 100(3)." },
  { topic: "parliament", q: "'Zero Hour' in Parliament starts —", options: ["Immediately after Question Hour", "At 12 midnight", "Before Question Hour", "At the end of the day"], explain: "An Indian parliamentary innovation, not in the rules." },
  { topic: "parliament", q: "Who was the first Speaker of the Lok Sabha?", options: ["G.V. Mavalankar", "M.A. Ayyangar", "Hukam Singh", "Neelam Sanjiva Reddy"], explain: "Ganesh Vasudev Mavalankar (1952–56)." },
  { topic: "parliament", q: "Which bill was passed at the joint sitting of 2002?", options: ["Prevention of Terrorism Bill", "Dowry Prohibition Bill", "Banking Service Commission (Repeal) Bill", "Goods and Services Tax Bill"], explain: "The 1961 and 1978 joint sittings passed the other two." },
  { topic: "parliament", q: "The minimum age to become a member of the Rajya Sabha is —", options: ["30 years", "25 years", "35 years", "21 years"], explain: "25 for the Lok Sabha." },

  // judiciary
  { topic: "judiciary", q: "Who was the first Chief Justice of India?", options: ["H.J. Kania", "M. Patanjali Sastri", "B.K. Mukherjea", "S.R. Das"], explain: "Harilal Jekisundas Kania (1950–51)." },
  { topic: "judiciary", q: "Supreme Court judges retire at the age of —", options: ["65", "62", "60", "70"], explain: "High Court judges retire at 62." },
  { topic: "judiciary", q: "The 'basic structure' doctrine was laid down in —", options: ["Kesavananda Bharati case", "Golaknath case", "Minerva Mills case", "Shankari Prasad case"], explain: "1973, by a 13-judge bench." },
  { topic: "judiciary", q: "Public Interest Litigation in India was pioneered by —", options: ["Justice P.N. Bhagwati", "Justice H.R. Khanna", "Justice Y.V. Chandrachud", "Justice M. Hidayatullah"], explain: "Along with Justice V.R. Krishna Iyer." },
  { topic: "judiciary", q: "The collegium system of appointing judges came from the —", options: ["Second Judges case (1993)", "First Judges case (1981)", "Kesavananda Bharati case (1973)", "NJAC case (2015)"], explain: "The 1998 Third Judges case refined it." },
  { topic: "judiciary", q: "The Punjab and Haryana High Court is located at —", options: ["Chandigarh", "Amritsar", "Gurugram", "Shimla"], explain: "It also serves the UT of Chandigarh." },
  { topic: "judiciary", q: "Lok Adalats got statutory status under the —", options: ["Legal Services Authorities Act, 1987", "Code of Civil Procedure, 1908", "Arbitration Act, 1996", "Gram Nyayalaya Act, 2008"], explain: "The Act came into force in 1995." },
  { topic: "judiciary", q: "Judges of the Supreme Court can be removed by —", options: ["Parliament, by a special majority, for proved misbehaviour or incapacity", "The President alone", "The Chief Justice of India", "The Prime Minister on the Law Minister's advice"], explain: "The President issues the order after the address passes both Houses." },
  { topic: "judiciary", q: "The Supreme Court was inaugurated on —", options: ["28 January 1950", "26 January 1950", "15 August 1947", "26 November 1949"], explain: "Two days after the Constitution came into force." },

  // states
  { topic: "states", q: "The Governor of a state is appointed by the —", options: ["President", "Chief Minister", "Prime Minister", "Chief Justice of the High Court"], explain: "Article 155." },
  { topic: "states", q: "Panchayati Raj was first introduced at —", options: ["Nagaur, Rajasthan", "Anantapur, Andhra Pradesh", "Sabarmati, Gujarat", "Wardha, Maharashtra"], explain: "Nehru launched it on 2 October 1959." },
  { topic: "states", q: "Three-tier Panchayati Raj was recommended by the —", options: ["Balwant Rai Mehta Committee", "Ashok Mehta Committee", "L.M. Singhvi Committee", "Sarkaria Commission"], explain: "In 1957; the Ashok Mehta Committee (1978) suggested two tiers." },
  { topic: "states", q: "At least what share of seats in panchayats is reserved for women?", options: ["One-third", "One-half", "One-fourth", "One-fifth"], explain: "Under the 73rd Amendment; many states give 50%." },
  { topic: "states", q: "How many times has a national emergency been declared in India?", options: ["Three", "Two", "Once", "Never"], explain: "1962, 1971 and 1975." },
  { topic: "states", q: "How many times has a financial emergency (Article 360) been declared?", options: ["Never", "Once", "Twice", "Three times"], explain: "It has never been used." },
  { topic: "states", q: "How many states have a Legislative Council?", options: ["Six", "Seven", "Five", "Nine"], explain: "Andhra Pradesh, Telangana, Uttar Pradesh, Bihar, Maharashtra, Karnataka." },
  { topic: "states", q: "Which amendment replaced 'internal disturbance' with 'armed rebellion' in Article 352?", options: ["44th Amendment", "42nd Amendment", "38th Amendment", "52nd Amendment"], explain: "The 44th Amendment (1978)." },
  { topic: "states", q: "The Sarkaria Commission examined —", options: ["Centre–state relations", "Panchayati Raj", "Electoral reforms", "Official language"], explain: "Set up in 1983." },

  // bodies
  { topic: "bodies", q: "The CAG is called the guardian of the —", options: ["Public purse", "Constitution", "Fundamental Rights", "Parliament"], explain: "Article 148." },
  { topic: "bodies", q: "The Election Commission at present consists of —", options: ["The CEC and two Election Commissioners", "Only the Chief Election Commissioner", "The CEC and four Election Commissioners", "The CEC and one Election Commissioner"], explain: "A multi-member body since 1993." },
  { topic: "bodies", q: "Who was the first Chief Election Commissioner of India?", options: ["Sukumar Sen", "T.N. Seshan", "K.V.K. Sundaram", "S.P. Sen Verma"], explain: "He conducted the first general election (1951–52)." },
  { topic: "bodies", q: "The Finance Commission is constituted every —", options: ["5 years", "4 years", "6 years", "10 years"], explain: "Article 280." },
  { topic: "bodies", q: "Which amendment is called the 'mini-Constitution'?", options: ["42nd Amendment", "44th Amendment", "73rd Amendment", "1st Amendment"], explain: "The 42nd Amendment (1976) made sweeping changes." },
  { topic: "bodies", q: "Which of these is NOT a constitutional body?", options: ["NITI Aayog", "Election Commission", "Finance Commission", "UPSC"], explain: "NITI Aayog was set up by a cabinet resolution in 2015." },
  { topic: "bodies", q: "The GST Council is chaired by the —", options: ["Union Finance Minister", "Prime Minister", "RBI Governor", "President"], explain: "Article 279A." },
  { topic: "bodies", q: "The official language of the Union is —", options: ["Hindi in Devanagari script", "Hindi and English equally", "English", "Hindi in Roman script"], explain: "Article 343; English continues as an associate language." },
  { topic: "bodies", q: "The National Human Rights Commission is a —", options: ["Statutory body", "Constitutional body", "Executive body", "Non-governmental organisation"], explain: "Set up under the Protection of Human Rights Act, 1993." },
];

// ───────────────────────── Articles ─────────────────────────
// `subject` follows "Article X deals with ...".

export const ARTICLES = [
  { num: "Article 1", subject: "India as a Union of States", topic: "making" },
  { num: "Article 3", subject: "formation of new states and alteration of boundaries", topic: "making" },

  { num: "Article 12", subject: "the definition of 'State'", topic: "rights" },
  { num: "Article 14", subject: "equality before law", topic: "rights" },
  { num: "Article 15", subject: "prohibition of discrimination on grounds of religion, race, caste, sex or place of birth", topic: "rights" },
  { num: "Article 16", subject: "equality of opportunity in public employment", topic: "rights" },
  { num: "Article 17", subject: "abolition of untouchability", topic: "rights" },
  { num: "Article 18", subject: "abolition of titles", topic: "rights" },
  { num: "Article 19", subject: "protection of six freedoms, including speech and expression", topic: "rights" },
  { num: "Article 21", subject: "protection of life and personal liberty", topic: "rights" },
  { num: "Article 21A", subject: "the right to education", topic: "rights" },
  { num: "Article 23", subject: "prohibition of traffic in human beings and forced labour", topic: "rights" },
  { num: "Article 24", subject: "prohibition of employment of children in factories", topic: "rights" },
  { num: "Article 25", subject: "freedom of conscience and religion", topic: "rights" },
  { num: "Article 30", subject: "the right of minorities to set up educational institutions", topic: "rights" },
  { num: "Article 32", subject: "the right to constitutional remedies", topic: "rights" },

  { num: "Article 39A", subject: "equal justice and free legal aid", topic: "dpsp" },
  { num: "Article 40", subject: "organisation of village panchayats", topic: "dpsp" },
  { num: "Article 44", subject: "a uniform civil code", topic: "dpsp" },
  { num: "Article 45", subject: "early childhood care and education for children below six", topic: "dpsp" },
  { num: "Article 48A", subject: "protection of the environment, forests and wildlife", topic: "dpsp" },
  { num: "Article 50", subject: "separation of the judiciary from the executive", topic: "dpsp" },
  { num: "Article 51", subject: "promotion of international peace and security", topic: "dpsp" },
  { num: "Article 51A", subject: "Fundamental Duties", topic: "dpsp" },

  { num: "Article 52", subject: "the office of the President of India", topic: "executive" },
  { num: "Article 61", subject: "the impeachment of the President", topic: "executive" },
  { num: "Article 63", subject: "the office of the Vice-President", topic: "executive" },
  { num: "Article 72", subject: "the pardoning power of the President", topic: "executive" },
  { num: "Article 74", subject: "the Council of Ministers to aid and advise the President", topic: "executive" },
  { num: "Article 76", subject: "the Attorney General for India", topic: "executive" },

  { num: "Article 79", subject: "the constitution of Parliament", topic: "parliament" },
  { num: "Article 108", subject: "joint sittings of both Houses", topic: "parliament" },
  { num: "Article 110", subject: "the definition of a Money Bill", topic: "parliament" },
  { num: "Article 112", subject: "the Annual Financial Statement (Budget)", topic: "parliament" },
  { num: "Article 123", subject: "the ordinance-making power of the President", topic: "parliament" },

  { num: "Article 124", subject: "establishment of the Supreme Court", topic: "judiciary" },
  { num: "Article 129", subject: "the Supreme Court as a court of record", topic: "judiciary" },
  { num: "Article 131", subject: "the original jurisdiction of the Supreme Court", topic: "judiciary" },
  { num: "Article 137", subject: "review of judgments by the Supreme Court", topic: "judiciary" },
  { num: "Article 143", subject: "the President's power to consult the Supreme Court", topic: "judiciary" },
  { num: "Article 226", subject: "the power of High Courts to issue writs", topic: "judiciary" },

  { num: "Article 155", subject: "appointment of the Governor", topic: "states" },
  { num: "Article 161", subject: "the pardoning power of the Governor", topic: "states" },
  { num: "Article 169", subject: "abolition or creation of Legislative Councils", topic: "states" },
  { num: "Article 213", subject: "the ordinance-making power of the Governor", topic: "states" },
  { num: "Article 352", subject: "proclamation of national emergency", topic: "states" },
  { num: "Article 356", subject: "President's Rule in a state", topic: "states" },
  { num: "Article 360", subject: "financial emergency", topic: "states" },

  { num: "Article 148", subject: "the Comptroller and Auditor General", topic: "bodies" },
  { num: "Article 280", subject: "the Finance Commission", topic: "bodies" },
  { num: "Article 315", subject: "Public Service Commissions for the Union and states", topic: "bodies" },
  { num: "Article 324", subject: "the Election Commission", topic: "bodies" },
  { num: "Article 343", subject: "the official language of the Union", topic: "bodies" },
  { num: "Article 368", subject: "the power of Parliament to amend the Constitution", topic: "bodies" },
];

// ───────────────────────── Schedules ─────────────────────────

export const SCHEDULES = [
  { num: "First Schedule", subject: "names of the states and Union Territories", topic: "making" },
  { num: "Second Schedule", subject: "salaries and allowances of the President, Governors, judges and others", topic: "making" },
  { num: "Third Schedule", subject: "forms of oaths and affirmations", topic: "making" },
  { num: "Fourth Schedule", subject: "allocation of Rajya Sabha seats to states and UTs", topic: "making" },
  { num: "Fifth Schedule", subject: "administration of Scheduled Areas and Scheduled Tribes", topic: "making" },
  { num: "Sixth Schedule", subject: "tribal areas of Assam, Meghalaya, Tripura and Mizoram", topic: "making" },
  { num: "Seventh Schedule", subject: "the Union, State and Concurrent Lists", topic: "making" },
  { num: "Eighth Schedule", subject: "the 22 recognised languages", topic: "making" },
  { num: "Ninth Schedule", subject: "laws protected from judicial review (added by the 1st Amendment)", topic: "making" },
  { num: "Tenth Schedule", subject: "anti-defection provisions", topic: "making" },
  { num: "Eleventh Schedule", subject: "the 29 subjects of panchayats", topic: "making" },
  { num: "Twelfth Schedule", subject: "the 18 subjects of municipalities", topic: "making" },
];

// ───────────────────────── borrowed features ─────────────────────────

export const SOURCES = [
  { feature: "Parliamentary system of government", country: "Britain", topic: "making" },
  { feature: "Rule of law", country: "Britain", topic: "making" },
  { feature: "Single citizenship", country: "Britain", topic: "making" },
  { feature: "Fundamental Rights", country: "USA", topic: "making" },
  { feature: "Judicial review", country: "USA", topic: "making" },
  { feature: "Impeachment of the President", country: "USA", topic: "making" },
  { feature: "Directive Principles of State Policy", country: "Ireland", topic: "making" },
  { feature: "Suspension of Fundamental Rights during an emergency", country: "Germany (Weimar)", topic: "making" },
  { feature: "Fundamental Duties", country: "USSR", topic: "making" },
  { feature: "Concurrent List", country: "Australia", topic: "making" },
  { feature: "Joint sitting of the two Houses", country: "Australia", topic: "making" },
  { feature: "Federation with a strong centre", country: "Canada", topic: "making" },
  { feature: "Residuary powers with the Union", country: "Canada", topic: "making" },
  { feature: "Procedure for amending the Constitution", country: "South Africa", topic: "making" },
  { feature: "Ideals of liberty, equality and fraternity", country: "France", topic: "making" },
  { feature: "Procedure established by law", country: "Japan", topic: "making" },
];

// ───────────────────────── Amendments ─────────────────────────
// `change` follows "Which amendment ...?".

export const AMENDMENTS = [
  { label: "1st Amendment (1951)", change: "added the Ninth Schedule", topic: "bodies" },
  { label: "7th Amendment (1956)", change: "reorganised states on linguistic lines", topic: "bodies" },
  { label: "42nd Amendment (1976)", change: "added 'Socialist', 'Secular' and 'Integrity' to the Preamble", topic: "bodies" },
  { label: "44th Amendment (1978)", change: "removed the right to property from the Fundamental Rights", topic: "bodies" },
  { label: "52nd Amendment (1985)", change: "added the anti-defection law (Tenth Schedule)", topic: "bodies" },
  { label: "61st Amendment (1989)", change: "lowered the voting age from 21 to 18", topic: "bodies" },
  { label: "73rd Amendment (1992)", change: "gave constitutional status to panchayats", topic: "bodies" },
  { label: "74th Amendment (1992)", change: "gave constitutional status to municipalities", topic: "bodies" },
  { label: "86th Amendment (2002)", change: "made elementary education a Fundamental Right", topic: "bodies" },
  { label: "91st Amendment (2003)", change: "limited the Council of Ministers to 15% of the House", topic: "bodies" },
  { label: "97th Amendment (2011)", change: "gave constitutional status to cooperative societies", topic: "bodies" },
  { label: "101st Amendment (2016)", change: "introduced the Goods and Services Tax", topic: "bodies" },
  { label: "103rd Amendment (2019)", change: "provided 10% reservation for economically weaker sections", topic: "bodies" },
  { label: "106th Amendment (2023)", change: "reserved one-third of Lok Sabha and assembly seats for women", topic: "bodies" },
];
