// Archipelago: news sweep and audit, 14 Dec 2026, africa-es. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Tanzania: East African Community AI strategy launched in Dar es Salaam (7-8 Dec 2026)
  const tzEac = [
    S("East African Community - East Africa Moves to Deliver an Integrated Digital Future through Innovation, Investment and Partnerships (8 Dec 2026)", "https://www.eac.int/eadrip-news-updates/eardip-press-releases/3642-east-africa-moves-to-deliver-an-integrated-digital-future-through-innovation,-investment-and-partnerships"),
    S("TanzaniaInvest - EAC Launches Digital and AI Strategies to Build Single Digital Market (9 Dec 2026)", "https://www.tanzaniainvest.com/telecoms/eac-digital-transformation-ai-strategies-single-market"),
  ];
  addNews("tz", {
    date: "2026-12-07", title: "East African Community launches an AI strategy in Dar es Salaam",
    summary: "The East African Community launched regional Digital Transformation and Artificial Intelligence strategies at the East Africa Digital Leaders Forum, held with Tanzania's second AI forum. Tanzania presented Jamii LLM, a Kiswahili language model, with a Jamii app and payment service.",
    level: "corroborated",
    sources: tzEac,
    note: "The EAC's ministers for education, science and technology had adopted both strategies at a sectoral council in Kampala on 27–31 October 2026. The full EAC Council of Ministers adopted them in November. The period is 2026–2031; the strategies' text was not found online.",
  });
  addFacts("tz", {
    topic: "International", date: "2026-12-07",
    text: "On 7–8 December 2026 the East African Community launched a regional Digital Transformation Strategy and a regional Artificial Intelligence Strategy at the East Africa Digital Leaders Forum in Dar es Salaam, convened by the East African Science and Technology Commission with Tanzania's Ministry of Communication and Information Technology and the ICT Commission, and held jointly with the second Tanzania AI and Cybersecurity Forum. An EAC AI Alliance is to coordinate AI investment, and a pilot EAC AI Observatory was shown. Tanzania presented Jamii LLM, Jamii App and Jamii Pay as national digital public infrastructure.",
    level: "corroborated", sources: [...tzEac, S("Ministry of Communication and Information Technology (Tanzania) - Minister Mazana: ICT and Artificial Intelligence to drive East Africa's development and economic growth (7 Dec 2026)", "https://www.mawasiliano.go.tz/news/minister-mazana-ict-and-artificial-intelligence-to-drive-east-africa-s-development-and-economic-growth")],
    note: "The strategies' text was not found online. EAC ministers had adopted them at the 21st Sectoral Council in Kampala on 27–31 October 2026 (see the fact dated 31 October). Tanzania's own national AI strategy was not reported as adopted; checked 31 Dec 2026.",
  });

  // ---- Namibia: strategy before legislation (August 2026, missed earlier)
  addFacts("na", {
    topic: "Strategy & readiness", date: "2026-08-05",
    text: "In August 2026 ICT Minister Emma Theofelus met Deloitte & Touche Namibia, which the government has engaged to help develop its AI strategy framework. She said the government has prioritised a national strategy before introducing AI legislation. The National Commission on Research, Science and Technology leads the strategy consultations.",
    level: "single",
    sources: [
      S("ITWeb Africa - Namibia taps Deloitte for AI (5 Aug 2026)", "https://itweb.africa/article/namibia-taps-deloitte-for-ai/KzQenMjyxWY7Zd2r"),
    ],
    note: "No deadline for the strategy was given.",
  });
})();
