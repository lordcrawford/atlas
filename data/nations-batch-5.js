// Archipelago dataset: batch 5 of the larger countries inside the scope (added 29 Nov 2026, largest first):
// Peru, Madagascar, Côte d'Ivoire, Cameroon, Nepal, Venezuela, Niger, Australia, North Korea.
// Same verification rules as the other data files (see METHODOLOGY.md): every source was fetched and its key details
// checked. Readiness ranks are from the Oxford Insights 2025 table (validated January 2026 report, pp. 59-68), AI use
// from Microsoft's H2 2025 appendix, and population, GDP and internet use from the World Bank API.
// North Korea: only facts that reputable outlets or governments report; most rest on state media and say so.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  A.nations.push(
    // ------------------------------------------------------------------ PERU
    {
      id: "pe", name: "Peru", flag: "🇵🇪", region: "South America", group: "Americas", geo: [-77.04,-12.05], isoN: "604",
      stance: "Rules first: an AI law since 2023, a risk-based regulation in force since January 2026 and a binding public-sector strategy to 2030",
      summary:
        "Peru passed one of the region's first AI laws in July 2023, naming the Secretariat of Government and Digital Transformation of the Presidency of the Council of Ministers as the national AI authority. A regulation published in September 2025 bans some uses outright, sets conditions for high-risk uses and phases obligations in by sector, and a National AI Strategy for 2026 to 2030 binds public bodies. In 2025 and 2026 Peru joined Chile's Latam-GPT regional model project and signed an AI memorandum with the United States embassy.",
      glance: { firstStrategy: "2026 (National AI Strategy 2026–2030)", latestStrategy: "2026 (National AI Strategy 2026–2030)", newestBody: "Secretariat of Government and Digital Transformation (national AI authority under Law 31814)", newestBodyDate: "2023-07" },
      stats: { population: { v: 34576665, year: 2025 }, gdpPerCapita: { v: 9684, year: 2025 }, internet: { v: 82, year: 2024 } },
      oxford: { rank: 60, scores: [72.5, 45.52, 72.5, 90.4, 31.57, 55.57] },
      msAdoption: { h1_2025: 13.4, h2_2025: 14.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-09-08", level: "verified",
          text: "On 8 September 2026 the President of the Council of Ministers, Luis Galarreta, and the United States ambassador, Bernie Navarro, signed a three-year memorandum of understanding on AI. It covers regulation and governance, AI solutions and secure infrastructure such as data centres and 5G, cybersecurity, skills, and business links between US AI providers and Peruvian partners. The Secretariat of Government and Digital Transformation is Peru's point of contact.",
          sources: [
            S("El Peruano - PCM y Estados Unidos acuerdan impulsar el desarrollo de la IA en el Perú (8 Sep 2026)", "https://elperuano.pe/noticia/304306-pcm-y-estados-unidos-acuerdan-impulsar-el-desarrollo-de-la-ia-en-el-peru"),
            S("Gestión - Estados Unidos y Perú acuerdan cooperación en IA: ¿qué áreas busca desarrollar el convenio? (8 Sep 2026)", "https://gestion.pe/peru/politica/estados-unidos-y-peru-acuerdan-cooperacion-en-ia-que-areas-busca-desarrollar-el-convenio-noticia/"),
            S("Forbes Perú - Perú firmó memorando para importar y adoptar IA de EE.UU. (9 Sep 2026)", "https://forbes.pe/tecnologia/ia/2026-09-09/peru-firmo-memorando-para-importar-y-adoptar-ia-de-ee-uu/"),
          ],
          note: "The signing date is taken from the publication date of El Peruano and Gestión and Forbes Perú's report that it was signed on a Tuesday; the counterpart named is the US embassy, not a federal agency.",
        },
        {
          topic: "Strategy & readiness", date: "2026-05-01", level: "corroborated",
          text: "Ministerial Resolution 152-2026-PCM, published on 1 May 2026, approved the National AI Strategy (ENIA) 2026–2030. It is binding on public administration bodies and state companies and a reference for the private sector. Each public body must name an AI officer and adopt an AI action plan of at least three years, and publish the models it uses in a 'Catálogo IA Perú'. The strategy also sets the goal of joining the Council of Europe AI convention.",
          sources: [
            S("Presidencia del Consejo de Ministros - Estrategia Nacional de Inteligencia Artificial 2026-2030 (annex to RM 152-2026-PCM, PDF)", "https://cdn.www.gob.pe/uploads/document/file/9902385/8081563-anexo-rm-n-152-2026-pcm-enia%282%29.pdf"),
            S("El Peruano - Perú fija reglas para la inteligencia artificial en el sector público hasta 2030 (1 May 2026)", "https://elperuano.pe/noticia/294752-peru-fija-reglas-para-la-inteligencia-artificial-en-el-sector-publico-hasta-2030"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2026-05-01", level: "single",
          text: "The 2026–2030 strategy finds that the state's national digital government platform runs on standard CPU cloud and lacks the computing resources for AI. It cites a diagnosis by the Korea–Peru Digital Government Cooperation Centre calling for a high-performance computing centre with GPU clusters, and plans a National AI Platform that would provide computing resources to strategic public projects.",
          sources: [
            S("Presidencia del Consejo de Ministros - Estrategia Nacional de Inteligencia Artificial 2026-2030 (annex to RM 152-2026-PCM, PDF)", "https://cdn.www.gob.pe/uploads/document/file/9902385/8081563-anexo-rm-n-152-2026-pcm-enia%282%29.pdf"),
          ],
          note: "A plan, not a facility: no state AI computing centre built or under construction was found (checked 29 Nov 2026).",
        },
        {
          topic: "International", date: "2025-11", level: "verified",
          text: "In November 2025 the Presidency of the Council of Ministers and Chile's Ministry of Science signed a memorandum of understanding that makes Peru an active partner in Latam-GPT, the regional language model led by Chile's National AI Centre (CENIA). It covers joint research, exchange of data and practice, training of public officials and solutions for education, health and transport.",
          sources: [
            S("Gestión - Perú y Chile trabajan en IA propia para reducir dependencia tecnológica en la región (22 Nov 2025)", "https://gestion.pe/peru/peru-y-chile-trabajan-en-ia-propia-para-reducir-dependencia-tecnologica-en-la-region-noticia/"),
            S("DPL News - Perú se suma formalmente al modelo de lenguaje regional Latam-GPT (25 Nov 2025)", "https://dplnews.com/?p=296858"),
            S("24 Horas (TVN) - Chile y Perú se unen en Latam-GPT para impulsar la cooperación en inteligencia artificial (26 Nov 2025)", "https://www.24horas.cl/conciencia-24-7/tecnologia/chile-peru-latam-gpt"),
          ],
          note: "None of the reports gives the exact signing day.",
        },
        {
          topic: "Regulation", date: "2025-09-09", level: "single",
          text: "Supreme Decree 115-2025-PCM, published on 9 September 2025, approved the regulation of Law 31814. It sorts AI uses into prohibited ('uso indebido'), high-risk and acceptable. Banned uses include manipulative systems, autonomous lethal capability in civilian settings, mass surveillance without a legal basis and predicting crime from personality profiles; hiring and evaluating workers is high-risk. Most provisions took effect 90 working days after publication, in late January 2026, and obligations are phased in by sector over one to four years; the first group of sectors (health, education, justice, security, and economy and finance) faced its obligations from September 2026.",
          sources: [
            S("El Peruano (official gazette) - Decreto Supremo N.° 115-2025-PCM (9 Sep 2025, PDF)", "https://cdn.www.gob.pe/uploads/document/file/8619777/7133522-decreto-supremo-n-115-2025-pcm.PDF?v=1757422328"),
            S("El Peruano - Perú establece regulación sobre inteligencia artificial (10 Sep 2025)", "https://elperuano.pe/noticia/278569-peru-establece-regulacion-sobre-inteligencia-artificial"),
            S("El Peruano - Inteligencia artificial: conoce las obligaciones que ya son exigibles a empresas de sectores priorizados (11 Sep 2026)", "https://elperuano.pe/noticia/304529-inteligencia-artificial-conoce-las-obligaciones-que-ya-son-exigibles-a-empresas-de-sectores-priorizados"),
          ],
          note: "The decree says most provisions take effect 90 working days after publication, which falls in late January 2026; no allowed source giving the exact day was found. Law-firm notes (Garrigues, Cuatrecasas) were removed on 6 Dec 2026. The decree as printed in El Peruano and the two El Peruano reports count as one source.",
        },
        {
          topic: "Regulation", date: "2023-07-05", level: "corroborated",
          text: "Law 31814, which promotes the use of AI for the country's economic and social development, was published on 5 July 2023. It sets principles including risk-based safety standards, ethics and privacy, and makes the Presidency of the Council of Ministers, through its Secretariat of Government and Digital Transformation, the national authority that directs, evaluates and supervises the use and development of AI.",
          sources: [
            S("Congreso de la República - Ley 31814, texto consolidado (PDF)", "https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/31814-TXM.pdf"),
            S("El Peruano (official gazette) - Ley N.° 31814, Ley que promueve el uso de la inteligencia artificial en favor del desarrollo económico y social del país (5 Jul 2023)", "https://busquedas.elperuano.pe/dispositivo/NL/2192926-1"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-21", title: "Guidelines set the role of public bodies' AI officers", level: "single",
          summary: "The digital government secretariat set the profile and duties of the AI officer each public body must name under the 2026–2030 strategy, including drafting its AI action plan and overseeing risk.",
          sources: [
            S("El Peruano - Perú define el rol del Oficial de IA para una transformación digital responsable del Estado (21 Oct 2026)", "https://elperuano.pe/noticia/307294-peru-define-el-rol-del-oficial-de-ia-para-una-transformacion-digital-responsable-del-estado"),
          ],
        },
        {
          date: "2026-09-08", title: "Peru and the US embassy sign an AI memorandum", level: "verified",
          summary: "A three-year memorandum covers governance, infrastructure, cybersecurity, skills and business links with US AI providers; it was signed a day before a visit by the US Secretary of State.",
          sources: [
            S("El Peruano - PCM y Estados Unidos acuerdan impulsar el desarrollo de la IA en el Perú (8 Sep 2026)", "https://elperuano.pe/noticia/304306-pcm-y-estados-unidos-acuerdan-impulsar-el-desarrollo-de-la-ia-en-el-peru"),
            S("Gestión - Estados Unidos y Perú acuerdan cooperación en IA: ¿qué áreas busca desarrollar el convenio? (8 Sep 2026)", "https://gestion.pe/peru/politica/estados-unidos-y-peru-acuerdan-cooperacion-en-ia-que-areas-busca-desarrollar-el-convenio-noticia/"),
            S("Forbes Perú - Perú firmó memorando para importar y adoptar IA de EE.UU. (9 Sep 2026)", "https://forbes.pe/tecnologia/ia/2026-09-09/peru-firmo-memorando-para-importar-y-adoptar-ia-de-ee-uu/"),
          ],
        },
        {
          date: "2026-05-01", title: "National AI Strategy 2026–2030 approved", level: "corroborated",
          summary: "The strategy binds public bodies to name AI officers, adopt AI action plans and register the models they use.",
          sources: [
            S("El Peruano - Perú fija reglas para la inteligencia artificial en el sector público hasta 2030 (1 May 2026)", "https://elperuano.pe/noticia/294752-peru-fija-reglas-para-la-inteligencia-artificial-en-el-sector-publico-hasta-2030"),
            S("Presidencia del Consejo de Ministros - Estrategia Nacional de Inteligencia Artificial 2026-2030 (annex to RM 152-2026-PCM, PDF)", "https://cdn.www.gob.pe/uploads/document/file/9902385/8081563-anexo-rm-n-152-2026-pcm-enia%282%29.pdf"),
          ],
        },
        {
          date: "2025-11-25", title: "Peru joins the Latam-GPT model project", level: "verified",
          summary: "A memorandum with Chile's science ministry makes Peru an active partner in the regional language model.",
          sources: [
            S("Gestión - Perú y Chile trabajan en IA propia para reducir dependencia tecnológica en la región (22 Nov 2025)", "https://gestion.pe/peru/peru-y-chile-trabajan-en-ia-propia-para-reducir-dependencia-tecnologica-en-la-region-noticia/"),
            S("DPL News - Perú se suma formalmente al modelo de lenguaje regional Latam-GPT (25 Nov 2025)", "https://dplnews.com/?p=296858"),
            S("24 Horas (TVN) - Chile y Perú se unen en Latam-GPT para impulsar la cooperación en inteligencia artificial (26 Nov 2025)", "https://www.24horas.cl/conciencia-24-7/tecnologia/chile-peru-latam-gpt"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ MADAGASCAR
    {
      id: "mg", name: "Madagascar", flag: "🇲🇬", region: "East Africa (Indian Ocean)", group: "Africa", geo: [47.52,-18.91], isoN: "450",
      stance: "No AI strategy or law yet: a UNDP digital assessment found no AI rules, while ministers court AI forums and plan a sovereign data centre",
      summary:
        "Madagascar has no national AI strategy or AI law. A digital readiness assessment by UNDP, handed to the digital ministry in December 2025, found no legal text covering AI and no body working on AI or data standards. The digital ministry, led from October 2025 by Mahefa Andriamampiadana and represented by an acting minister in December 2026, lists a sovereign national data centre among its priorities and has asked for Malagasy to be built into AI tools; the customs service already uses AI to target inspections.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 32740678, year: 2025 }, gdpPerCapita: { v: 599, year: 2025 }, internet: { v: 18.7, year: 2024 } },
      oxford: { rank: 168, scores: [0, 27.37, 30.16, 30.87, 11.93, 19.54] },
      msAdoption: { h1_2025: 8.9, h2_2025: 9.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-09", level: "single",
          text: "At UNESCO's fourth Global Forum on the Ethics of AI in Riyadh (14 to 17 September 2026), digital minister Mahefa Andriamampiadana said Madagascar should take part in AI rather than only use it, and asked for the Malagasy language to be built into AI tools. In July 2026 the minister also represented Madagascar at the World AI Conference in Shanghai.",
          sources: [
            S("Newsmada - Intelligence artificielle: Madagascar, un acteur à part entière (17 Sep 2026)", "https://newsmada.com/2026/09/17/intelligence-artificielle-madagascar-un-acteur-a-part-entiere/"),
            S("Newsmada - Waic 2026: Madagascar participe aux débats mondiaux (20 Jul 2026)", "https://newsmada.com/?p=188397"),
          ],
          note: "Both reports are from one outlet. The WAIC report spells the minister's name 'Andriamampianina'; other reports spell it 'Andriamampiadana'.",
        },
        {
          topic: "Institutions", date: "2026-05-28", level: "single",
          text: "The Prime Minister's office (Primature) and the digital ministry (MNDPT) co-organised the first Indian Ocean Artificial Intelligence Summit in Antananarivo on 28 and 29 May 2026, with private organisers. The programme covered AI governance, ethics and regulation, and uses in agriculture, health and education; no policy was announced there.",
          sources: [
            S("Newsmada - Indian Ocean Artificial Intelligence Summit : Madagascar veut surfer sur la vague de l'IA (29 May 2026)", "https://newsmada.com/?p=181838"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2026-01-19", level: "single",
          text: "In January 2026 the digital minister named a sovereign, secure national data centre for public data among the ministry's priorities, alongside a personal-data law and cybersecurity texts. No cost, site or timetable was given. UNDP's 2025 assessment counted a single operational data centre and a single internet exchange point in the country, both in Antananarivo.",
          sources: [
            S("Midi Madagasikara (via allAfrica) - Secteurs des télécommunications - Trois investisseurs étrangers ont manifesté leur intérêt (19 Jan 2026)", "https://fr.allafrica.com/stories/202601200231.html"),
            S("UNDP - Évaluation de la Préparation Numérique de Madagascar (DRA) (Dec 2025)", "https://www.undp.org/sites/g/files/zskgke326/files/2025-12/dra_final_report_madagascar_vf_0.pdf"),
          ],
          note: "The data-centre priority rests on one outlet; the UNDP report is the source for the existing data centre only.",
        },
        {
          topic: "Regulation", date: "2025-12-17", level: "single",
          text: "UNDP's Digital Readiness Assessment of Madagascar, handed to the digital ministry on 17 December 2025, found no legal text covering AI, machine learning or other emerging technologies, and no body on AI and data standards in operation or in development. It gave the emerging-technology framework a score of 1.5, describing it as embryonic, and noted that the data-protection law does not deal with how AI uses personal data.",
          sources: [
            S("UNDP - Évaluation de la Préparation Numérique de Madagascar (DRA) (Dec 2025)", "https://www.undp.org/sites/g/files/zskgke326/files/2025-12/dra_final_report_madagascar_vf_0.pdf"),
          ],
          note: "The findings rest on the report itself (pp. 18 and 75 to 76). The handover date is from press reports (see News).",
        },
        {
          topic: "Institutions", date: "2025-10-28", level: "corroborated",
          text: "After the military takeover of October 2025, Mahefa Andriamampiadana, a digital-transformation consultant, became Minister of Digital Development, Posts and Telecommunications in the 'Refondation' government formed on 28 October 2025 under President Colonel Michael Randrianirina and Prime Minister Herintsalama Rajaonarivelo.",
          sources: [
            S("Digital Business Africa - Madagascar : un expert en transformation numérique nommé ministre du Développement numérique, des Postes et des Télécommunications", "https://www.digitalbusiness.africa/madagascar-un-expert-en-transformation-numerique-nomme-ministre-du-developpement-numerique-des-postes-et-des-telecommunications/"),
            S("Newsmada - Face aux défis: Madagascar accélère la transformation numérique (22 Dec 2025)", "https://newsmada.com/?p=162323"),
          ],
        },
        {
          topic: "Public sector", date: "2025-05-02", level: "corroborated",
          text: "The IMF chose Madagascar's customs service as an African pilot for using AI in customs, and two IMF experts trained officers in Antananarivo from 24 April to 7 May 2025. Customs already used AI image analysis and risk scoring to target inspections, and later launched a Centre of Excellence for Data and AI (CEDIA) to train data scientists, lawyers and digital ethicists.",
          sources: [
            S("We Are Tech Africa - Madagascar : la douane renforce son usage de l'IA avec l'appui du FMI (2 May 2025)", "https://www.wearetech.africa/fr/fils/actualites/tech/madagascar-la-douane-renforce-son-usage-de-l-ia-avec-l-appui-du-fmi"),
            S("L'Express de Madagascar (via allAfrica) - Intelligence artificielle - Efficacité accrue au dédouanement (22 Aug 2025)", "https://fr.allafrica.com/stories/202508220457.html"),
          ],
          note: "The IMF pilot is reported by We Are Tech Africa only; CEDIA by L'Express only.",
        },
        {
          topic: "Research & models", date: "2024-05-31", level: "corroborated",
          text: "On 31 May 2024 in Marrakech, digital minister Tahina Razafindramalo signed an agreement with DATUM Consulting (ArkeUp group) and the French engineering school ESTIA to study the feasibility of an international institute of applied AI for the Indian Ocean, a project under the Plan Stratégique du Numérique 2023–2028.",
          sources: [
            S("We Are Tech Africa - Madagascar se projette en hub international d'intelligence artificielle (3 Jun 2024)", "https://www.wearetech.africa/fr/fils/actualites/tech/madagascar-se-projette-en-hub-international-dintelligence-artificielle"),
            S("L'Express de Madagascar - TECHNOLOGIES - Un institut d'intelligence artificielle en gestation (3 Jun 2024)", "https://www.lexpress.mg/2024/06/technologies-un-institut-dintelligence.html"),
          ],
          note: "No later report confirms that the institute was created; checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-09-17", title: "Madagascar asks for Malagasy in AI tools", level: "single",
          summary: "At UNESCO's AI ethics forum in Riyadh, the digital minister said Madagascar would no longer be a spectator in AI.",
          sources: [
            S("Newsmada - Intelligence artificielle: Madagascar, un acteur à part entière (17 Sep 2026)", "https://newsmada.com/2026/09/17/intelligence-artificielle-madagascar-un-acteur-a-part-entiere/"),
          ],
        },
        {
          date: "2026-05-28", title: "Antananarivo hosts Indian Ocean AI Summit", level: "single",
          summary: "The Prime Minister's office and the digital ministry co-organised a two-day summit on AI governance, ethics and uses.",
          sources: [
            S("Newsmada - Indian Ocean Artificial Intelligence Summit : Madagascar veut surfer sur la vague de l'IA (29 May 2026)", "https://newsmada.com/?p=181838"),
          ],
        },
        {
          date: "2025-12-17", title: "UNDP hands over digital readiness report", level: "corroborated",
          summary: "The assessment found no AI rules and no body on AI standards, and is meant to feed a national digital roadmap.",
          sources: [
            S("Newsmada - Face aux défis: Madagascar accélère la transformation numérique (22 Dec 2025)", "https://newsmada.com/?p=162323"),
            S("Midi Madagasikara (via allAfrica) - Internet - Accès gratuit au très haut débit sur 20 sites publics dès janvier 2026 (18 Dec 2025)", "https://fr.allafrica.com/stories/202512180530.html"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ CÔTE D'IVOIRE
    {
      id: "ci", name: "Côte d'Ivoire", flag: "🇨🇮", region: "West Africa", group: "Africa", geo: [-5.28,6.82], isoN: "384",
      stance: "Strategy first: a 2030 AI strategy, a Mistral-led audit and a national AI alliance, with an AI law and agency still only planned",
      summary:
        "Côte d'Ivoire's National AI Strategy (SNIA 2030) was handed to the Prime Minister in March 2025 and is described by the government as adopted that year. It plans a national AI agency, an AI law and a SafeAI certification label, none of which was found in place by November 2026. In 2026 the digital ministry hired the French company Mistral to audit the national AI ecosystem and signed a National AI Alliance pact with business groups, while a first state-owned national data centre is being built in Grand-Bassam with US Export-Import Bank backing.",
      glance: { firstStrategy: "2025 (SNIA 2030)", latestStrategy: "2025 (SNIA 2030)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 32711547, year: 2025 }, gdpPerCapita: { v: 3050, year: 2025 }, internet: { v: 41.4, year: 2024 } },
      oxford: { rank: 95, scores: [57.5, 41.21, 60.63, 19.02, 27.94, 57.53] },
      msAdoption: { h1_2025: 10.8, h2_2025: 11.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-09-11", level: "corroborated",
          text: "On 11 September 2026, at the close of IMPACT IA 2026, the second national AI conference in Abidjan, the government and business groups (the employers' confederation CGECI and the Chamber of Commerce and Industry) signed a pact for a National Alliance for Artificial Intelligence. The conference identified 77 priority AI use cases in public administration, agriculture, health, education and citizen services, and Prime Minister Robert Beugré Mambé asked for a budgeted national roadmap to take pilots to full deployment.",
          sources: [
            S("Fraternité Matin (via AllAfrica) - Impact IA 2026: la Côte d'Ivoire passe de la réflexion à l'action avec 77 cas d'usage prioritaires (12 Sep 2026)", "https://fr.allafrica.com/stories/202609130169.html"),
            S("We Are Tech Africa - Côte d'Ivoire launches national alliance to accelerate AI development (14 Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/cote-d-ivoire-launches-national-alliance-to-accelerate-ai-development"),
          ],
        },
        {
          topic: "Economy", date: "2026-08", level: "corroborated",
          text: "In August 2026 the Ministry of Digital Transition and Technological Innovation signed a partnership with the French AI company Mistral, working with Artefact Côte d'Ivoire, to audit the country's AI ecosystem: mapping it, assessing available data and infrastructure, and choosing high-impact use cases for pilot projects. The partnership is one of 40 projects in the government's Digital Roadmap 2026–2028. No financial terms were published.",
          sources: [
            S("Fraternité Matin - Numérique/IA: la Côte d'Ivoire scelle un partenariat stratégique avec Mistral (31 Aug 2026)", "https://www.fratmat.info/article/2644244/economie/numeriqueia-la-cote-divoire-scelle-un-partenariat-strategique-avec-mistral"),
            S("AIP - Le ministère de la Transition numérique et Mistral annoncent un partenariat stratégique pour une IA au service des Ivoiriens (1 Sep 2026)", "https://www.aip.ci/aip-le-ministere-de-la-transition-numerique-et-mistral-annoncent-un-partenariat-strategique-pour-une-ia-au-service-des-ivoiriens/"),
          ],
          note: "Fraternité Matin says the ministry announced the partnership on 17 August 2026; AIP reported it on 1 September without a signing date.",
        },
        {
          topic: "Public sector", date: "2026-02-04", level: "single",
          text: "On 4 February 2026 the Council of Ministers adopted a decree ratifying a €128.6 million loan from the World Bank's International Development Association for the first phase of the Digital Acceleration Project (PADCI). Besides broadband and digital services, the project includes setting up digital agencies and AI governance frameworks.",
          sources: [
            S("Fraternité Matin - Conseil des ministres: accélération digitale, grands projets miniers et cap sur le PND 2026-2030 (4 Feb 2026)", "https://www.fratmat.info/article/2639825/politique/conseil-des-ministres-acceleration-digitale-grands-projets-miniers-et-cap-sur-le-pnd-2026-2030"),
          ],
        },
        {
          topic: "Institutions", date: "2026-01-23", level: "single",
          text: "In the second government of Prime Minister Robert Beugré Mambé, announced on 23 January 2026, Djibril Ouattara, a former head of MTN Côte d'Ivoire, became Minister of Digital Transition and Technological Innovation, the ministry that leads AI policy. He replaced Kalil Konaté, under whom the AI strategy was drafted.",
          sources: [
            S("AIP - Gouvernement Beugré Mambé 2: Djibril Ouattara prend les commandes du ministère de la Transition numérique et de l'Innovation technologique (23 Jan 2026)", "https://www.aip.ci/cote-divoire-aip-gouvernement-beugre-mambe-2-djibril-ouattara-prend-les-commandes-du-ministere-de-la-transition-numerique-et-de-linnovation-technologique/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-08", level: "verified",
          text: "Côte d'Ivoire's first state-owned national data centre is being built in the VITIB technology free zone in Grand-Bassam, near Abidjan, by the US firm Cybastion with financing backed by the US Export-Import Bank, which approved a $66.1 million guarantee in August 2025. It will host the government's core digital systems. Construction had passed 20 percent by December 2025, and in September 2026 it was reported on track to open the following year.",
          sources: [
            S("CIO Africa - Côte d'Ivoire to build its first state-owned data centre (14 Sep 2026)", "https://cioafrica.co/cote-divoire-to-build-its-first-state-owned-data-centre/"),
            S("US Export-Import Bank - EXIM awards Industries of the Future Deal of the Year to Cybastion Institute of Technology for Côte d'Ivoire National Data Center (4 May 2026)", "https://www.exim.gov/news/exim-awards-industries-future-deal-year-cybastion-institute-technology-for-cote-divoire"),
            S("AIP - Intelligence artificielle: Djibrill Ouattara met en avant une stratégie axée sur la souveraineté numérique et l'inclusion (30 Apr 2026)", "https://www.aip.ci/cote-divoire-aip-intelligence-artificielle-djibrill-ouattara-met-en-avant-une-strategie-axee-sur-la-souverainete-numerique-et-linclusion/"),
          ],
          note: "All three sources confirm a state data centre under construction in Grand-Bassam; the guarantee amount and the progress figure come from CIO Africa only. It is a government data centre, not a dedicated AI computing facility.",
        },
        {
          topic: "Strategy & readiness", date: "2025-03-13", level: "verified",
          text: "On 13 March 2025 the Ministry of Digital Transition and Digitalisation handed the National AI Strategy (SNIA 2030), together with a National Data Governance Strategy, to Prime Minister Robert Beugré Mambé for adoption by the government. Drafted with more than 1,500 contributors, it rests on three pillars (investment, inclusion and governance) and plans a National AI Agency (ANIA), an AI law, a national AI ethics code and a SafeAI certification label. The ministry presented it to business leaders on 14 May 2025, and in April 2026 the digital minister described it as adopted in 2025.",
          sources: [
            S("We Are Tech Africa - La Côte d'Ivoire dévoile sa stratégie de l'IA et de la gouvernance des données (14 Mar 2025)", "https://www.wearetech.africa/fr/fils/actualites/tech/la-cote-d-ivoire-devoile-sa-strategie-de-l-ia-et-de-la-gouvernance-des-donnees"),
            S("Fraternité Matin - Stratégies nationales de l'IA et de la gouvernance des données: les deux outils présentés au secteur privé (15 May 2025)", "https://www.fratmat.info/article/2633904/economie/strategies-nationales-de-lia-et-de-la-gouvernance-des-donnees-les-deux-outils-presentes-au-secteur-prive"),
            S("Ministry of Digital Transition and Digitalisation - Stratégie Nationale de l'Intelligence Artificielle, SNIA 2030 (PDF)", "https://telecom.gouv.ci/uploads/publications/174196670372.pdf"),
            S("AIP - Intelligence artificielle: Djibrill Ouattara met en avant une stratégie axée sur la souveraineté numérique et l'inclusion (30 Apr 2026)", "https://www.aip.ci/cote-divoire-aip-intelligence-artificielle-djibrill-ouattara-met-en-avant-une-strategie-axee-sur-la-souverainete-numerique-et-linclusion/"),
          ],
          note: "No Council of Ministers communiqué or decree recording the adoption was found, and no sign that the AI agency or AI law has been created. Status checked 29 Nov 2026.",
        },
        {
          topic: "International", date: "2024-09-30", level: "single",
          text: "Côte d'Ivoire carried out UNESCO's AI Readiness Assessment Methodology, under a letter of intent signed on 30 September 2024 by the High Authority for Good Governance, the digital ministry and UNESCO. Minister Kalil Konaté presented the assessment at UNESCO headquarters during the Paris AI Action Summit in February 2025, saying the strategies had been finalised with UNESCO's support.",
          sources: [
            S("Fraternité Matin (via AllAfrica) - Sommet d'action sur l'IA/Méthodologie d'évaluation: Kalil Konaté présente le plan du pays (12 Feb 2025)", "https://fr.allafrica.com/stories/202502140329.html"),
          ],
          note: "The assessment report itself was not found online.",
        },
      ],
      news: [
        {
          date: "2026-09-11", title: "National AI alliance signed, 77 use cases picked", level: "corroborated",
          summary: "Government and business groups signed a National AI Alliance pact at IMPACT IA 2026 in Abidjan, which identified 77 priority AI use cases.",
          sources: [
            S("Fraternité Matin (via AllAfrica) - Impact IA 2026: la Côte d'Ivoire passe de la réflexion à l'action avec 77 cas d'usage prioritaires (12 Sep 2026)", "https://fr.allafrica.com/stories/202609130169.html"),
            S("We Are Tech Africa - Côte d'Ivoire launches national alliance to accelerate AI development (14 Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/cote-d-ivoire-launches-national-alliance-to-accelerate-ai-development"),
          ],
        },
        {
          date: "2026-08", title: "Mistral hired to audit the national AI ecosystem", level: "corroborated",
          summary: "The digital ministry's partnership with Mistral covers an ecosystem audit, an operational roadmap and pilot projects in public services.",
          sources: [
            S("Fraternité Matin - Numérique/IA: la Côte d'Ivoire scelle un partenariat stratégique avec Mistral (31 Aug 2026)", "https://www.fratmat.info/article/2644244/economie/numeriqueia-la-cote-divoire-scelle-un-partenariat-strategique-avec-mistral"),
            S("AIP - Le ministère de la Transition numérique et Mistral annoncent un partenariat stratégique pour une IA au service des Ivoiriens (1 Sep 2026)", "https://www.aip.ci/aip-le-ministere-de-la-transition-numerique-et-mistral-annoncent-un-partenariat-strategique-pour-une-ia-au-service-des-ivoiriens/"),
          ],
        },
        {
          date: "2026-01-23", title: "New digital minister takes over AI policy", level: "single",
          summary: "Djibril Ouattara, a former MTN Côte d'Ivoire chief, replaced Kalil Konaté at the renamed Ministry of Digital Transition and Technological Innovation.",
          sources: [
            S("AIP - Gouvernement Beugré Mambé 2: Djibril Ouattara prend les commandes du ministère de la Transition numérique et de l'Innovation technologique (23 Jan 2026)", "https://www.aip.ci/cote-divoire-aip-gouvernement-beugre-mambe-2-djibril-ouattara-prend-les-commandes-du-ministere-de-la-transition-numerique-et-de-linnovation-technologique/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ CAMEROON
    {
      id: "cm", name: "Cameroon", flag: "🇨🇲", region: "Central Africa", group: "Africa", geo: [11.52,3.85], isoN: "120",
      stance: "A draft strategy still waiting: national AI consultations since 2024 and a 2040 plan unveiled in 2025, not yet finalised",
      summary:
        "Cameroon's Ministry of Posts and Telecommunications (MINPOSTEL) leads AI policy through national AI consultations held since June 2024. At the second round in July 2025 it unveiled a draft national AI strategy with seven pillars and a 2040 horizon, proposing an AI law, a Cameroonian AI Authority and a Presidential Council on AI. In February 2026 the strategy was still not finalised, and in October 2026 Cameroon Tribune still described it as being drafted; no AI bill has been found. In July 2026 the minister signed the founding act of the China-based World Organization for Cooperation in AI (WAICO) in Shanghai, and in August 2026 a US company announced plans for a $75 million AI data centre in Douala.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 29879337, year: 2025 }, gdpPerCapita: { v: 1972, year: 2025 }, internet: { v: 46.3, year: 2024 } },
      oxford: { rank: 116, scores: [34.5, 34.92, 53.75, 22.49, 29.23, 39.93] },
      msAdoption: { h1_2025: 7, h2_2025: 7.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2026-08-28", level: "verified",
          text: "On 28 August 2026, a day after the first US–Cameroon Bilateral Economic and Commercial Dialogue in Yaoundé, the US Embassy announced that the US firm Cybastion plans to invest $75 million in an AI data centre with its own power plant in Douala. The project still depended on Cybastion completing its financing and confirming a schedule.",
          sources: [
            S("We Are Tech Africa - Cybastion plans $75 million AI data center and power plant in Cameroon (1 Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/cybastion-plans-75-million-ai-data-center-and-power-plant-in-cameroon"),
            S("ITWeb Africa - Cybastion plans $75m Cameroon data centre (2 Sep 2026)", "https://itweb.africa/article/cybastion-plans-75m-cameroon-data-centre/VgZeyvJlplrMdjX9"),
            S("Biometric Update - Cybastion backs Cameroon digital sovereignty with $75M infrastructure project (4 Sep 2026)", "https://www.biometricupdate.com/202609/cybastion-backs-cameroon-digital-sovereignty-with-75m-infrastructure-project"),
          ],
          note: "A private investment plan; no Cameroonian government agreement for it was reported.",
        },
        {
          topic: "Strategy & readiness", date: "2026-02-18", level: "single",
          text: "A MINPOSTEL workshop for public administrations on responsible AI, held in Yaoundé on 17–18 February 2026, recommended finalising and implementing the national AI strategy as the single reference framework, adopting a risk-based regulatory framework and creating an interministerial coordination body. Digital Business Africa reported that the strategy was still awaiting finalisation.",
          sources: [
            S("Digital Business Africa - Voici les recommandations pour accélérer l'IA au Cameroun et finaliser la stratégie nationale dédiée (18 Feb 2026)", "https://www.digitalbusiness.africa/cameroun-des-recommandations-de-plus-sur-lia-mais-toujours-pas-de-strategie-nationale-dediee/"),
          ],
          note: "No later report of the strategy being adopted was found. Status checked 29 Nov 2026.",
        },
        {
          topic: "Institutions", date: "2025-07-08", level: "corroborated",
          text: "The draft national AI strategy proposes a Cameroonian Artificial Intelligence Authority (Autorité Camerounaise de l'Intelligence Artificielle), a Presidential Council on AI, an AI focal point in every ministry and public institution, and an AI law to frame ethical use.",
          sources: [
            S("ITWeb Africa - Cameroon discusses national AI strategy (8 Jul 2025)", "https://itweb.africa/article/cameroon-discusses-national-ai-strategy/O2rQGMAEKQGMd1ea"),
            S("Digital Business Africa - Cameroun: Minette Libom Li Likeng dévoile le contenu de la stratégie nationale d'IA aux CONIA 2025 (7 Jul 2025)", "https://www.digitalbusiness.africa/cameroun-minette-libom-li-likeng-devoile-le-contenu-de-la-strategie-nationale-dia-aux-conia-2025/"),
          ],
          note: "Proposals only: no AI bill, authority or council was found to exist. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2025-07-07", level: "verified",
          text: "At the second national AI consultations (CONIA 2025) in Yaoundé on 7–8 July 2025, Posts and Telecommunications Minister Minette Libom Li Likeng unveiled a draft national AI strategy with seven pillars, from AI governance and digital sovereignty to international cooperation. It aims to make Cameroon Africa's reference AI hub by 2040, train 60,000 AI specialists (40 percent of them women), create 12,000 direct jobs and add 0.8 to 1.2 percent to GDP.",
          sources: [
            S("Digital Business Africa - Cameroun: Minette Libom Li Likeng dévoile le contenu de la stratégie nationale d'IA aux CONIA 2025 (7 Jul 2025)", "https://www.digitalbusiness.africa/cameroun-minette-libom-li-likeng-devoile-le-contenu-de-la-strategie-nationale-dia-aux-conia-2025/"),
            S("ITWeb Africa - Cameroon discusses national AI strategy (8 Jul 2025)", "https://itweb.africa/article/cameroon-discusses-national-ai-strategy/O2rQGMAEKQGMd1ea"),
            S("Cameroon Tribune - Intelligence artificielle: le Cameroun trace enfin sa voie stratégique (30 Dec 2025)", "https://cameroon-tribune.cm/article.html/74832/fr.html/details_2"),
          ],
          note: "ITWeb calls it a draft still being refined, and Cameroon Tribune describes the July 2025 event as the official launch of work on the strategy. No official text was found.",
        },
        {
          topic: "Strategy & readiness", date: "2024-06-25", level: "corroborated",
          text: "MINPOSTEL held Cameroon's first national AI consultations (CONIA) in Yaoundé in June 2024 on the government policies needed for AI. The minister set out five workstreams, including a personal data protection law and a regulatory sandbox for AI start-ups. Participants recommended drafting a national AI development strategy, creating a national coordination body and reviewing laws to cover new technologies.",
          sources: [
            S("Digital Business Africa - CONIA 2024: Minette Libom Li Likeng présente les 05 grands chantiers de l'IA au Cameroun (26 Jun 2024)", "https://www.digitalbusiness.africa/conia-2024-minette-libom-li-likeng-presente-les-05-grands-chantiers-de-lia-au-cameroun/"),
            S("Cameroon Tribune - Développement de l'intelligence artificielle: le Cameroun place sa « voix » (3 Jul 2024)", "https://cameroon-tribune.cm/article.html/65654/fr.html/details_2"),
          ],
          note: "Digital Business Africa dates the consultations 25–26 June 2024; Cameroon Tribune gives 24–25 June.",
        },
      ],
      news: [
        {
          date: "2026-08-28", title: "US firm plans $75m AI data centre in Douala", level: "verified",
          summary: "Cybastion's AI data centre and power plant were among the deals announced around the first US–Cameroon economic dialogue; financing is not yet complete.",
          sources: [
            S("We Are Tech Africa - Cybastion plans $75 million AI data center and power plant in Cameroon (1 Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/cybastion-plans-75-million-ai-data-center-and-power-plant-in-cameroon"),
            S("ITWeb Africa - Cybastion plans $75m Cameroon data centre (2 Sep 2026)", "https://itweb.africa/article/cybastion-plans-75m-cameroon-data-centre/VgZeyvJlplrMdjX9"),
            S("Biometric Update - Cybastion backs Cameroon digital sovereignty with $75M infrastructure project (4 Sep 2026)", "https://www.biometricupdate.com/202609/cybastion-backs-cameroon-digital-sovereignty-with-75m-infrastructure-project"),
          ],
        },
        {
          date: "2026-02-18", title: "Workshop urges government to finish its AI strategy", level: "single",
          summary: "A MINPOSTEL workshop for public administrations asked for the strategy to be finalised and for a risk-based AI regulatory framework.",
          sources: [
            S("Digital Business Africa - Voici les recommandations pour accélérer l'IA au Cameroun et finaliser la stratégie nationale dédiée (18 Feb 2026)", "https://www.digitalbusiness.africa/cameroun-des-recommandations-de-plus-sur-lia-mais-toujours-pas-de-strategie-nationale-dediee/"),
          ],
        },
        {
          date: "2025-07-07", title: "Draft AI strategy targets a continental hub by 2040", level: "verified",
          summary: "The seven-pillar draft proposes an AI law, a national AI authority and 60,000 trained AI specialists.",
          sources: [
            S("Digital Business Africa - Cameroun: Minette Libom Li Likeng dévoile le contenu de la stratégie nationale d'IA aux CONIA 2025 (7 Jul 2025)", "https://www.digitalbusiness.africa/cameroun-minette-libom-li-likeng-devoile-le-contenu-de-la-strategie-nationale-dia-aux-conia-2025/"),
            S("ITWeb Africa - Cameroon discusses national AI strategy (8 Jul 2025)", "https://itweb.africa/article/cameroon-discusses-national-ai-strategy/O2rQGMAEKQGMd1ea"),
            S("Cameroon Tribune - Intelligence artificielle: le Cameroun trace enfin sa voie stratégique (30 Dec 2025)", "https://cameroon-tribune.cm/article.html/74832/fr.html/details_2"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ NEPAL
    {
      id: "np", name: "Nepal", flag: "🇳🇵", region: "South Asia", group: "Asia-Pacific", geo: [85.32,27.71], isoN: "524",
      stance: "Policy first: a 2025 national AI policy with a National AI Centre and a planned sovereign compute centre, but no AI law yet",
      summary:
        "Nepal's Cabinet approved the National AI Policy 2082 (2025) on 11 August 2025. It sets five-year goals, plans an AI Regulation Council chaired by the communications minister and a National AI Centre, which opened in November 2025. The 2026/27 budget announced a state Sovereign AI Compute Centre in Kathmandu, and AI bills are on the government's list of laws to draft for the coming year, while a May 2026 restructuring moved IT and digital governance to the Prime Minister's Office.",
      glance: { firstStrategy: "2025 (National AI Policy 2082)", latestStrategy: "2025 (National AI Policy 2082)", newestBody: "National AI Centre", newestBodyDate: "2025-11" },
      stats: { population: { v: 29618118, year: 2025 }, gdpPerCapita: { v: 1536, year: 2025 }, internet: { v: 46.3, year: 2024 } },
      oxford: { rank: 106, scores: [49.5, 38.05, 57.24, 32.88, 22.5, 48.94] },
      msAdoption: { h1_2025: 12.3, h2_2025: 13, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-07-06", level: "single",
          text: "Bills to regulate artificial intelligence are among the 151 bills the government began preparing for the 2026/27 fiscal year. The Office of the Prime Minister and Council of Ministers proposed bills on AI, information technology and cybersecurity, and the stated aim is to table the bills in parliament's winter session.",
          sources: [
            S("The Kathmandu Post - Huge bills lineup for new fiscal year (6 Jul 2026)", "https://kathmandupost.com/national/2026/07/06/huge-bills-lineup-for-new-fiscal-year"),
          ],
          note: "No draft text or bill title was found. Status checked 29 Nov 2026.",
        },
        {
          topic: "Institutions", date: "2026-06-02", level: "corroborated",
          text: "Under an amendment to the Allocation of Business Rules, 2026, IT and digital governance moved from the Ministry of Communication and Information Technology to the Prime Minister's Office. The Department of Information Technology, the Integrated Data Management Centre and the National Cyber Security Centre were dissolved and brought under the PMO, and the word 'technology' was dropped from the ministry's name.",
          sources: [
            S("The Kathmandu Post - Prime Minister's Office to take charge of IT and digital governance (2 Jun 2026)", "https://kathmandupost.com/national/2026/06/02/prime-minister-s-office-to-take-charge-of-it-and-digital-governance"),
            S("Kantipur - Information technology and digital governance under the Prime Minister's 'command' (2 Jun 2026)", "https://ekantipur.com/technology/2026/06/02/en/information-technology-and-digital-governance-under-the-prime-ministers-commandefforts-to-unify-dispersed-structures-34-47.html"),
          ],
          note: "Neither report says where the National AI Centre now sits. Checked 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2026-05-29", level: "verified",
          text: "In the 2026/27 budget speech on 29 May 2026, Finance Minister Swarnim Wagle announced the country's first Sovereign AI Compute Centre at Syuchatar, Kathmandu. The state is to buy AI processing units and offer computing capacity at concessional rates to AI entrepreneurs and start-ups.",
          sources: [
            S("Ratopati - Nepal aims for knowledge-based economy with AI focus (29 May 2026)", "https://english.ratopati.com/story/64758/how-feasible-is-it-to-establish-an-ai-compute-center-in-nepal"),
            S("Kantipur - Government's announcement to build AI factory and compute center, experts doubt power supply and working procedures (29 May 2026)", "https://ekantipur.com/business/2026/05/29/en/governments-announcement-to-build-ai-factory-and-compute-center-experts-doubt-power-supply-and-working-procedures-26-09.html"),
            S("The Kathmandu Post - Nepal's AI budget: The right instinct, and the trap inside it (7 Jun 2026)", "https://kathmandupost.com/columns/2026/06/07/nepal-s-ai-budget-the-right-instinct-and-the-trap-inside-it"),
          ],
          note: "Ratopati reports 'thousands' of AI processing units; a Kathmandu Post column says 'hundreds'. No amount for the centre was found. The Kathmandu Post column also says the budget lists an 'AI factory' among strategic assets for a new Matribhumi Kosh fund.",
        },
        {
          topic: "Regulation", date: "2025-12-12", level: "corroborated",
          text: "Nepal Rastra Bank, the central bank, published draft AI guidelines for banks, financial institutions and payment firms and sought feedback. Boards stay accountable for AI-driven decisions; institutions must form an AI steering committee, assess whether each AI system is high-risk before use, and tell customers when AI affects decisions about them.",
          sources: [
            S("The Kathmandu Post - Nepal Rastra Bank drafts AI guideline for banks and digital payment firms (12 Dec 2025)", "https://kathmandupost.com/money/2025/12/12/nepal-rastra-bank-drafts-ai-guideline-for-banks-and-digital-payment-firms"),
            S("Kantipur - Proposal to form an 'AI Steering Committee' in financial institutions (11 Dec 2025)", "https://ekantipur.com/business/2025/12/11/en/proposal-to-form-an-ai-steering-committee-in-financial-institutions-49-31.html"),
          ],
          note: "Still a draft when checked on 29 Nov 2026; no final version was found.",
        },
        {
          topic: "Institutions", date: "2025-11-10", level: "corroborated",
          text: "Communications and IT Minister Jagadish Kharel inaugurated the National AI Centre, set up inside the Ministry of Communication and Information Technology under the National AI Policy. He said it started in a small room in the ministry.",
          sources: [
            S("The Annapurna Express - National AI Center inaugurated (11 Nov 2025)", "https://theannapurnaexpress.com/story/59899"),
            S("Diplomat Nepal - Government establishes National AI Centre to promote digital transformation (11 Nov 2025)", "https://diplomatnepal.com/news/government-establishes-national-ai-centre-to-promote-digital-transformation/"),
          ],
          note: "The Annapurna Express says the inauguration was on Monday, which was 10 November 2025.",
        },
        {
          topic: "Strategy & readiness", date: "2025-08-11", level: "verified",
          text: "On 11 August 2025 the Cabinet approved the National Artificial Intelligence (AI) Policy 2082 (2025), drafted by the Ministry of Communication and Information Technology. Its five-year goals include at least 5,000 skilled AI workers, AI excellence centres in every province, a place in the top 50 of the Government AI Readiness Index and AI literacy for the whole population. It plans an AI Regulation Council chaired by the communications minister and a National AI Centre, and is to be reviewed every two years.",
          sources: [
            S("The Himalayan Times (RSS) - Government endorses National AI Policy (14 Aug 2025)", "https://thehimalayantimes.com/kathmandu/government-endorses-national-ai-policy"),
            S("The Kathmandu Post - Nepal rolls out ambitious AI policy (16 Aug 2025)", "https://kathmandupost.com/money/2025/08/16/nepal-rolls-out-ambitious-ai-policy"),
            S("The Annapurna Express - New AI policy sets ambitious targets (22 Aug 2025)", "https://theannapurnaexpress.com/story/57603"),
            S("Ministry of Communication and Information Technology - National Artificial Intelligence (A.I.) Policy, 2025 (PDF)", "https://giwmscdnone.gov.np/media/pdf_upload/National%20AI%20Policy-Final_uxc94vg.pdf"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-08-11", level: "corroborated",
          text: "The National AI Policy commits the state to provide data centres, cloud infrastructure, high-performance computing, reliable power and high-speed internet for AI, to build and run data centres in the high mountain and Himalayan regions using green infrastructure, and to study domestic production of AI hardware.",
          sources: [
            S("Ministry of Communication and Information Technology - National Artificial Intelligence (A.I.) Policy, 2025 (PDF)", "https://giwmscdnone.gov.np/media/pdf_upload/National%20AI%20Policy-Final_uxc94vg.pdf"),
            S("The Kathmandu Post - Nepal rolls out ambitious AI policy (16 Aug 2025)", "https://kathmandupost.com/money/2025/08/16/nepal-rolls-out-ambitious-ai-policy"),
          ],
        },
      ],
      news: [
        {
          date: "2026-06-02", title: "IT and digital governance move to the Prime Minister's Office", level: "corroborated",
          summary: "The IT department, the integrated data centre body and the national cyber security centre were dissolved and placed under the PMO, and the communications ministry lost its technology brief.",
          sources: [
            S("The Kathmandu Post - Prime Minister's Office to take charge of IT and digital governance (2 Jun 2026)", "https://kathmandupost.com/national/2026/06/02/prime-minister-s-office-to-take-charge-of-it-and-digital-governance"),
            S("Kantipur - Information technology and digital governance under the Prime Minister's 'command' (2 Jun 2026)", "https://ekantipur.com/technology/2026/06/02/en/information-technology-and-digital-governance-under-the-prime-ministers-commandefforts-to-unify-dispersed-structures-34-47.html"),
          ],
        },
        {
          date: "2026-05-29", title: "Budget announces a sovereign AI compute centre", level: "verified",
          summary: "The 2026/27 budget plans Nepal's first state AI compute centre at Syuchatar, Kathmandu, to offer start-ups computing at concessional rates. Experts questioned the power supply and procedures.",
          sources: [
            S("Ratopati - Nepal aims for knowledge-based economy with AI focus (29 May 2026)", "https://english.ratopati.com/story/64758/how-feasible-is-it-to-establish-an-ai-compute-center-in-nepal"),
            S("Kantipur - Government's announcement to build AI factory and compute center, experts doubt power supply and working procedures (29 May 2026)", "https://ekantipur.com/business/2026/05/29/en/governments-announcement-to-build-ai-factory-and-compute-center-experts-doubt-power-supply-and-working-procedures-26-09.html"),
            S("The Kathmandu Post - Nepal's AI budget: The right instinct, and the trap inside it (7 Jun 2026)", "https://kathmandupost.com/columns/2026/06/07/nepal-s-ai-budget-the-right-instinct-and-the-trap-inside-it"),
          ],
        },
        {
          date: "2025-12-12", title: "Central bank drafts AI rules for banks", level: "corroborated",
          summary: "Nepal Rastra Bank's draft guidelines would require AI steering committees, risk checks before deployment and disclosure to customers.",
          sources: [
            S("The Kathmandu Post - Nepal Rastra Bank drafts AI guideline for banks and digital payment firms (12 Dec 2025)", "https://kathmandupost.com/money/2025/12/12/nepal-rastra-bank-drafts-ai-guideline-for-banks-and-digital-payment-firms"),
            S("Kantipur - Proposal to form an 'AI Steering Committee' in financial institutions (11 Dec 2025)", "https://ekantipur.com/business/2025/12/11/en/proposal-to-form-an-ai-steering-committee-in-financial-institutions-49-31.html"),
          ],
        },
        {
          date: "2025-11-10", title: "National AI Centre opens in the communications ministry", level: "corroborated",
          summary: "Minister Jagadish Kharel inaugurated the centre set out in the 2025 AI policy.",
          sources: [
            S("The Annapurna Express - National AI Center inaugurated (11 Nov 2025)", "https://theannapurnaexpress.com/story/59899"),
            S("Diplomat Nepal - Government establishes National AI Centre to promote digital transformation (11 Nov 2025)", "https://diplomatnepal.com/news/government-establishes-national-ai-centre-to-promote-digital-transformation/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ VENEZUELA
    {
      id: "ve", name: "Venezuela", flag: "🇻🇪", region: "South America", group: "Americas", geo: [-66.9,10.49], isoN: "862",
      stance: "An AI bill stalled since its first reading in 2024, a new vice-ministry for AI, and ties to China's WAICO",
      summary:
        "Venezuela's National Assembly approved a 57-article AI bill in first discussion in November 2024, and after Nicolás Maduro's capture in January 2026 the AI law was put back on the legislative agenda by acting president Delcy Rodríguez; it had not been passed by November 2026. The science ministry presented an AI ethics code in February 2026 and published a National AI Plan 2025–2031 in October 2026, with five pillars and a proposed national AI institute to act as regulator; in May 2026 the government announced a vice-ministry for AI. Its outside AI ties run to China: a 2025 memorandum with the company iFlytek and, per Reuters, signature of the founding agreement of the China-based World AI Cooperation Organization in July 2026.",
      glance: { firstStrategy: "2026 (National AI Plan 2025–2031)", latestStrategy: "2026 (National AI Plan 2025–2031, published 27 Oct 2026)", newestBody: "Vice-ministry of Artificial Intelligence and Productive Efficiency", newestBodyDate: "2026-05" },
      stats: { population: { v: 28516896, year: 2025 }, gdpPerCapita: { v: 3495, year: 2025 }, internet: { v: 76.7, year: 2024 } },
      oxford: { rank: 145, scores: [15.5, 39.65, 19.78, 27.36, 12.77, 38.22] },
      msAdoption: { h1_2025: 8.3, h2_2025: 9, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-07-16", level: "single",
          text: "Reuters named Venezuela among the 29 countries that signed the agreement establishing the World AI Cooperation Organization (WAICO), the China-based body, on 16 July 2026. In September 2025 the science minister, Gabriela Jiménez, had discussed Venezuela's participation in the convention founding the organisation with China's ambassador, Lan Hu.",
          sources: [
            S("Reuters (via Internazionale) - Twenty-nine countries sign agreement to establish global AI cooperation body (16 Jul 2026)", "https://www.internazionale.it/ultime-notizie-reuters/2026/07/16/twenty-nine-countries-sign-agreement-to-establish-global-ai-cooperation-body"),
            S("DPL News - Venezuela y China revisan agenda de cooperación en materia de ciencia y tecnología (19 Sep 2025)", "https://dplnews.com/?p=289454"),
          ],
          note: "The signature rests on Reuters alone; DPL News covers only the 2025 talks. Ratification not checked (29 Nov 2026).",
        },
        {
          topic: "Institutions", date: "2026-05-29", level: "single",
          text: "Acting president Delcy Rodríguez announced the creation of a Vice-ministry of Artificial Intelligence and Productive Efficiency, aimed at the country's 'strategic modernisation'. At the same event she opened a technology and data management centre for the oil and gas industry that is to use AI for predictive maintenance of fields.",
          sources: [
            S("El Mostrador (EFE) - Venezuela: Delcy Rodríguez crea Viceministerio de Inteligencia Artificial (30 May 2026)", "https://www.elmostrador.cl/noticias/mundo/2026/05/30/venezuela-delcy-rodriguez-crea-viceministerio-de-inteligencia-artificial/"),
            S("Prensa Mercosur (EFE) - La presidenta encargada de Venezuela crea un Viceministerio de Inteligencia Artificial (30 May 2026)", "https://prensamercosur.org/2026/05/30/la-presidenta-encargada-de-venezuela-crea-un-viceministerio-de-inteligencia-artificial/"),
          ],
          note: "Both pages carry the same EFE report. The parent ministry and the gazette decree were not found (checked 29 Nov 2026).",
        },
        {
          topic: "Regulation", date: "2026-01", level: "corroborated",
          text: "In January 2026, after the United States captured Nicolás Maduro, acting president Delcy Rodríguez presented the National Assembly with a package of laws that included the AI law, then still under debate. On 20 January the Assembly's president, Jorge Rodríguez, listed the AI law among 29 laws to be created or reformed in the session.",
          sources: [
            S("DPL News - Delcy Rodríguez impulsa leyes sobre IA y ciberseguridad para preservar la soberanía en Venezuela (8 Jan 2026)", "https://dplnews.com/?p=301437"),
            S("El Tiempo - Parlamento del régimen venezolano anuncia amplia reforma legislativa tras caída de Nicolás Maduro (20 Jan 2026)", "https://www.eltiempo.com/mundo/venezuela/parlamento-del-regimen-venezolano-anuncia-amplia-reforma-legislativa-tras-caida-de-nicolas-maduro-estos-son-los-cambios-que-buscan-implementar-3525803"),
          ],
          note: "No second discussion or final approval was found (checked 29 Nov 2026).",
        },
        {
          topic: "Strategy & readiness", date: "2025-07", level: "corroborated",
          text: "In July 2025 the Ministry of Science and Technology said a National AI Plan had begun, resting on three pillars: specialised training, computing infrastructure and a regional AI agency within ALBA, with open-source software and models of its own to reduce reliance on foreign technology. In September 2025 the minister, Gabriela Jiménez, said the national AI policy was still being developed, including infrastructure, an ethics code and training.",
          sources: [
            S("Mobile Time Latinoamérica - Venezuela anuncia IA soberana con enfoque nacional y regulatorio (8 Jul 2025)", "https://mobiletime.la/noticias/08/07/2025/venezuela-ia-soberana/"),
            S("El Mostrador (EFE) - Venezuela: Delcy Rodríguez crea Viceministerio de Inteligencia Artificial (30 May 2026)", "https://www.elmostrador.cl/noticias/mundo/2026/05/30/venezuela-delcy-rodriguez-crea-viceministerio-de-inteligencia-artificial/"),
          ],
          note: "The plan's text was published on 27 October 2026; see the later fact (6 Dec 2026).",
        },
        {
          topic: "International", date: "2025-07-04", level: "corroborated",
          text: "At the opening of a China–Venezuela expo presided over by Nicolás Maduro, the government signed a memorandum of understanding with the Chinese company iFlytek on jointly developing AI technologies. Maduro named tourism, agriculture, hydrocarbons, health research, education and telecommunications as areas of use.",
          sources: [
            S("Diario Libre (EFE) - Venezuela firma un memorando de entendimiento con empresa china para el desarrollo de IA (5 Jul 2025)", "https://diariolibre.com/mundo/america-latina/2025/07/05/venezuela-firma-memorando-para-desarrollo-de-ia/3173119"),
            S("Mobile Time Latinoamérica - Venezuela anuncia IA soberana con enfoque nacional y regulatorio (8 Jul 2025)", "https://mobiletime.la/noticias/08/07/2025/venezuela-ia-soberana/"),
          ],
          note: "EFE reports it was signed on 'Friday', 4 July 2025. Mobile Time mentions the agreement with China but does not name iFlytek. The counterpart is a company, not the Chinese government.",
        },
        {
          topic: "Regulation", date: "2024-11-19", level: "corroborated",
          text: "On 19 November 2024 the National Assembly unanimously approved in first discussion a 57-article AI bill, presented by deputy José Villarroel, to 'regulate, promote, protect, evaluate and drive' the development and use of AI. The bill was then due for public consultation and an article-by-article second debate.",
          sources: [
            S("Diario Libre (EFE) - Parlamento venezolano avanza en proyecto de ley sobre el uso de la inteligencia artificial (19 Nov 2024)", "https://diariolibre.com/mundo/america-latina/2024/11/19/ley-sobre-uso-de-ia-en-venezuela-esta-casi-lista/2917148"),
            S("DPL News - Venezuela: AN aprueba en primera discusión Proyecto de Ley de Inteligencia Artificial (20 Nov 2024)", "https://dplnews.com/?p=256916"),
          ],
        },
      ],
      news: [
        {
          date: "2026-07-16", title: "Venezuela among the signatories of China's WAICO", level: "single",
          summary: "Reuters named Venezuela with Russia, Belarus, Serbia, Cuba and Brazil among 29 countries that signed the founding agreement of the World AI Cooperation Organization.",
          sources: [
            S("Reuters (via Internazionale) - Twenty-nine countries sign agreement to establish global AI cooperation body (16 Jul 2026)", "https://www.internazionale.it/ultime-notizie-reuters/2026/07/16/twenty-nine-countries-sign-agreement-to-establish-global-ai-cooperation-body"),
          ],
        },
        {
          date: "2026-05-29", title: "A vice-ministry for artificial intelligence", level: "single",
          summary: "Acting president Delcy Rodríguez announced a Vice-ministry of AI and Productive Efficiency and opened an AI-supported data centre for the oil and gas industry.",
          sources: [
            S("El Mostrador (EFE) - Venezuela: Delcy Rodríguez crea Viceministerio de Inteligencia Artificial (30 May 2026)", "https://www.elmostrador.cl/noticias/mundo/2026/05/30/venezuela-delcy-rodriguez-crea-viceministerio-de-inteligencia-artificial/"),
          ],
        },
        {
          date: "2026-01-20", title: "AI law back on the Assembly's agenda", level: "corroborated",
          summary: "After Maduro's capture, the acting president sent the Assembly a package of laws including the AI bill, and the Assembly listed it among 29 laws for the session.",
          sources: [
            S("DPL News - Delcy Rodríguez impulsa leyes sobre IA y ciberseguridad para preservar la soberanía en Venezuela (8 Jan 2026)", "https://dplnews.com/?p=301437"),
            S("El Tiempo - Parlamento del régimen venezolano anuncia amplia reforma legislativa tras caída de Nicolás Maduro (20 Jan 2026)", "https://www.eltiempo.com/mundo/venezuela/parlamento-del-regimen-venezolano-anuncia-amplia-reforma-legislativa-tras-caida-de-nicolas-maduro-estos-son-los-cambios-que-buscan-implementar-3525803"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ NIGER
    {
      id: "ne", name: "Niger", flag: "🇳🇪", region: "West Africa", group: "Africa", geo: [2.11,13.51], isoN: "562",
      stance: "An AI strategy promised but not yet written; a new digital policy for 2026–2035 and a Tier III state data centre under way",
      summary:
        "Niger has no AI strategy or AI law. In July 2025 the communications minister said the government would draw up a national strategy for AI and data management; the national digital policy for 2026–2035 that went to validation in March 2026 is a broader plan for connectivity, e-government and skills. A Tier III national data centre is being built with a fibre-optic backbone, and in September 2026 Niger's telecoms regulator joined a council with Mali and Burkina Faso.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 27917831, year: 2025 }, gdpPerCapita: { v: 775, year: 2025 }, internet: { v: 15.6, year: 2024 } },
      oxford: { rank: 184, scores: [0, 18.43, 38.92, 16.35, 9.19, 22.46] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-09-25", level: "corroborated",
          text: "On 25 September 2026 in Ouagadougou, the telecoms regulators of Burkina Faso, Mali and Niger (ARCEP Niger) signed a convention creating the Conseil des régulateurs du Sahel, under the Confederation of Sahel States. Sidwaya reported that the council's cooperation is to cover the coordinated introduction of 5G and of emerging technologies such as AI.",
          sources: [
            S("Sidwaya (via allAfrica) - Télécommunications dans l'espace AES - Le Conseil des régulateurs du Sahel créé (28 Sep 2026)", "https://fr.allafrica.com/stories/202609280142.html"),
            S("Burkina24 - AES : Le Burkina Faso, le Mali et le Niger créent le Conseil des régulateurs du Sahel (26 Sep 2026)", "https://burkina24.com/?p=455583"),
          ],
          note: "Both reports confirm the council; only Sidwaya mentions AI.",
        },
        {
          topic: "Public sector", date: "2026-06-09", level: "single",
          text: "On 9 June 2026 the UN Resident Coordinator's office in Niamey launched training in AI for human security under ILLIMI Niger, a joint project of the government and the UN run by the High Authority for Peacebuilding (HACP) with the interior ministry, the statistics institute and the information-society agency ANSI. About 140 staff of national bodies and UN agencies were to be trained over some ten days.",
          sources: [
            S("ActuNiger - Sécurité humaine : les Nations unies forment les cadres nigériens à l'application de l'Intelligence artificielle (IA) pour mieux anticiper et gérer les crises (10 Jun 2026)", "https://www.actuniger.com/societe/22060-securite-humaine-les-nations-unies-forment-les-cadres-nigeriens-a-lapplication-de-lintelligence-artificielle-ia-pour-mieux-anticiper-et-gerer-les-crises.html"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-03-11", level: "corroborated",
          text: "On 11 March 2026 Adji Ali Salatou, Minister of Communication and New Information Technologies, opened the validation workshop for the National Digital Development Policy 2026–2035 (PNDN) and its sector plan for 2026–2030. Its three axes are digital governance and security, infrastructure and services, and skills and innovation; reports of the workshop do not mention AI.",
          sources: [
            S("Agence Nigérienne de Presse - Le Niger entend se doter d'une Politique nationale de Développement du Numérique 2026-2035 (11 Mar 2026)", "https://anp.ne/le-niger-entend-se-doter-dune-politique-nationale-de-developpement-du-numerique-2026-2035/"),
            S("TechAfrica News - Niger Moves to Adopt National Digital Development Policy for 2026–2035 (13 Mar 2026)", "https://techafricanews.com/2026/03/13/niger-moves-to-adopt-national-digital-development-policy-for-2026-2035/"),
          ],
          note: "Whether the policy has since been adopted was not confirmed; checked 29 Nov 2026.",
        },
        {
          topic: "Society & ethics", date: "2026-02-28", level: "single",
          text: "In February 2026 a realistic AI-generated video falsely showed Niger's justice minister making a statement. IT experts in Niamey called for media to be trained and equipped to detect generative-AI fakes; no official response was reported.",
          sources: [
            S("Le360 Afrique - Niger: les dangers de l'intelligence artificielle générative expliqués par des experts (28 Feb 2026)", "https://afrique.le360.ma/medias/niger-les-dangers-de-lintelligence-artificielle-generative-expliques-par-des-experts_DHJZISCOBJFSFFRZHY34USLVXM/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-11-14", level: "corroborated",
          text: "On 14 November 2025 Niger took provisional delivery of 1,031 km of national and cross-border fibre-optic cable from a €43 million project funded by the African Development Fund, which also covers a Tier III national data centre. In March 2025 the minister had put the data centre's cost at 9 billion CFA francs (about $14.3 million) and its progress at 13 percent.",
          sources: [
            S("African Development Bank (via allAfrica) - Niger Takes a Major Step Towards High-Speed Connectivity With Handover of Over 1,000 Km of Fibre-Optic Cable (20 Nov 2025)", "https://allafrica.com/stories/202511240738.html"),
            S("We Are Tech Africa - Niger : le datacenter national à environ 14,3 millions $ est réalisé à 13% (2 Mar 2025)", "https://www.wearetech.africa/fr/fils/actualites/gestion-publique/niger-le-datacenter-national-a-environ-14-3-millions-est-realise-a-13"),
          ],
          note: "That the data centre in the AfDB project and the one costed by the minister are the same facility is an inference. Its completion (targeted for 30 September 2025) was not confirmed; checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2025-07-29", level: "corroborated",
          text: "Opening the second AI and Geospatial Technologies Week (SIATeG) in Niamey on 29 July 2025, minister Adji Ali Salatou said the government would draw up a national strategy for AI and data management through an inclusive process, with attention to ethics, a stronger legal framework and digital skills. The heads of the data-protection authority (HAPDP) and the information-security agency (ANSI) took part.",
          sources: [
            S("Agence Nigérienne de Presse - Semaine de l'IA et des Technologies Géospatiales : Le gouvernement entend élaborer une stratégie nationale dans le domaine par une démarche inclusive (29 Jul 2025)", "https://www.anp.ne/semaine-de-lia-et-des-technologies-geospatiales-le-gouvernement-entend-elaborer-une-strategie-nationale-dans-le-domaine-par-une-demarche-inclusive/"),
            S("Sahel Intelligence - Niamey : Le Niger trace les bases d'une stratégie nationale de technologies géospatiales et de l'Intelligence Artificielle (30 Jul 2025)", "https://sahel-intelligence.com/39445-niamey-le-niger-trace-les-bases-dune-strategie-nationale-de-technologies-geospatiales-et-de-lintelligence-artificielle.html"),
          ],
          note: "No draft or adopted AI strategy was found; checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-09-25", title: "Sahel regulators form a joint council", level: "corroborated",
          summary: "Niger, Mali and Burkina Faso created the Conseil des régulateurs du Sahel; Sidwaya says AI is among the technologies it will cover.",
          sources: [
            S("Burkina24 - AES : Le Burkina Faso, le Mali et le Niger créent le Conseil des régulateurs du Sahel (26 Sep 2026)", "https://burkina24.com/?p=455583"),
            S("Sidwaya (via allAfrica) - Télécommunications dans l'espace AES - Le Conseil des régulateurs du Sahel créé (28 Sep 2026)", "https://fr.allafrica.com/stories/202609280142.html"),
          ],
        },
        {
          date: "2026-06-09", title: "UN trains Nigerien officials in AI for crisis prevention", level: "single",
          summary: "About 140 staff from national bodies and UN agencies began training under the ILLIMI Niger project.",
          sources: [
            S("ActuNiger - Sécurité humaine : les Nations unies forment les cadres nigériens à l'application de l'Intelligence artificielle (IA) pour mieux anticiper et gérer les crises (10 Jun 2026)", "https://www.actuniger.com/societe/22060-securite-humaine-les-nations-unies-forment-les-cadres-nigeriens-a-lapplication-de-lintelligence-artificielle-ia-pour-mieux-anticiper-et-gerer-les-crises.html"),
          ],
        },
        {
          date: "2026-03-11", title: "Digital policy for 2026–2035 goes to validation", level: "corroborated",
          summary: "The policy centres on connectivity, e-government and skills; coverage of the workshop does not mention AI.",
          sources: [
            S("Agence Nigérienne de Presse - Le Niger entend se doter d'une Politique nationale de Développement du Numérique 2026-2035 (11 Mar 2026)", "https://anp.ne/le-niger-entend-se-doter-dune-politique-nationale-de-developpement-du-numerique-2026-2035/"),
            S("TechAfrica News - Niger Moves to Adopt National Digital Development Policy for 2026–2035 (13 Mar 2026)", "https://techafricanews.com/2026/03/13/niger-moves-to-adopt-national-digital-development-policy-for-2026-2035/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ AUSTRALIA
    {
      id: "au", name: "Australia", flag: "🇦🇺", region: "Oceania", group: "Asia-Pacific", geo: [149.13,-35.28], isoN: "036",
      stance: "From light touch to legislation: a 2025 plan that relied on existing laws, then a 2026 pledge to legislate AI standards, including mandatory rules for frontier AI companies",
      summary:
        "Australia's National AI Plan of December 2025 set aside the mandatory guardrails for high-risk AI consulted on in 2024 and relied on existing laws, backed by a new AI Safety Institute in the industry department. In July 2026 the Prime Minister changed course: an Office of AI in his department is preparing Australian AI Standards legislation, which National Cabinet backed in August and which is due before parliament in early 2027. In November 2026 the government said the standards will include mandatory safety and security duties for frontier AI companies, enforced by a new regulator, and accepted a review of an OpenAI agent's breach of a Medicare portal. In December National Cabinet met on a wave of AI-enabled cyber attacks; the Prime Minister repeated that the standards will be legislated in 2027.",
      glance: { firstStrategy: "Earlier plans not checked", latestStrategy: "2025 (National AI Plan)", newestBody: "Office of AI (Department of the Prime Minister and Cabinet)", newestBodyDate: "2026-07-15" },
      stats: { population: { v: 27614411, year: 2025 }, gdpPerCapita: { v: 65130, year: 2025 }, internet: { v: 96.1, year: 2024 } },
      oxford: { rank: 9, scores: [100, 70.02, 79.04, 82.67, 62.7, 82.94] },
      msAdoption: { h1_2025: 34.5, h2_2025: 36.9, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-11-10", level: "verified",
          text: "On 10 November 2026 the Prime Minister announced that mandatory AI safety and security protections will be written into the Australian AI Standards legislation and apply to all frontier AI companies that wish to operate in Australia. A new targeted AI safety regulator, working with the AI Safety Institute, would enforce them with significant penalties. Companies would have to maintain security controls, manage serious model risks, allow independent evaluation, report incidents rapidly to the government, and publish safety and security frameworks.",
          sources: [
            S("Prime Minister of Australia - New Australian AI safety and security protections (10 Nov 2026)", "https://www.pm.gov.au/media/new-australian-ai-safety-and-security-protections"),
            S("Cyber Daily - Australia to force frontier AI firms to meet mandatory safety standards (10 Nov 2026)", "https://www.cyberdaily.au/government/14427-australia-to-force-frontier-ai-firms-to-meet-mandatory-safety-standards"),
            S("Startup Daily - Australia will get AI safety standards as law, with a watchdog to enforce them (10 Nov 2026)", "https://startupdaily.net/topic/politics-news-analysis/australia-will-get-ai-safety-standards-as-law-with-a-watchdog-to-enforce-them"),
          ],
          note: "Penalty levels and the thresholds for which companies are covered had not been published. No draft bill found; status checked 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2026-08-26", level: "verified",
          text: "On 26 August 2026 National Cabinet backed the Commonwealth's plan for national AI laws and agreed that large data centres' energy, water and land-use impacts need to be managed through mandatory national standards, designed to complement state and territory planning approvals. The Commonwealth intends to legislate the standards in early 2027. The agreed text did not require data centres to use renewable energy.",
          sources: [
            S("Prime Minister of Australia - Meeting of National Cabinet (26 Aug 2026)", "https://www.pm.gov.au/media/meeting-national-cabinet-26-august-26"),
            S("The Canberra Times (AAP) - 'We have buy-in': PM talks up national unity over AI (26 Aug 2026)", "https://www.canberratimes.com.au/story/9337505/we-have-buy-in-pm-talks-up-national-unity-over-ai/"),
            S("W.Media - Australia agrees national data centre framework, but energy rules remain open (26 Aug 2026)", "https://w.media/australia-agrees-national-data-centre-framework-but-energy-rules-remain-open/"),
          ],
          note: "The Canberra Times refused automated requests on 6 Dec 2026; the claim was re-checked against the communiqué and W.Media.",
        },
        {
          topic: "Institutions", date: "2026-07-15", level: "verified",
          text: "On 15 July 2026 the Prime Minister announced that the government will legislate Australian Standards for AI, and set up an Office of AI in the Department of the Prime Minister and Cabinet the same day to implement them. The standards are to set legal obligations for large data centres on power supply, grid connection costs and water use, and protect Australian creators' control over the use of their work to train AI. Legislation is expected in early 2027.",
          sources: [
            S("Prime Minister of Australia - AI in Australia's interests (15 Jul 2026)", "https://www.pm.gov.au/media/ai-australias-interests"),
            S("Information Age (ACS) - Govt to introduce AI, data centre laws in policy pivot (16 Jul 2026)", "https://ia.acs.org.au/article/2026/govt-to-introduce-ai--data-centre-laws-in-policy-pivot.html"),
            S("SBS News - Australia is changing course on AI, but key questions remain (15 Jul 2026)", "https://www.sbs.com.au/news/article/australia-labor-ai-framework-office-standards/0w2q0yakr"),
          ],
        },
        {
          topic: "International", date: "2026-05-25", level: "verified",
          text: "On 25 May 2026 Australia and the United Kingdom signed a memorandum of understanding linking the Australian AI Safety Institute with the UK AI Security Institute. The institutes are to share information on frontier AI capabilities and risks, collaborate on testing and evaluation, carry out joint research and exchange staff. It was signed in Canberra by the UK AI minister Kanishka Narayan and Assistant Minister Andrew Charlton.",
          sources: [
            S("GOV.UK - UK and Australia pact on fast-moving AI security risks (25 May 2026)", "https://www.gov.uk/government/news/uk-and-australia-pact-on-fast-moving-ai-security-risks"),
            S("GovTech Review - Australia and UK partner to strengthen AI safety and security (25 May 2026)", "https://www.govtechreview.com.au/content/gov-digital/news/australia-and-uk-partner-to-strengthen-ai-safety-and-security-588930356"),
            S("IT Pro - UK and Australia agree to work more closely on AI security (26 May 2026)", "https://www.itpro.com/security/uk-and-australia-agree-to-work-more-closely-on-ai-security"),
          ],
        },
        {
          topic: "International", date: "2025-12-12", level: "verified",
          text: "Australia signed the Pax Silica Declaration, a US-led initiative on secure technology supply chains, at the Pax Silica Summit in Washington on 12 December 2025, with the United States, Japan, South Korea, the United Kingdom, Singapore and Israel. The industry department said the summit strengthens Australia's collaboration with the US on supply chain resilience, building on its strengths in critical minerals, AI and critical technologies.",
          sources: [
            S("Department of Industry, Science and Resources - Australia signs Pax Silica Declaration to secure our digital future (13 Dec 2025)", "https://www.industry.gov.au/news/australia-signs-pax-silica-declaration-secure-our-digital-future"),
            S("Australian Mining - Australia signs key declaration bolstering importance of critical minerals (17 Dec 2025)", "https://www.australianmining.com.au/australia-signs-international-declaration-bolstering-importance-of-critical-minerals/"),
            S("Resources Review - Australia joins Pax Silica partnership on AI, global tech supply chain (17 Dec 2025)", "https://resourcesreview.com.au/news_article/australia-joins-pax-silica-partnership-on-ai-global-tech-supply-chain/"),
          ],
          note: "The department's page blocks automated requests; it was read from an Internet Archive copy of 16 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2025-12-02", level: "verified",
          text: "The government released the National AI Plan on 2 December 2025, with three goals: capturing the opportunities of AI, spreading its benefits and keeping Australians safe. It builds on existing, largely technology-neutral laws, with regulators keeping responsibility for AI harms in their own fields, and brings together more than $460 million in existing AI funding. Industry Minister Tim Ayres said the mandatory guardrails for high-risk AI consulted on in 2024 were on hold while the government relied on existing legal frameworks.",
          sources: [
            S("Department of Industry, Science and Resources - National AI Plan (PDF, December 2025)", "https://www.industry.gov.au/sites/default/files/2025-12/national-ai-plan.pdf"),
            S("SBS News (AAP) - Government announces long-awaited national plan for artificial intelligence (2 Dec 2025)", "https://www.sbs.com.au/news/article/national-ai-plan-australian-government/2eaoe6k8o"),
            S("Region Canberra - Mandatory AI guardrails put 'on hold' with the release of national plan (3 Dec 2025)", "https://region.com.au/mandatory-ai-guardrails-put-on-hold-with-the-release-of-national-plan/926410/"),
          ],
          note: "The plan PDF was read from an Internet Archive copy of 7 Nov 2026, because industry.gov.au blocks automated requests.",
        },
        {
          topic: "International", date: "2025-12", level: "single",
          text: "The National AI Plan lists Australia's international AI commitments: it is a signatory to the Bletchley Declaration, the Seoul Declaration and the Paris Statement, takes part in the UN Global Digital Compact and the G7 Hiroshima AI Process, is a member of the Global Partnership on AI, and belongs to the International Network of AI Safety Institutes.",
          sources: [
            S("Department of Industry, Science and Resources - National AI Plan (PDF, December 2025)", "https://www.industry.gov.au/sites/default/files/2025-12/national-ai-plan.pdf"),
          ],
        },
        {
          topic: "Institutions", date: "2025-11-25", level: "verified",
          text: "On 25 November 2025 the government announced an Australian AI Safety Institute, to be set up in 2026 within the Department of Industry, Science and Resources with $29.9 million. It is to monitor, test and share information on emerging AI capabilities, risks and harms, and advise regulators on whether AI companies comply with Australian law. By July 2026 the government said the institute had begun safety testing of frontier AI systems.",
          sources: [
            S("Information Age (ACS) - 'Bravo': Australia to establish AI Safety Institute (25 Nov 2025)", "https://ia.acs.org.au/article/2025/-bravo----australia-to-establish-ai-safety-institute.html"),
            S("SBS News (AAP) - Government announces long-awaited national plan for artificial intelligence (2 Dec 2025)", "https://www.sbs.com.au/news/article/national-ai-plan-australian-government/2eaoe6k8o"),
            S("Region Canberra - Mandatory AI guardrails put 'on hold' with the release of national plan (3 Dec 2025)", "https://region.com.au/mandatory-ai-guardrails-put-on-hold-with-the-release-of-national-plan/926410/"),
            S("Treasury Ministers - AI consumer safety priorities (20 Jul 2026)", "https://ministers.treasury.gov.au/ministers/andrew-leigh-2025/media-releases/ai-consumer-safety-priorities"),
          ],
          note: "The start of safety testing rests on the government's own release only.",
        },
      ],
      news: [
        {
          date: "2026-11-10", title: "Mandatory safety rules and a regulator for frontier AI", level: "verified",
          summary: "The AI Standards legislation will oblige frontier AI companies operating in Australia to allow independent evaluation, report incidents and publish safety frameworks, enforced by a new regulator.",
          sources: [
            S("Prime Minister of Australia - New Australian AI safety and security protections (10 Nov 2026)", "https://www.pm.gov.au/media/new-australian-ai-safety-and-security-protections"),
            S("Cyber Daily - Australia to force frontier AI firms to meet mandatory safety standards (10 Nov 2026)", "https://www.cyberdaily.au/government/14427-australia-to-force-frontier-ai-firms-to-meet-mandatory-safety-standards"),
            S("Startup Daily - Australia will get AI safety standards as law, with a watchdog to enforce them (10 Nov 2026)", "https://startupdaily.net/topic/politics-news-analysis/australia-will-get-ai-safety-standards-as-law-with-a-watchdog-to-enforce-them"),
          ],
        },
        {
          date: "2026-08-26", title: "National Cabinet backs national AI and data centre laws", level: "verified",
          summary: "First ministers agreed on mandatory national standards for large data centres' energy, water and land use, with the AI laws due before parliament in early 2027.",
          sources: [
            S("Prime Minister of Australia - Meeting of National Cabinet (26 Aug 2026)", "https://www.pm.gov.au/media/meeting-national-cabinet-26-august-26"),
            S("The Canberra Times (AAP) - 'We have buy-in': PM talks up national unity over AI (26 Aug 2026)", "https://www.canberratimes.com.au/story/9337505/we-have-buy-in-pm-talks-up-national-unity-over-ai/"),
            S("W.Media - Australia agrees national data centre framework, but energy rules remain open (26 Aug 2026)", "https://w.media/australia-agrees-national-data-centre-framework-but-energy-rules-remain-open/"),
          ],
        },
        {
          date: "2026-07-15", title: "Office of AI set up to draft national AI standards", level: "verified",
          summary: "The Prime Minister turned from the light-touch approach of 2025 to legislated AI standards, starting with rules for large data centres and protection for creators.",
          sources: [
            S("Prime Minister of Australia - AI in Australia's interests (15 Jul 2026)", "https://www.pm.gov.au/media/ai-australias-interests"),
            S("Information Age (ACS) - Govt to introduce AI, data centre laws in policy pivot (16 Jul 2026)", "https://ia.acs.org.au/article/2026/govt-to-introduce-ai--data-centre-laws-in-policy-pivot.html"),
            S("SBS News - Australia is changing course on AI, but key questions remain (15 Jul 2026)", "https://www.sbs.com.au/news/article/australia-labor-ai-framework-office-standards/0w2q0yakr"),
          ],
        },
        {
          date: "2025-12-02", title: "National AI Plan puts mandatory guardrails on hold", level: "verified",
          summary: "The plan relies on existing laws and a new AI Safety Institute instead of a dedicated AI act.",
          sources: [
            S("Department of Industry, Science and Resources - National AI Plan (PDF, December 2025)", "https://www.industry.gov.au/sites/default/files/2025-12/national-ai-plan.pdf"),
            S("SBS News (AAP) - Government announces long-awaited national plan for artificial intelligence (2 Dec 2025)", "https://www.sbs.com.au/news/article/national-ai-plan-australian-government/2eaoe6k8o"),
            S("Region Canberra - Mandatory AI guardrails put 'on hold' with the release of national plan (3 Dec 2025)", "https://region.com.au/mandatory-ai-guardrails-put-on-hold-with-the-release-of-national-plan/926410/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ NORTH KOREA
    {
      id: "kp", name: "North Korea", flag: "🇰🇵", region: "East Asia", group: "Asia-Pacific", geo: [125.75,39.03], isoN: "408",
      stance: "Military first: AI is a leader-set priority for drones and missiles, with no published AI strategy or law",
      summary:
        "North Korea has published no national AI strategy or AI law. What is on record comes from state media quoted by international news agencies: since March 2025 Kim Jong Un has called AI a top priority for modernising the armed forces, and the Ninth Party Congress in February 2026 set AI-equipped attack drones among its five-year goals. A state AI research institute has existed since 2013, and the US government reports that North Korean IT workers use AI tools to earn money for the regime.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "Artificial Intelligence Research Institute", newestBodyDate: "2013" },
      stats: { population: { v: 26571036, year: 2025 }, gdpPerCapita: null, internet: null },
      oxford: { rank: 167, scores: [0, 31.74, 11.64, 3.75, 33.77, 24.68] },
      msAdoption: null,
      facts: [
        {
          topic: "Research & models", date: "2026-05-27", level: "single",
          text: "State media reported tests of tactical cruise missiles with AI-guided control, to be deployed with artillery units near the South Korean border. Analysts told Reuters it appeared to be the first time North Korea had publicly referred to using AI in missiles; one said the claim could not be verified from the report alone.",
          sources: [
            S("Reuters (via Internazionale) - North Korea tests AI-guided missiles and artillery rockets designed for modern warfare, KCNA says (27 May 2026)", "https://www.internazionale.it/ultime-notizie-reuters/2026/05/27/north-korea-tests-ai-guided-missiles-and-artillery-rockets-designed-for-modern-warfare-kcna-says"),
          ],
          note: "Rests on North Korean state media (KCNA) as reported by Reuters.",
        },
        {
          topic: "Strategy & readiness", date: "2026-02-25", level: "corroborated",
          text: "At the Ninth Congress of the Workers' Party of Korea (19-25 February 2026), Kim Jong Un set goals for the next five years that include developing attack drones and attack systems using artificial intelligence, alongside electronic warfare and anti-satellite weapons.",
          sources: [
            S("Associated Press (via Anchorage Daily News) - North Korea's emboldened leader flaunts nuclear ambitions but leaves room for dialogue with US (26 Feb 2026)", "https://www.adn.com/nation-world/2026/02/26/north-koreas-emboldened-leader-flaunts-nuclear-ambitions-but-leaves-room-for-dialogue-with-us/"),
            S("Reuters (via Arab News) - North Korea's Kim promises more nuclear weapons as Congress closes with military parade (26 Feb 2026)", "https://www.arabnews.com/node/2634488/amp"),
          ],
          note: "Both reports rest on KCNA. Neither says whether the congress set any civilian AI goals.",
        },
        {
          topic: "Strategy & readiness", date: "2025-09-18", level: "verified",
          text: "Inspecting the Unmanned Aeronautical Technology Complex on 18 September 2025, Kim Jong Un said developing artificial intelligence and the operational abilities of unmanned weapons should be the top priority in modernising the armed forces, and called for rapid development of 'newly-introduced artificial intelligence technology' and more serial production of drones.",
          sources: [
            S("Al Jazeera - Kim Jong Un declares AI military drone development a 'top priority' (19 Sep 2025)", "https://www.aljazeera.com/news/2025/9/19/kim-jong-un-declares-ai-military-drone-development-a-top-priority"),
            S("The Korea Herald - Kim Jong-un inspects tactical attack drones (19 Sep 2025)", "https://www.koreaherald.com/article/10578996"),
            S("38 North - Current Status of North Korea's Drone Program (25 Sep 2025)", "https://www.38north.org/2025/09/current-status-of-north-koreas-drone-program/"),
          ],
          note: "All three rest on KCNA's account of the visit.",
        },
        {
          topic: "Strategy & readiness", date: "2025-03-27", level: "corroborated",
          text: "State media reported that Kim Jong Un oversaw tests of suicide and reconnaissance drones fitted with 'new artificial intelligence', and quoted him saying that 'the field of unmanned equipment and artificial intelligence should be top-prioritized' in modernising the armed forces.",
          sources: [
            S("Reuters (via The Kathmandu Post) - North Korea leader Kim Jong Un touts AI suicide drones, early-warning aircraft (27 Mar 2025)", "https://kathmandupost.com/world/2025/03/27/north-korea-leader-kim-jong-un-touts-ai-suicide-drones-early-warning-aircraft"),
            S("Al Jazeera - North Korea's Kim Jong Un oversees tests of new AI-equipped suicide drones (27 Mar 2025)", "https://www.aljazeera.com/news/2025/3/27/north-koreas-kim-jong-un-oversees-tests-of-new-ai-equipped-suicide-drones"),
          ],
          note: "The date is that of the KCNA report; the tests were held in the days before.",
        },
        {
          topic: "Economy", date: "2025-01-23", level: "corroborated",
          text: "The FBI warned that North Korean IT workers, who earn money 'on behalf of the regime', have been seen using artificial intelligence and face-swapping technology in video job interviews to hide their identities. A 2026 analysis for 38 North describes these workers using language models to write CVs and answer interview questions.",
          sources: [
            S("FBI Internet Crime Complaint Center - North Korean IT Workers Conducting Data Extortion (23 Jan 2025)", "https://www.ic3.gov/PSA/2025/PSA250123"),
            S("38 North - North Korea's Integration of AI Across Cyber, Economic, and Military Domains (27 Feb 2026)", "https://www.38north.org/2026/02/north-koreas-integration-of-ai-across-cyber-economic-and-military-domains"),
          ],
        },
        {
          topic: "Institutions", date: "2013", level: "single",
          text: "North Korea set up an Artificial Intelligence Research Institute in 2013 under the Bureau of Information Industry Guidance; since 2021 it has been part of the Ministry of Information Industry. In April 2019 the constitution was amended to add 'informatization' to the country's economic goals.",
          sources: [
            S("38 North - North Korea's Artificial Intelligence Research: Trends and Potential Civilian and Military Applications (23 Jan 2024)", "https://www.38north.org/2024/01/north-koreas-artificial-intelligence-research-trends-and-potential-civilian-and-military-applications/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-31", title: "Kim urges faster military drone and AI development", level: "single",
          summary: "At an unmanned aviation exhibition in Wonsan, Kim called for faster work on drones and AI for military use, after recent tests of weapons said to use AI.",
          sources: [
            S("AFP (via The Star) - Kim pushes for AI-powered warfare (31 Oct 2026)", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/10/31/kim-pushes-for-ai-powered-warfare"),
          ],
        },
        {
          date: "2026-05-27", title: "State media claims AI-guided missile tests", level: "single",
          summary: "KCNA reported cruise missiles with AI-guided control; analysts said it was the first public claim of AI in North Korean missiles.",
          sources: [
            S("Reuters (via Internazionale) - North Korea tests AI-guided missiles and artillery rockets designed for modern warfare, KCNA says (27 May 2026)", "https://www.internazionale.it/ultime-notizie-reuters/2026/05/27/north-korea-tests-ai-guided-missiles-and-artillery-rockets-designed-for-modern-warfare-kcna-says"),
          ],
        },
        {
          date: "2026-02-26", title: "Party congress puts AI attack drones in the five-year plan", level: "corroborated",
          summary: "Kim's goals for 2026 to 2030 include AI-equipped attack drones, according to state media.",
          sources: [
            S("Associated Press (via Anchorage Daily News) - North Korea's emboldened leader flaunts nuclear ambitions but leaves room for dialogue with US (26 Feb 2026)", "https://www.adn.com/nation-world/2026/02/26/north-koreas-emboldened-leader-flaunts-nuclear-ambitions-but-leaves-room-for-dialogue-with-us/"),
            S("Reuters (via Arab News) - North Korea's Kim promises more nuclear weapons as Congress closes with military parade (26 Feb 2026)", "https://www.arabnews.com/node/2634488/amp"),
          ],
        },
        {
          date: "2025-09-19", title: "Kim makes AI a top military priority", level: "verified",
          summary: "At the drone complex in Pyongyang, Kim called AI and unmanned weapons the top priority for modernising the armed forces.",
          sources: [
            S("Al Jazeera - Kim Jong Un declares AI military drone development a 'top priority' (19 Sep 2025)", "https://www.aljazeera.com/news/2025/9/19/kim-jong-un-declares-ai-military-drone-development-a-top-priority"),
            S("The Korea Herald - Kim Jong-un inspects tactical attack drones (19 Sep 2025)", "https://www.koreaherald.com/article/10578996"),
            S("38 North - Current Status of North Korea's Drone Program (25 Sep 2025)", "https://www.38north.org/2025/09/current-status-of-north-koreas-drone-program/"),
          ],
        },
      ],
    },

  );

  // Coded governance model (see data/models.js): each basis is the start of a fact above, "@id" or "#au".
  Object.assign(A.model.codes, {
    pe: { posture: ["regulate","Supreme Decree 115-2025-PCM, publishe","Law 31814, which promotes the use of"], route: ["own","Law 31814, which promotes the use of","Supreme Decree 115-2025-PCM, publishe"], compute: ["none"], bloc: ["us","On 8 September 2026 the President of"] }, // Peru
    mg: { posture: ["align","UNDP's Digital Readiness Ass","The IMF chose Madagascar's c"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // Madagascar
    ci: { posture: ["adopt","On 13 March 2025 the Ministry of Digital","In August 2026 the Ministry of Digital"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // Côte d'Ivoire
    cm: { posture: ["align","At the second national AI consultations","A MINPOSTEL workshop for public adminis"], route: ["regional","#au"], compute: ["foreign","On 28 August 2026, a day after the firs"], bloc: ["none"] }, // Cameroon
    np: { posture: ["adopt","On 11 August 2025 the Cabinet approved","In the 2026/27 budget speech on 29 May"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Nepal
    ve: { posture: ["regulate","On 19 November 2024 the National Ass","In January 2026, after the United Sta"], route: ["own","On 19 November 2024 the National Ass","In January 2026, after the United Sta"], compute: ["none"], bloc: ["cn","Reuters named Venezuela among the 29"] }, // Venezuela
    ne: { posture: ["align","Opening the second AI and Ge","On 9 June 2026 the UN Reside"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // Niger
    au: { posture: ["regulate","On 10 November 2026 the Prime Minister","On 15 July 2026 the Prime Minister"], route: ["own","On 10 November 2026 the Prime Minister"], compute: ["none"], bloc: ["us","Australia signed the Pax Silica Declara"] }, // Australia
    kp: { posture: ["adopt","At the Ninth Congress of the Workers' Pa","Inspecting the Unmanned Aeronautical Te"], route: ["none"], compute: ["none"], bloc: ["none"] }, // North Korea
  });

  // Key documents (official files; see data/documents.js).
  Object.assign(A.docs, {
    pe: [
      { t: "Estrategia Nacional de Inteligencia Artificial 2026-2030 (ENIA)", kind: "Strategy", year: "2026", by: "Presidencia del Consejo de Ministros (SGTD)", u: "https://cdn.www.gob.pe/uploads/document/file/9902385/8081563-anexo-rm-n-152-2026-pcm-enia%282%29.pdf", from: { t: "gob.pe: Resolución Ministerial N.° 152-2026-PCM", u: "https://www.gob.pe/institucion/pcm/normas-legales/8081563-152-2026-pcm" }, note: "Annex to Ministerial Resolution 152-2026-PCM; binding on public bodies." },
      { t: "Reglamento de la Ley N.° 31814 (Decreto Supremo N.° 115-2025-PCM)", kind: "Law", year: "2025", by: "Presidencia del Consejo de Ministros", u: "https://cdn.www.gob.pe/uploads/document/file/8619777/7133522-decreto-supremo-n-115-2025-pcm.PDF?v=1757422328", from: { t: "gob.pe: Decreto Supremo N.° 115-2025-PCM", u: "https://www.gob.pe/institucion/pcm/normas-legales/7133522-115-2025-pcm" }, note: "The regulation of the 2023 AI law, as printed in El Peruano on 9 September 2025. The law itself: https://leyes.congreso.gob.pe/Documentos/2021_2026/ADLP/Texto_Consolidado/31814-TXM.pdf" },
    ],
    ci: [
      { t: "Stratégie Nationale de l'Intelligence Artificielle à l'horizon 2030 (SNIA 2030)", kind: "Strategy", year: "2025", by: "Ministry of Digital Transition and Digitalisation", u: "https://telecom.gouv.ci/uploads/publications/174196670372.pdf", from: { t: "Ministry of Digital Transition: Stratégies", u: "https://telecom.gouv.ci/publications/sous-categorie/strategies-1" }, note: "In French. The file carries a 2024 copyright; it was presented in March 2025." },
    ],
    np: [
      { t: "National Artificial Intelligence (A.I.) Policy, 2025", kind: "Policy", year: "2025", by: "Ministry of Communication and Information Technology", u: "https://giwmscdnone.gov.np/media/pdf_upload/National%20AI%20Policy-Final_uxc94vg.pdf", from: { t: "MoCIT: National Artificial Intelligent (AI) Policy, 2082", u: "https://mocit.gov.np/content/13111/nationalai---policy---/" }, note: "English version, posted by the ministry on 27 November 2025 (11 Mangsir 2082)." },
      { t: "राष्ट्रिय आर्टिफिसियल इन्टेलिजेन्स (ए.आई.) नीति, २०८२", kind: "Policy", year: "2025", by: "Ministry of Communication and Information Technology", u: "https://giwmscdnone.gov.np/media/pdf_upload/AI-new_ce2eme0.pdf", from: { t: "MoCIT: National Artificial Intelligence Policy 2082 (Nepali)", u: "https://mocit.gov.np/content/13077/national-artifacial-intelligence--aci--policy--2082/" }, note: "The Nepali original, posted on 19 August 2025 (3 Bhadra 2082)." },
    ],
    au: [
      { t: "National AI Plan", kind: "Plan", year: "2025", by: "Department of Industry, Science and Resources", u: "https://www.industry.gov.au/sites/default/files/2025-12/national-ai-plan.pdf", from: { t: "Department of Industry, Science and Resources: National AI Plan", u: "https://www.industry.gov.au/NationalAIPlan" }, note: "industry.gov.au blocks automated requests; the 37-page file was opened from an Internet Archive copy of 7 Nov 2026." },
    ],
  });

  // News pictures: the og:image each source page publishes (site logos left out).
  Object.assign(A.images, {
    "https://elperuano.pe/noticia/307294-peru-define-el-rol-del-oficial-de-ia-para-una-transformacion-digital-responsable-del-estado": "https://elperuano.pe/fotografia/thumbnail/2026/10/21/000397408M.jpg",
    "https://elperuano.pe/noticia/304306-pcm-y-estados-unidos-acuerdan-impulsar-el-desarrollo-de-la-ia-en-el-peru": "https://elperuano.pe/fotografia/thumbnail/2026/09/08/000393182M.jpg",
    "https://gestion.pe/peru/politica/estados-unidos-y-peru-acuerdan-cooperacion-en-ia-que-areas-busca-desarrollar-el-convenio-noticia/": "https://gestion.pe/resizer/v2/CC2SZY4XLFE5ZOQ3SEGPXSEAFI.jpeg?auth=0af13ef2ae375357b6c63d777b44efcf01ad2356becf66f02840015b6813960d&width=980&height=528&quality=75&smart=true",
    "https://elperuano.pe/noticia/294752-peru-fija-reglas-para-la-inteligencia-artificial-en-el-sector-publico-hasta-2030": "https://elperuano.pe/fotografia/thumbnail/2026/04/20/000376637M.jpg",
    "https://www.24horas.cl/conciencia-24-7/tecnologia/chile-peru-latam-gpt": "https://www.24horas.cl/24horas/site/artic/20251126/imag/foto_0000001620251126125404/Latam-GPT-Peru-Chile.jpg",
    "https://dplnews.com/?p=296858": "https://dplnews.com/wp-content/uploads/2025/11/hmc_5898-1024x684.jpg",
    "https://www.wearetech.africa/en/fils-uk/news/tech/cote-d-ivoire-launches-national-alliance-to-accelerate-ai-development": "https://www.wearetech.africa/media/k2/items/cache/8213275da7f6424a4c7f45a380d7a038_XL.jpg",
    "https://www.fratmat.info/article/2644244/economie/numeriqueia-la-cote-divoire-scelle-un-partenariat-strategique-avec-mistral": "https://www.fratmat.info/uploads/images/2026/09/01/292391.jpg",
    "https://www.wearetech.africa/en/fils-uk/news/tech/cybastion-plans-75-million-ai-data-center-and-power-plant-in-cameroon": "https://www.wearetech.africa/media/k2/items/cache/75b27a57d4ee2e6189ae3a2cd3539197_XL.jpg",
    "https://itweb.africa/article/cybastion-plans-75m-cameroon-data-centre/VgZeyvJlplrMdjX9": "https://www.itweb.co.za/static/africa/pictures/2026/09/AFRICA-US-invests-Cameroon-02Sept2026-AI-enhanced.jpg",
    "https://www.digitalbusiness.africa/cameroun-des-recommandations-de-plus-sur-lia-mais-toujours-pas-de-strategie-nationale-dediee/": "https://www.digitalbusiness.africa/wp-content/uploads/2026/02/IMG-20260217-WA0029.jpg",
    "https://www.digitalbusiness.africa/cameroun-minette-libom-li-likeng-devoile-le-contenu-de-la-strategie-nationale-dia-aux-conia-2025/": "https://www.digitalbusiness.africa/wp-content/uploads/2025/07/IMG-20250707-WA0027.jpg",
    "https://ekantipur.com/business/2026/05/29/en/governments-announcement-to-build-ai-factory-and-compute-center-experts-doubt-power-supply-and-working-procedures-26-09.html": "https://assets-cdn.ekantipur.com/uploads/source/news/kantipur/2026/third-party/thumb-2952026011733-watermarked.jpg",
    "https://kathmandupost.com/columns/2026/06/07/nepal-s-ai-budget-the-right-instinct-and-the-trap-inside-it": "https://assets-cdn.kathmandupost.com/uploads/source/news/2026/opinion/shutterstock2734175515-1780854641.jpg",
    "https://kathmandupost.com/national/2026/06/02/prime-minister-s-office-to-take-charge-of-it-and-digital-governance": "https://assets-cdn.kathmandupost.com/uploads/source/news/2026/third-party/balen02620261128521000x0-1780407305.png",
    "https://kathmandupost.com/money/2025/12/12/nepal-rastra-bank-drafts-ai-guideline-for-banks-and-digital-payment-firms": "https://assets-cdn.kathmandupost.com/uploads/source/news/2025/third-party/MONEY-1765506092.jpg",
    "https://theannapurnaexpress.com/story/59899": "https://annapurnaexpress.prixacdn.net/media/albums/Ministry_of_Communications_and_Information_Technology_HStgkkTt39.jpg",
    "https://www.internazionale.it/ultime-notizie-reuters/2026/07/16/twenty-nine-countries-sign-agreement-to-establish-global-ai-cooperation-body": "https://media.internazionale.it/images/2026/07/16/354169-hd.jpeg",
    "https://www.elmostrador.cl/noticias/mundo/2026/05/30/venezuela-delcy-rodriguez-crea-viceministerio-de-inteligencia-artificial/": "https://media-front.elmostrador.cl/2026/05/delcy-rodriguez-efe2-e1780121189348-700x380.jpg",
    "https://dplnews.com/?p=301437": "https://dplnews.com/wp-content/uploads/2026/01/dplnews_Delcy-Rodriguez-asamblea-nacional-venezuela_mc80126.png",
    "https://www.eltiempo.com/mundo/venezuela/parlamento-del-regimen-venezolano-anuncia-amplia-reforma-legislativa-tras-caida-de-nicolas-maduro-estos-son-los-cambios-que-buscan-implementar-3525803": "https://imagenes2.eltiempo.com/files/og_thumbnail/files/fp/uploads/2026/01/15/69696957d2f49.r_d.1393-834-4687.jpeg",
    "https://burkina24.com/?p=455583": "https://burkina24.com/wp-content/uploads/2026/09/AES-Le-Burkina-Faso-le-Mali-et-le-Niger-creent-le-Conseil-des-regulateurs-du-Sahel-4-1024x768.jpeg",
    "https://www.actuniger.com/societe/22060-securite-humaine-les-nations-unies-forment-les-cadres-nigeriens-a-lapplication-de-lintelligence-artificielle-ia-pour-mieux-anticiper-et-gerer-les-crises.html": "https://www.actuniger.com/images/2025/ilmiucef2.jpg",
    "https://anp.ne/le-niger-entend-se-doter-dune-politique-nationale-de-developpement-du-numerique-2026-2035/": "https://anp.ne/wp-content/uploads/2026/03/avn-scaled.jpg",
    "https://startupdaily.net/topic/politics-news-analysis/australia-will-get-ai-safety-standards-as-law-with-a-watchdog-to-enforce-them": "https://assets.startupdaily.net/wp-content/uploads/sites/7/2026/11/Athony-Albanese-AI-standards.jpg?quality=70&w=1312",
    "https://www.canberratimes.com.au/story/9337505/we-have-buy-in-pm-talks-up-national-unity-over-ai/": "https://www.canberratimes.com.au/images/transform/v1/crop/frm/silverstone-feed-data/119c1b2a-e9c5-4032-9458-0a473aabd1e5.jpg/r0_90_800_510_w1200_h630_fmax.jpg",
    "https://ia.acs.org.au/article/2026/govt-to-introduce-ai--data-centre-laws-in-policy-pivot.html": "https://ia.acs.org.au/content/dam/ia/article/images/2026/anthony%20albanese%20usyd%20speech%2015%20july%202026%20usyd%20supplied.jpeg",
    "https://www.sbs.com.au/news/article/australia-labor-ai-framework-office-standards/0w2q0yakr": "https://assets.sbs.com.au/dims4/default/5821722/2147483647/strip/true/crop/2861x1609+0+118/resize/1280x720!/quality/90/?url=https%3A%2F%2Fsbs-au-brightspot.s3.ap-southeast-2.amazonaws.com%2F16%2F0e%2F9c1338c9432699e1e619f0314941%2F20260715182511593284-original.jpg",
    "https://www.sbs.com.au/news/article/national-ai-plan-australian-government/2eaoe6k8o": "https://assets.sbs.com.au/dims4/default/739552c/2147483647/strip/true/crop/3019x1698+1+77/resize/1280x720!/quality/90/?url=https%3A%2F%2Fsbs-au-brightspot.s3.ap-southeast-2.amazonaws.com%2F46%2Fa5%2F19fc36014fb0b3dc05ada0b9d2e9%2Fgettyimages-2213179432.jpg",
    "https://region.com.au/mandatory-ai-guardrails-put-on-hold-with-the-release-of-national-plan/926410/": "https://region.com.au/wp-content/uploads/2025/12/Indsutry-Minister-Tim-Ayers-Photo-Tim-Ayers-e1764714149261-1200x630.jpg",
    "https://www.internazionale.it/ultime-notizie-reuters/2026/05/27/north-korea-tests-ai-guided-missiles-and-artillery-rockets-designed-for-modern-warfare-kcna-says": "https://media.internazionale.it/images/2026/05/27/349896-sd.jpeg",
    "https://www.adn.com/nation-world/2026/02/26/north-koreas-emboldened-leader-flaunts-nuclear-ambitions-but-leaves-room-for-dialogue-with-us/": "https://www.adn.com/resizer/v2/Y4AUHOFQQVFTAN5H5DJT3DGKJI.jpg?smart=true&auth=2a25d2b6c7fe1a9440837fdf51afa08569d4f4ebbbfbf8dea58a7b904437c1fd&width=1200&height=630",
    "https://www.aljazeera.com/news/2025/9/19/kim-jong-un-declares-ai-military-drone-development-a-top-priority": "https://www.aljazeera.com/wp-content/uploads/2025/09/AFP__20250919__762K3WE__v2__HighRes__TopshotNkoreaDefenceMilitaryArmamentDrones-1758255869.jpg?resize=1920%2C1440",
  });
})();
