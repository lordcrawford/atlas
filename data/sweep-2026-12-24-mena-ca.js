// Archipelago: news sweep and audit, 24 Dec 2026, mena-ca. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- United Arab Emirates
  const aeTelecom = [
    S("The National - UAE renames telecoms regulator and gives it powers to oversee data centres (10 Dec 2026)", "https://thenationalnews.com/news/uae/2026/12/10/uae-renames-telecoms-regulator-and-gives-it-powers-to-oversee-data-centres"),
    S("Gulf News - UAE announces major changes to data centre regulation, renames TDRA under new law (10 Dec 2026)", "https://gulfnews.com/business/uae-announces-major-changes-to-data-centre-regulation-renames-tdra-under-new-law-1.500778609"),
  ];
  addNews("ae", {
    date: "2026-12-10", title: "Telecoms regulator renamed and given data-centre licensing",
    summary: "A federal decree-law renamed the Telecommunications and Digital Government Regulatory Authority the National Telecommunications Authority and gave it the classification, licensing and regulation of data centres. Its digital-government duties pass to the Federal Authority for Artificial Intelligence and Data.",
    level: "corroborated",
    note: "Licensing requirements, fees and timelines were not given in the announcement.",
    sources: aeTelecom,
  });
  addFacts("ae", {
    topic: "Institutions", date: "2026-12-10",
    text: "A federal decree-law announced on 10 December 2026 amended the telecommunications law. It renamed the Telecommunications and Digital Government Regulatory Authority the National Telecommunications Authority and widened its remit to data centres: frameworks for classifying and licensing them, technical and security standards, and licensing of data-related activities. It repealed a 2020 amendment that had given the regulator digital-government functions; those now sit with the Federal Authority for Artificial Intelligence and Data.",
    level: "corroborated",
    note: "Both reports draw on the government's announcement. Licensing requirements, fees and timelines were not given.",
    sources: aeTelecom,
  });

  // ---- Oman
  const omWaico = [
    S("Oman Observer (Oman News Agency) - HM issues Royal Decree (16 Dec 2026)", "https://omanobserver.om/article/1201234/oman/his-majesty/hm-issues-royal-decree"),
    S("Gulf News - Oman ratifies global AI agreement, seeks greater role in shaping international policy (20 Dec 2026)", "https://gulfnews.com/world/gulf/oman/oman-ratifies-global-ai-agreement-seeks-greater-role-in-shaping-international-policy-1.500790299"),
    S("Foreign Ministry of Oman - Oman joins Global AI Cooperation Organisation (17 Jul 2026)", "https://www.fm.gov.om/en/?p=51064"),
  ];
  addNews("om", {
    date: "2026-12-16", title: "Royal decree ratifies the World AI Cooperation Organization agreement",
    summary: "Sultan Haitham bin Tarik issued Royal Decree 123/2026 ratifying the agreement that set up the China-based World Artificial Intelligence Cooperation Organization, which Oman signed in Shanghai on 16 July 2026 as one of 29 founding states.",
    level: "corroborated",
    sources: omWaico,
  });
  addFacts("om", {
    topic: "International", date: "2026-12-16",
    text: "Royal Decree No. 123/2026, issued by Sultan Haitham bin Tarik on 16 December 2026, ratified the agreement establishing the World Artificial Intelligence Cooperation Organization, signed in Shanghai on 16 July 2026, and told the competent authorities to deposit the instrument of ratification. Oman was one of the 29 founding signatories; Ali bin Amer Al Shidhani, undersecretary for communications and information technology, signed for Oman. The organisation is to be based in Shanghai. Oman took part in the first meeting of its council there on 19 December 2026.",
    level: "corroborated",
    note: "The decree is reported by the Oman News Agency and Gulf News; the July signature is from the Foreign Ministry. Oman's attendance at the 19 December council meeting is from Gulf News.",
    sources: omWaico,
  });

  // ---- Kazakhstan
  const kzCyber = [
    S("Qazinform - Tokayev signs decree to strengthen Kazakhstan's cybersecurity amid AI advances (19 Dec 2026)", "https://qazinform.com/news/tokayev-signs-decree-to-strengthen-kazakhstans-cybersecurity-amid-ai-advances-18908f"),
    S("Interfax - Токаев подписал указ об усилении кибербезопасности на фоне развития ИИ (19 Dec 2026)", "https://interfax.ru/world/1137650"),
    S("Informburo.kz - Президент подписал указ об усилении кибербезопасности в условиях развития ИИ (19 Dec 2026)", "https://informburo.kz/novosti/prezident-podpisal-ukaz-ob-usilenii-kiberbezopasnosti-v-usloviiax-razvitiia-ii"),
  ];
  addNews("kz", {
    date: "2026-12-19", title: "Decree orders urgent cybersecurity measures as AI develops",
    summary: "President Tokayev signed a decree on urgent measures to strengthen cybersecurity amid the development of AI. It orders a five-year policy document, a single national cybersecurity platform using AI, and a cyber range to test and certify AI models and security tools.",
    level: "verified",
    note: "The decree was published on 19 December; Qazinform says it took effect on signing on 18 December.",
    sources: kzCyber,
  });
  addFacts("kz",
    {
      topic: "Regulation", date: "2026-12-18",
      text: "A presidential decree 'On urgent measures to strengthen cybersecurity amid the development of artificial intelligence', published on 19 December 2026, makes threats linked to AI and quantum technologies a priority of cybersecurity policy. The government must draw up a five-year policy document, assess the security of the QazTech platform and of digital-government systems, and build a single national platform at the National Cybersecurity Coordination Centre that uses AI. A cyber range is to validate and certify AI models and security tools, and datasets are to be assembled to train domestic AI models for cybersecurity. Inter-agency cyber exercises must be held at least once a year.",
      level: "verified",
      note: "Qazinform says the decree took effect on signing on 18 December 2026 and that the government must send legislative amendments to parliament by 1 July 2027.",
      sources: kzCyber,
    },
    {
      topic: "Skills & education", date: "2026-05-12",
      text: "On 12 May 2026 President Tokayev signed a decree on bringing AI into secondary education. The government was to approve by 1 July 2026 a comprehensive action plan for 2026–2029 covering personalised learning, digital infrastructure, teacher training and the protection of pupils' personal data, to propose a pilot project by 1 June, and to adopt national standards for AI use in secondary education by 1 September 2026.",
      level: "corroborated",
      note: "Whether the action plan and standards were adopted on time was not checked.",
      sources: [
        S("The Astana Times - Kazakhstan adopts decree to introduce AI into secondary education system (12 May 2026)", "https://astanatimes.com/2026/05/kazakhstan-adopts-decree-to-introduce-ai-into-secondary-education-system/"),
        S("Embassy of Kazakhstan in Ethiopia (gov.kz) - Kazakh President signs decree on introducing AI into secondary education system (15 May 2026)", "https://www.gov.kz/memleket/entities/mfa-addis-ababa/press/news/details/1221202?lang=en"),
      ],
    },
    {
      topic: "Institutions", date: "2025-12-25",
      text: "A presidential decree in force from 25 December 2025 moved from the Ministry of Artificial Intelligence and Digital Development to the National Security Committee the functions of state control over the information security of critical information and communication infrastructure.",
      level: "single",
      sources: [S("Tengrinews - National Security Committee receives some functions of the AI Ministry (26 Dec 2025)", "https://en.tengrinews.kz/laws_initiatives/national-security-committee-receives-some-functions-of-the-270578")],
    },
  );

  // ---- Uzbekistan
  const uzEdu = [
    S("UzDaily - Uzbekistan sets out plan to expand AI use in education (14 Dec 2026)", "https://www.uzdaily.uz/en/uzbekistan-sets-out-plan-to-expand-ai-use-in-education/"),
    S("Daryo - Oʻzbekistondagi maktablarda virtual oʻqituvchilar faoliyati yoʻlga qoʻyiladi (20 Dec 2026)", "https://daryo.uz/p/730390/"),
    S("Spot.uz - В Узбекистане утвердят правила изучения ИИ в школах, техникумах и вузах (14 Dec 2026)", "https://www.spot.uz/ru/2026/12/14/ai-lessons/"),
  ];
  addNews("uz", {
    date: "2026-12-10", title: "Presidential resolution brings AI into schools and universities",
    summary: "Resolution PP-419 sets out how the Five Million AI Leaders project will reach schools, colleges and universities. AI topics enter computer science lessons from 2027/2028, all teachers are to be trained, and a national framework for using AI in education is due by 1 April 2027.",
    level: "verified",
    note: "From press summaries of the resolution, not its text.",
    sources: uzEdu,
  });
  addFacts("uz", {
    topic: "Skills & education", date: "2026-12-10",
    text: "Presidential Resolution PP-419 of 10 December 2026 extends the Five Million AI Leaders project to at least five million learners in schools, colleges and universities. From the 2027/2028 school year computer science lessons must include at least four hours on AI in grades 1–4 and eight hours in grades 5–11, and all teachers are to be covered by AI training. A national framework for using AI in education, covering teacher supervision, age limits, personal data and academic integrity, is to be prepared with UNICEF by 1 April 2027. An Institute of Artificial Intelligence Industry and Research is to be set up within New Uzbekistan University.",
    level: "verified",
    note: "From press summaries of the resolution, not its text. The institute and the five-million figure are from UzDaily; the lesson hours and the framework are in UzDaily and Spot.uz.",
    sources: uzEdu,
  });

  // ---- Armenia (record gap from August 2026)
  addFacts("am", {
    topic: "Institutions", date: "2026-08-28",
    text: "On 28 August 2026 the National Assembly adopted in second and final reading, by 64 votes to 26, amendments to the Law on the Structure and Activities of the Government that rename the Ministry of High-Tech Industry the Ministry of High-Tech Industry and Artificial Intelligence. Presenting the package, the justice minister said a draft concept on the use and regulation of AI tools in public administration had been developed.",
    level: "corroborated",
    note: "The vote is from ARKA; the justice minister's remarks are from Armenpress's report of the debate the day before.",
    sources: [
      S("ARKA - Three ministries renamed in Armenia (28 Aug 2026)", "https://arka.am/en/news/politics/three-ministries-renamed-in-armenia/"),
      S("Armenpress - National Assembly considers renaming three ministries (27 Aug 2026)", "https://armenpress.am/en/article/1259038"),
    ],
  });

  // ---- Algeria
  const dzHealth = [S("Algérie Presse Service - Le ministre de la Santé procède à l'installation du \"Comité national de l'intelligence artificielle en santé\" (17 Dec 2026)", "https://www.aps.dz/fr/algerie/sante-et-environnement/mxrwe58e-le-ministre-de-la-sante-procede-a-l-installation-du-comite-national-de-l-intelligence-artificielle-en-sante")];
  addNews("dz", {
    date: "2026-12-17", title: "Health ministry sets up a national committee on AI in health",
    summary: "Health minister Mohamed Seddik Ait Messaoudene installed a National Committee on Artificial Intelligence in Health in Algiers. The ministry said the aim is to modernise the national health system.",
    level: "single",
    sources: dzHealth,
  });
  addFacts("dz", {
    topic: "Institutions", date: "2026-12-17",
    text: "On 17 December 2026 the health minister, Mohamed Seddik Ait Messaoudene, installed a National Committee on Artificial Intelligence in Health. A ministry statement said its purpose is to modernise the national health system and adapt it to scientific and technological change.",
    level: "single",
    note: "The state news agency's report of the ministry's statement; it does not give the committee's members or tasks.",
    sources: dzHealth,
  });

  // ---- Kyrgyzstan
  const kgDc = [S("24.kg - Kanaybek Tumanbaev announces plans to build large data center in Kyrgyzstan (21 Dec 2026)", "https://24.kg/en/article/kanaybek-tumanbaev-announces-plans-to-build-large-data-center-in-kyrgyzstan")];
  addNews("kg", {
    date: "2026-12-19", title: "Kyrgyzstan says it plans a large data centre",
    summary: "At the first council meeting of the World Artificial Intelligence Cooperation Organization in Shanghai, presidential affairs manager Kanaybek Tumanbaev said Kyrgyzstan plans to build a large data centre and that talks are under way. He gave no site, cost or date.",
    level: "single",
    sources: kgDc,
  });
  addFacts("kg", {
    topic: "Compute & infrastructure", date: "2026-12-19",
    text: "On 19 December 2026, at the first meeting of the council of the World Artificial Intelligence Cooperation Organization in Shanghai, presidential affairs manager Kanaybek Tumanbaev said Kyrgyzstan plans to build a large data centre to support AI and that negotiations on the project were under way.",
    level: "single",
    note: "A statement of intent. No site, cost, partner or timetable was given.",
    sources: kgDc,
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://thenationalnews.com/news/uae/2026/12/10/uae-renames-telecoms-regulator-and-gives-it-powers-to-oversee-data-centres": "https://www.thenationalnews.com/resizer/v2/XTPZMDHIW5D4LGGWC4L47Y37IM.jpg?auth=79cf34771c5dcc99bea7bb78fea6e4c4d55ef3e5e335bde4c8da0ce1f45fbf09&smart=true&width=1200&height=630",
    "https://omanobserver.om/article/1201234/oman/his-majesty/hm-issues-royal-decree": "https://www.omanobserver.om/omanobserver/uploads/images/2026/12/16/thumbs/600x600/3613818.jpg",
    "https://qazinform.com/news/tokayev-signs-decree-to-strengthen-kazakhstans-cybersecurity-amid-ai-advances-18908f": "https://img.inform.kz/kazinform-photobank/media/2026-12-19/93312c11-3c21-4ffd-8d92-8e3b79ba4369.jpeg",
    "https://www.uzdaily.uz/en/uzbekistan-sets-out-plan-to-expand-ai-use-in-education/": "https://www.uzdaily.uz/media/filer_public/0c/ae/0cae5fc2-bb01-4370-888d-22098e7206e9/mirziyoevpodpisanie_20260613102040.webp",
    "https://www.aps.dz/fr/algerie/sante-et-environnement/mxrwe58e-le-ministre-de-la-sante-procede-a-l-installation-du-comite-national-de-l-intelligence-artificielle-en-sante": "https://www.aps.dz/fr/assets/article/c4a2238f8b786ae21c27da72740aa1ef.webp",
  });
})();
