// Archipelago: news and status sweep for 21–29 November 2026 (africa-b). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Earlier gaps (before the window), read and added on request

  // ---- Zimbabwe: National AI Charter
  const zwCharter = [
    S("TechAfrica News - Zimbabwe Cabinet approves National AI Charter for responsible technology development (18 Nov 2026)", "https://techafricanews.com/2026/11/18/zimbabwe-cabinet-approves-national-ai-charter-for-responsible-technology-development/"),
    S("Agence Ecofin (via OSIRIS) - Le Zimbabwe renforce son cadre de gouvernance de l'IA avec une charte nationale (18 Nov 2026)", "https://osiris.sn/le-zimbabwe-renforce-son-cadre-de-gouvernance-de-l-ia-avec-une-charte-nationale.html"),
  ];
  const zwNote = "The Herald ('Cabinet approves AI charter, backs arts law reforms') and ZBC News also covered the Charter but both returned 403 and could not be read. Agence Ecofin gives the Cabinet meeting as Tuesday 17 November 2026.";
  addNews("zw", {
    date: "2026-11-18", title: "Cabinet approves a National AI Charter",
    summary: "Cabinet approved the Zimbabwe National Artificial Intelligence Charter, which sets ethical principles and commitments for carrying out the National AI Strategy 2026–2030. It stresses AI that is human-centred, transparent, inclusive and in line with the Constitution.",
    level: "corroborated", sources: zwCharter, note: zwNote,
  });
  addFacts("zw", {
    topic: "Society & ethics", date: "2026-11-17",
    text: "On 17 November 2026 Cabinet approved the Zimbabwe National Artificial Intelligence Charter. It turns the priorities of the National AI Strategy 2026–2030 into ethical principles and commitments for developing and using AI, and is described as human-centred, transparent, inclusive and aligned with the Constitution. Agence Ecofin adds that it sets up mechanisms for oversight, coordination between institutions and complaints about AI use.",
    level: "corroborated", sources: zwCharter, note: zwNote,
  });

  // ---- Ghana: AI computing centre ($250m in April, $300m budget line in November)
  const ghBudget = [
    S("Adom Online - 2027 Budget: Govt to establish $300m National AI centre, 4G expansion in rural communities (12 Nov 2026)", "https://www.adomonline.com/2027-budget-govt-to-establish-300m-national-ai-centre-4g-expansion-in-rural-communities/"),
  ];
  const ghBudgetNote = "The US$300 million covers both the AI centre and upgrading rural 2G networks to 4G, and no split is given. The sources do not say whether it replaces or adds to the US$250 million announced in April 2026.";
  addNews("gh", {
    date: "2026-11-12", title: "2027 budget earmarks $300m for an AI centre and rural 4G",
    summary: "Finance Minister Cassiel Ato Forson's 2027 budget sets aside US$300 million for 2027 and 2028 to build a National AI Centre and upgrade rural 2G networks to 4G. The centre would offer shared high-performance computing, secure data environments, research labs, model testing, training and startup support.",
    level: "single", sources: ghBudget, note: ghBudgetNote,
  });
  addFacts("gh",
    {
      topic: "Compute & infrastructure", date: "2026-11-12",
      text: "The 2027 budget, presented to Parliament on 12 November 2026, earmarks US$300 million for 2027 and 2028 for a National AI Centre and for upgrading rural 2G networks to 4G. The centre is to provide shared high-performance computing, secure data environments, applied research labs, model testing, training and support for startups, with agriculture, health and Ghanaian languages among the priorities.",
      level: "single", sources: ghBudget, note: ghBudgetNote,
    },
    {
      topic: "Compute & infrastructure", date: "2026-04-24",
      text: "At the launch of the National AI Strategy on 24 April 2026, President John Mahama said the government would invest US$250 million in a national AI computing centre for research and innovation, and US$20 million in the short- and medium-term implementation of the strategy.",
      level: "corroborated",
      sources: [
        S("Ghana News Agency - Ghana to invest $250m in AI Centre, launch national strategy (24 Apr 2026)", "https://gna.org.gh/2026/04/ghana-to-invest-250m-in-ai-centre-launch-national-strategy/"),
        S("Citi Newsroom - Mahama: Ghana to invest $270m in AI Computing Centre, strategy rollout (24 Apr 2026)", "https://citinewsroom.com/2026/04/mahama-ghana-to-invest-270m-in-ai-computing-centre-strategy-rollout/"),
      ],
    },
  );

  // ---- Egypt: Senate study on AI in economic management
  addNews("eg", {
    date: "2026-11-19", title: "Senate to debate a study on AI in economic management",
    summary: "A study by Senator Ahmed Abu Hashima, chair of the Senate's financial and economic affairs committee, on AI as a tool for managing the economy and public finances was set for the Senate plenary in the week of 23 November. A joint committee had finished discussing it and recommended an economic guidance council, a national economic analytics office and analysis units in ministries.",
    level: "corroborated",
    sources: [
      S("Vetogate - The Senate will discuss it next week: details of a study on using AI in economic management (19 Nov 2026)", "https://vetogate.com/5773720"),
      S("Al Mal - Senate economic committee finishes discussing study on AI as a tool for economic management (2 Nov 2026)", "https://almalnews.com/2144914/"),
    ],
    note: "Senate studies are advisory. On 24 November 2026, after two days of debate with four ministers, the Senate referred the joint committee's report on the study to the President (see the later item).",
  });

  // ---- Nigeria: National Agro-Productivity System (AI and satellite crop monitoring)
  const ngPilot = [
    S("Ghanamma (from The Punch) - FG deploys AI to track Jigawa crops, farmland (16 Nov 2026)", "https://www.ghanamma.com/2026/11/16/fg-deploys-ai-to-track-jigawa-crops-farmland/"),
    S("Daily Trust - Nigeria implements agro-productivity systems in Jigawa (23 Nov 2026)", "https://dailytrust.com/?p=1979224"),
  ];
  const ngPilotNote = "The Punch report was read on Ghanamma, which credits it; the Punch page could not be loaded. The 10 November commissioning date is from that report only; Daily Trust confirms the commissioning in Dutse without a date. Daily Trust says two further states were picked for land-cover mapping, where the Punch report names five.";
  const ngMou = [
    S("Leadership - FG seals AI crop monitoring deal with Morocco, targets 15 states (18 Jul 2026)", "https://leadership.ng/fg-seals-ai-crop-monitoring-deal-with-morocco-targets-15-states/"),
    S("ThisDay - FG unveils AI-powered crop surveillance system to tackle food insecurity (19 Jul 2026)", "https://www.thisdaylive.com/2026/07/19/fg-unveils-ai-powered-crop-surveillance-system-to-tackle-food-insecurity/"),
    S("Blueprint - FG launches AI-powered satellite crop monitoring system, targets 15 states (19 Jul 2026)", "https://blueprint.ng/fg-launches-ai-powered-satellite-crop-monitoring-system-targets-15-states/"),
  ];
  addNews("ng", {
    date: "2026-11-16", title: "AI crop monitoring pilot starts in Jigawa",
    summary: "The Presidency began field work for the National Agro-Productivity System, which uses satellite images and machine learning to track farm plots. President Tinubu commissioned the pilot on 10 November; it covers rice, wheat and maize in 59 communities in 11 of Jigawa's local government areas until April 2027.",
    level: "corroborated", sources: ngPilot, note: ngPilotNote,
  });
  addFacts("ng",
    {
      topic: "Public sector", date: "2026-11-10",
      text: "On 10 November 2026 President Bola Tinubu commissioned the pilot of the National Agro-Productivity System in Dutse, Jigawa State. Run by the Presidential Food Systems Coordinating Unit with OCP Africa and Ground Truth Analytics, it tracks rice, wheat and maize plots in 59 communities by satellite and machine learning from November 2026 to April 2027. A national steering committee held its first meeting on 16 November 2026, adopted a first-phase plan and picked further states for land-cover mapping.",
      level: "corroborated", sources: ngPilot, note: ngPilotNote,
    },
    {
      topic: "Public sector", date: "2026-07-18",
      text: "In July 2026 the Presidential Food Systems Coordinating Unit, chaired by Vice President Kashim Shettima, signed a memorandum with Morocco's OCP Africa and the geospatial firm Ground Truth Analytics at Mohammed VI Polytechnic University in Ben Guerir to launch the National Agro-Productivity System, a satellite and AI crop-monitoring platform. It is to start in one state and reach 15 priority states, with sensitive data hosted on servers in Nigeria.",
      level: "verified", sources: ngMou,
      note: "None of the three reports gives the signing date; Leadership says the statement was issued on Saturday 18 July 2026. A later Daily Trust report (23 Nov 2026) says the memorandum was signed in Ben Guerir on 17 July 2026.",
    },
  );
})();
