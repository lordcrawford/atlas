// Archipelago: news sweep and audit, 31 Dec 2026, mena-ca. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ==== news inside the window (24 to 31 December 2026)

  // ---- Tajikistan: 2027 declared Year of Artificial Intelligence
  const tjYear = [
    S("Trend - Tajikistan declares 2027 Year of Artificial Intelligence (28 Dec 2026)", "https://www.trend.az/casia/tajikistan/4262256.html"),
    S("Anadolu Agency - 2027 declared Year of Artificial Intelligence in Tajikistan, in Russian (28 Dec 2026)", "https://aa.com.tr/ru/%D0%BD%D0%B0%D1%83%D0%BA%D0%B0-%D0%B8-%D1%82%D0%B5%D1%85%D0%BD%D0%BE%D0%BB%D0%BE%D0%B3%D0%B8%D1%8F/%D0%B2-%D1%82%D0%B0%D0%B4%D0%B6%D0%B8%D0%BA%D0%B8%D1%81%D1%82%D0%B0%D0%BD%D0%B5-2027-%D0%B3%D0%BE%D0%B4-%D0%BE%D0%B1%D1%8A%D1%8F%D0%B2%D0%BB%D0%B5%D0%BD-%D0%B3%D0%BE%D0%B4%D0%BE%D0%BC-%D0%B8%D1%81%D0%BA%D1%83%D1%81%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE-%D0%B8%D0%BD%D1%82%D0%B5%D0%BB%D0%BB%D0%B5%D0%BA%D1%82%D0%B0/4173006"),
    S("Caspian Post (citing Asia-Plus) - Tajikistan declares 2027 the Year of Artificial Intelligence (28 Dec 2026)", "https://caspianpost.com/tajikistan/tajikistan-declares-2027-the-year-of-artificial-intelligence"),
  ];
  addNews("tj", {
    date: "2026-12-28", title: "Tajikistan declares 2027 the Year of Artificial Intelligence",
    summary: "President Emomali Rahmon signed decree No. 1270 in Dushanbe, four days after proposing the idea in his address to parliament. The government has a month to submit an action plan.",
    level: "verified", sources: tjYear,
  });
  addFacts("tj", {
    topic: "Strategy & readiness", date: "2026-12-28",
    text: "Decree No. 1270, signed by President Emomali Rahmon on 28 December 2026, declares 2027 the Year of Artificial Intelligence and gives the government a month to submit an action plan. Its aims include Tajik-language models, updated regulation, ethical use of AI and data protection. Rahmon had proposed the year in his address to parliament on 24 December, when he also called for AI faculties at universities.",
    level: "verified",
    sources: [...tjYear, S("Trend - Tajikistan proposes declaring 2027 Year of Artificial Intelligence (24 Dec 2026)", "https://www.trend.az/casia/tajikistan/4261351.html")],
    note: "The decree number is from the press reports; the action plan had not been published when checked on 31 Dec 2026.",
  }, {
    topic: "Skills & education", date: "2026-03-10",
    text: "Government resolutions of 10 March 2026 created an Institute of Digital Technologies and Artificial Intelligence under the International University of Tourism and Entrepreneurship of Tajikistan.",
    level: "single",
    sources: [S("WE Project - Tajikistan to set up an institute of artificial intelligence, in Russian (11 Mar 2026)", "https://www.weproject.media/articles/detail/v-tadzhikistane-sozdadut-institut-iskusstvennogo-intellekta-akademiyu-turizma-i-institut-mirovoy-eko/")],
  });

  // ---- Saudi Arabia: AI First policy; risk framework; ICAIRE statute
  const saFirst = [
    S("Arab News - Saudi Arabia issues 'AI First' policy to boost productivity, improve services (28 Dec 2026)", "https://arabnews.com/saudi-arabia/saudi-arabia-issues-ai-first-policy-to-boost-productivity-improve-services-3018040"),
    S("Middle East AI News - Saudi Arabia issues AI First policy (27 Dec 2026)", "https://www.middleeastainews.com/p/saudi-arabia-issues-ai-first-policy"),
  ];
  addNews("sa", {
    date: "2026-12-27", title: "Saudi Arabia issues an 'AI First' policy for public bodies",
    summary: "SDAIA and the Digital Government Authority asked public bodies to consider AI first when they plan services, staffing and procurement, where it is suitable and adds measurable value. The policy is guidance and sets no targets or deadlines.",
    level: "corroborated", sources: saFirst,
  });
  addFacts("sa", {
    topic: "Public sector", date: "2026-12-27",
    text: "On 27 December 2026 SDAIA, with the Digital Government Authority, issued an 'AI First' policy that asks public bodies to consider AI first in business and workforce planning, service and process design, and procurement planning, where it is feasible and adds measurable value. Its five principles are human empowerment, value before technology, gradual adoption, responsible use and data sovereignty. State-owned and private companies are encouraged to draw on it.",
    level: "corroborated", sources: saFirst,
    note: "Described as a guiding policy document. No targets, deadlines or enforcement terms were reported.",
  }, {
    topic: "Institutions", date: "2026-08",
    text: "In early August 2026 the Cabinet approved the statute of the International Center for AI Research and Ethics (ICAIRE) in Riyadh, a UNESCO Category 2 centre for AI ethics. The centre has operated since 2023, and an agreement between the government, UNESCO and the centre was signed in September 2024.",
    level: "single",
    sources: [S("Asharq Al-Awsat - Saudi Cabinet establishes legal framework for the International Center for AI Research and Ethics (6 Aug 2026)", "https://english.aawsat.com/technology/5304121-saudi-cabinet-establishes-legal-framework-international-center-ai-research-and")],
    note: "The report says the Cabinet met on Tuesday, which points to 4 August 2026.",
  }, {
    topic: "Regulation", date: "2026-07-14",
    text: "In July 2026 SDAIA launched a National AI Risk Management Framework for government and private bodies. It sets four stages (context and scope, identifying and assessing risks, treating them, and monitoring), a matrix of likelihood and impact, seven principles and seven risk categories.",
    level: "corroborated",
    sources: [
      S("Arab News - Kingdom launches framework for responsible AI adoption (14 Jul 2026)", "https://www.arabnews.com/node/2650846"),
      S("Middle East AI News - Saudi Arabia launches national AI risk framework (14 Jul 2026)", "https://www.middleeastainews.com/p/saudi-arabia-launches-national-ai"),
    ],
    note: "Neither report says whether the framework is binding.",
  });

  // ---- Iran: WAICO membership bill
  addNews("ir", {
    date: "2026-12-28", title: "Iran to ask parliament to approve World AI organisation membership",
    summary: "Vice President for Science Hossein Afshin said the government plans to submit a bill for approval of Iran's membership in the China-based World Artificial Intelligence Cooperation Organization. No date was given.",
    level: "single",
    sources: [S("Tehran Times - Iran to seek parliamentary approval for WAICO membership (28 Dec 2026)", "https://www.tehrantimes.com/news/533571/")],
    note: "Tehran Times cites Mehr news agency. No bill text or parliamentary step was found when checked on 31 Dec 2026.",
  });
  addFacts("ir", {
    topic: "International", date: "2026-07-31",
    text: "On 31 July 2026 Iran's ambassador to China, Abdolreza Rahmani Fazli, signed the agreement establishing the World Artificial Intelligence Cooperation Organization, as a founding state. In December 2026 Vice President for Science Hossein Afshin said the government planned to submit a bill asking parliament to approve membership.",
    level: "corroborated",
    sources: [
      S("Ministry of Foreign Affairs of China - Assistant Foreign Minister Liu Bin meets foreign representatives signing the WAICO agreement (31 Jul 2026)", "https://www.mfa.gov.cn/eng/xw/wjbxw/202608/t20260804_11998300.html"),
      S("Tehran Times - Iran becomes a founding member of WAICO (1 Aug 2026)", "https://www.tehrantimes.com/news/528756/"),
      S("Tehran Times - Iran to seek parliamentary approval for WAICO membership (28 Dec 2026)", "https://www.tehrantimes.com/news/533571/"),
    ],
    note: "The signature is confirmed by both sides; the planned bill rests on Tehran Times, citing Mehr.",
  });

  // ---- Egypt: bill referred to a joint committee; national data system
  const egBill = [S("Sada El-Balad - Bill on digital education and AI uses referred to a joint committee, in Arabic (26 Dec 2026)", "https://www.elbalad.news/7232101")];
  const egData = [
    S("Masrawy - Cabinet approves the comprehensive national data system, in Arabic (18 Nov 2026)", "https://www.masrawy.com/news/news_egypt/details/2026/11/18/3080683"),
    S("CNBC Arabia - Egyptian government approves a comprehensive electronic data system, in Arabic (18 Nov 2026)", "https://www.cnbcarabia.com/160048/2026/18/11/%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D8%A9-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A%D8%A9-%D8%AA%D9%88%D8%A7%D9%81%D9%82-%D8%B9%D9%84%D9%89-%D8%A5%D9%86%D8%B4%D8%A7%D8%A1-%D9%85%D9%86%D8%B8%D9%88%D9%85%D8%A9-%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A9-%D8%B4%D8%A7%D9%85%D9%84%D8%A9-%D9%84%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA"),
  ];
  addNews("eg", {
    date: "2026-12-26", title: "Bill on AI in education goes to a joint House committee",
    summary: "The House of Representatives referred a bill on digital education and AI use, by MP Bassam El-Sawaf and 60 other members, to a joint committee of its education, communications and constitutional affairs committees.",
    level: "single", sources: egBill,
    note: "Dated by the report; it does not give the day of the plenary session. A members' bill, not a government bill.",
  }, {
    date: "2026-11-18", title: "Cabinet approves a national data system that uses AI",
    summary: "Egypt's Cabinet approved a draft prime ministerial decree for a central state database that uses AI and analysis tools to track government performance, public projects and economic forecasts.",
    level: "corroborated", sources: egData,
  });
  addFacts("eg", {
    topic: "Regulation", date: "2026-12-26",
    text: "In December 2026 the House of Representatives was reported to have referred a bill on digital education and AI use, submitted by MP Bassam El-Sawaf and 60 other members, to a joint committee of its education, communications and constitutional affairs committees.",
    level: "single", sources: egBill,
    note: "The report does not give the day of the referral.",
  }, {
    topic: "Public sector", date: "2026-11-18",
    text: "On 18 November 2026 the Cabinet approved a draft prime ministerial decree creating a comprehensive national data system: a central state database, supported by AI and analysis tools, with six platforms for tracking sector performance, economic forecasts, national projects, the government programme, national strategies and Cabinet decisions. A permanent committee chaired by the head of the Information and Decision Support Center would oversee it and set data governance rules.",
    level: "corroborated", sources: egData,
    note: "Both reports describe a draft decree. Its publication in the Official Gazette was not confirmed when checked on 31 Dec 2026.",
  });

  // ==== gaps from 2024 to 2026

  // ---- Sudan: Cabinet approves the data and AI bill
  const sdBill = [S("AllAfrica (SUNA) - Soudan: Le Cabinet condamne les attaques répétées contre les infrastructures de services (2 Nov 2026)", "https://fr.allafrica.com/stories/202611020301.html")];
  addNews("sd", {
    date: "2026-11-02", title: "Cabinet approves a bill to regulate data and AI",
    summary: "Sudan's Council of Ministers approved a 2026 bill on regulating data and AI, together with bills on cybersecurity and digital transformation, presented by minister Ahmed Dirdiri Ghandour.",
    level: "single", sources: sdBill,
    note: "Dated by the state news agency's report. The bill is not yet law.",
  });
  addFacts("sd", {
    topic: "Regulation", date: "2026-11-02",
    text: "In a session reported on 2 November 2026 the Council of Ministers, chaired by Prime Minister Kamil Idris, approved the 2026 bill on regulating data and artificial intelligence, with bills on cybersecurity and digital transformation. In August it had asked for further review before adoption by a joint session of the Council of Ministers and the Sovereignty Council.",
    level: "single",
    sources: [...sdBill, S("AllAfrica (SUNA) - Soudan: Le Cabinet passe en revue les rapports sur la situation économique et l'approvisionnement électrique (7 Aug 2026)", "https://fr.allafrica.com/stories/202608070367.html")],
    note: "Both reports are from the state news agency SUNA. No adoption by the joint session was found when checked on 31 Dec 2026.",
  });

  // ---- Georgia: WAICO agreement ratified
  const geWaico = [
    S("Ministry of Economy and Sustainable Development of Georgia - Vice Prime Minister takes part in the closing session of the WAICO Council in Shanghai, in Georgian (19 Dec 2026)", "https://www.economy.ge/?nw=3335&page=news"),
    S("JAM News - Georgia joins China-initiated organisation on AI: what does it mean? (10 Dec 2026)", "https://jam-news.net/georgia-joins-china-initiated-organisation-on-ai-what-does-it-mean/"),
  ];
  addNews("ge", {
    date: "2026-12-10", title: "Parliament ratifies the World AI Cooperation Organization agreement",
    summary: "Georgia's parliament ratified the agreement founding the China-based organisation by 83 votes to 10. Fees will be paid from the economy ministry's budget.",
    level: "corroborated", sources: geWaico,
    note: "Dated by JAM News's report, which does not give the day of the vote. SOVA reported on 9 December that the agreement was still before the plenary.",
  });
  addFacts("ge", {
    topic: "International", date: "2026-12-10",
    text: "Georgia's parliament ratified the agreement establishing the World Artificial Intelligence Cooperation Organization in December 2026, by 83 votes to 10. Ambassador Paata Kalandadze had signed it on 31 July 2026. Members pay an annual fee set by the organisation's council, which Georgia will pay from the economy ministry's budget, and can leave with one year's notice.",
    level: "corroborated",
    sources: [
      ...geWaico,
      S("SOVA - Georgia may join AI organization featuring China, Russia and Iran but no Western nations (9 Dec 2026)", "https://sovanews.tv/en/2026/12/09/georgia-may-join-ai-organization-featuring-china-russia-and-iran-but-no-western-nations/"),
      S("Ministry of Foreign Affairs of China - Assistant Foreign Minister Liu Bin meets foreign representatives signing the WAICO agreement (31 Jul 2026)", "https://www.mfa.gov.cn/eng/xw/wjbxw/202608/t20260804_11998300.html"),
    ],
    note: "The vote count and terms are from JAM News; the economy ministry confirms that ratification is complete. The reports place the vote on 9 or 10 December.",
  });

  // ---- Turkmenistan: digital economy programme and AI code proposal
  addNews("tm", {
    date: "2026-10-17", title: "Turkmenistan proposes an international code on AI in diplomacy",
    summary: "At the 7th CICA summit in Baku, President Serdar Berdimuhamedov proposed an International Code on the Peaceful Use of AI in International Relations and Diplomacy.",
    level: "single",
    sources: [S("Trend - Turkmenistan proposes international code for peaceful AI use in diplomacy (17 Oct 2026)", "https://www.trend.az/casia/turkmenistan/4236037.html")],
  });
  addFacts("tm", {
    topic: "Strategy & readiness", date: "2026-01-30",
    text: "A State Programme for the Development of the Digital Economy for 2026–2028, presented to the government on 30 January 2026 and approved by a resolution of President Serdar Berdimuhamedov, includes drawing up a national AI strategy, applying AI in industries and training AI specialists.",
    level: "corroborated",
    sources: [
      S("Oil and gas complex of Turkmenistan (oilgas.gov.tm) - The President approved the State Program for the Development of the Digital Economy of Turkmenistan for 2026–2028 (2 Feb 2026)", "https://oilgas.gov.tm/index.php/en/posts/news/16205/the-president-approved-the-state-program-for-the-development-of-the-digital-economy-of-turkmenistan-for-20262028"),
      S("Trend - Turkmenistan prioritizes AI, digitalization in investment cooperation (2 Oct 2026)", "https://www.trend.az/casia/turkmenistan/4230520.html"),
    ],
  });

  // ---- Morocco: Digital X.0 framework bill; data centres
  const maMatin = S("Le Matin - Le Maroc pose les premières briques de son infrastructure nationale d'IA (9 Sep 2026)", "https://lematin.ma/economie/le-maroc-pose-les-premieres-briques-de-son-infrastructure-nationale-dia/364164");
  addFacts("ma", {
    topic: "Regulation", date: "2026-09-09",
    text: "Morocco's draft framework law on digital matters, known as Digital X.0, covers data governance, digital identity and interoperability, and provides for AI use in the public and private sectors. The ministry finished it in 2025 and it was still with the government's General Secretariat in September 2026. A separate AI framework was being drafted with the data-protection commission, CNDP.",
    level: "verified",
    sources: [
      maMatin,
      S("We Are Tech Africa - Le Maroc prépare la loi-cadre Digital X.0 pour encadrer l'usage de l'IA (3 Nov 2025)", "https://www.wearetech.africa/fr/fils/actualites/tech/le-maroc-prepare-la-loi-cadre-digital-x-0-pour-encadrer-l-usage-de-l-ia"),
      S("Le360 - Digital X.0: le Maroc trace sa voie vers une intelligence artificielle souveraine et inclusive (30 Oct 2025)", "https://fr.le360.ma/economie/digital-x0-le-maroc-trace-sa-voie-vers-une-intelligence-artificielle-souveraine-et-inclusive_EJLYGX6QCNG37BFRGRK5JXFA2A/"),
    ],
    note: "The September 2026 status and the CNDP framework rest on Le Matin, which says the text reached the General Secretariat in December; the other two placed it there by early November 2025. The bill predates the government formed in October 2026, whose AI minister has announced a separate AI bill for 2027.",
  }, {
    topic: "Compute & infrastructure", date: "2026-09-09",
    text: "Morocco plans a 500 MW data centre in Dakhla run on renewable energy and a 50 MW data centre in Rabat for a sovereign cloud. In September 2026 the land for both had been secured and an agreement signed for Dakhla, but feasibility studies there had not started.",
    level: "single", sources: [maMatin],
    note: "Planned capacity; neither centre was built when reported.",
  });

  // ---- Oman: public policy on safe and ethical AI
  addFacts("om", {
    topic: "Regulation", date: "2025-05-17",
    text: "In May 2025 the Ministry of Transport, Communications and Information Technology announced a Public Policy for the Safe and Ethical Use of Artificial Intelligence Systems. It applies to public and private bodies that develop or use AI and asks for human oversight of sensitive decisions, steps to reduce bias, documented decisions and regular performance reviews. Regulators can ask for compliance reports and add rules for their own sectors.",
    level: "corroborated",
    sources: [
      S("Times of Oman - Oman announces Public Policy for safe and ethical use of AI systems (17 May 2025)", "https://timesofoman.com/article/158136-oman-announces-public-policy-for-safe-and-ethical-use-of-ai-systems"),
      S("Oman Observer - Oman unveils new national AI safety and ethics policy (20 May 2025)", "https://www.omanobserver.om/article/1170828/business/economy/oman-unveils-new-national-ai-safety-and-ethics-policy"),
    ],
    note: "The reports name no penalties.",
  }, {
    topic: "Strategy & readiness", date: "2026-07-25",
    text: "In July 2026 Oman set out a second phase of its national AI programme for 2026–2030, covering research, high-performance computing, wider use in government and industry, and further work on the national language model.",
    level: "single",
    sources: [S("Times of Oman - Oman charts next phase of AI strategy after joining global governance body (25 Jul 2026)", "https://timesofoman.com/article/174820-oman-charts-next-phase-of-ai-strategy-after-joining-global-governance-body")],
  });

  // ---- Kuwait: CITRA guide to AI adoption
  addFacts("kw", {
    topic: "Regulation", date: "2026-02",
    text: "The telecoms regulator CITRA has posted a 15-page guide to adopting AI in Kuwait (version 1.0) for government and private bodies. It covers governance, privacy, security, principles for AI use, a maturity assessment and uses by sector.",
    level: "single",
    sources: [S("CITRA - Guide to adopting artificial intelligence in the State of Kuwait, V1.0, in Arabic (Feb 2026, PDF)", "https://www.citra.gov.kw/sites/ar/GeneralConsultations/%D8%AF%D9%84%D9%8A%D9%84%20%D8%AA%D8%A8%D9%86%D9%8A%20%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1%20%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A%20%D9%81%D9%8A%20%D8%AF%D9%88%D9%84%D8%A9%20%D8%A7%D9%84%D9%83%D9%88%D9%8A%D8%AA%20v1.pdf")],
    note: "The date is from the file's own metadata (17 February 2026). The file sits in CITRA's consultations folder, and whether it is a final text was not confirmed.",
  });

  // ---- Qatar: central bank guideline and AI committee
  const qaLoc = S("Library of Congress - FALQs: AI regulations in the Gulf Cooperation Council member states, part two (Dec 2024)", "https://blogs.loc.gov/law/2024/12/falqs-ai-regulations-in-the-gulf-cooperation-council-member-states-part-two/");
  addFacts("qa", {
    topic: "Regulation", date: "2024-09-04",
    text: "In September 2024 the Qatar Central Bank issued an Artificial Intelligence Guideline for the financial firms it licenses. It covers governance, registration and disclosure of AI systems, prior approval for high-risk AI, and notice to and consent from customers.",
    level: "corroborated",
    sources: [
      S("Qatar News Agency - Qatar Central Bank issues Artificial Intelligence Guideline (4 Sep 2024)", "https://www.qna.org.qa/en/News-Area/News/2024-09/04/0048-qatar-central-bank-issues-artificial-intelligence-guideline"),
      qaLoc,
    ],
    note: "The contents are from the Library of Congress summary; the central bank's own file could not be opened.",
  }, {
    topic: "Institutions", date: "2021",
    text: "Cabinet Decision No. 10 of 2021 set up an Artificial Intelligence Committee within the Ministry of Communications and Information Technology. In February 2024 the National Cyber Security Agency published non-binding guidelines on secure adoption and use of AI.",
    level: "single", sources: [qaLoc],
  });

  // ---- Azerbaijan: digital action plan 2026–2028; legal framework
  addFacts("az", {
    topic: "Public sector", date: "2026-02-27",
    text: "On 27 February 2026 President Aliyev approved the Action Plan for Accelerating Digital Development for 2026–2028. It provides for high-performance computing, AI-based public services, a deputy-level official for digitalisation and AI in each government body, and a method for a national AI Readiness Index by June 2027. State bodies must report progress every month.",
    level: "verified",
    sources: [
      S("Trend - President Aliyev approves the action plan for accelerating digital development for 2026–2028 (27 Feb 2026)", "https://www.trend.az/azerbaijan/politics/4158407.html"),
      S("Report - Azerbaijan to develop national AI readiness index (27 Feb 2026)", "https://report.az/en/ict/azerbaijan-to-develop-national-ai-readiness-index"),
      S("Ministry of Digital Development and Transport of Azerbaijan - Digital Development Acceleration Action Plan for 2026–2028 approved: what to expect (2 Mar 2026)", "https://mincom.gov.az/en/media-en/news/digital-development-acceleration-action-plan-for-2026-2028-approved-what-to-expect"),
    ],
    note: "The approval is in all three sources; the index deadline is from Report alone.",
  }, {
    topic: "Regulation", date: "2025-12-02",
    text: "Azerbaijan has no AI law on record. In December 2025 Deputy Minister Samir Mammadov was reported as saying a legal framework for the responsible use of AI was being prepared, and the 2026–2028 digital action plan provides for rules to extend AI solutions tested in a regulatory sandbox to the whole country.",
    level: "corroborated",
    sources: [
      S("Report - Azerbaijan developing legal framework for responsible AI use (2 Dec 2025)", "https://report.az/en/ict/azerbaijan-developing-legal-framework-for-responsible-ai-use"),
      S("Ministry of Digital Development and Transport of Azerbaijan - Digital Development Acceleration Action Plan for 2026–2028 approved: what to expect (2 Mar 2026)", "https://mincom.gov.az/en/media-en/news/digital-development-acceleration-action-plan-for-2026-2028-approved-what-to-expect"),
    ],
    note: "Each part rests on one source. No draft AI law was found when checked on 31 Dec 2026.",
  });

  // ---- Armenia: physical AI programme
  addFacts("am", {
    topic: "Research & models", date: "2026-11",
    text: "In November 2026 the government approved a seven-year programme on robotics and 'physical AI' at Yerevan State University, the National Polytechnic University of Armenia and the American University of Armenia. The expected investment is at least $14 million, half from the state and half from private partners.",
    level: "single",
    sources: [
      S("Georgia Today - Armenia expands AI education and university research through new investment programs (11 Dec 2026)", "https://georgiatoday.ge/armenia-expands-ai-education-and-university-research-through-new-investment-programs/"),
      S("The Tech - Armenia launches a seven-year programme to develop physical AI, in Russian (18 Nov 2026)", "https://the-tech.media/news/armeniya-zapuskaet-semiletnyuyu-programmu-razvitiya-physical-ai"),
    ],
    note: "The Tech cites Armenpress and confirms the programme, the universities and the public-private set-up; the approval month and the cost rest on Georgia Today.",
  });

  // ---- Mauritania: digital agenda to 2030
  addFacts("mr", {
    topic: "Strategy & readiness", date: "2025-12",
    text: "The digital ministry's National Digital Transformation Agenda 2030, summarised in a December 2025 document, plans €550 million of spending for 2026–2030. It sets aside €12 million for AI and machine learning, with five AI pilot projects by 2027, more than ten by 2030 and an ethical framework, and €90 million for a data centre.",
    level: "single",
    sources: [S("Ministry of Digital Transformation, Innovation and Modernisation of the Administration of Mauritania - Digital Agenda 2030, stakeholder summary (Dec 2025, PDF)", "https://mtnima.gov.mr/wp-content/uploads/2025/12/DA2030_A3_Stakeholder_Placemat_v2.pdf")],
    note: "Planned figures from the ministry's own summary; whether the money has been committed was not confirmed.",
  }, {
    topic: "Compute & infrastructure", date: "2026-06-29",
    text: "Mauritania launched a national cloud on 29 June 2026, hosted at the state's Tier III national data centre in Nouakchott, to keep government data in the country.",
    level: "single",
    sources: [S("Osiris (Agence Ecofin) - La Mauritanie se dote d'une infrastructure cloud pour héberger ses données (30 Jun 2026)", "https://www.osiris.sn/la-mauritanie-se-dote-d-une-infrastructure-cloud-pour-heberger-ses-donnees.html")],
    note: "The report does not mention AI computing.",
  });

  // ---- Uzbekistan: AI decree of October 2025; AI audits
  addFacts("uz", {
    topic: "Public sector", date: "2026-07-06",
    text: "A presidential decree of 6 July 2026 approved a roadmap for AI in state audit. From 2027 the Accounts Chamber is to audit how state bodies use AI, and a risk-profile module will rank them on budget discipline, with results published each year.",
    level: "single",
    sources: [S("Anhor.uz - Uzbekistan: AI and risk analysis in state audit, in Russian (7 Jul 2026)", "https://anhor.uz/news/uzbekistan-ii-i-risk-analiz-v-gosudarstvennom-audite/")],
  }, {
    topic: "Strategy & readiness", date: "2025-10-22",
    text: "Presidential Decree UP-189 of 22 October 2025 sets AI targets: at least 100 AI projects in government, social services and the economy and 15 university AI laboratories by the end of 2026, and more than $1 billion of foreign investment in AI infrastructure by the end of 2030. Since 1 January 2026 draft regulations and technical specifications that involve AI must be cleared with the National Agency for Perspective Projects. The Digital Technologies Development Fund receives $100 million.",
    level: "single",
    sources: [S("National Legislation Database of Uzbekistan - Decree UP-189 on additional measures for the further development of AI technologies (22 Oct 2025)", "https://lex.uz/en/acts/7790236")],
    note: "From the official text. Whether the end-2026 targets were met was not checked.",
  });

  // ---- Kyrgyzstan: personal data chapter of the Digital Code
  addFacts("kg", {
    topic: "Regulation", date: "2026-02-05",
    text: "Chapter 11 of the Digital Code, on personal data, has applied since 5 February 2026. It holds companies responsible for the processors they use and sets fines of up to 140,000 soms. The data protection agency advises companies to anonymise data before sending it to AI services, especially foreign ones.",
    level: "single",
    sources: [S("24.kg - Businesses briefed on new personal data protection requirements, in Russian (9 Dec 2026)", "https://24.kg/article/biznesu-razuyasnili-novye-trebovaniya-po-zashite-personalnyh-dannyh")],
  });

  // ---- Libya: planned institutions and the charter's drafting
  addFacts("ly", {
    topic: "Institutions", date: "2026-06-01",
    text: "Libya's AI strategy for 2026–2030 plans a National AI Authority under the Cabinet, a Chief AI Officer, an office for AI initiatives in the Ministry of Planning and a national AI ethics committee by 2027. It also plans a sovereign cloud in 2026–2027, a national data exchange platform by 2028 and a national AI academy by 2028.",
    level: "single",
    sources: [S("iAfrica - Libya adopts AI ethics charter and launches National AI Strategy 2026–2030 (12 Jun 2026)", "https://iafrica.com/?p=282823")],
    note: "Plans in the strategy. No decision setting up any of these bodies was found when checked on 31 Dec 2026.",
  }, {
    topic: "Society & ethics", date: "2026-04-26",
    text: "On 26 April 2026 the General Information Authority hosted a meeting of national bodies in Tripoli, under the Minister of State for Digital Economy and AI, to review the draft National AI Charter. The General Authority for Communications and Informatics had prepared it.",
    level: "single",
    sources: [S("Libyan Technology Foundation - Report on the national meeting on the AI strategy and charter (27 Apr 2026)", "https://technology.ly/en/?p=5551")],
    note: "From a participant's account. The charter was adopted on 1 June 2026 (see the separate fact).",
  });
})();
