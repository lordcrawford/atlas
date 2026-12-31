// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for mena-ca. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- United Arab Emirates (record gaps from 2026)
  addFacts("ae",
    {
      topic: "Public sector", date: "2026-09-02",
      text: "On 2 September 2026 the Cabinet launched a Cabinet AI Adviser, a system of 32 specialised AI assistants that analyse policies, laws, strategies and government systems, assess their likely impact, compare international practice and follow up decisions with ministers. The same meeting approved a mechanism to offer the UAE's AI school curriculum to education ministries abroad.",
      level: "single",
      sources: [S("Gulf News - UAE launches AI Cabinet adviser as Sheikh Mohammed bin Rashid sets priorities for new government season (2 Sep 2026)", "https://gulfnews.com/uae/government/uae-launches-ai-cabinet-adviser-as-sheikh-mohammed-bin-rashid-sets-priorities-for-new-government-season-1.500661016")],
    },
    {
      topic: "Institutions", date: "2026-04-28",
      text: "On 28 April 2026 Sheikh Mohammed bin Rashid renamed the Ministerial Development Council the Ministerial Council for Artificial Intelligence and Development, chaired by Vice President Sheikh Mansour bin Zayed. Its remit includes overseeing plans to expand AI across federal operations, as part of a model that aims to move 50% of government sectors, services and operations to agentic AI within two years.",
      level: "single",
      sources: [S("Dubai Media Office - Mohammed bin Rashid renames Ministerial Development Council as Ministerial Council for Artificial Intelligence and Development, chaired by Mansour bin Zayed (28 Apr 2026)", "https://www.mediaoffice.ae/en/news/2026/april/28-04/mohammed-bin-rashid-renames-ministerial-development-council-to-ai-and-development-council")],
    },
  );

  // ---- Saudi Arabia (record gaps)
  addFacts("sa",
    {
      topic: "Strategy & readiness", date: "2026-03-10",
      text: "On 10 March 2026 the Cabinet, in a session chaired by Crown Prince and Prime Minister Mohammed bin Salman, designated 2026 the Year of Artificial Intelligence. SDAIA then unveiled an official logo for the year.",
      level: "corroborated",
      sources: [
        S("Argaam - Saudi Cabinet names 2026 'Year of AI' (10 Mar 2026)", "https://www.argaam.com/en/article/articledetail/id/1886856"),
        S("Arab News - Saudi Arabia designates 2026 the Year of Artificial Intelligence (11 Mar 2026)", "https://www.arabnews.com/node/2636061"),
      ],
    },
    {
      topic: "Regulation", date: "2025-04-14",
      text: "On 14 April 2025 the Communications, Space and Technology Commission put a draft Global AI Hub Law out for public consultation until 14 May 2025. It would let other countries host their data and services in Saudi Arabia, and let large AI and cloud companies serve global customers from the kingdom, under three hub models (private, extended and virtual) with set levels of sovereignty.",
      level: "single",
      note: "No adoption of the law had been reported when checked on 6 Dec 2026.",
      sources: [S("Communications, Space and Technology Commission - CST publishes a public consultation for the Global AI Hub Law (14 Apr 2025)", "https://www.cst.gov.sa/en/media-center/news/N2025041401")],
    },
  );

  // ---- Kuwait
  addNews("kw", {
    date: "2026-11-09", title: "Over 40,000 Copilot licences active across government",
    summary: "At the Kuwait Digital Transformation Conference, the Central Agency for Information Technology said more than 40,000 Microsoft 365 Copilot licences were active across 79 government entities, 13 of which had completed the adoption phase.",
    level: "single",
    sources: [S("Kuwait Times - Kuwait activates over 40,000 Copilot licenses in AI push (9 Nov 2026)", "https://kuwaittimes.com/article/53330/kuwait/kuwait-activates-over-40000-copilot-licenses-in-ai-push/")],
  });

  // ---- Egypt
  addNews("eg",
    {
      date: "2026-11-24", title: "Senate refers AI economic-management study to the President",
      summary: "After two days of debate with four ministers, the Senate referred the joint committee's report on a study of AI in managing the economy and public finances to the President. It recommends strengthening the national AI council and completing a national framework for AI use, with risk-based classification of applications.",
      level: "corroborated",
      note: "Senate studies are advisory. The study also proposes a law creating an economic guidance council and a national economic analytics office; no AI bill was presented.",
      sources: [
        S("Vetogate - Referral of the AI study report to the President, and the Senate adjourned to 7 December (24 Nov 2026)", "https://vetogate.com/5777220"),
        S("Masrawy - The Senate refers the study on using AI in economic management to the President (24 Nov 2026)", "https://www.masrawy.com/news/news_egypt/details/2026/11/24/3083816"),
      ],
    },
    {
      date: "2026-11-23", title: "MP tables a bill on AI in education",
      summary: "MP Bassam El-Sawaf of the Egyptian Social Democratic Party submitted a private bill on digital education and AI use in schools and universities. It would set up a national council under the Cabinet, require human review of significant educational decisions and make virtual teaching assistants disclose that they are digital tools.",
      level: "corroborated",
      note: "A member's bill, not a government bill. In December 2026 the House was reported to have referred it to a joint committee (see the later item).",
      sources: [S("Sada El-Balad - Full text of the draft law on regulating digital education and AI uses, in Arabic (22 Nov 2026)", "https://elbalad.news/7189888"),S("Parlmany - We publish the text of a draft law on regulating digital education and AI uses (23 Nov 2026)", "https://www.parlmany.com/News/3/621203/%D9%86%D9%86%D8%B4%D8%B1-%D9%86%D8%B5-%D9%85%D8%B4%D8%B1%D9%88%D8%B9-%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%A8%D8%B4%D8%A3%D9%86-%D8%AA%D9%86%D8%B8%D9%8A%D9%85-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D8%B1%D9%82%D9%85%D9%89-%D9%88%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85%D8%A7%D8%AA-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1")],
    },
  );

  // ---- Kazakhstan (record gaps from January 2026)
  addFacts("kz",
    {
      topic: "Regulation", date: "2026-01-09",
      text: "On 9 January 2026 President Tokayev signed the Digital Code. It sets common principles for digital legislation, the legal regime of data, digital assets, software and platforms, digital identity and biometrics, digital government, and rules on new technologies and data security, including automated decision systems and cybersecurity.",
      level: "single",
      note: "The report does not describe AI-specific provisions; AI is governed mainly by the separate Law on Artificial Intelligence of November 2025.",
      sources: [S("Tengrinews - Kazakhstan signs Digital Code (9 Jan 2026)", "https://en.tengrinews.kz/laws_initiatives/kazakhstan-signs-digital-code-270663")],
    },
    {
      topic: "Strategy & readiness", date: "2026-01-06",
      text: "On 6 January 2026 President Tokayev signed a decree declaring 2026 the Year of Digitalisation and Artificial Intelligence. The government set tasks for the year, including moving state information systems to a new Tier III state data centre, three more data centres totalling 12.9 MW planned for 2026, and work by the interior and AI ministries on detecting AI-enabled fraud.",
      level: "corroborated",
      sources: [
        S("Tengrinews - Widespread AI adoption: Tokayev signs decree (6 Jan 2026)", "https://en.tengrinews.kz/news_overview/Widespread-AI-adoption-Tokayev-signs-decree-270638"),
        S("Prime Minister of Kazakhstan - Year of Digitalization and Artificial Intelligence: the government has identified a key priority (6 Jan 2026)", "https://primeminister.kz/en/news/god-cifrovizacii-i-ii-v-kazaxstane-pravitelstvom-oboznacen-prioritet-raboty-vnedrenie-texnologii-vo-vsex-sferax-ekonomiki-30934"),
      ],
    },
  );

  // ---- Kyrgyzstan (record gaps)
  const kgSafety = [
    S("24.kg - Cabinet approves requirements for safety and quality of AI systems (5 Dec 2025)", "https://24.kg/english/353564__Cabinet_approves_requirements_for_safety_and_quality_of_AI_systems"),
    S("Economist.kg - Кыргызстан закрепил требования к системам ИИ с высокой степенью опасности (5 Dec 2025)", "https://economist.kg/novosti/2025/12/05/kyrghyzstan-zakriepil-triebovaniia-k-sistiemam-ii-s-vysokoi-stiepieniu-opasnosti/"),
  ];
  addFacts("kg",
    {
      topic: "Regulation", date: "2025-12-02",
      text: "Cabinet Resolution No. 770 of 2 December 2025, adopted under the Digital Code, sets requirements for assessing the safety of AI systems and rules for high-risk AI. All owners of AI systems must assess them at each stage of their life cycle; owners of high-risk systems must run a risk-management system and publish technical documentation. It takes effect 15 days after the Digital Code enters into force.",
      level: "corroborated",
      note: "The resolution number and date are from Economist.kg.",
      sources: kgSafety,
    },
    {
      topic: "Institutions", date: "2025-01-27",
      text: "A Cabinet resolution of January 2025, under the Digital Transformation Concept for 2024–2028, set up a National Council for Artificial Intelligence Development with members from government, academia and business, to steer AI use in the economy and social sectors and its safe use.",
      level: "single",
      sources: [S("24.kg - National Council for AI Development to be established in Kyrgyzstan (27 Jan 2025)", "https://24.kg/english/318075_National_Council_for_AI_Development_to_be_established_in_Kyrgyzstan/")],
    },
  );

  // ---- Uzbekistan
  const uzEthics = [S("Kun.uz - Uzbekistan plans to turn AI ethics rules into law (25 Nov 2026)", "https://kun.uz/en/news/2026/11/25/uzbekistan-plans-to-turn-ai-ethics-rules-into-law-62208")];
  addNews("uz", {
    date: "2026-11-23", title: "Minister plans to turn AI ethics rules into law",
    summary: "Digital Technologies Minister Sherzod Shermatov told the Legislative Chamber that the ministry's AI ethics rules, already approved as an internal directive, should be raised to the level of law. No timeline was given.",
    level: "single",
    sources: uzEthics,
  });
  addFacts("uz", {
    topic: "Regulation", date: "2026-11-23",
    text: "The Ministry of Digital Technologies has approved AI ethics rules as an internal ministerial directive: AI systems should serve people's interests, avoid discrimination, be transparent, protect personal data and meet safety standards, with humans kept involved in AI-assisted decisions. On 23 November 2026 the minister said the ministry would work to give the rules the force of law.",
    level: "single",
    note: "The rules were registered by the Ministry of Justice in March 2026 and took effect on 17 June 2026 (see the separate fact).",
    sources: uzEthics,
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://kuwaittimes.com/article/53330/kuwait/kuwait-activates-over-40000-copilot-licenses-in-ai-push/": "https://kuwaittimes.com/kuwaittimes/uploads/images/2026/11/09/469860.jpg",
    "https://vetogate.com/5777220": "https://cdn.vetogate.com/UploadCache/libfiles/602/4/1200x675o/581.webp",
    "https://kun.uz/en/news/2026/11/25/uzbekistan-plans-to-turn-ai-ethics-rules-into-law-62208": "https://storage.kun.uz/source/1/gixhMJGwVgChwq3zm469zaev_5qBpyJv.jpg",
  });
})();
