// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for africa-wc. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Benin: AI advisers in five more ministries
  const bjAdvisers = [
    S("Secrétariat général du Gouvernement - Compte rendu du Conseil des ministres du 2 décembre 2026", "https://sgg.gouv.bj/cm/2026-12-02/"),
  ];
  addNews("bj", {
    date: "2026-12-02", title: "AI advisers named in five more ministries",
    summary: "The Council of Ministers appointed technical advisers on AI in the ministries of justice, economy and finance, health, communication, and sports. It also adopted a decree barring administrations from asking users again for documents or data they already hold.",
    level: "single", sources: bjAdvisers,
  });
  addFacts("bj", {
    topic: "Public sector", date: "2026-12-02",
    text: "On 2 December 2026 the Council of Ministers appointed technical advisers on AI in the ministries of justice, economy and finance, health, communication, and sports, following the ten appointed on 4 November. The same meeting adopted a 'tell us once' decree: administrations may not ask users again for documents or data they already hold, and authorised bodies may share such data with the user's consent.",
    level: "single", sources: bjAdvisers,
  });

  // ---- Senegal: AI in schools presented in Guangzhou; Senegal AI Factory
  const snSchools = [
    S("Social Net Link - IA à l'école : à Guangzhou, Moustapha Mamba Guirassy présente le plan du Sénégal pour former 105 000 acteurs de l'éducation (4 Dec 2026)", "https://www.socialnetlink.org/2026/12/04/guirassy-forum-everest-ia-education-guangzhou/"),
  ];
  addNews("sn", {
    date: "2026-12-03", title: "Education minister sets out AI-in-schools plan in China",
    summary: "At the Forum Everest in Guangzhou, Education Minister Moustapha Mamba Guirassy said Senegal aims to train 105,000 education staff in digital skills and AI, with more than 12,000 certified so far. He also cited a French and Wolof phone service that works without internet, and the ministry's own education data system.",
    level: "single", sources: snSchools,
  });
  addFacts("sn",
    {
      topic: "Skills & education", date: "2026-12-03",
      text: "On 3 December 2026 Education Minister Moustapha Mamba Guirassy presented Senegal's plan for AI in schools at the Forum Everest in Guangzhou, China. It rests on training 105,000 education staff in digital skills and AI (more than 12,000 certified so far), services in national languages such as Allo Goor Gi, which works in French and Wolof by phone without internet, and keeping education data in the ministry's own information system, SIMEN.",
      level: "single", sources: snSchools,
      note: "The training programme was launched in 2025. Social Net Link dates the plenary session from a Xinhua report.",
    },
    {
      topic: "Compute & infrastructure", date: "2026-08-02",
      text: "In August 2026 a delegation from the digital ministry presented a 'Senegal AI Factory' in Tokyo to the Friends Group of the Hiroshima AI Process, at a meeting organised by Japan's government and the OECD. It is the flagship of the Senegal Digital Factory, priority programme no. 8 of the New Deal Technologique, and is meant to build national AI capacity, support start-ups, expand applied research and train local talent. No computing capacity, budget or partners were given.",
      level: "single",
      sources: [
        S("Senego - Le Sénégal dévoile sa « Senegal AI Factory » à Tokyo pour devenir un hub africain de l'IA (2 Aug 2026)", "https://senego.com/le-senegal-devoile-sa-senegal-ai-factory-a-tokyo-pour-devenir-un-hub-africain-de-lia_1989856.html"),
      ],
      note: "Senego credits PressAfrik; OSIRIS carries the same PressAfrik report, so this counts as one source. The meeting date is not given.",
    },
  );

  // ---- Gabon: national AI strategy 2026–2030 drafted with UNDP
  const gaReview = [
    S("TechAfrica News - Gabon moves to finalise national AI strategy for 2026–2030 (30 Nov 2026)", "https://techafricanews.com/2026/11/30/gabon-finalise-national-ai-strategy-2026-2030/"),
    S("Agence Ecofin (via OSIRIS) - Gabon : la stratégie IA prend forme, mais les données restent dispersées (1 Dec 2026)", "https://osiris.sn/gabon-la-strategie-ia-prend-forme-mais-les-donnees-restent-dispersees.html"),
  ];
  addNews("ga", {
    date: "2026-11-27", title: "Draft AI strategy for 2026–2030 goes into review",
    summary: "Digital Economy Minister Mark-Alexandre Doumba and UNDP reviewed the draft National AI Strategy 2026–2030 in Libreville. It is built on five areas, from data and computing to trust, ethics and regulation, and goes next to experts, administrations and the private sector.",
    level: "corroborated", sources: gaReview,
  });
  addFacts("ga",
    {
      topic: "Strategy & readiness", date: "2026-11-27",
      text: "On 27 November 2026 Digital Economy Minister Mark-Alexandre Doumba held a working session with UNDP and the data-protection authority to review the draft National AI Strategy 2026–2030. It is built on five areas: data, computing and security; skills; transformation of public services; innovation and economic value; and trust, ethics and regulation. Next come reviews by experts and administrations and a consultation with the private sector. Preparatory work found that administrations share little data.",
      level: "corroborated", sources: gaReview,
      note: "Not adopted. Agence Ecofin notes that the strategy still has to set responsibilities, financing and a timetable.",
    },
    {
      topic: "Strategy & readiness", date: "2026-09-28",
      text: "On 28 September 2026 the Ministry of the Digital Economy, Digitalisation and Innovation and UNDP opened a workshop in Libreville, running to 2 October, to begin drafting a national AI strategy, starting with a diagnosis of Gabon's AI landscape.",
      level: "single",
      sources: [
        S("GabonReview - Intelligence artificielle : le Gabon ouvre le chantier d'une stratégie nationale inclusive et souveraine (29 Sep 2026)", "https://www.gabonreview.com/intelligence-artificielle-le-gabon-ouvre-le-chantier-dune-strategie-nationale-inclusive-et-souveraine/"),
      ],
    },
  );

  // ---- Cameroon: strategy still being drafted in October 2026
  addFacts("cm", {
    topic: "Strategy & readiness", date: "2026-10-22",
    text: "In October 2026 Cameroon Tribune, the state daily, described the government as still drafting an AI development strategy, with a draft national strategy for the digital economy being finalised.",
    level: "single",
    sources: [
      S("Cameroon Tribune - Développement économique: L'apport de l'IA et du numérique (22 Oct 2026)", "https://cameroon-tribune.cm/article.html/81846/fr.html/details_2"),
    ],
  });

  // ---- Côte d'Ivoire: AI training for leaders, national compute target, UNDP assessment
  addFacts("ci",
    {
      topic: "Public sector", date: "2026-11-26",
      text: "On 26 November 2026 the digital ministry held a new session of its national AI training programme for leaders, which is to reach more than 3,830 decision-makers and elected officials. This session, at the telecoms regulator ARTCI in Abidjan, was for heads of boards, directors general and management of public bodies; earlier sessions covered senators, members of the economic and social council and civil servants. It is part of the Digital Roadmap 2026–2028.",
      level: "single",
      sources: [
        S("Koaci - Le ministre Djibril Ouattara veut former plus de 3 830 décideurs et élus à l'intelligence artificielle (27 Nov 2026)", "https://www.koaci.com/article/2026/11/27/cote-divoire/technologie/cote-divoire-le-ministre-djibril-ouattara-veut-former-plus-de-3-830-decideurs-et-elus-a-lintelligence-artificielle_203124.html"),
      ],
      note: "Training is given by the French school Aivancity.",
    },
    {
      topic: "Compute & infrastructure", date: "2026-06-25",
      text: "On 25 June 2026 digital minister Djibril Ouattara said the government aimed to have national computing capacity suited to AI within twelve months, as part of building a sovereign AI ecosystem in which national data reflect the country's culture, values and laws. Agriculture, education, health and public administration were named as the first uses.",
      level: "single",
      sources: [
        S("Fraternité Matin - Journées du Droit du Numérique 2026 : la Côte d'Ivoire ambitionne de bâtir une intelligence artificielle souveraine (26 Jun 2026)", "https://www.fratmat.info/article/2642852/economie/journees-du-droit-du-numerique-2026-la-cote-divoire-ambitionne-de-batir-une-intelligence-artificielle-souveraine"),
      ],
      note: "A target, not a funded project; no budget was given.",
    },
    {
      topic: "International", date: "2025-11-17",
      text: "On 17–19 November 2025 UNDP and the digital ministry held a national workshop under UNDP's AI SPRINT initiative, using its AI landscape assessment (AILA) tool. UNDP pledged to support the government at each step of AI adoption.",
      level: "single",
      sources: [
        S("AIP - Le PNUD et la Côte d'Ivoire s'allient pour accélérer la révolution intelligence artificielle (22 Jan 2026)", "https://www.aip.ci/aip-le-pnud-et-la-cote-divoire-sallient-pour-accelerer-la-revolution-intelligence-artificielle-ia/"),
      ],
      note: "No signed agreement or funding is described.",
    },
  );

  // ---- Chad: planned national AI lab with the ITU
  addFacts("td", {
    topic: "Compute & infrastructure", date: "2026-11",
    text: "In November 2026, at the ITU Plenipotentiary Conference in Doha, digital minister Haliki Choua Mahamat discussed with the ITU a planned national AI laboratory, 'AI for Good Lab-Tchad', to test and demonstrate AI with a secure sandbox and public AI computing infrastructure. The request falls under the ITU's GENIE.AI initiative, and the national digital agency ADETIC leads the concept. The national AI strategy was still a draft.",
    level: "single",
    sources: [
      S("Agence Ecofin (via OSIRIS) - IA : le Tchad veut renforcer ses capacités nationales avec un laboratoire soutenu par l'UIT (24 Nov 2026)", "https://www.osiris.sn/ia-le-tchad-veut-renforcer-ses-capacites-nationales-avec-un-laboratoire-soutenu.html"),
    ],
    note: "A plan under discussion; no agreement or funding was reported.",
  });

  // ---- Togo: Voix du Togo language data programme
  addFacts("tg", {
    topic: "Research & models", date: "2026-10",
    text: "In October 2026 Cina Lawson, Minister of Public Service Efficiency and Digital Transformation, launched Voix du Togo, a three-year national programme in which citizens record, transcribe and translate speech to build data for AI models in Togolese languages, so that people who do not speak French can use public services. It starts with Ewe, Kabiyè and Moba, aiming for 50 hours of validated audio and 6,000 translated sentence pairs per language. Togo AI Lab tested the platform in Lomé in September.",
    level: "single",
    sources: [
      S("TechAfrica News - Togo launches AI initiative to digitise national languages (26 Oct 2026)", "https://techafricanews.com/2026/10/26/togo-launches-ai-initiative-digitise-national-languages/"),
    ],
  });

  // ---- Sierra Leone: child rights and AI dialogue; AI training for civil servants
  addFacts("sl",
    {
      topic: "Society & ethics", date: "2026-11-23",
      text: "In November 2026 the ministries of gender and children's affairs, of communication, technology and innovation, and of information held a National Dialogue on Child Rights and Artificial Intelligence with UNICEF. Children's recommendations are to feed into the National AI Readiness Assessment, still under way, which will guide the country's AI policy and strategy, and into the proposed Data Protection and Right to Access Information Bill.",
      level: "single",
      sources: [
        S("UNICEF Sierra Leone - Sierra Leone's children are already living with AI. Now they want leaders to act. (23 Nov 2026)", "https://www.unicef.org/sierraleone/press-releases/sierra-leones-children-are-already-living-ai-now-they-want-leaders-act"),
      ],
    },
    {
      topic: "Public sector", date: "2025-10",
      text: "During the UN General Assembly in September 2025 the government signed a memorandum with Qhala, a Nairobi digital transformation firm, to train civil servants to use AI. The first phase targets 500 trainees and 10 to 15 AI-based workflows in government.",
      level: "single",
      sources: [
        S("We Are Tech Africa - Sierra Leone turns to AI to modernize public services (7 Oct 2025)", "https://www.wearetech.africa/en/fils-uk/news/tech/sierra-leone-turns-to-ai-to-modernize-public-services"),
      ],
    },
  );

  // ---- Liberia: AI training for government with UNDP
  addFacts("lr", {
    topic: "Public sector", date: "2025-11-21",
    text: "In November 2025 the government and UNDP launched an AI training programme for technical officials from ministries and public institutions, run by UNDP's Chief Digital Office. UNDP is also helping set up a master's programme in AI and cybersecurity at the University of Liberia and digital and AI training for 50,000 young people.",
    level: "single",
    sources: [
      S("UNDP Liberia - Liberia launched landmark AI training for government with UNDP support (21 Nov 2025)", "https://www.undp.org/liberia/press-releases/liberia-launched-landmark-ai-training-government-undp-support"),
    ],
    note: "Read through the Internet Archive's copy of 16 Mar 2026; the page blocks automated requests.",
  });

  // ---- Burkina Faso: national AI awareness campaign
  addFacts("bf", {
    topic: "Skills & education", date: "2025-10-28",
    text: "On 28 October 2025 the Ministry of Digital Transition, Posts and Electronic Communications launched a national campaign to inform citizens and public servants about AI and train them to use it, with responsible use in public administration under an ethical, legal and security framework.",
    level: "single",
    sources: [
      S("We Are Tech Africa - Le Burkina Faso lance une campagne nationale de sensibilisation et de formation sur l'IA (29 Oct 2025)", "https://www.wearetech.africa/fr/fils/actualites/le-burkina-faso-lance-une-campagne-nationale-de-sensibilisation-et-de-formation-sur-l-ia"),
    ],
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {});
})();
