// Archipelago: news sweep and audit, 24 Dec 2026, africa-es. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Shared sources
  const bernamaWaico = S("Bernama - Five ASEAN countries among 29 founding members of new global AI organisation (17 Jul 2026)", "https://www.bernama.com/en/news.php?id=2582074");
  const kenyaWaico = S("Ministry of Information, Communications and the Digital Economy (Kenya), via APO Group - Kenya: Advancing global cooperation in artificial intelligence, Shanghai, China (20 Dec 2026)", "https://africa.com/apo/kenya-advancing-global-cooperation-in-artificial-intelligence-shanghai-china");
  const chinaPlenary = S("Ministry of Foreign Affairs (China) - Wang Yi attends the Plenary Session of the Council of the World Artificial Intelligence Cooperation Organization (21 Dec 2026)", "https://www.mfa.gov.cn/mfa_eng/wjbzhd/202612/t20261221_12083408.html");
  const eacAdopt = S("East African Community - EAC ministers adopt regional Artificial Intelligence and Digital Transformation Strategies, approve establishment of regional AI foundational module for universities (31 Oct 2026)", "https://www.eac.int/press-releases/138-education,-science-technology-news/3612-eac-ministers-adopt%20-regional-artificial-intelligence-and-digital-transformation-strategies,-approve-establishment-of-regional-ai-foundational-module-for-universities");
  const eacTtk = S("TechTrendsKE - EAC seeks a common foundation for AI education and research across East Africa (6 Nov 2026)", "https://techtrendske.co.ke/2026/11/06/eac-regional-ai-strategy-universities/");
  const eacLaunch = S("East African Community - East Africa Moves to Deliver an Integrated Digital Future through Innovation, Investment and Partnerships (8 Dec 2026)", "https://www.eac.int/eadrip-news-updates/eardip-press-releases/3642-east-africa-moves-to-deliver-an-integrated-digital-future-through-innovation,-investment-and-partnerships");
  const eacSources = [eacAdopt, eacTtk, eacLaunch];

  // ---- East African Community: AI strategy adopted by the sectoral council (31 Oct 2026), for the seven partner states in this set
  const eacFact = (name) => ({
    topic: "International", date: "2026-10-31",
    text: "At the 21st Sectoral Council on education, science and technology, culture and sports, held in Kampala from 27 to 31 October 2026, the East African Community's ministers adopted an EAC Artificial Intelligence Strategy, together with a Digital Transformation Strategy and a Biotechnology Strategy. They also approved an AI foundational module for universities, which partner states were directed to consider adopting across degree programmes, a Regional AI Network of Universities, and work on AI certification benchmarks for Kiswahili. " + name + " is one of the EAC's eight partner states. The full EAC Council of Ministers then adopted the AI and digital strategies, both for 2026–2031, at its 48th ordinary meeting in Kampala in November, and they were launched publicly in Dar es Salaam on 7–8 December 2026.",
    level: "corroborated", sources: [...eacSources, S("East African Community - EAC Council of Ministers Gives Policy Direction to Expand Opportunities Across East Africa (30 Nov 2026)", "https://www.eac.int/press-releases/3639-eac-council-of-ministers-gives-policy-direction-to-expand-opportunities-across-east-africa")],
    note: "A regional strategy, not a national one. The EAC releases do not give the strategy's text, and do not list which ministers attended. No published text was found when checked on 31 Dec 2026.",
  });
  addFacts("tz", eacFact("Tanzania"));
  addFacts("ke", eacFact("Kenya"));
  addFacts("ug", eacFact("Uganda"));
  addFacts("rw", eacFact("Rwanda"));
  addFacts("bi", eacFact("Burundi"));
  addFacts("ss", eacFact("South Sudan"));
  addFacts("so", eacFact("Somalia"));
  addNews("ug", {
    date: "2026-10-31", title: "East African ministers adopt a regional AI strategy in Kampala",
    summary: "The East African Community's 21st Sectoral Council on education, science and technology, chaired by Uganda, adopted an EAC AI Strategy and approved an AI foundational module for universities. Partner states were directed to consider adopting the module.",
    level: "corroborated", sources: [eacAdopt, eacTtk],
  });

  // ---- Kenya
  const keOdpc = [
    S("Office of the Data Protection Commissioner (Kenya) - Guidance Note on Artificial Intelligence (Nov 2026, PDF)", "https://odpc.go.ke/wp-content/uploads/2026/11/GUIDANCE-NOTE-ON-ARTIFICIAL-INTELLIGENCE-.pdf"),
    S("TechTrendsKE - Kenya's data regulator issues AI guidance, treats offshore AI prompts as data transfers (2 Dec 2026)", "https://techtrendske.co.ke/2026/12/02/kenyas-data-regulator-issues-ai-guidance/"),
  ];
  const kePolicy = [S("TechTrendsKE - Exclusive: Ministry of Information, Communications and the Digital Economy outlines Kenya's AI policy progress and plans for new Bill (14 Dec 2026)", "https://techtrendske.co.ke/2026/12/14/kenya-ai-policy/")];
  const keWaico = [kenyaWaico, chinaPlenary, bernamaWaico];
  addNews("ke",
    {
      date: "2026-12-19", title: "Kenya attends first WAICO council session as a founding member",
      summary: "Kenya's ICT ministry said the country is one of the founding nations of the China-based World Artificial Intelligence Cooperation Organization. Prime Cabinet Secretary Musalia Mudavadi led its delegation to the council's first plenary session in Shanghai.",
      level: "verified", sources: keWaico,
    },
    {
      date: "2026-12-14", title: "Draft AI policy still being revised; government AI bill planned for 2027",
      summary: "A ministry representative told a Nairobi summit that the draft AI and Other Emerging Technologies Policy is being revised after public comment and will go to the Attorney-General for validation. The ministry plans an AI and Other Emerging Technologies Bill in January 2027.",
      level: "single", sources: kePolicy,
      note: "The ministry had told MPs in November that the policy would reach Cabinet by December 2026.",
    },
    {
      date: "2026-11-27", title: "Data regulator publishes a guidance note on AI",
      summary: "The Office of the Data Protection Commissioner published a 60-page Guidance Note on Artificial Intelligence. It says the Data Protection Act applies in full to AI systems that process personal data and sets a minimum standard for public and private bodies.",
      level: "corroborated", sources: keOdpc,
      note: "The note is dated November 2026 and its foreword is signed 11 November; TechTrendsKE reports it went on the regulator's website on 27 November.",
    }
  );
  addFacts("ke",
    {
      topic: "International", date: "2026-12-19",
      text: "Kenya is a founding member of the World Artificial Intelligence Cooperation Organization (WAICO), the intergovernmental body based in Shanghai whose founding agreement 29 countries signed on 16 July 2026. On 19 December 2026 the WAICO Council held its first plenary session in Shanghai, adopting its rules of procedure, secretariat and financial regulations and appointing a first Secretary-General. Kenya's delegation was led by Prime Cabinet Secretary Musalia Mudavadi and included ICT Principal Secretary John Tanui. The ICT ministry said membership would help carry out the National AI Strategy 2025–2030.",
      level: "verified", sources: keWaico,
      note: "Kenya's ministry names Ma Zhaoxu as the council's chairperson and Chen Jie as Secretary-General; China's foreign ministry readout does not give the names.",
    },
    {
      topic: "Strategy & readiness", date: "2026-12-14",
      text: "In mid-December 2026 a representative of the ICT ministry told the Africa AI Governance Summit in Nairobi that the draft AI and Other Emerging Technologies Policy was being revised to take in public comments, and would go to the Attorney-General for validation before committee approval. The ministry also plans to develop an AI and Other Emerging Technologies Bill in January 2027, separate from the Senate's Artificial Intelligence Bill, 2026.",
      level: "single", sources: kePolicy,
      note: "Dated by the report, which does not give the day of the statement or name the official. The report says it is unclear whether January 2027 is the start of drafting or a later stage. No Cabinet approval of the policy was found when checked on 24 Dec 2026.",
    },
    {
      topic: "Regulation", date: "2026-11-27",
      text: "In November 2026 the Office of the Data Protection Commissioner published a Guidance Note on Artificial Intelligence, with a foreword signed by Data Commissioner Immaculate Kassait on 11 November. It says the Data Protection Act applies with full force to AI systems that process personal data, and that bodies deploying AI should treat the note as a minimum standard. It asks them to keep a register of AI systems in use, to carry out a data protection impact assessment for high-risk AI, to assess and document transfers of personal data to AI providers outside Kenya, and to report AI-related personal data breaches to the regulator within 72 hours. It includes sections on generative AI and AI agents.",
      level: "corroborated", sources: keOdpc,
      note: "Guidance under existing law, not a new statute. An earlier draft was put out for comment in 2026.",
    }
  );

  // ---- South Africa: WAICO founding member (July 2026, missed earlier)
  addFacts("za", {
    topic: "International", date: "2026-07-16",
    text: "South Africa is one of the 29 founding members of the World Artificial Intelligence Cooperation Organization (WAICO), whose founding agreement was signed in Shanghai on 16 July 2026. Meeting China's science minister on the sidelines of the World AI Conference, Science, Technology and Innovation Minister Blade Nzimande thanked China for inviting South Africa to the launch and said South Africa would support the organisation's start of operations.",
    level: "verified",
    sources: [
      S("SAnews - South Africa, China deepen AI and science partnership at global summit (20 Jul 2026)", "https://www.sanews.gov.za/node/82977"),
      bernamaWaico, kenyaWaico,
    ],
    note: "The sources do not say who signed the agreement for South Africa.",
  });

  // ---- Ethiopia
  addFacts("et",
    {
      topic: "International", date: "2026-07-16",
      text: "Ethiopia is one of the 29 founding members of the World Artificial Intelligence Cooperation Organization (WAICO), whose founding agreement was signed in Shanghai on 16 July 2026. Innovation and Technology Minister Belete Molla signed for Ethiopia, citing the country's national AI institute and its AI policy.",
      level: "verified",
      sources: [
        S("Addis Fortune - Ethiopia joins global AI cooperation body as founding member (Jul 2026)", "https://addisfortune.news/ethiopia-joins-global-ai-cooperation-body-as-founding-member"),
        bernamaWaico, kenyaWaico,
      ],
    },
    {
      topic: "Skills & education", date: "2026-05-17",
      text: "In May 2026 the Ministry of Education said it was working with UNESCO to draft a National Artificial Intelligence and Education Policy, a framework for using AI ethically and inclusively at all levels of education. Zelalem Assefa, the ministry's head of ICT and digital education, announced it at a Huawei education summit and said the ministry was also developing an AI assistant app for teachers of grades 9 to 12 that works mainly offline.",
      level: "single",
      sources: [S("Capital Ethiopia - MoE partners with UNESCO to draft national AI policy (17 May 2026)", "https://capitalethiopia.com/2026/05/17/moe-partners-with-unesco-to-draft-national-ai-policy/")],
      note: "A sector policy in drafting, separate from the 2024 National AI Policy. No adoption was found when checked on 24 Dec 2026.",
    }
  );

  // ---- Mozambique: WAICO founding member (July 2026, missed earlier)
  addFacts("mz", {
    topic: "International", date: "2026-07-16",
    text: "On 16 July 2026 Mozambique signed the agreement establishing the World Artificial Intelligence Cooperation Organization (WAICO) in Shanghai, becoming one of its 29 founding member states.",
    level: "verified",
    sources: [
      S("Club of Mozambique - Mozambique becomes founding member of World AI Cooperation Organization (WAICO) (27 Jul 2026)", "https://clubofmozambique.com/news/mozambique-becomes-founding-member-of-world-ai-cooperation-organization-waico/"),
      bernamaWaico, kenyaWaico,
    ],
    note: "The Club of Mozambique report, taken from Forbes África Lusófona, lists Malawi among the signatories; Bernama's full list of the 29 and Kenya's list of the ten African founders name Zambia and not Malawi. The sources do not say who signed for Mozambique.",
  });

  // ---- Zambia: WAICO founding member (July 2026, missed earlier)
  addFacts("zm", {
    topic: "International", date: "2026-07-16",
    text: "Zambia is one of the 29 founding members of the World Artificial Intelligence Cooperation Organization (WAICO), whose founding agreement was signed in Shanghai on 16 July 2026. Kenya's ICT ministry lists it among the ten African founding nations.",
    level: "corroborated", sources: [bernamaWaico, kenyaWaico],
    note: "No Zambian government statement was read; the sources do not say who signed for Zambia.",
  });

  // ---- Lesotho: WAICO signature now has independent sources
  addFacts("ls", {
    topic: "International", date: "2026-07-16",
    text: "Lesotho is one of the 29 founding members of the World Artificial Intelligence Cooperation Organization (WAICO), whose founding agreement was signed in Shanghai on 16 July 2026. Foreign Minister Limpho Tau signed for Lesotho; meeting China's foreign minister Wang Yi on 18 July, he said Lesotho was honoured to be a founding member.",
    level: "verified",
    sources: [
      S("Ministry of Foreign Affairs (China) - Wang Yi meets with Minister of Foreign Affairs and International Relations of Lesotho Limpho Tau (20 Jul 2026)", "https://www.mfa.gov.cn/eng/wjbzhd/202607/t20260720_11985985.html"),
      bernamaWaico, kenyaWaico,
    ],
  });

  // ---- Namibia: strategy at validation stage (September 2026, missed earlier)
  addFacts("na", {
    topic: "Strategy & readiness", date: "2026-09-23",
    text: "At the launch of the National AI Institute on 23 September 2026, Anicia Peters, chief executive of the National Commission on Research, Science and Technology, said the National AI Strategy had been developed with 215 local AI experts and stakeholders, with support from UNESCO, UNDP and the Konrad-Adenauer-Stiftung. She said it had reached the synthesis and national validation stage, after which it goes to the minister and then to Cabinet.",
    level: "single",
    sources: [S("The Namibian - National AI Institute launched (27 Sep 2026)", "https://www.namibian.com.na/national-ai-institute-launched/")],
    note: "No Cabinet approval of the strategy was found when checked on 24 Dec 2026.",
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL.
  Object.assign(A.images, {
    "https://techtrendske.co.ke/2026/11/06/eac-regional-ai-strategy-universities/": "https://techtrendske.co.ke/wp-content/uploads/2026/11/eac-ministers-delegates-regional-ai-strategy-kampala.webp",
    "https://techtrendske.co.ke/2026/12/02/kenyas-data-regulator-issues-ai-guidance/": "https://techtrendske.co.ke/wp-content/uploads/2026/12/Kenyas-Outgoing-Data-Commissioner-Immaculate-Kassait-.jpeg",
    "https://techtrendske.co.ke/2026/12/14/kenya-ai-policy/": "https://techtrendske.co.ke/wp-content/uploads/2026/07/Cabinet-Secretary-for-Information-Communications-and-the-Digital-Economy-William-Kabogo-Gitau.jpeg",
    "https://africa.com/apo/kenya-advancing-global-cooperation-in-artificial-intelligence-shanghai-china": "https://www.africa-newsroom.com/files/thumb/9f5e44017a4bdaa/800/450",
  });
})();
