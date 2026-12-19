// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for mena-ca-2. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Qatar
  addNews("qa",
    {
      date: "2026-12-05", title: "Qatar launches an ethics charter for AI in humanitarian work",
      summary: "At Doha Forum 2026, Minister of State for International Cooperation Maryam Al Misnad announced an ethical charter setting minimum standards for AI use in humanitarian action in Qatar. It has seven principles, including do no harm, fairness, accountability to affected people, transparency and privacy, and was developed with the UK, Qatar University and UN bodies.",
      level: "single",
      sources: [S("The Peninsula - Qatar sets ethical standards for humanitarian AI (6 Dec 2026)", "https://thepeninsulaqatar.com/article/06/12/2026/qatar-sets-ethical-standards-for-humanitarian-ai")],
    },
    {
      date: "2026-11-12", title: "Customs authority launches an AI strategy for 2027–2030",
      summary: "The General Authority of Customs launched an AI strategy for 2027–2030 to modernise customs operations and decision-making, aligned with the national AI strategy and the communications ministry's GovAI programme.",
      level: "single",
      sources: [S("The Peninsula - General Authority of Customs launches Artificial Intelligence Strategy 2027-2030 (12 Nov 2026)", "https://thepeninsulaqatar.com/article/12/11/2026/general-authority-of-customs-launches-artificial-intelligence-strategy-2027-2030")],
    });

  // ---- Bahrain
  const bhDeepfake = [
    S("News of Bahrain - Deepfake penalties rejected 20–15 (9 Nov 2026)", "https://www.newsofbahrain.com/en/article/deepfake-penalties-rejected-2015"),
    S("Gulf Daily News - Bill to criminalise misuse of deepfake technology shelved (9 Nov 2026)", "https://www.gdnonline.com/Details/1412213/Bill-to-criminalise-misuse-of-deepfake-technology-shelved"),
  ];
  addNews("bh", {
    date: "2026-11-09", title: "Shura Council rejects a deepfake offence proposal",
    summary: "The Shura Council voted 20 to 15 against a members' proposal to add a deepfake offence to the 2014 IT Crimes Law, with jail and fines of BD3,000 to BD10,000. Its committee and the Interior Ministry said existing laws already cover defamation, fraud and blackmail.",
    level: "corroborated",
    sources: bhDeepfake,
  });
  addFacts("bh", {
    topic: "Regulation", date: "2026-11-09",
    text: "In a vote reported on 9 November 2026 the Shura Council rejected, by 20 votes to 15, a proposal by five of its members to make producing or altering audio or video to harm someone's reputation a crime under the 2014 IT Crimes Law. The security committee argued that 'deepfake' was not defined and that existing laws suffice; the parliamentary affairs minister said the ministries' objections were not the government's final view.",
    level: "corroborated",
    note: "The vote count is from News of Bahrain; Gulf Daily News calls the vote closely contested. Separate AI bills from elected MPs were not tracked here.",
    sources: bhDeepfake,
  });

  // ---- Jordan
  addNews("jo", {
    date: "2026-09-03", title: "Government launches AI digital spokesperson 'Farah'",
    summary: "Government Communication Minister Mohammad Momani announced 'Farah', an AI-built digital spokesperson service to give citizens official information in a simpler form.",
    level: "single",
    sources: [S("Petra (Jordan News Agency) - Government launches AI-powered digital spokesperson 'Farah' (3 Sep 2026)", "https://petra.gov.jo/ang/index.php/en/news/government-launches-ai-powered-digital-spokesperson-farah")],
  });

  // ---- Iraq
  addFacts("iq", {
    topic: "Strategy & readiness", date: "2026-10-14",
    text: "Iraq's national AI strategy had still not been adopted in October 2026. In April 2026 the Ministry of Planning, with the prime minister's AI adviser and the National Centre for AI, discussed refining the strategy's goals and a sovereign national language model ('Iraq LLM'). In October an updated draft was still being revised to meet planning ministry requirements, and the National AI Centre reported that only 19 of 64 state institutions it assessed had clear AI plans.",
    level: "single",
    note: "Each part rests on one outlet. Shafaq News also reports talk among political blocs of an AI or digital ministry in the new cabinet; a government source said it was not an approved project.",
    sources: [
      S("Iraq Business News (Ministry of Planning) - AI strategy meeting at Iraq's Ministry of Planning (26 Apr 2026)", "https://www.iraq-businessnews.com/2026/04/26/ai-strategy-meeting-at-iraqs-ministry-of-planning/"),
      S("Shafaq News - Iraq floats an AI ministry; its institutions are not ready to use it (14 Oct 2026)", "https://shafaq.com/en/Report/Iraq-floats-an-AI-ministry-its-institutions-are-not-ready-to-use-it"),
    ],
  });

  // ---- Morocco
  addFacts("ma", {
    topic: "Regulation", date: "2026-06-18",
    text: "Hanaa Belkheir, a UGTM member of the House of Councillors, filed a private member's bill to create a National Agency for Artificial Intelligence under the head of government. It would anticipate AI risks, propose standards, advise public authorities and coordinate the national AI strategy.",
    level: "single",
    note: "No further parliamentary step was found when checked on 6 Dec 2026.",
    sources: [S("Le Matin - Proposition de loi pour créer une Agence nationale de l'IA : Hanaa Belkheir en explique les enjeux (18 Jun 2026)", "https://lematin.ma/nation/proposition-de-loi-pour-creer-une-agence-de-lia-explications-de-belkheir/351343")],
  });

  // ---- Armenia
  addFacts("am",
    {
      topic: "Institutions", date: "2026-08-06",
      text: "On 6 August 2026 the cabinet approved a draft law renaming the Ministry of High-Tech Industry as the Ministry of High-Tech Industry and Artificial Intelligence and sent it to the National Assembly.",
      level: "single",
      note: "The ministry's own website carried the new name when checked on 14 Dec 2026 (see the Firebird agreement page). Armenpress and ARKA reports of the National Assembly's final vote sit behind bot checks and could not be read.",
      sources: [S("Caliber.az - Armenia moves to rebrand ministries including AI expansion (6 Aug 2026)", "https://caliber.az/en/post/armenia-moves-to-rebrand-ministries-including-ai-expansion")],
    },
    {
      topic: "Compute & infrastructure", date: "2026-04-18",
      text: "On 18 April 2026, following a government decision, the Ministry of High-Tech Industry signed a US$25 million, five-year agreement to buy high-performance computing from Firebird AI. Access is to go to scientists, researchers, students and start-ups through the state's Artificial Intelligence Virtual Institute.",
      level: "single",
      sources: [S("Ministry of High-Tech Industry - Ministry and Firebird AI sign $25 million agreement to advance AI innovation (18 Apr 2026)", "https://hightech.gov.am/en/articles/news/ministry-of-high-tech-industry-of-the-republic-of-armenia-and-firebird-ai-sign-25-million-agreement-to-advance-ai-innovation")],
    });

  // ---- Azerbaijan
  addNews("az", {
    date: "2026-12-01", title: "Azerbaijan and the US sign an AI cooperation memorandum",
    summary: "During President Aliyev's visit to Washington, the two countries signed a strategic partnership charter that lists AI among its areas, and a separate memorandum on AI and 'super intelligence' cooperation. Its text was not published.",
    level: "corroborated",
    sources: [
      S("Euronews - Trump and Aliyev sign strategic charter as US ends 34-year restrictions on Azerbaijan (1 Dec 2026)", "https://www.euronews.com/2026/12/01/trump-and-aliyev-sign-strategic-charter-as-us-ends-34-year-restrictions-on-azerbaijan"),
      S("Interfax - Azerbaijan and US sign memoranda on a strategic material hub and AI cooperation (1 Dec 2026)", "https://interfax.com/newsroom/top-stories/120108/"),
    ],
  });

  // ---- Kazakhstan (one item: AI law in force)
  addFacts("kz", {
    topic: "Regulation", date: "2026-01-18",
    text: "The Law 'On Artificial Intelligence' came into force in January 2026, 60 days after its publication. It sorts AI systems by risk (minimal, medium, high) and autonomy, bans manipulative and subliminal techniques, social or biometric discrimination and emotion recognition without consent, requires machine-readable labels on synthetic content, and protects AI-generated works only where there is human creative input.",
    level: "corroborated",
    note: "The Astana Times gives 18 January as the date of entry into force; Tengrinews reported it on 19 January.",
    sources: [
      S("The Astana Times - Kazakhstan advances human-centered AI with new law, governance program, and UNESCO assessment (20 Jan 2026)", "https://astanatimes.com/2026/01/kazakhstan-advances-human-centered-ai-with-new-law-governance-program-and-unesco-assessment/"),
      S("Tengrinews - New law comes into force in Kazakhstan (19 Jan 2026)", "https://en.tengrinews.kz/kazakhstan_news/new-law-comes-into-force-in-kazakhstan-270729"),
    ],
  });
})();
