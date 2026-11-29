// Archipelago: news and status sweep for 21–29 November 2026 (mideast). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- United Arab Emirates: Cabinet approves agentic AI strategy
  const aeAgentic = [
    S("Sharjah24 (WAM) - UAE Cabinet approves the UAE Government AI agent 'Mira' (25 Nov 2026)", "https://sharjah24.ae/en/Articles/2026/11/25/d62"),
    S("Gulf News - Mohammed bin Rashid chairs UAE Cabinet meeting, approves AI strategy (25 Nov 2026)", "https://gulfnews.com/uae/government/mohammed-bin-rashid-chairs-uae-cabinet-meeting-approves-ai-strategy-1.500760355"),
  ];
  addNews("ae", {
    date: "2026-11-25", title: "Cabinet approves a government agentic AI strategy",
    summary: "The Cabinet approved a strategy for agentic AI in federal government and FedAI, a shared sovereign platform for building AI agents. A government AI assistant, Mira, is due for all federal service users from March 2027.",
    level: "corroborated",
    sources: aeAgentic,
    note: "Targets (50% of operations on agentic AI, 80,000 staff trained, 90% of models on secure government infrastructure) are from the WAM text carried by Sharjah24. Gulf News gives no figures.",
  });
  addFacts("ae", {
    topic: "Public sector", date: "2026-11-25",
    text: "On 25 November 2026 the Cabinet approved a Strategy for the Agentic AI Project and FedAI, a unified sovereign platform with a National AI Gateway for federal AI agents. The strategy targets moving 50% of government operations, services and procedures to agentic AI and training 80,000 federal employees. Federal entities must connect their services to Mira, a government AI assistant due from March 2027, and an AI procurement section was added to federal financial policies.",
    level: "corroborated", sources: aeAgentic,
  });

  // ---- Saudi Arabia: AI assistant for citizens
  addNews("sa", {
    date: "2026-11-25", title: "Minister says a citizen AI assistant will launch in early 2027",
    summary: "At the Budget 2027 Forum in Riyadh, Communications Minister Abdullah Alswaha said a voice AI assistant for government services will launch in the first quarter of 2027. SDAIA is building it, and a first trial had about 500 users.",
    level: "verified",
    sources: [
      S("Saudi Gazette (via Zawya) - Saudi Arabia to launch smart assistant for every citizen in Q1 2027: minister (25 Nov 2026)", "https://www.zawya.com/en/special-coverage/technology-telecom/saudi-arabia-to-launch-smart-assistant-for-every-citizen-in-q1-2027-minister-2529279"),
      S("News of Bahrain - Saudi Arabia plans AI assistant for every citizen (25 Nov 2026)", "https://www.newsofbahrain.com/en/article/saudi-arabia-plans-ai-assistant-for-every-citizen"),
      S("Gulf News - Saudi Arabia to launch AI-powered personal assistant for every citizen in early 2027 (27 Nov 2026)", "https://gulfnews.com/world/gulf/saudi/saudi-arabia-to-launch-ai-powered-personal-assistant-for-every-citizen-in-early-2027-1.500763229"),
    ],
    note: "Announced plan, not yet launched. Planned services include passport renewal, vaccinations and school registration in local dialects.",
  });

  // ---- Iran: National AI Development Law enacted (status update; outside the 21–29 Nov window)
  addFacts("ir", {
    topic: "Regulation", date: "2026-09-13",
    text: "Parliament passed the National Artificial Intelligence Development Law on 19 August 2026 (28 Mordad 1405) and the Guardian Council approved it on 26 August 2026 (4 Shahrivar 1405). Speaker Mohammad Bagher Ghalibaf sent it to the government for implementation on 13 September 2026. The 12-article law makes the National AI Organisation an independent body under the President and creates a National AI Development Fund, to be capitalised in the 1405–1407 budgets.",
    level: "corroborated",
    sources: [
      S("Zoomit - قانون ملی توسعه هوش مصنوعی ابلاغ شد (13 Sep 2026)", "https://www.zoomit.ir/iran-news/467113-iran-national-ai-development-law-explained/"),
      S("Ekhtebar - قانون ملی توسعه هوش مصنوعی (13 Sep 2026)", "https://www.ekhtebar.ir/%D9%82%D8%A7%D9%86%D9%88%D9%86-%D9%85%D9%84%DB%8C-%D8%AA%D9%88%D8%B3%D8%B9%D9%87-%D9%87%D9%88%D8%B4-%D9%85%D8%B5%D9%86%D9%88%D8%B9%DB%8C/"),
    ],
  });

  // Preview pictures: none confirmed as og:image from the source pages.
  Object.assign(A.images, {});
})();
