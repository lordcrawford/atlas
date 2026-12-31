// Archipelago dataset, batch 3 of the larger countries inside the scope (added 29 Nov 2026, largest first):
// Colombia, Sudan, Uganda and Spain. Same verification rules as the other data files (see METHODOLOGY.md): every
// source was fetched and its dates, names and figures checked by hand; Spanish and French sources were read in the
// original. Readiness ranks and pillar scores are from the Oxford Insights 2025 table (validated January 2026
// report, pp. 59–68), AI usage from the appendix of Microsoft's H2 2025 AI Diffusion report, and population, GDP per
// capita and internet use from the World Bank API. Algeria, Iraq, Argentina, Afghanistan and Yemen were in this
// batch but are not added yet: their facts could not be sourced to the site's standard in this pass.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  // ---- shared source lists
  const coChile = [
    S("Ministerio TIC - Nueva alianza con Chile impulsará la inteligencia artificial y la supercomputación en Latinoamérica (9 Feb 2026)", "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/427528:Nueva-alianza-con-Chile-impulsara-la-inteligencia-artificial-y-la-supercomputacion-en-Latinoamerica"),
    S("Portafolio - MinTIC suscribe memorando con Chile para fortalecer el desarrollo de inteligencia artificial en América Latina (11 Feb 2026)", "https://www.portafolio.co/tecnologia/mintic-suscribe-memorando-con-chile-para-fortalecer-el-desarrollo-de-inteligencia-artificial-en-america-latina-488099"),
  ];
  const coBill2026 = [
    S("Gaceta del Congreso 1445 - Informe de ponencia positiva para primer debate al Proyecto de Ley 025 de 2026 Cámara (1 Oct 2026)", "https://www.redjurista.com/Compilaciones2018/gacetasCongreso/2026/gc_1445_2026.pdf"),
  ];
  const coBill2025 = [
    S("Asuntos Legales - MinCiencias presentó un proyecto de ley para regular el uso de inteligencia artificial (28 Jul 2025)", "https://www.asuntoslegales.com.co/actualidad/minciencias-presento-un-proyecto-de-ley-para-regular-el-uso-de-inteligencia-artificial-4190719"),
    S("Cámara de Representantes - Proyecto de ley Inteligencia Artificial, 324/2025C - 043/2025S (record read 29 Nov 2026)", "https://www.camara.gov.co/inteligencia-artificial/"),
    S("Ministerio TIC - Colombia avanza hacia una regulación pionera y soberana de la Inteligencia Artificial (11 Dec 2025)", "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/425704:Colombia-avanza-hacia-una-regulacion-pionera-y-soberana-de-la-Inteligencia-Artificial-Ministerio-TIC-presenta-avances-en-el-Congreso"),
  ];
  const coConpes = [
    S("Departamento Nacional de Planeación - CONPES 4144: La hoja de ruta de Colombia en Inteligencia Artificial (16 May 2025)", "https://www.dnp.gov.co/publicaciones/Planeacion/Paginas/conpes-4144-hoja-de-ruta-colombia-inteligencia-artificial-retos-actuales-transformacion-futura.aspx"),
    S("Impacto TIC - Colombia aprobó su Conpes de Inteligencia Artificial (17 Feb 2025)", "https://impactotic.co/gobierno/politicas-tic/colombia-aprobo-su-conpes-de-inteligencia-artificial/"),
    S("Departamento Nacional de Planeación - Documento CONPES 4144, Política Nacional de Inteligencia Artificial (PDF, 14 Feb 2025)", "https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/4144.pdf"),
  ];
  const sdWaico = [
    S("AllAfrica (SUNA) - Le Soudan signe un accord dans le domaine d'intelligence artificielle (31 Jul 2026)", "https://fr.allafrica.com/stories/202608020101.html"),
  ];
  const sdCabinet = [
    S("AllAfrica (SUNA) - Soudan: Le Conseil des ministres tient sa réunion ordinaire (28 Jul 2026)", "https://fr.allafrica.com/stories/202607290112.html"),
  ];
  const ugData = [
    S("Daily Monitor - Government launches five-year data strategy ahead of AI adoption (21 Oct 2026)", "https://www.monitor.co.ug/uganda/news/national/government-launches-five-year-data-strategy-ahead-of-ai-adoption-5639746"),
  ];
  const ugGeneva = [
    S("Uganda Permanent Mission Geneva / Ministry of ICT and National Guidance - Uganda calls for AI governance to be shaped with developing countries (6 Jul 2026)", "https://ict.go.ug/site/documents/press-relase-uganda-calls-for-ai-governance-to-be-shaped-with-developing-countries.pdf"),
  ];
  const esBill = [
    S("La Moncloa - Referencia del Consejo de Ministros: Anteproyecto de Ley para el buen uso y la gobernanza de la Inteligencia Artificial (11 Mar 2025)", "https://www.lamoncloa.gob.es/consejodeministros/referencias/Paginas/2025/20250311-referencia-rueda-de-prensa-ministros.aspx"),
  ];

  A.nations.push(
    // ------------------------------------------------------------------ COLOMBIA
    {
      id: "co", name: "Colombia", flag: "🇨🇴", region: "South America", group: "Americas", geo: [-74.07, 4.71], isoN: "170",
      stance: "Policy by CONPES: a funded national AI policy to 2030, with a risk-based AI bill back before Congress after the first one lapsed",
      summary:
        "Colombia sets its AI policy through CONPES documents of the national planning council: a 2019 policy on digital transformation and AI, and in February 2025 a National AI Policy with six axes, more than 100 actions and about 479,000 million pesos to 2030. A government bill to regulate AI by risk was filed in July 2025 but was archived without completing its passage; a successor bill filed in July 2026 had a favourable report for its first debate in October, but the committee had not voted on it by late December. In February 2026 the ICT ministry signed a memorandum with Chile on AI, supercomputing and a regional language model.",
      glance: { firstStrategy: "2019 (CONPES 3975)", latestStrategy: "2025 (CONPES 4144, National AI Policy)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 53425635, year: 2025 }, gdpPerCapita: { v: 8562, year: 2025 }, internet: { v: 79.3, year: 2024 } },
      oxford: { rank: 64, scores: [80.5, 53.74, 67.13, 70.7, 35.33, 50.28] },
      msAdoption: { h1_2025: 20.4, h2_2025: 22.0, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-10-01",
          text: "Bill 025 of 2026 in the House of Representatives, 'to regulate artificial intelligence in Colombia to guarantee its ethical and responsible development', was filed on 21 July 2026 by a group of representatives and senators. It takes up the 2025 government bill and sorts AI systems by risk, from prohibited 'unacceptable risk' uses to 'high impact' systems, under a National AI Authority. On 1 October 2026 the Gaceta del Congreso published a favourable report for its first debate in the House's Sixth Committee.",
          level: "single",
          sources: coBill2026,
          note: "Read in the published Gaceta (via the Redjurista legal database). The committee had not voted on it by 26 December 2026; see the later fact.",
        },
        {
          topic: "International", date: "2026-02-09",
          text: "In February 2026 the ICT ministry signed a memorandum of understanding in Santiago with Chile's science ministry to build a regional supercomputing network, set up AI centres of excellence, jointly develop a regional language model and exchange researchers. Vice Minister for Digital Transformation Andrés López signed for Colombia.",
          level: "corroborated",
          sources: coChile,
        },
        {
          topic: "Regulation", date: "2025-07-28",
          text: "In July 2025 the ministers of science and of ICT filed a government bill to regulate AI (Bill 043 of 2025 Senate, 324 of 2025 House), drawing together more than 13 earlier initiatives. It classified AI systems by risk and made the science ministry the National AI Authority. The bill was later archived under Article 190 of Law 5 of 1992, which closes bills that do not complete their passage in time.",
          level: "verified",
          sources: [...coBill2025, ...coBill2026],
          note: "The House record lists the bill as 'Archivado'; the 2026 Gaceta confirms the archiving. An earlier version was presented in May 2025.",
        },
        {
          topic: "Strategy & readiness", date: "2025-02-14",
          text: "CONPES 4144, the National Artificial Intelligence Policy, was approved on 14 February 2025. It sets six strategic axes, the first four treated as enabling conditions, and more than 100 actions to 2030, with an estimated investment of 479,273 million pesos. The national planning department leads its implementation with the ICT and science ministries.",
          level: "corroborated",
          sources: coConpes,
        },
        {
          topic: "Strategy & readiness", date: "2019-11-08",
          text: "CONPES 3975, the National Policy for Digital Transformation and Artificial Intelligence, was approved on 8 November 2019. It treated AI as an accelerator of digital transformation, with actions on adoption, talent and AI research over five years and an estimated cost of about 121,619 million pesos.",
          level: "single",
          sources: [
            S("Departamento Nacional de Planeación - Documento CONPES 3975 (PDF, 8 Nov 2019)", "https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/3975.pdf"),
            S("Ministerio TIC - CONPES de transformación digital promoverá la competitividad del país y la eficiencia del sector público (13 Nov 2019)", "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/107147:CONPES-de-transformacion-digital-promovera-la-competitividad-del-pais-y-la-eficiencia-del-sector-publico"),
          ],
          note: "Both links are government sources. The ministry's release gives a different total (about 124,071 million pesos, actions to 2022).",
        },
      ],
      news: [
        {
          date: "2026-10-01", title: "New AI bill gets a favourable report for first debate",
          summary: "Bill 025 of 2026, which revives the archived 2025 government bill and classifies AI systems by risk, went to the House's Sixth Committee with a favourable report.",
          level: "single",
          sources: coBill2026,
        },
        {
          date: "2026-02-09", title: "Colombia and Chile sign an AI and supercomputing memorandum",
          summary: "The ICT ministry and Chile's science ministry agreed to work on a regional supercomputing network, AI centres of excellence and a jointly developed regional language model.",
          level: "corroborated",
          sources: coChile,
        },
        {
          date: "2025-07-28", title: "Government files a bill to regulate AI",
          summary: "The bill, drawn from more than 13 earlier initiatives, classified AI systems by risk and named the science ministry as the National AI Authority. It was later archived without completing its passage.",
          level: "verified",
          sources: [...coBill2025, ...coBill2026],
        },
      ],
    },

    // ------------------------------------------------------------------ SUDAN
    {
      id: "sd", name: "Sudan", flag: "🇸🇩", region: "North Africa", group: "Africa", geo: [32.53, 15.5], isoN: "729",
      stance: "Institutions first, in wartime: a data and AI authority by decree and a draft data and AI law, but no AI strategy",
      summary:
        "Sudan has no national AI strategy on record. In November 2025, during the war, Prime Minister Kamil Idris created a Sudanese Data and Artificial Intelligence Authority alongside digital transformation and cybersecurity authorities, and in November 2026 the Council of Ministers approved a bill to regulate data and AI, which is not yet law. In July 2026 Sudan's ambassador in Beijing signed the founding agreement of the China-based World AI Cooperation Organization.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "Sudanese Data and Artificial Intelligence Authority", newestBodyDate: "2025-11" },
      stats: { population: { v: 51662147, year: 2025 }, gdpPerCapita: { v: 1165, year: 2025 }, internet: { v: 18.6, year: 2017 } },
      oxford: { rank: 186, scores: [0.0, 24.5, 17.36, 14.55, 11.97, 23.02] },
      msAdoption: { h1_2025: 6.4, h2_2025: 6.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-07-31",
          text: "On 31 July 2026 Omar Issa Ahmed, Sudan's ambassador to China, signed the founding agreement of the World Artificial Intelligence Cooperation Organization at China's foreign ministry in Beijing, as one of its founding states.",
          level: "corroborated",
          sources: [...sdWaico, S("Ministry of Foreign Affairs of China - Assistant Foreign Minister Liu Bin meets foreign representatives signing the WAICO agreement (31 Jul 2026)", "https://www.mfa.gov.cn/eng/xw/wjbxw/202608/t20260804_11998300.html")],
          note: "Reported by the state news agency SUNA and by China's foreign ministry, which spells the ambassador's name Omer Eisa Ahmed.",
        },
        {
          topic: "Regulation", date: "2026-07-28",
          text: "On 28 July 2026 the Council of Ministers reviewed a draft law on data and artificial intelligence submitted by the Ministry of Digital Transformation and Communications, with draft laws on cybersecurity and on digital transformation. The drafts were to be reviewed further in later sessions before any approval.",
          level: "single",
          sources: sdCabinet,
          note: "Reported by the state news agency SUNA. The Council of Ministers approved the bill in a session reported on 2 November 2026 (see the later fact).",
        },
        {
          topic: "Skills & education", date: "2026-03-30",
          text: "On 30 March 2026 Prime Minister Kamil Idris directed the higher education ministry to start building the infrastructure for a bachelor's degree in artificial intelligence, and ordered a review of school curricula at all levels to add AI. The Ministry of Digital Transformation and Telecommunications was to roll out distance learning platforms.",
          level: "single",
          sources: [
            S("AllAfrica (SUNA) - Sudan: Prime Minister issues three executive directives on AI education, health sector digitalization and national project management (30 Mar 2026)", "https://allafrica.com/stories/202604010737.html"),
          ],
        },
        {
          topic: "Institutions", date: "2025-11-05",
          text: "On 5 November 2025 Prime Minister Kamil Idris issued a decree creating three national bodies under the Ministry of Digital Transformation and Communications: a Digital Transformation Authority, a Sudanese Data and Artificial Intelligence Authority and a Sudanese Cybersecurity Authority.",
          level: "corroborated",
          sources: [
            S("AllAfrica (SUNA) - Soudan: Le pays crée trois organismes nationaux pour la transformation numérique (5 Nov 2025)", "https://fr.allafrica.com/stories/202511060155.html"),
            S("OSIRIS (Agence Ecofin) - Cybersécurité, données, IA : le Soudan pose les jalons d'un État numérique (6 Nov 2025)", "https://www.osiris.sn/cybersecurite-donnees-ia-le-soudan-pose-les-jalons-d-un-etat-numerique.html"),
          ],
        },
      ],
      news: [
        {
          date: "2026-07-31", title: "Sudan joins the China-based World AI Cooperation Organization",
          summary: "Sudan's ambassador signed the founding agreement in Beijing, alongside Brunei, Vietnam, Iran and Togo, according to the state news agency.",
          level: "single",
          sources: sdWaico,
        },
        {
          date: "2026-07-28", title: "Cabinet reviews a draft law on data and AI",
          summary: "The digital transformation ministry's draft went to the Council of Ministers with cybersecurity and digital transformation bills; all three were held over for further debate.",
          level: "single",
          sources: sdCabinet,
        },
      ],
    },

    // ------------------------------------------------------------------ UGANDA
    {
      id: "ug", name: "Uganda", flag: "🇺🇬", region: "East Africa", group: "Africa", geo: [32.58, 0.35], isoN: "800",
      stance: "Strategy in preparation: an AI and emerging technologies strategy drafted after a UNESCO readiness assessment, with a data strategy laid first",
      summary:
        "Uganda has no adopted AI strategy yet. A Cabinet directive to write an AI policy grew into a National AI and Emerging Technologies Strategy, consulted on in early 2026 and due by mid-2026 but still not finished in December 2026, when the ICT ministry spoke of an urgent need for an AI policy and strategy; a UNESCO AI readiness assessment was validated in May 2026 to inform it. In October 2026 the ICT ministry launched a five-year National Data Strategy as groundwork for AI, and in July Uganda told the UN Global Dialogue on AI Governance that developing countries must help write the rules.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 51384894, year: 2025 }, gdpPerCapita: { v: 1206, year: 2025 }, internet: { v: 8.9, year: 2024 } },
      oxford: { rank: 113, scores: [12.0, 33.92, 45.75, 70.84, 20.91, 33.65] },
      msAdoption: { h1_2025: 6.4, h2_2025: 6.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-10-21",
          text: "In October 2026 the Ministry of ICT and National Guidance launched a five-year National Data Strategy, built on data governance, data infrastructure and strategic use of data, as groundwork for the coming national AI strategy. A National Data Steering Committee and National Data Office are to oversee it; UN Global Pulse and UNDP supported the work.",
          level: "single",
          sources: ugData,
        },
        {
          topic: "International", date: "2026-07-06",
          text: "At the UN Global Dialogue on AI Governance in Geneva on 6 July 2026, Minister of State for ICT Alioni Yorke Odria said developing countries must help write the rules for AI, called for cooperation on compute access, capacity-building and financing, and noted that Africa holds less than one per cent of the world's AI compute capacity.",
          level: "single",
          sources: ugGeneva,
        },
        {
          topic: "Strategy & readiness", date: "2026-05-26",
          text: "On 26 May 2026 the ICT ministry and UNESCO held a workshop in Kampala to validate Uganda's AI Readiness Assessment Report, prepared with UNESCO's Readiness Assessment Methodology. It found gaps in AI-specific regulation, digital infrastructure, AI literacy and data governance, and its recommendations are to inform the national AI and emerging technologies strategy, still in development.",
          level: "single",
          sources: [
            S("Ministry of ICT and National Guidance - Government of Uganda and UNESCO validate Uganda's AI Readiness Report (4 Jun 2026)", "https://ict.go.ug/media/news/government-of-uganda-and-unesco-validate-ugandas-ai-readiness-report"),
          ],
        },
        {
          topic: "Economy", date: "2026-03-31",
          text: "On 31 March 2026 the ICT ministry signed a three-year memorandum with the United Nations Health Industry Foundation, based in Hangzhou, China, and the Prince Kimbugwe Foundation on AI and emerging technology adoption, exchange programmes and youth skills, which the ministry said would benefit at least 50,000 young Ugandans.",
          level: "corroborated",
          sources: [
            S("Ministry of ICT and National Guidance - Uganda-China partnership to benefit 50,000 Ugandans (31 Mar 2026)", "https://ict.go.ug/media/news/uganda-china-partnership-to-benefit-50000-ugandans-after-mou-signing"),
            S("PC Tech Magazine - Uganda to unveil comprehensive AI and emerging tech roadmap by June (2 Apr 2026)", "https://pctechmag.com/2026/04/uganda-to-unveil-comprehensive-ai-and-emerging-tech-roadmap-by-june/"),
          ],
          note: "The partner is a foundation, not the Chinese government, so this is not counted as a government AI agreement.",
        },
        {
          topic: "Strategy & readiness", date: "2026-03-13",
          text: "The National AI and Emerging Technologies Strategy began as a Cabinet directive to develop an AI policy and was widened to cover AI, blockchain, cloud computing, big data and quantum computing, with AI as its flagship. The ICT ministry consulted on it in March 2026 with NITA-U and AI Uganda, and said it would be finalised by mid-2026.",
          level: "corroborated",
          sources: [
            S("Ministry of ICT and National Guidance - Ministry engages stakeholders on Uganda's National AI & Emerging Technologies Strategy (13 Mar 2026)", "https://ict.go.ug/media/news/ministry-engages-stakeholders-on-ugandas-national-emerging-technologies-strategy"),
            S("PC Tech Magazine - Uganda to unveil comprehensive AI and emerging tech roadmap by June (2 Apr 2026)", "https://pctechmag.com/2026/04/uganda-to-unveil-comprehensive-ai-and-emerging-tech-roadmap-by-june/"),
          ],
          note: "The ministry gave May 2026 as the target, PC Tech Magazine June. No adoption of the strategy was found when checked on 31 Dec 2026 (see the December 2026 fact).",
        },
      ],
      news: [
        {
          date: "2026-10-21", title: "Uganda launches a national data strategy ahead of AI",
          summary: "The five-year strategy aims to end fragmented government databases and raise the share of national development plan indicators with data from 36% to 80%.",
          level: "single",
          sources: ugData,
        },
        {
          date: "2026-07-06", title: "Uganda asks for a say in global AI rules",
          summary: "At the UN Global Dialogue on AI Governance in Geneva, Uganda called for cooperation on compute, skills and financing built on partnership rather than dependency.",
          level: "single",
          sources: ugGeneva,
        },
      ],
    },

    // ------------------------------------------------------------------ SPAIN
    {
      id: "es", name: "Spain", flag: "🇪🇸", region: "Southern Europe", group: "Europe", geo: [-3.7, 40.42], isoN: "724",
      stance: "EU rules with a national supervisor: the first dedicated AI agency in the EU, a 2024 strategy and an EuroHPC AI Factory",
      summary:
        "Spain applies the EU AI Act and set up its own AI supervisory agency, AESIA, in A Coruña, whose statute was approved in August 2023. Its 2024 AI Strategy committed €1.5 billion for supercomputing, Spanish-language models (ALIA), adoption and AESIA's work, and in December 2024 the Barcelona Supercomputing Center was chosen to host one of the first EuroHPC AI Factories. In March 2025 the government approved a draft law to apply the AI Act, with fines for unlabelled deepfakes; the bill reached Congress in May 2026 but lapsed when parliament was dissolved in October.",
      glance: { firstStrategy: "2020 (National AI Strategy, ENIA)", latestStrategy: "2024 (AI Strategy 2024)", newestBody: "Spanish Agency for the Supervision of Artificial Intelligence (AESIA)", newestBodyDate: "2023-08" },
      stats: { population: { v: 49355143, year: 2025 }, gdpPerCapita: { v: 38627, year: 2025 }, internet: { v: 95.8, year: 2024 } },
      oxford: { rank: 13, scores: [92.0, 65.72, 87.98, 78.21, 61.98, 81.7] },
      msAdoption: { h1_2025: 39.7, h2_2025: 41.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2025-03-11",
          text: "On 11 March 2025 the Council of Ministers approved the draft Law for the good use and governance of AI, to adapt Spanish law to the EU AI Act by urgent procedure. It sets fines of up to €35 million or 7% of worldwide turnover for prohibited practices, makes failing to label deepfakes a serious offence, and divides supervision between AESIA, the data protection agency, the judiciary's council, the electoral board and sector regulators.",
          level: "single",
          sources: esBill,
          note: "The draft had to return to the Council of Ministers as a bill before going to the Cortes. It went to Congress as a bill on 26 May 2026 and lapsed when the Cortes were dissolved on 6 Oct 2026 (see the 2026 facts).",
        },
        {
          topic: "Compute & infrastructure", date: "2024-12-10",
          text: "On 10 December 2024 the EuroHPC Joint Undertaking selected the BSC AI Factory, hosted by the Barcelona Supercomputing Center, as one of the first seven EU AI Factories. It upgrades the existing MareNostrum 5 supercomputer with AI capacity rather than building a new machine. The European Commission's AI Factories list also includes a second Spanish factory, 1HealthAI.",
          level: "corroborated",
          sources: [
            S("EuroHPC Joint Undertaking - Selection of the first seven AI Factories to drive Europe's leadership in AI (10 Dec 2024)", "https://eurohpc-ju.europa.eu/selection-first-seven-ai-factories-drive-europes-leadership-ai-2024-12-10_en"),
            S("European Commission - AI Factories (read 29 Nov 2026)", "https://digital-strategy.ec.europa.eu/en/policies/ai-factories"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-05-14",
          text: "On 14 May 2024 the Council of Ministers approved the AI Strategy 2024, with €1.5 billion on top of €600 million already committed, mainly from the recovery plan, for 2024 and 2025. Its three axes cover AI capacity (supercomputing, including €90 million for MareNostrum 5, data storage, language models and talent), adoption in the public and private sectors, and transparent and ethical AI led by AESIA. It launched ALIA, a family of language models for Spanish and the co-official languages.",
          level: "single",
          sources: [
            S("La Moncloa - Referencia del Consejo de Ministros: Estrategia de Inteligencia Artificial 2024 (14 May 2024)", "https://www.lamoncloa.gob.es/consejodeministros/referencias/Paginas/2024/20240514-referencia-rueda-de-prensa-ministros.aspx"),
          ],
        },
        {
          topic: "Institutions", date: "2023-08-22",
          text: "Royal Decree 729/2023 of 22 August 2023, published on 2 September, approved the statute of the Spanish Agency for the Supervision of Artificial Intelligence (AESIA), a state agency attached to the Secretary of State for Digitalisation and AI and based in A Coruña. Under the 2024 strategy it certifies AI systems under the EU AI Act and represents Spain in European and global AI governance.",
          level: "single",
          sources: [
            S("Boletín Oficial del Estado - Real Decreto 729/2023, Estatuto de la Agencia Española de Supervisión de Inteligencia Artificial (2 Sep 2023)", "https://www.boe.es/buscar/doc.php?id=BOE-A-2023-18911"),
            S("La Moncloa - Referencia del Consejo de Ministros: Estrategia de Inteligencia Artificial 2024 (14 May 2024)", "https://www.lamoncloa.gob.es/consejodeministros/referencias/Paginas/2024/20240514-referencia-rueda-de-prensa-ministros.aspx"),
          ],
          note: "Both are Spanish government sources, so this is badged as one source.",
        },
      ],
      news: [
        {
          date: "2025-03-11", title: "Draft AI law sets fines for unlabelled deepfakes",
          summary: "The government's draft law to apply the EU AI Act makes failing to label AI-generated images, audio and video of people a serious offence, with fines of €500,000 to €7.5 million or 1% to 2% of turnover.",
          level: "single",
          sources: esBill,
        },
      ],
    },
  );

  // ---- coded governance model
  Object.assign(A.model.codes, {
    co: { posture: ["adopt", "CONPES 4144, the National Arti", "CONPES 3975, the National Poli"], route: ["own", "Bill 025 of 2026 in the House", "In July 2025 the ministers of s"], compute: ["none"], bloc: ["none"] }, // Colombia
    sd: { posture: ["regulate", "On 28 July 2026 the Council of", "On 5 November 2025 Prime Minis"], route: ["own", "On 28 July 2026 the Council of"], compute: ["none"], bloc: ["cn", "On 31 July 2026 Omar Issa Ahme"] }, // Sudan
    ug: { posture: ["align", "On 26 May 2026 the ICT ministr", "The National AI and Emerging T"], route: ["regional", "#au"], compute: ["none"], bloc: ["none"] }, // Uganda
    es: { posture: ["adopt", "On 14 May 2024 the Council of", "Royal Decree 729/2023 of 22 Au"], route: ["eu", "#eu", "On 11 March 2025 the Council o"], compute: ["shared", "On 10 December 2024 the EuroHP"], bloc: ["eu", "#eu"] }, // Spain
  });

  // ---- key documents (official files)
  Object.assign(A.docs, {
    co: [
      { t: "CONPES 4144: Política Nacional de Inteligencia Artificial", kind: "Policy", year: "2025", by: "National Council for Economic and Social Policy (DNP)", u: "https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/4144.pdf", from: { t: "DNP: CONPES 4144, la hoja de ruta de Colombia en IA", u: "https://www.dnp.gov.co/publicaciones/Planeacion/Paginas/conpes-4144-hoja-de-ruta-colombia-inteligencia-artificial-retos-actuales-transformacion-futura.aspx" }, note: "In Spanish." },
      { t: "CONPES 3975: Política Nacional para la Transformación Digital e Inteligencia Artificial", kind: "Policy", year: "2019", by: "National Council for Economic and Social Policy (DNP)", u: "https://colaboracion.dnp.gov.co/CDT/Conpes/Econ%C3%B3micos/3975.pdf", from: { t: "Departamento Nacional de Planeación", u: "https://www.dnp.gov.co/" }, note: "In Spanish." },
    ],
    es: [
      { t: "Royal Decree 729/2023: Statute of the Spanish Agency for the Supervision of AI (AESIA)", kind: "Law", year: "2023", by: "Boletín Oficial del Estado", u: "https://www.boe.es/boe/dias/2023/09/02/pdfs/BOE-A-2023-18911.pdf", from: { t: "BOE: Real Decreto 729/2023", u: "https://www.boe.es/buscar/doc.php?id=BOE-A-2023-18911" }, note: "In Spanish." },
      { t: "EU AI Act (Regulation (EU) 2024/1689)", kind: "Law", year: "2024", by: "European Parliament and Council of the EU", u: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj", keyU: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", note: "Applies directly in every EU member state. The link is the official text in the EU's Official Journal (EUR-Lex).", from: { t: "European Commission: AI Act", u: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" } },
    ],
  });

  // ---- news pictures (each page's own og:image; site logos left out)
  Object.assign(A.images, {
    "https://www.portafolio.co/tecnologia/mintic-suscribe-memorando-con-chile-para-fortalecer-el-desarrollo-de-inteligencia-artificial-en-america-latina-488099": "https://imagenes.portafolio.co/files/og_thumbnail/uploads/2026/02/11/698c75dfb94f6.jpeg",
    "https://mintic.gov.co/portal/inicio/Sala-de-prensa/Noticias/427528:Nueva-alianza-con-Chile-impulsara-la-inteligencia-artificial-y-la-supercomputacion-en-Latinoamerica": "https://www.mintic.gov.co/portal/715/articles-427528_foto_marquesina.thumb_principal.jpg",
    "https://www.asuntoslegales.com.co/actualidad/minciencias-presento-un-proyecto-de-ley-para-regular-el-uso-de-inteligencia-artificial-4190719": "https://img.lalr.co/cms/2025/07/28130821/Diseno-sin-titulo-4-2.png?w=1280",
    "https://www.monitor.co.ug/uganda/news/national/government-launches-five-year-data-strategy-ahead-of-ai-adoption-5639746": "https://www.monitor.co.ug/resource/blob/5639748/0e01c97ce6ca3891f74b24101983854d/latest07pix-data.jpg",
  });
})();
