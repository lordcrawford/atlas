// Archipelago dataset, batch 6 (second part) of the larger countries inside the scope (added 29 Nov 2026, largest
// first): Mali, Burkina Faso, Malawi, Zambia, Sri Lanka, Chad, Kazakhstan and Chile. Syria, the first country of
// the batch, is in nations-batch-6.js. Same verification rules as the other data files (see METHODOLOGY.md): every
// source was fetched and its key details checked by hand; French, Spanish and Russian-language sources were read in
// the original. Readiness ranks are from the Oxford Insights table (validated January 2026 report), AI usage from
// Microsoft's H2 2025 appendix, and population, GDP and internet use from the World Bank API.
// Agence Ecofin and APA articles that sit behind bot checks were read in the full copies OSIRIS republishes, which
// name the original outlet; they are cited as the original via OSIRIS and count as one source.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  // ---- shared source lists
  const mlCiar = [
    S("Burkina24 - Le Mali se dote d'un centre d'intelligence artificielle et de robotique (21 Sep 2026)", "https://burkina24.com/?p=455081"),
    S("Dakaractu - CIAR-Mali : à la veille de ses 66 ans, le Mali entre dans l'ère de l'intelligence artificielle (23 Sep 2026)", "https://www.dakaractu.com/CIAR-Mali-a-la-veille-de-ses-66-ans-le-Mali-entre-dans-l-ere-de-l-intelligence-artificielle_a276305.html"),
    S("We Are Tech (Agence Ecofin) - Mali invests $5.7 million in AI and robotics training center (22 Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/mali-invests-5-7-million-in-ai-and-robotics-training-center"),
    S("La Nouvelle Tribune - Mali : ce que va réellement faire le nouveau Centre d'intelligence artificielle et de robotique (21 Sep 2026)", "https://lanouvelletribune.info/2026/09/mali-ce-que-va-reellement-faire-le-nouveau-centre-dintelligence-artificielle-et-de-robotique/"),
  ];
  const bfRoadmap = [
    S("Burkina24 - IA : le Burkina Faso ambitionne une transformation numérique adaptée à ses réalités (17 Jun 2026)", "https://burkina24.com/?p=444515"),
    S("We Are Tech (Agence Ecofin) - Burkina Faso approves national AI roadmap for 2026-2030 (18 Jun 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/burkina-faso-approves-national-ai-roadmap-for-2026-2030"),
  ];
  const mwStrategy = [
    S("ITWeb Africa - Malawi drafts AI bill to govern public sector tech (6 Aug 2026)", "https://itweb.africa/article/malawi-drafts-ai-bill-to-govern-public-sector-tech/PmxVE7KEOnpqQY85"),
    S("Digital Malawi Acceleration Project (Department of E-Government) - Malawi showcases digital transformation and AI agenda at regional digital forum (6 Aug 2026)", "https://dmap.pppc.mw/news/malawi-showcases-digital-transformation-and-ai-agenda-at-regional-digital-forum"),
  ];
  const zmHuawei = [
    S("ITWeb Africa - Zambia signs pact with Huawei to drive AI-powered e-gov't (27 May 2026)", "https://itweb.africa/article/zambia-signs-pact-with-huawei-to-drive-ai-powered-e-govt/JN1gP7OA8dwqjL6m"),
    S("Developing Telecoms - SMART Zambia and Huawei support AI data centre development (28 May 2026)", "https://developingtelecoms.com/telecom-technology/data-centres-networks/20315-smart-zambia-and-huawei-support-ai-data-centre-development.html"),
    S("Biometric Update - Zambia deepens digital sovereignty push with Huawei AI partnership (8 Jun 2026)", "https://www.biometricupdate.com/202606/zambia-deepens-digital-sovereignty-push-with-huawei-ai-partnership"),
  ];
  const zmChina = [
    S("Agence Ecofin (via OSIRIS) - La Zambie se tourne vers la Chine pour la mise en place d'un centre de données IA (10 Nov 2026)", "https://osiris.sn/la-zambie-se-tourne-vers-la-chine-pour-la-mise-en-place-d-un-centre-de-donnees.html"),
  ];
  const tdStrategy = [
    S("Agence Ecofin (via OSIRIS) - Tchad : la stratégie de gouvernance des données validée, celle de l'IA en préparation (12 Oct 2026)", "https://www.osiris.sn/tchad-la-strategie-de-gouvernance-des-donnees-validee-celle-de-l-ia-en.html"),
  ];
  const kzLaw = [
    S("The Astana Times - Kazakhstan adopts Central Asia's first AI law (17 Nov 2025)", "https://astanatimes.com/2025/11/kazakhstan-adopts-central-asias-first-ai-law/"),
    S("Tengrinews - Tokayev signs law on artificial intelligence (17 Nov 2025)", "https://en.tengrinews.kz/news_overview/tokayev-signs-law-on-artificial-intelligence-270147"),
    S("Kazinform - Kazakh President signs law on AI (17 Nov 2025)", "https://qazinform.com/amp/kazakh-president-signs-law-on-ai-b18946/"),
  ];
  const kzStrategy = [
    S("Ministry of AI and Digital Development - Kazakhstan has adopted the National Strategy 'Digital Qazaqstan' until 2029 (10 Jun 2026)", "https://www.gov.kz/memleket/entities/maidd/press/news/details/1238140?lang=en"),
    S("El.kz - Kazakhstan approves Digital Qazaqstan Strategy till 2029 (10 Jun 2026)", "https://el.kz/en/kazakhstan-approves-digital-qazaqstan-strategy-till-2029_400048762/"),
  ];
  const clSenate = [
    S("El Dínamo (opinion) - Ley de IA en Chile: el riesgo de llegar tarde a regular el futuro (3 Nov 2026)", "https://www.eldinamo.cl/opinion/2026/11/03/ley-de-ia-en-chile-el-riesgo-de-llegar-tarde-a-regular-el-futuro/"),
    S("BioBioChile (opinion) - La inteligencia artificial no espera a Chile (28 Oct 2026)", "https://www.biobiochile.cl/noticias/opinion/columnas-bbcl/2026/10/28/la-inteligencia-artificial-no-espera-a-chile.shtml"),
  ];
  const clChamber = [
    S("Cooperativa - Diputados aprobaron proyecto para regular la inteligencia artificial en Chile (13 Oct 2025)", "https://www.cooperativa.cl/noticias/site/artic/20251013/pags-amp/20251013213644.html"),
    S("24horas (TVN) - Cámara despacha al Senado proyecto de Inteligencia Artificial (14 Oct 2025)", "https://www.24horas.cl/actualidad/politica/camara-despacho-al-senado-proyecto-de-inteligencia-artificial"),
  ];
  const clLatam = [
    S("Diario Financiero - Chile lanza Latam-GPT, la primera IA entrenada con datos de Latinoamérica (Feb 2026)", "https://www.df.cl/chile-lanza-latam-gpt-la-primera-ia-entrenada-con-datos-de-latinoamerica"),
    S("Buenos Aires Times (AFP) - Latam-GPT: a Latin American AI to combat US-centric bias (10 Feb 2026)", "https://batimes.com.ar/news/latin-america/latam-gpt-a-latin-american-ai-to-combat-us-centric-bias.phtml"),
  ];

  A.nations.push(
    // ------------------------------------------------------------------ MALI
    {
      id: "ml", name: "Mali", flag: "🇲🇱", region: "West Africa", group: "Africa", geo: [-8.0, 12.64], isoN: "466",
      stance: "Building its own AI talent: a state-funded AI and robotics centre and an annual national AI forum, but no AI strategy or law on record",
      summary:
        "Mali's AI policy so far centres on one state institution. The Centre for Artificial Intelligence and Robotics (CIAR-Mali), created by ordinance in 2023 and paid for from the national budget, opened its new campus near Bamako in September 2026 after taking its first students in 2025. In April 2026 the government decided to hold a national AI forum every year. No national AI strategy or AI law was found.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "Centre for AI and Robotics (CIAR-Mali)", newestBodyDate: "2023-08" },
      stats: { population: { v: 25198821, year: 2025 }, gdpPerCapita: { v: 1193, year: 2025 }, internet: { v: 36.8, year: 2024 } },
      oxford: { rank: 152, scores: [4.0, 29.54, 38.0, 26.67, 18.12, 17.64] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null, regional: true },
      facts: [
        {
          topic: "Skills & education", date: "2026-09-21",
          text: "On 21 September 2026 President of the Transition Assimi Goïta inaugurated the new campus of the Centre for Artificial Intelligence and Robotics of Mali (CIAR-Mali) at Kati Sirakoro Niaré, near Bamako: a 50-hectare complex financed entirely from the national budget at CFA 3.3 billion. The centre took its first students in 2025 (54 undergraduates and 40 in a preparatory year) and is to develop AI and robotics applications for sectors such as agriculture, health, industry and the environment.",
          level: "verified",
          sources: mlCiar,
          note: "No AI system built by the centre and in wide use had been described in public documents when La Nouvelle Tribune checked in September 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-04",
          text: "In April 2026 the government decided to hold a national AI forum every year, bringing together researchers, companies, institutions and Malians abroad around uses of AI and robotics.",
          level: "single",
          sources: [
            S("La Nouvelle Tribune - Mali : ce que va réellement faire le nouveau Centre d'intelligence artificielle et de robotique (21 Sep 2026)", "https://lanouvelletribune.info/2026/09/mali-ce-que-va-reellement-faire-le-nouveau-centre-dintelligence-artificielle-et-de-robotique/"),
          ],
          note: "APA reports the decision as taken by the Council of Ministers on 23 April 2026, but its page sits behind a bot check and was not used. No national AI strategy or AI law was found for Mali when checked on 29 November 2026.",
        },
        {
          topic: "Institutions", date: "2023-08",
          text: "CIAR-Mali was created by an ordinance in August 2023 as a public scientific and technological institution. President Goïta had announced a technology hub in his independence-day address of 22 September 2022 and laid the first stone on 7 June 2023.",
          level: "verified",
          sources: [
            S("We Are Tech (Agence Ecofin) - Mali invests $5.7 million in AI and robotics training center (22 Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/mali-invests-5-7-million-in-ai-and-robotics-training-center"),
            S("Burkina24 - Le Mali se dote d'un centre d'intelligence artificielle et de robotique (21 Sep 2026)", "https://burkina24.com/?p=455081"),
            S("La Nouvelle Tribune - Mali : ce que va réellement faire le nouveau Centre d'intelligence artificielle et de robotique (21 Sep 2026)", "https://lanouvelletribune.info/2026/09/mali-ce-que-va-reellement-faire-le-nouveau-centre-dintelligence-artificielle-et-de-robotique/"),
            S("Alwihda Info - Mali : le président lance la construction d'un Centre d'intelligence artificielle et de robotique (10 Jun 2023)", "https://www.alwihdainfo.com/mali-le-president-lance-la-construction-d-un-centre-d-intelligence-artificielle-et-de-robotique-a123898/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-09-21", title: "Mali opens its national AI and robotics centre",
          summary: "President Assimi Goïta inaugurated CIAR-Mali's 50-hectare campus near Bamako, built for CFA 3.3 billion from the national budget. The centre is recruiting 40 students for 2026–2027.",
          level: "verified",
          sources: mlCiar,
        },
      ],
    },

    // ------------------------------------------------------------------ BURKINA FASO
    {
      id: "bf", name: "Burkina Faso", flag: "🇧🇫", region: "West Africa", group: "Africa", geo: [-1.53, 12.37], isoN: "854",
      stance: "Sovereign-AI roadmap: a 2026–2030 AI roadmap validated under the national recovery plan, with language models in national languages",
      summary:
        "Burkina Faso's digital transition ministry began consultations on an AI action plan in 2025 and validated a national AI roadmap to 2030 at a workshop on 17 June 2026, as part of the RELANCE 2026–2030 recovery plan. It stresses AI suited to local needs and national sovereignty, with work under way on datasets for large language models in Mooré, Dioula, Fulfuldé and Gulmancema. The roadmap has a provisional budget of 30 billion CFA francs. In December 2026 the ministry named a 40-member task force to build a sovereign language model. No AI law was found.",
      glance: { firstStrategy: "2026 (National AI Roadmap 2026–2030, validated)", latestStrategy: "2026 (National AI Roadmap 2026–2030, validated)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 24074580, year: 2025 }, gdpPerCapita: { v: 1148, year: 2025 }, internet: { v: 28.3, year: 2024 } },
      oxford: { rank: 127, scores: [23.0, 23.39, 48.13, 48.35, 15.03, 30.78] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null, regional: true },
      facts: [
        {
          topic: "Public sector", date: "2026-07-13",
          text: "On 13–14 July 2026 the Prime Minister's office trained its senior staff in 'management tools for ethical and responsible AI', after a first session for all its staff. The training is part of the eleventh major project of the digital transformation, 'AI at the service of all Burkinabè'.",
          level: "single",
          sources: [
            S("Sidwaya (via AllAfrica) - Intelligence artificielle : la Primature outille ses responsables pour un usage éthique (14 Jul 2026)", "https://fr.allafrica.com/stories/202607140442.html"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-06-17",
          text: "On 17 June 2026 the Ministry of Digital Transition held a workshop in Ouagadougou that validated the national AI roadmap to 2030, part of the RELANCE 2026–2030 national recovery plan. It sets AI applications for health, agriculture, education, public administration, water and energy as priorities and calls for AI that serves Burkina Faso's realities, values and sovereignty.",
          level: "corroborated",
          sources: bfRoadmap,
          note: "Adoption of the roadmap by the Council of Ministers was not found when checked on 29 November 2026.",
        },
        {
          topic: "Research & models", date: "2026-03-25",
          text: "In March 2026 the Ministry of Digital Transition, Posts and Electronic Communications opened a workshop to formalise four national languages, Mooré, Dioula, Fulfuldé and Gulmancema, and build a large data corpus for large language models in them. Minister Aminata Zerbo-Sabané linked it to the national AI strategy's aim of training local AI experts and building a sovereign digital ecosystem.",
          level: "single",
          sources: [
            S("ITWeb Africa - Burkina Faso leads the way in culturally inspired AI (25 Mar 2026)", "https://itweb.africa/article/burkina-faso-leads-the-way-in-culturally-inspired-ai/kLgB1MezwnJq59N4"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-09",
          text: "By September 2025 the Ministry of Digital Transition, Posts and Electronic Communications had begun consultations on a national AI action plan, then expected to cover 2026 to 2028, to modernise public administration and make AI use inclusive, ethical and responsible.",
          level: "single",
          sources: [
            S("Biometric Update - National AI strategy to guide Burkina Faso's digital transformation (1 Sep 2025)", "https://www.biometricupdate.com/202509/national-ai-strategy-to-guide-burkina-fasos-digital-transformation"),
          ],
        },
      ],
      news: [
        {
          date: "2026-06-17", title: "National AI roadmap to 2030 validated",
          summary: "A workshop in Ouagadougou validated Burkina Faso's AI roadmap under the RELANCE 2026–2030 plan, with health, agriculture, education and public administration as priorities.",
          level: "corroborated",
          sources: bfRoadmap,
        },
        {
          date: "2026-03-25", title: "Language-model data in four national languages",
          summary: "The digital ministry began building corpora in Mooré, Dioula, Fulfuldé and Gulmancema for large language models.",
          level: "single",
          sources: [
            S("ITWeb Africa - Burkina Faso leads the way in culturally inspired AI (25 Mar 2026)", "https://itweb.africa/article/burkina-faso-leads-the-way-in-culturally-inspired-ai/kLgB1MezwnJq59N4"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ MALAWI
    {
      id: "mw", name: "Malawi", flag: "🇲🇼", region: "Southern Africa", group: "Africa", geo: [33.79, -13.96], isoN: "454",
      stance: "Strategy in draft: a first national AI strategy under consultation, an AI bill announced and a UNESCO readiness assessment",
      summary:
        "Malawi began consultations on its first national AI strategy in 2025, led by the Department of E-Government with UNDP and the Digital Malawi Acceleration Project. In 2026 the government validated a UNESCO AI readiness assessment and said the drafted strategy would be backed by an AI bill; neither had been adopted when last reported in August 2026. A government-backed initiative is building Chichewa datasets for AI.",
      glance: { firstStrategy: "—", latestStrategy: "— (National AI Strategy drafted, 2026)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 22216120, year: 2025 }, gdpPerCapita: { v: 672, year: 2025 }, internet: { v: 19.0, year: 2024 } },
      oxford: { rank: 149, scores: [23.0, 28.7, 37.88, 5.78, 18.57, 35.6] },
      msAdoption: { h1_2025: 8.9, h2_2025: 9.7, q1_2026: null, q2_2026: null, rankLatest: null, regional: true, regionLabel: "Southern Africa" },
      facts: [
        {
          topic: "Regulation", date: "2026-08-06",
          text: "In August 2026 ICT Minister Shadric Namalomba told government ICT heads that Malawi was finalising a National AI Strategy for public institutions and the private sector, to be supported by an AI Bill setting a regulatory framework. At a regional forum the same week, the Department of E-Government said the strategy had been drafted and was in stakeholder consultation before adoption.",
          level: "corroborated",
          sources: mwStrategy,
          note: "The AI Bill rests on ITWeb alone; no draft text was found when checked on 29 November 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-07-24",
          text: "In July 2026 the government validated Malawi's AI Readiness Assessment Report, prepared with UNESCO's Regional Office for Southern Africa under UNESCO's Readiness Assessment Methodology, at a workshop in Lilongwe organised by the Ministry of Education. It is to guide the national AI strategy.",
          level: "corroborated",
          sources: [
            S("TechAfrica News - Malawi validates AI readiness report to guide national AI adoption (24 Jul 2026)", "https://techafricanews.com/2026/07/24/malawi-validates-ai-readiness-report-to-guide-national-ai-adoption/"),
            S("ITWeb Africa - Malawi moves to strengthen AI ecosystem (24 Jul 2026)", "https://itweb.africa/article/malawi-moves-to-strengthen-ai-ecosystem/j5alr7QAwoV7pYQk"),
          ],
        },
        {
          topic: "Research & models", date: "2026-06-23",
          text: "The Malawi Low Resource Language Data Trust Initiative is assembling licensed Chichewa content, including government archives and media, to train AI models that let citizens use AI by text or voice in the national language. At a workshop on it in Lilongwe on 23 June 2026, Defence Minister Feston Kaupa, speaking for the ICT minister, urged investment in AI.",
          level: "single",
          sources: [
            S("ITWeb Africa - Malawi develops Chichewa AI models (24 Jun 2026)", "https://itweb.africa/article/malawi-develops-chichewa-ai-models/KWEBbvyL48gqmRjO"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-09-25",
          text: "In September 2025 Malawi began regional consultation workshops to develop its first National AI Strategy, led by the Department of E-Government with UNDP and the Public Private Partnership Commission's Digital Malawi Acceleration Project.",
          level: "single",
          sources: [
            S("ITWeb Africa - Malawi initiates dialogue on AI strategy (25 Sep 2025)", "https://itweb.africa/article/malawi-initiates-dialogue-on-ai-strategy/WnpNgq21aa2MVrGd"),
          ],
        },
      ],
      news: [
        {
          date: "2026-08-06", title: "AI strategy near final, AI bill to follow",
          summary: "The ICT minister said a National AI Strategy was being finalised and would be backed by an AI Bill; officials said the draft was in stakeholder consultation.",
          level: "corroborated",
          sources: mwStrategy,
        },
        {
          date: "2026-07-24", title: "UNESCO AI readiness report validated",
          summary: "Officials, partners and academics in Lilongwe reviewed the readiness assessment that is to guide Malawi's AI strategy.",
          level: "corroborated",
          sources: [
            S("TechAfrica News - Malawi validates AI readiness report to guide national AI adoption (24 Jul 2026)", "https://techafricanews.com/2026/07/24/malawi-validates-ai-readiness-report-to-guide-national-ai-adoption/"),
            S("ITWeb Africa - Malawi moves to strengthen AI ecosystem (24 Jul 2026)", "https://itweb.africa/article/malawi-moves-to-strengthen-ai-ecosystem/j5alr7QAwoV7pYQk"),
          ],
        },
        {
          date: "2026-06-23", title: "Chichewa datasets for AI",
          summary: "A language data trust is building Chichewa datasets from government archives and media so citizens can use AI in their own language.",
          level: "single",
          sources: [
            S("ITWeb Africa - Malawi develops Chichewa AI models (24 Jun 2026)", "https://itweb.africa/article/malawi-develops-chichewa-ai-models/KWEBbvyL48gqmRjO"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ ZAMBIA
    {
      id: "zm", name: "Zambia", flag: "🇿🇲", region: "Southern Africa", group: "Africa", geo: [28.28, -15.42], isoN: "894",
      stance: "Strategy in place, compute sought abroad: a 2024–2026 AI strategy, and a national AI data centre pursued with Huawei and China",
      summary:
        "Zambia launched its National AI Strategy for 2024 to 2026 in November 2024, developed with support from Finland and the Tony Blair Institute. In May 2026 the e-government agency SMART Zambia signed a memorandum with Huawei on a national AI data centre and AI services across all 25 ministries, and in November the technology minister asked China for help with an AI-capable data centre. The strategy's period ends with 2026; officials said in July that a new one was nearing completion, and none had been published by 31 December.",
      glance: { firstStrategy: "2024 (National AI Strategy 2024–2026)", latestStrategy: "2024 (National AI Strategy 2024–2026)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 21913874, year: 2025 }, gdpPerCapita: { v: 1318, year: 2025 }, internet: { v: 17.1, year: 2024 } },
      oxford: { rank: 82, scores: [53.5, 35.25, 61.25, 53.49, 30.08, 50.11] },
      msAdoption: { h1_2025: 11.7, h2_2025: 12.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2026-11-09",
          text: "On 9 November 2026 Technology and Science Minister Felix Mutati asked China's ambassador for support to build an AI-capable data centre, which he called a national priority: Zambia's existing data centres, largely built with Chinese support, are designed for storage and cannot meet the needs of advanced AI. Agence Ecofin reported that new AI guidance is being prepared as the national strategy's period ends.",
          level: "single",
          sources: zmChina,
        },
        {
          topic: "Compute & infrastructure", date: "2026-05-26",
          text: "At the Zambia Mobile Congress on 26 May 2026, SMART Zambia, the government's e-government agency, signed a memorandum of understanding with Huawei covering AI-powered e-government services across all 25 ministries, technology transfer, a joint feasibility study for a national AI data centre and the training of 5,000 ICT professionals by 2028. Vice-President Mutale Nalumango said the two sides would co-invest in a national data centre.",
          level: "verified",
          sources: zmHuawei,
          note: "A memorandum and feasibility study, not a funded build. The co-investment is from Biometric Update's report of the vice-president's remarks.",
        },
        {
          topic: "International", date: "2025-11-27",
          text: "In November 2025 Finland said it would give technical assistance to Zambia's National AI Strategy 2024–2026, after talks between Finnish members of parliament and the Ministry of Technology and Science led by Minister Felix Mutati.",
          level: "single",
          sources: [
            S("ITWeb Africa - Zambia taps Finland to speed up national AI strategy (27 Nov 2025)", "https://itweb.africa/article/zambia-taps-finland-to-speed-up-national-ai-strategy/wbrpOMg23G37DLZn"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-11-21",
          text: "On 21 November 2024 Technology and Science Minister Felix Mutati launched Zambia's Artificial Intelligence Strategy in Lusaka, developed by Zambian experts with support from Finland and the Tony Blair Institute. Its implementation rests on five building blocks, including connectivity, reliable data, trust and cybersecurity, innovation and entrepreneurship, and partnerships.",
          level: "corroborated",
          sources: [
            S("Radio Christian Voice - Gov't launches Artificial Intelligence Strategy (21 Nov 2024)", "https://rcv.co.zm/?p=97952"),
            S("Zambia Monitor - Zambia launches artificial intelligence strategy to boost digital economy (22 Nov 2024)", "https://www.zambiamonitor.com/zambia-launches-artificial-intelligence-strategy-to-boost-digital-economy/"),
          ],
          note: "TechAfrica News carries the same text as Radio Christian Voice and is not counted separately.",
        },
      ],
      news: [
        {
          date: "2026-11-09", title: "Zambia asks China for help with an AI data centre",
          summary: "Minister Felix Mutati told China's ambassador that an AI-capable data centre is a national priority, since existing facilities are built mainly for storage.",
          level: "single",
          sources: zmChina,
        },
        {
          date: "2026-05-26", title: "Huawei memorandum on a national AI data centre",
          summary: "SMART Zambia and Huawei agreed on AI-powered services for all 25 ministries, a feasibility study for a national AI data centre and training for 5,000 ICT professionals by 2028.",
          level: "verified",
          sources: zmHuawei,
        },
      ],
    },

    // ------------------------------------------------------------------ SRI LANKA
    {
      id: "lk", name: "Sri Lanka", flag: "🇱🇰", region: "South Asia", group: "Asia-Pacific", geo: [79.86, 6.93], isoN: "144",
      stance: "From consumer to producer: a Cabinet-approved AI strategy and a pitch to host regional AI infrastructure",
      summary:
        "Sri Lanka's Cabinet approved a national AI strategy in August 2024, aiming to make the country a regional AI hub by 2030. The current government has kept AI central to its digital-economy plans: the Ministry of Digital Economy held a first National AI Expo in 2025 and targets an AI sector worth US$1.5–1.8 billion by 2030, and in 2026 it pitched Sri Lanka as a regional hub for AI infrastructure and said it plans a National AI Institute. The University Grants Commission launched an AI policy framework for state universities in May 2026. No AI law was found.",
      glance: { firstStrategy: "2024 (National Strategy on AI, Cabinet-approved)", latestStrategy: "2024 (National Strategy on AI, Cabinet-approved)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 21756000, year: 2025 }, gdpPerCapita: { v: 5002, year: 2025 }, internet: { v: 54.6, year: 2024 } },
      oxford: { rank: 80, scores: [72.5, 44.09, 56.63, 43.99, 33.31, 39.09] },
      msAdoption: { h1_2025: 6.2, h2_2025: 6.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-07-01",
          text: "At MWC Shanghai 2026, reported on 1 July, Deputy Minister of Digital Economy Eranga Weeraratne presented Sri Lanka as a regional hub for AI infrastructure, citing its place on submarine cable routes between Europe, the Middle East and Asia, and said the country aims to be a producer of AI, not only a consumer, with a focus on sovereign AI, local-language models, cybersecurity and digital governance.",
          level: "single",
          sources: [
            S("Daily Mirror - SL to position itself as a regional hub for artificial intelligence infrastructure (1 Jul 2026)", "https://www.dailymirror.lk/business-news/SL-to-position-itself-as-a-regional-hub-for-artificial-intelligence-infrastructure/273-344292"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-09-29",
          text: "At the first National AI Expo and Conference in September 2025, Deputy Minister of Digital Economy Eranga Weeraratne set out a four-pillar national approach to AI: human capital, innovation ecosystems, inclusivity, and safe and ethical use. The government's goal is for AI to contribute US$1.5–1.8 billion, 10–12% of a projected US$15 billion digital economy, by 2030.",
          level: "corroborated",
          sources: [
            S("Daily FT - National AI Expo 2025 launchpad for inclusive, globally competitive digital economy (Sep 2025)", "https://www.ft.lk/front-page/National-AI-Expo-2025-launchpad-for-inclusive-globally-competitive-digital-economy/44-782392"),
            S("Daily Mirror - Sri Lanka targets US$ 1.8bn AI sector by 2030 (Sep 2025)", "https://www.dailymirror.lk/print/breaking-news/Sri-Lanka-targets-US-1-8bn-AI-sector-by-2030/108-316624"),
          ],
          note: "The four pillars are from the Daily FT and the 2030 target from the Daily Mirror.",
        },
        {
          topic: "Strategy & readiness", date: "2024-08-26",
          text: "In August 2024 the Cabinet approved a proposal from the President, as Minister of Technology, to implement a national strategy on AI, aiming to make Sri Lanka a regional hub and strengthen the economy's competitiveness and resilience by 2030 through AI in public services and major economic sectors, more AI research and the infrastructure to support it.",
          level: "corroborated",
          sources: [
            S("Daily FT - Sri Lanka sets sights on becoming regional AI hub with national strategy approval (30 Aug 2024)", "https://ft.lk/front-page/Sri-Lanka-sets-sights-on-becoming-regional-AI-hub-with-national-strategy-approval/44-766158"),
            S("Newswire - Cabinet nod for implementation of national strategy on AI (27 Aug 2024)", "https://www.newswire.lk/f7j4"),
          ],
          note: "The Daily FT dates the Cabinet decision to the Monday before the 27 August 2024 briefing. The former technology ministry's site is offline. An Internet Archive copy of its strategy file, read on 31 December 2026, is titled 'AI Sri Lanka 2028' and marked as a draft for public consultation, July 2024; no final version was found.",
        },
      ],
      news: [
        {
          date: "2026-08-05", title: "Sri Lanka AI Week 2026 announced",
          summary: "Announcing the second Sri Lanka AI Week (28 September to 4 October), Deputy Minister Eranga Weeraratne said Sri Lanka must choose between remaining a consumer of AI and becoming a selective producer.",
          level: "single",
          sources: [
            S("The Sunday Times (Sri Lanka) - Rapid amplification of key decisions required to be competitive in global AI landscape (9 Aug 2026)", "https://www.sundaytimes.lk/260809/business-times/rapid-amplification-of-key-decisions-required-to-be-competitive-in-global-ai-landscape-651317.html"),
          ],
        },
        {
          date: "2026-07-01", title: "Sri Lanka pitches itself as a regional AI infrastructure hub",
          summary: "At MWC Shanghai the deputy digital economy minister cited Sri Lanka's submarine cables and renewable-energy plans to attract data-centre and AI investment.",
          level: "single",
          sources: [
            S("Daily Mirror - SL to position itself as a regional hub for artificial intelligence infrastructure (1 Jul 2026)", "https://www.dailymirror.lk/business-news/SL-to-position-itself-as-a-regional-hub-for-artificial-intelligence-infrastructure/273-344292"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ CHAD
    {
      id: "td", name: "Chad", flag: "🇹🇩", region: "Central Africa", group: "Africa", geo: [15.04, 12.13], isoN: "148",
      stance: "Institutions first: an AI directorate in the digital ministry and a first AI strategy at final validation",
      summary:
        "Chad created a Directorate-General for AI in its digital ministry by decree in October 2025, after training 2,000 young people in AI that August. In April 2026 a committee began rewriting the country's digital laws, including rules for AI, and in October 2026 the ministry began pre-validating a National AI Strategy for 2026 to 2030. A workshop to validate the final version opened on 28 December 2026; adoption by the government had not been reported by the end of the year. Chad signed the Africa Declaration on AI in Kigali in April 2025.",
      glance: { firstStrategy: "—", latestStrategy: "— (National AI Strategy, final validation workshop Dec 2026)", newestBody: "Directorate-General for AI", newestBodyDate: "2025-10-21" },
      stats: { population: { v: 21003705, year: 2025 }, gdpPerCapita: { v: 1022, year: 2025 }, internet: { v: 12.6, year: 2024 } },
      oxford: { rank: 182, scores: [0.0, 20.51, 48.67, 4.53, 10.1, 26.76] },
      msAdoption: { h1_2025: 7.0, h2_2025: 7.8, q1_2026: null, q2_2026: null, rankLatest: null, regional: true, regionLabel: "Central Africa" },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-10-08",
          text: "On 8 October 2026 Chad began pre-validating its National AI Strategy for 2026–2030, after the technical validation of a National Data Governance Strategy. The final document is to set priorities, target sectors, resources and a timetable.",
          level: "single",
          sources: tdStrategy,
        },
        {
          topic: "International", date: "2026-07-06",
          text: "A delegation led by Telecommunications and Digital Economy Minister Haliki Choua Mahamat took part in the first Global Dialogue on AI Governance in Geneva, which opened on 6 July 2026. The minister said the government wants AI in Chad to be developed and used ethically, frugally and sovereignly, in line with the national vision 'Tchadconnexion2030'.",
          level: "single",
          sources: [
            S("Tchadinfos - Le Tchad participe au premier Dialogue mondial sur la gouvernance de l'intelligence artificielle à Genève (6 Jul 2026)", "https://tchadinfos.com/?p=392698"),
          ],
        },
        {
          topic: "Regulation", date: "2026-04-27",
          text: "On 27 April 2026 the digital minister installed a 34-member committee in N'Djamena with 45 days to propose modernised digital legislation, saying existing texts could not deal with cybersecurity, data protection, internet governance or the regulation of AI.",
          level: "single",
          sources: [
            S("Digital Business Africa - Tchad : le gouvernement accélère la refonte juridique digitale (28 Apr 2026)", "https://www.digitalbusiness.africa/?p=117689"),
          ],
        },
        {
          topic: "Institutions", date: "2025-10-21",
          text: "Presidential decree No. 2690/PR/PM/MTENDA/2025 of 21 October 2025 reorganised the Ministry of Telecommunications, Digital Economy and Digitalisation of the Administration and created a Directorate-General for Artificial Intelligence, Chad's first, headed by telecommunications engineer Zara Ahmed Sidick.",
          level: "single",
          sources: [
            S("Tchadinfos - Tchad : création d'une Direction générale de l'Intelligence Artificielle au ministère du Numérique (21 Oct 2025)", "https://tchadinfos.com/2025/10/21/tchad-creation-dune-direction-generale-de-lintelligence-artificielle-au-ministere-du-numerique/"),
          ],
        },
        {
          topic: "Skills & education", date: "2025-08",
          text: "In August 2025 the digital ministry trained 2,000 young Chadians aged 18 to 35 in AI over ten days, with the UNESCO Chair for Central Africa, in modules linking AI to agriculture, health and education.",
          level: "single",
          sources: [
            S("Tchadinfos - Le ministère des Télécommunications annonce une formation en intelligence artificielle à l'intention de 2 000 jeunes (10 Jul 2025)", "https://tchadinfos.com/2025/07/10/le-ministere-des-telecommunications-annonce-une-formation-en-intelligence-artificielle-a-lintention-de-2-000-jeunes/"),
            S("Tchadinfos - Tchad : création d'une Direction générale de l'Intelligence Artificielle au ministère du Numérique (21 Oct 2025)", "https://tchadinfos.com/2025/10/21/tchad-creation-dune-direction-generale-de-lintelligence-artificielle-au-ministere-du-numerique/"),
          ],
          note: "Both reports are from one outlet and count as one source.",
        },
        {
          topic: "International", date: "2025-04-04",
          text: "Chad signed the Africa Declaration on Artificial Intelligence at the Global AI Summit on Africa in Kigali in April 2025. The delegation, led by the digital minister, said Chad would invest in training, digital infrastructure and a national AI strategy.",
          level: "single",
          sources: [
            S("Tchadinfos - L'Afrique trace sa voie en IA : le Tchad co-signataire de la déclaration fondatrice (8 Apr 2025)", "https://tchadinfos.com/2025/04/08/lafrique-trace-sa-voie-en-ia-le-tchad-co-signataire-de-la-declaration-fondatrice/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-08", title: "Chad's 2026–2030 AI strategy goes to pre-validation",
          summary: "Work on the national AI strategy began after the technical validation of a data governance strategy.",
          level: "single",
          sources: tdStrategy,
        },
        {
          date: "2026-07-06", title: "Chad at the first Global Dialogue on AI Governance",
          summary: "The digital minister led Chad's delegation in Geneva and called for ethical, frugal and sovereign AI.",
          level: "single",
          sources: [
            S("Tchadinfos - Le Tchad participe au premier Dialogue mondial sur la gouvernance de l'intelligence artificielle à Genève (6 Jul 2026)", "https://tchadinfos.com/?p=392698"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ KAZAKHSTAN
    {
      id: "kz", name: "Kazakhstan", flag: "🇰🇿", region: "Central Asia", group: "Asia-Pacific", geo: [71.45, 51.17], isoN: "398",
      stance: "Full stack at speed: Central Asia's first AI law, an AI ministry, a national supercomputer and a 2029 digital-and-AI strategy",
      summary:
        "Kazakhstan has moved faster than its neighbours. A 2024–2029 AI development concept was followed in 2025 by a national supercomputer built with the UAE's Presight, a Ministry of Artificial Intelligence and Digital Development, and Central Asia's first AI law, which requires labelling of AI-generated content. In June 2026 a presidential decree approved the 'Digital Qazaqstan' strategy to 2029 for large-scale digitalisation and AI. A decree of December 2026 orders urgent cybersecurity measures, including a cyber range to test AI models.",
      glance: { firstStrategy: "2024 (AI Development Concept 2024–2029)", latestStrategy: "2026 (Digital Qazaqstan strategy to 2029)", newestBody: "Ministry of Artificial Intelligence and Digital Development", newestBodyDate: "2025-09-18" },
      stats: { population: { v: 20843754, year: 2025 }, gdpPerCapita: { v: 14692, year: 2025 }, internet: { v: 93.4, year: 2024 } },
      oxford: { rank: 58, scores: [88.0, 53.88, 64.63, 73.59, 39.85, 37.38] },
      msAdoption: { h1_2025: 12.7, h2_2025: 13.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-06-09",
          text: "Presidential Decree No. 1311 of 9 June 2026 approved the nationwide strategy for large-scale digitalisation and the introduction of AI, 'Digital Qazaqstan', to 2029. The ministry expects AI and the digitalisation of industry, mining, logistics and energy to add about 1.5 percentage points a year to GDP by the end of 2029, with US$10.5–16.5 billion of investment over three years; its flagship is a sovereign 'AI Hub' planned as a 'Data Center Valley'.",
          level: "corroborated",
          sources: kzStrategy,
        },
        {
          topic: "Regulation", date: "2025-11-17",
          text: "On 17 November 2025 President Kassym-Jomart Tokayev signed the Law 'On Artificial Intelligence', described as Central Asia's first. Owners, holders and users of AI systems are responsible according to their role, goods, works and services produced with AI must be labelled, people are to be told when AI influences a decision, and the law sets up a national AI platform for developing and testing AI models.",
          level: "verified",
          sources: kzLaw,
        },
        {
          topic: "Institutions", date: "2025-09-18",
          text: "A presidential decree of 18 September 2025 turned the Ministry of Digital Development, Innovation and Aerospace Industry into the Ministry of Artificial Intelligence and Digital Development, moving innovation policy to the Ministry of Science and Higher Education.",
          level: "corroborated",
          sources: [
            S("Tengrinews - New ministry established in Kazakhstan: Tokayev signs decree (18 Sep 2025)", "https://en.tengrinews.kz/kazakhstan_news/new-ministry-established-in-kazakhstan-tokayev-signs-decree-269488"),
            S("The Astana Times - Kazakhstan restructures digital ministry (19 Sep 2025)", "https://astanatimes.com/2025/09/kazakhstan-restructures-digital-ministry/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-07-09",
          text: "On 9 July 2025 President Tokayev launched the national supercomputer Alem.Cloud in Astana, built on NVIDIA H200 processors on the infrastructure of the state company NIT under the digital ministry, with design support from Presight, part of the UAE's G42 group. It is open to start-ups, universities, research centres and companies, and ranked 86th in the November 2025 TOP500 list.",
          level: "verified",
          sources: [
            S("The Astana Times - Kazakhstan launches Central Asia's most powerful supercomputer (10 Jul 2025)", "https://astanatimes.com/2025/07/kazakhstan-launches-central-asias-most-powerful-supercomputer/"),
            S("Interfax - Kazakhstan launches Central Asia's most powerful supercomputer (9 Jul 2025)", "https://interfax.com/newsroom/top-stories/112603/"),
            S("Ministry of AI and Digital Development - Kazakhstan entered the TOP 100 supercomputers in the world (18 Nov 2025)", "https://www.gov.kz/memleket/entities/maidd/press/news/details/1107339?lang=en"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-07-16",
          text: "On 16 July 2024 the government adopted the Concept for the Development of Artificial Intelligence for 2024–2029, aiming to increase the number of AI-based products fivefold by 2029, with new data centres, a supercomputer and a national AI platform.",
          level: "corroborated",
          sources: [
            S("Kazinform - Kazakh Government adopts AI Development Concept for nearest 5 years (16 Jul 2024)", "https://qazinform.com/news/kazakh-government-adopts-ai-development-concept-for-nearest-5-years-f56389"),
            S("Interfax - Kazakh govt adopts AI Development Concept until 2029 (16 Jul 2024)", "https://interfax.com/newsroom/top-stories/104292/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-06-09", title: "Digital Qazaqstan strategy to 2029 approved",
          summary: "A presidential decree set a strategy for large-scale digitalisation and AI, with a sovereign 'AI Hub' and an expected 1.5 points a year added to GDP.",
          level: "corroborated",
          sources: kzStrategy,
        },
        {
          date: "2025-11-17", title: "Tokayev signs Central Asia's first AI law",
          summary: "The law requires labelling of AI-generated goods and content, assigns responsibility by role and creates a national AI platform.",
          level: "verified",
          sources: kzLaw,
        },
      ],
    },

    // ------------------------------------------------------------------ CHILE
    {
      id: "cl", name: "Chile", flag: "🇨🇱", region: "South America", group: "Americas", geo: [-70.67, -33.45], isoN: "152",
      stance: "Policy since 2021, law still in the Senate: senators approved the AI bill in general in December 2026 and are now amending the government's lighter framework text; a regional open model",
      summary:
        "Chile adopted a National AI Policy in 2021 and updated it in 2024. A risk-based AI bill passed the Chamber of Deputies in October 2025; in 2026 the new government's science minister, Ximena Lincolao, proposed a lighter framework, and the Senate committee approved the bill in general on 26 October 2026. On 4 December 2026 the government filed its substitute text in the Senate: a 23-article framework law that drops the risk classification and sets no AI-specific fines. On 22 December 2026 the full Senate approved the bill in general, with amendments due by 8 January 2027. In February 2026 Chile's national AI centre, CENIA, released Latam-GPT, an open model for Latin America.",
      glance: { firstStrategy: "2021 (National AI Policy)", latestStrategy: "2024 (National AI Policy update)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 19859921, year: 2025 }, gdpPerCapita: { v: 17995, year: 2025 }, internet: { v: 95.6, year: 2024 } },
      oxford: { rank: 50, scores: [92.5, 57.77, 53.54, 70.76, 45.26, 56.46] },
      msAdoption: { h1_2025: 19.6, h2_2025: 20.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-10-26",
          text: "On 26 October 2026 the Senate's Committee on Challenges of the Future, Science, Technology and Innovation approved in general the bill regulating AI systems (Bulletins 15.869-19 and 16.821-19, merged). The government agreed to submit a substitute text before 4 December 2026, the proposed deadline for amendments.",
          level: "corroborated",
          sources: clSenate,
          note: "Both sources are signed opinion columns in news outlets; the Senate's own pages sit behind a bot check and were not used.",
        },
        {
          topic: "Regulation", date: "2026-05-26",
          text: "In May 2026 Science Minister Ximena Lincolao presented the Senate committee with a six-pillar proposal for an AI framework law, including AI as critical national infrastructure. Committee chair Rojo Edwards said a substitute text was likely, moving from review before AI systems reach the market to review afterwards, drawing on Japan, Singapore and Korea; the minister said EU rules over-regulate.",
          level: "single",
          sources: [
            S("Radio Agricultura - Comisión del Senado evalúa proyecto de ley sobre nuevo marco para IA tras propuesta de Lincolao (26 May 2026)", "https://www.radioagricultura.cl/noticias/nacional/comision-del-senado-evalua-proyecto-de-ley-sobre-nuevo-marco-para-ia-tras-propuesta-de-lincolao_20260526/"),
          ],
        },
        {
          topic: "Research & models", date: "2026-02-10",
          text: "On 10 February 2026 President Gabriel Boric launched the first version of Latam-GPT, an open large language model trained on Latin American and Caribbean data, led by the National AI Centre (CENIA) with about 70 institutions in 15 countries and the science ministry. The first version was developed on Amazon Web Services; CENIA said a computing centre with the University of Tarapacá, with an initial US$5 million, would open in the first half of 2026 to train later versions.",
          level: "corroborated",
          sources: clLatam,
          note: "The US$5 million figure is from Diario Financiero only.",
        },
        {
          topic: "Regulation", date: "2025-10-13",
          text: "On 13 October 2025 the Chamber of Deputies passed the bill regulating AI systems, robotics and related technologies, which merges a government bill with a members' bill, and sent it to the Senate. It sets obligations proportional to risk and requires AI-generated or manipulated content to be identifiable; the Chamber rejected a proposed technical advisory council on AI.",
          level: "corroborated",
          sources: clChamber,
        },
        {
          topic: "Strategy & readiness", date: "2024-04-11",
          text: "Chile's National AI Policy was approved by Supreme Decree No. 20 of the Ministry of Science, Technology, Knowledge and Innovation on 20 September 2021. An updated policy was approved by Decree No. 12 of 11 April 2024 and published in the Official Gazette on 28 January 2025.",
          level: "single",
          sources: [
            S("Diario Oficial - Ministerio de Ciencia: Aprueba actualización de la Política Nacional de Inteligencia Artificial, Decreto 12 (28 Jan 2025, PDF)", "https://www.diariooficial.interior.gob.cl/publicaciones/2025/01/28/44060/01/2600578.pdf"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-26", title: "Senate committee backs AI bill in principle",
          summary: "The committee approved the AI bill in general; the government is to submit a substitute text before 4 December.",
          level: "corroborated",
          sources: clSenate,
        },
        {
          date: "2026-02-10", title: "Chile launches Latam-GPT",
          summary: "President Boric launched the open regional language model built by CENIA with about 70 partner institutions.",
          level: "corroborated",
          sources: clLatam,
        },
        {
          date: "2025-10-13", title: "Chamber of Deputies passes AI bill",
          summary: "The risk-based bill went to the Senate after the Chamber rejected a technical advisory council on AI.",
          level: "corroborated",
          sources: clChamber,
        },
      ],
    },
  );

  Object.assign(A.model.codes, {
    ml: { posture: ["adopt","On 21 September 2026 Presiden","CIAR-Mali was created by an o"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // Mali
    bf: { posture: ["adopt","On 17 June 2026 the Ministry"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // Burkina Faso
    mw: { posture: ["align","In July 2026 the government va","In September 2025 Malawi began"], route: ["own","In August 2026 ICT Minister Sh"], compute: ["none"], bloc: ["none"] }, // Malawi
    zm: { posture: ["adopt","On 21 November 2024 Technology"], route: ["regional","#au"], compute: ["foreign","At the Zambia Mobile Congress"], bloc: ["none"] }, // Zambia
    lk: { posture: ["adopt","In August 2024 the Cabinet app"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Sri Lanka
    td: { posture: ["adopt","Presidential decree No. 2690/P","In August 2025 the digital min"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // Chad
    kz: { posture: ["adopt","Presidential Decree No. 1311 o","On 16 July 2024 the governmen","On 9 July 2025 President Toka"], route: ["own","On 17 November 2025 President"], compute: ["own","On 9 July 2025 President Toka"], bloc: ["none"] }, // Kazakhstan
    cl: { posture: ["adopt","Chile's National AI Policy wa","On 10 February 2026 President"], route: ["own","On 13 October 2025 the Chambe","On 26 October 2026 the Senate"], compute: ["none"], bloc: ["none"] }, // Chile
  });

  Object.assign(A.docs, {
    kz: [
      { t: "Digital Qazaqstan: nationwide strategy for large-scale digitalisation and AI to 2029", kind: "Strategy", year: "2026", by: "President of Kazakhstan (Decree No. 1311)", u: "https://www.gov.kz/uploads/2026/10/8/59cf95f3d24cb65a4b35a0aa8f5788bb5d38392943550d24471dd4e5f4bb7d27_original.107339.docx", note: "English text as a Word file, posted by the Ministry of AI and Digital Development.", from: { t: "Ministry of AI and Digital Development: Digital Qazaqstan until 2029", u: "https://www.gov.kz/memleket/entities/maidd/documents/details/1079301?lang=en" } },
    ],
    cl: [
      { t: "Política Nacional de Inteligencia Artificial, actualización 2024 (Decreto 12)", kind: "Policy", year: "2024", by: "Ministry of Science, Technology, Knowledge and Innovation", u: "https://www.diariooficial.interior.gob.cl/publicaciones/2025/01/28/44060/01/2600578.pdf", note: "The decree approving the updated policy, with the policy text, as published in the Official Gazette on 28 January 2025. In Spanish." },
    ],
  });

  Object.assign(A.images, {
    "https://burkina24.com/?p=455081": "https://burkina24.com/wp-content/uploads/2026/09/Le-General-dArmee-Assimi-GOITA-1024x683.jpg",
    "https://www.dakaractu.com/CIAR-Mali-a-la-veille-de-ses-66-ans-le-Mali-entre-dans-l-ere-de-l-intelligence-artificielle_a276305.html": "https://www.dakaractu.com/photo/art/grande/98125614-68330251.jpg?v=1790166622",
    "https://www.wearetech.africa/en/fils-uk/news/tech/mali-invests-5-7-million-in-ai-and-robotics-training-center": "https://www.wearetech.africa/media/k2/items/cache/b28faf09cb2ff87893e8ea7a85dced3e_M.jpg",
    "https://burkina24.com/?p=444515": "https://burkina24.com/wp-content/uploads/2026/06/Une-1-1024x682.jpg",
    "https://www.wearetech.africa/en/fils-uk/news/tech/burkina-faso-approves-national-ai-roadmap-for-2026-2030": "https://www.wearetech.africa/media/k2/items/cache/22d2f137fdd11496245603981235376e_M.jpg",
    "https://itweb.africa/article/burkina-faso-leads-the-way-in-culturally-inspired-ai/kLgB1MezwnJq59N4": "https://www.itweb.co.za/static/africa/pictures/2026/03/AFRICA-Aminata-Zerbo-Saban-25March2026.jpg",
    "https://techafricanews.com/2026/07/24/malawi-validates-ai-readiness-report-to-guide-national-ai-adoption/": "https://techafricanews.com/wp-content/uploads/2026/07/malawi-4.png",
    "https://itweb.africa/article/malawi-develops-chichewa-ai-models/KWEBbvyL48gqmRjO": "https://www.itweb.co.za/static/africa/pictures/2026/06/AFRICA-Feston-Kaupa-24June2026.jpg",
    "https://itweb.africa/article/zambia-signs-pact-with-huawei-to-drive-ai-powered-e-govt/JN1gP7OA8dwqjL6m": "https://www.itweb.co.za/static/africa/pictures/2026/05/AFRICA-Huawei-Zambia-sign-MOU.jpg",
    "https://tchadinfos.com/?p=392698": "https://tchadinfos.com/wp-content/uploads/2026/07/IMG-20260706-WA0027.jpg",
    "https://www.gov.kz/memleket/entities/maidd/press/news/details/1238140?lang=en": "https://www.gov.kz/uploads/2026/6/10/03a7f58f94e56b9db317fc3a0ab35ebf_original.114441.jpeg",
    "https://el.kz/en/kazakhstan-approves-digital-qazaqstan-strategy-till-2029_400048762/": "https://el.kz/storage/storage/element/2026/06/10/mainphoto/182661/1200x700_XX1jHURzRhkNL4wbgo38U8uyo0BgyfiM5Q0OmDOV.jpg",
    "https://astanatimes.com/2025/11/kazakhstan-adopts-central-asias-first-ai-law/": "https://astanatimes.com/wp-content/uploads/2025/11/BEF9D86C-CCEA-4AE4-B0ED-DC5FD5C7BC26.jpeg",
    "https://en.tengrinews.kz/news_overview/tokayev-signs-law-on-artificial-intelligence-270147": "https://tengrinews.kz/userdata/news_en/2025/news_270147/resize/photo_59543.png",
    "https://qazinform.com/amp/kazakh-president-signs-law-on-ai-b18946/": "https://img.inform.kz/kazinform-photobank/media/2025-11-17/d4e11b7f-1f06-4319-bd90-128e96671021.webp",
    "https://www.eldinamo.cl/opinion/2026/11/03/ley-de-ia-en-chile-el-riesgo-de-llegar-tarde-a-regular-el-futuro/": "https://media.eldinamo.cl/2026/11/PDG1833.png",
    "https://www.biobiochile.cl/noticias/opinion/columnas-bbcl/2026/10/28/la-inteligencia-artificial-no-espera-a-chile.shtml": "https://media.biobiochile.cl/wp-content/uploads/2026/10/social-6998943-la-inteligencia-artificial-no-espera-a-chile.png",
    "https://www.df.cl/chile-lanza-latam-gpt-la-primera-ia-entrenada-con-datos-de-latinoamerica": "https://www.df.cl/noticias/site/artic/20260216/imag/foto_0000000920260216114322/LatamGPT_lanzam.jpg",
    "https://batimes.com.ar/news/latin-america/latam-gpt-a-latin-american-ai-to-combat-us-centric-bias.phtml": "https://fotos.perfil.com/2026/02/10/trim/1140/641/chiles-science-technology-knowledge-and-innovation-minister-aldo-valle-2183607.jpg",
    "https://www.24horas.cl/actualidad/politica/camara-despacho-al-senado-proyecto-de-inteligencia-artificial": "https://www.24horas.cl/24horas/site/artic/20251014/imag/foto_0000000720251014012744/INTELIGENCIA-ARTIFICIAL.jpg",
  });
})();
