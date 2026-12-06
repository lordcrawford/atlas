// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for asia-2. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Philippines
  const phEO131 = [
    S("Rolling Stone Philippines - Philippines creates AI council, but still has no AI law (25 Nov 2026)", "https://rollingstonephilippines.com/state-of-affairs/artificial-intelligence/national-ai-council-philippines-eo-131/"),
    S("Daily Tribune - DICT pushes wider AI adoption among MSMEs (27 Nov 2026)", "https://tribune.net.ph/2026/11/27/dict-pushes-wider-ai-adoption-among-msmes"),
  ];
  addNews("ph", {
    date: "2026-11-12", title: "Marcos creates a National AI Council by executive order",
    summary: "Executive Order No. 131 adopts an AI Governance Framework as the national guide for AI policy and sets up an inter-agency council chaired by the Executive Secretary. It is not a regulator, and no AI law has passed.",
    level: "corroborated", sources: phEO131,
  });
  addFacts("ph",
    {
      topic: "Institutions", date: "2026-11-12",
      text: "Executive Order No. 131, signed by President Ferdinand Marcos Jr. on 12 November 2026, adopts the AI Governance Framework approved by the National Innovation Council as the national guide for AI policy, regulatory coordination and capacity-building. It creates the National Artificial Intelligence Council (NAIC) to coordinate and monitor the framework's implementation. The council reports to the President; the Executive Secretary chairs it, the Secretary of Economy, Planning and Development is vice-chair, and DEPDev runs its secretariat. Members include the secretaries of ICT, science, trade, finance, education, labour and budget, the heads of CHED and TESDA, and one private-sector member.",
      level: "corroborated", sources: phEO131,
      note: "Council membership and roles checked against a certified copy of the order's text. The order takes effect on publication in the Official Gazette or a newspaper; the Official Gazette page could not be opened (bot check). Added 6 Dec 2026.",
    },
    {
      topic: "Strategy & readiness", date: "2025",
      text: "In 2025 the Department of Science and Technology prepared the National AI Strategy for the Philippines (NAIS-PH) to guide the development, deployment and governance of AI to 2028. DOST held the first National AI Stakeholders' Conference under it in October 2025.",
      level: "single",
      sources: [S("Rolling Stone Philippines - Philippines creates AI council, but still has no AI law (25 Nov 2026)", "https://rollingstonephilippines.com/state-of-affairs/artificial-intelligence/national-ai-council-philippines-eo-131/")],
      note: "The NAIS-PH document itself was not found or read. Added 6 Dec 2026.",
    },
  );

  // ---- North Korea
  const kpMissile = [
    S("Anadolu Agency - North Korea launches intermediate-range strategic missile with AI technology (3 Oct 2026)", "https://www.aa.com.tr/en/asia-pacific/north-korea-launches-intermediate-range-strategic-missile-with-ai-technology/4076670"),
    S("Euronews - North Korea fires intermediate-range missile, claiming evasive flight and AI features (4 Oct 2026)", "https://www.euronews.com/2026/10/04/north-korea-fires-intermediate-range-missile-claiming-evasive-flight-and-ai-features"),
  ];
  addNews("kp", {
    date: "2026-10-03", title: "North Korea says new strategic missile uses AI",
    summary: "Kim Yo Jong said AI lets an intermediate-range missile, launched with Kim Jong Un watching, change course at low altitude. South Korea did not confirm the claim.",
    level: "corroborated", sources: kpMissile,
  });
  addFacts("kp", {
    topic: "Research & models", date: "2026-10-03",
    text: "On 3 October 2026 North Korea launched an intermediate-range strategic missile from the Wonsan area. Kim Yo Jong said Kim Jong Un oversaw the launch and that artificial intelligence had been built into the missile so it could change its flight path at low altitude. The claim has not been independently verified.",
    level: "corroborated", sources: kpMissile,
  });

  // ---- Mongolia
  addFacts("mn", {
    topic: "Strategy & readiness", date: "2025-09-24",
    text: "On 24 September 2025 the Cabinet discussed the draft National Strategy for Big Data and Artificial Intelligence, presented by digital minister E. Batshugar. It has 66 measures in two stages over 2026–2030, aims to place Mongolia among the top 10 AI leaders in Asia, and was to be built into the 2026–2030 five-year development plan. On 26 September 2025 Prime Minister G. Zandanshatar said the government had adopted the strategy.",
    level: "single",
    sources: [
      S("Government of Mongolia - Draft National Strategy for Big Data and Artificial Intelligence discussed (24 Sep 2025)", "https://cabinet.gov.mn/en/10843.html"),
      S("Government of Mongolia - G. Zandanshatar: The government has laid the foundation for a digital future in its first 100 days (26 Sep 2025)", "https://cabinet.gov.mn/en/10835.html"),
    ],
    note: "Both sources are the government's own. No resolution number or published text was found. Added 6 Dec 2026.",
  });

  // Preview pictures: only an og:image seen in the source page itself.
  Object.assign(A.images, {
    "https://rollingstonephilippines.com/state-of-affairs/artificial-intelligence/national-ai-council-philippines-eo-131/": "https://assets.rollingstonephilippines.com/wp-content/uploads/2026/11/BBM-AI.webp",
    "https://www.aa.com.tr/en/asia-pacific/north-korea-launches-intermediate-range-strategic-missile-with-ai-technology/4076670": "https://web-cdnprod.aa.com.tr/uploads/Contents/2026/10/03/thumbs_b_c_16c79fc0adb7cd96bfca0747f17beba2.jpg",
  });
})();
