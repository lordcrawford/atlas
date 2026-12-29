// Archipelago dataset, batch 3b of the larger countries inside the scope (added 29 Nov 2026, largest first):
// Algeria, Iraq, Argentina and Afghanistan, the rest of batch 3, plus a sourced fact for Spain's 2020 strategy.
// Same verification rules as the other data files (see METHODOLOGY.md): every source was fetched and its dates,
// names and figures checked by hand; Spanish and French sources were read in the original. Readiness ranks and
// pillar scores are from the Oxford Insights 2025 table (validated January 2026 report, pp. 59–68), AI usage from
// the appendix of Microsoft's H2 2025 AI Diffusion report, and population, GDP per capita and internet use from the
// World Bank API. Yemen was in this batch but is not added: only two AI facts, each from one source, were found.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);

  // ---- shared source lists
  const dzReview = [
    S("Radio Algérie - Government meeting: review of the draft National Artificial Intelligence Strategy (25 May 2026)", "https://news.radioalgerie.dz/en/node/86938"),
    S("Algérie Presse Service - PM chairs Government meeting on national AI strategy (25 May 2026)", "https://www.aps.dz:443/en/algeria/national-news/mpl5tupk-pm-chairs-government-meeting-on-national-ai-strategy"),
  ];
  const dzImpl = [
    S("Dzair Tube - Kamel Baddari launches implementation of Algeria's National Artificial Intelligence Strategy (5 Aug 2026)", "https://www.dzair-tube.dz/en/kamel-baddari-launches-implementation-of-algerias-national-artificial-intelligence-strategy/"),
    S("Algérie Presse Service - Baddari chairs meeting to review implementation of AI national strategic plan (5 Aug 2026)", "https://www.aps.dz/en/algeria/education-technology/msg2mxxe-baddari-chairs-meeting-to-review-implementation-of-ai-national-strategic-plan"),
  ];
  const dzChina = [
    S("Algerie360 - Intelligence artificielle : l'Algérie et la Chine projettent un data center stratégique à Sidi Abdellah (9 Nov 2026)", "https://www.algerie360.com/data-center-ia-sidi-abdellah-algerie-chine/"),
    S("We Are Tech Africa - Algérie : un projet de centre de données dédié à l'IA à l'étude avec la Chine (10 Nov 2026)", "https://www.wearetech.africa/fr/fils/actualites/gestion-publique/algerie-un-projet-de-centre-de-donnees-dedie-a-l-ia-a-l-etude-avec-la-chine"),
  ];
  const iqStrategy = [
    S("Iraq Business News (Prime Minister's Office release) - First meeting of Iraq Supreme Committee for AI (22 Aug 2024)", "https://www.iraq-businessnews.com/2024/08/22/first-meeting-of-iraq-supreme-committee-for-ai/"),
    S("Shafaq News - Brainpower and bytes: Iraq's race for AI supremacy (24 May 2025)", "https://shafaq.com/en/Report/Brainpower-and-bytes-Iraq-s-race-for-AI-supremacy"),
  ];
  const iqHigherEd = [
    S("Shafaq News - Iraq fast-tracks AI in higher education (16 Feb 2026)", "https://shafaq.com/en/Middle-East/Iraq-fast-tracks-AI-in-higher-education"),
  ];
  const arPax = [
    S("Buenos Aires Herald - Argentina joins the Pax Silica alliance. What does it mean for the country? (26 Jun 2026)", "https://buenosairesherald.com/?p=1084565"),
    S("Chequeado - Argentina se sumó a Pax Silica, una coalición creada por Estados Unidos para el desarrollo de IA (25 Jun 2026)", "https://chequeado.com/el-explicador/argentina-se-sumo-a-pax-silica-una-coalicion-creada-por-estados-unidos-para-el-desarrollo-de-ia-que-es-y-que-implica-para-nuestro-pais/"),
    S("Bloomberg Línea - Argentina profundiza vínculos con Estados Unidos: qué es Pax Silica, la nueva alianza con foco en IA (25 Jun 2026)", "https://www.bloomberglinea.com/latinoamerica/argentina/argentina-profundiza-vinculos-con-estados-unidos-que-es-pax-silica-la-nueva-alianza-con-foco-en-ia/"),
  ];
  const arStargate = [
    S("La Nación - De cuánto es la inversión que anunciaron Sur Energy y OpenAI para el desarrollo de un centro de datos (10 Oct 2025)", "https://www.lanacion.com.ar/economia/de-cuanto-es-la-inversion-que-anunciaron-sur-energy-y-openai-para-el-desarrollo-de-un-centro-de-nid10102025/"),
    S("Chequeado - A un año del anuncio de OpenAI y el Gobierno, no hay avances en la construcción del data center de US$ 25.000 millones (15 Oct 2026)", "https://chequeado.com/nota/stargate-argentina-a-un-ano-del-anuncio-no-hay-avances-en-la-construccion-del-data-center-de-us-25-000-millones-para-openai"),
  ];
  const afWarning = [
    S("Afghanistan International - Taliban intelligence seeks Telegram and TikTok's help in combating ISIS (7 Nov 2026)", "https://www.afintl.com/en/202611077276"),
  ];
  const afMinistry = [
    S("AtlasPress - Concerns over data security amid AI expansion in Afghanistan (17 Feb 2026)", "https://atlaspress.news/en/?p=7088"),
  ];

  A.nations.push(
    // ------------------------------------------------------------------ ALGERIA
    {
      id: "dz", name: "Algeria", flag: "🇩🇿", region: "North Africa", group: "Africa", geo: [3.06, 36.75], isoN: "012",
      stance: "Strategy being put into practice: a national AI strategy run from the higher education ministry, with state AI computing at the national AI school",
      summary:
        "Algeria presented the first version of its national AI strategy in December 2024, drawn up under the higher education ministry and its Scientific Council for AI. The government reviewed the draft in May 2026, saying it rests on data, digital infrastructure and skills and still needed Council of Ministers adoption; in August the higher education minister launched its implementation phase. The state's National School of Artificial Intelligence runs a GPU data centre opened in July 2025, and in November 2026 the ministry discussed a further AI data centre there with a Chinese delegation.",
      glance: { firstStrategy: "2024 (National AI Strategy, first version)", latestStrategy: "2024 (National AI Strategy; implementation launched 2026)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 47435312, year: 2025 }, gdpPerCapita: { v: 6051, year: 2025 }, internet: { v: 77.4, year: 2024 } },
      oxford: { rank: 89, scores: [65.5, 43.12, 59.0, 26.42, 33.86, 34.44] },
      msAdoption: { h1_2025: 11.3, h2_2025: 12.0, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2026-11-09",
          text: "On 9 November 2026 Higher Education Minister Kamel Baddari met a Chinese delegation at the Sidi Abdellah science and technology hub to study an AI data centre at the National School of Artificial Intelligence (ENSIA), to add to national high-performance computing capacity. The talks covered infrastructure, equipment, a timetable and environmental standards.",
          level: "corroborated",
          sources: dzChina,
          note: "At the study stage when reported; no signed agreement or funding terms were reported. Both reports rest on a ministry statement.",
        },
        {
          topic: "Strategy & readiness", date: "2026-08-05",
          text: "In August 2026 Higher Education Minister Kamel Baddari chaired the first coordination meeting of ministries and national institutions, marking the launch of the implementation phase of the National AI Strategy. Its priorities include sovereign open AI models for the state, national high-performance computing centres, a National AI Research Centre, public-sector data kept in national data centres, and an interministerial committee to monitor the roadmap.",
          level: "corroborated",
          sources: dzImpl,
          note: "The list of priorities is from Dzair Tube; APS's free text confirms the meeting only. When or whether the Council of Ministers formally adopted the strategy was not confirmed when checked on 29 Nov 2026. APS reported a sixth follow-up meeting on 3 November 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-05-25",
          text: "On 25 May 2026 Prime Minister Sifi Ghrieb chaired a government meeting that reviewed the draft National Artificial Intelligence Strategy. The government said it rests on three pillars, data, digital infrastructure and human skills, and that after adoption by the Council of Ministers it would be carried out through action plans.",
          level: "corroborated",
          sources: dzReview,
        },
        {
          topic: "Compute & infrastructure", date: "2025-07-29",
          text: "In July 2025 the National School of Artificial Intelligence (ENSIA) opened a data centre for AI applications at the Sidi Abdellah technology hub near Algiers, visited by Higher Education Minister Kamel Baddari. It gives students and researchers high-performance computing to train AI models, with NVIDIA H100, L40S and A40 graphics processors.",
          level: "corroborated",
          sources: [
            S("AllAfrica (APS) - ENSIA: Baddari visite un centre de données spécialisé dans les applications de l'intelligence artificielle (29 Jul 2025) (Internet Archive copy)", "https://web.archive.org/web/20250730133854/https://fr.allafrica.com/stories/202507300361.html"),
            S("Middle East AI News - Algeria inaugurates national AI school data centre (30 Jul 2025)", "https://www.middleeastainews.com/p/algeria--national-ai-school-data-centre"),
          ],
          note: "The processor models are from Middle East AI News; APS describes 'ultra-high-performance graphics computers'. No capacity figure was given.",
        },
        {
          topic: "Strategy & readiness", date: "2024-12-07",
          text: "On 7 December 2024, at the third African Startup Conference in Algiers, Merouane Debbah, president of the Scientific Council for AI, presented the first version of Algeria's national AI strategy, drawn up under the higher education ministry. Its priorities include AI research, skills, support for start-ups and data centres, and priority sectors such as security, agriculture, industry and health.",
          level: "corroborated",
          sources: [
            S("Algerie360 - L'Algérie dévoile sa première stratégie nationale en IA (9 Dec 2024)", "https://www.algerie360.com/lalgerie-devoile-sa-premiere-strategie-nationale-en-ia/"),
            S("Agence Ecofin - Algeria unveils AI strategy to boost digital transformation (10 Dec 2024)", "http://www.ecofinagency.com/public-management/1012-46241-algeria-unveils-ai-strategy-to-boost-digital-transformation"),
          ],
          note: "Ecofin says the strategy has six areas, Algerie360 lists four pillars.",
        },
      ],
      news: [
        {
          date: "2026-11-09", title: "Algeria and China study an AI data centre at the national AI school",
          summary: "The higher education minister discussed equipment, infrastructure and a timetable with a Chinese delegation; the project was still under study.",
          level: "corroborated",
          sources: dzChina,
        },
        {
          date: "2026-08-05", title: "Implementation of the national AI strategy begins",
          summary: "A first interministerial coordination meeting set priorities including sovereign AI models, national computing centres and a National AI Research Centre.",
          level: "corroborated",
          sources: dzImpl,
        },
        {
          date: "2026-05-25", title: "Government reviews the draft national AI strategy",
          summary: "The strategy rests on data, digital infrastructure and skills, and goes to the Council of Ministers for adoption before action plans follow.",
          level: "corroborated",
          sources: dzReview,
        },
      ],
    },

    // ------------------------------------------------------------------ IRAQ
    {
      id: "iq", name: "Iraq", flag: "🇮🇶", region: "Middle East", group: "Middle East", geo: [44.37, 33.31], isoN: "368",
      stance: "Strategy on paper: a national AI strategy overseen from the prime minister's office but not yet fully in force, with AI pushed through universities",
      summary:
        "Iraq's first National Strategy for Artificial Intelligence was reviewed by a Supreme Committee for AI chaired by the prime minister in August 2024, but it has not been adopted: in October 2026 an updated draft was still being revised to meet planning ministry requirements. Most visible activity is in higher education: AI colleges and research centres, including a College of Artificial Intelligence at the University of Baghdad from 2025–26. No AI law is on record, and state data-centre deals with Nokia and Huawei so far concern general data storage rather than AI computing.",
      glance: { firstStrategy: "2024 (National Strategy for AI, not yet fully in force)", latestStrategy: "2024 (National Strategy for AI)", newestBody: "Supreme Committee for Artificial Intelligence", newestBodyDate: "2024-08" },
      stats: { population: { v: 47020774, year: 2025 }, gdpPerCapita: { v: 5410, year: 2025 }, internet: { v: 81.5, year: 2024 } },
      oxford: { rank: 128, scores: [35.0, 33.36, 24.88, 5.28, 34.98, 42.64] },
      msAdoption: { h1_2025: 10.3, h2_2025: 11.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2026-10-04",
          text: "In October 2026 the Ministry of Communications signed a memorandum of understanding with Huawei to build enterprise data centres across Iraq. No cost was disclosed. In September 2025 the state-owned General Company for Communications and Information Technology had contracted Nokia to build Iraq's first government data centres, at two Baghdad exchanges, to keep Iraqi data in the country.",
          level: "single",
          sources: [
            S("Enterprise AM - Huawei signs Iraq data center MoU (4 Oct 2026)", "https://enterpriseam.com/ai/2026/10/05/huawei-signs-iraq-data-center-mou-aiq-lands-india-camera-deal/"),
            S("Developing Telecoms - Iraq to build first data centres with Nokia to boost digital sovereignty (19 Sep 2025)", "https://developingtelecoms.com/telecom-technology/data-centres-networks/19088-iraq-to-build-first-data-centres-with-nokia-to-boost-digital-sovereignty.html"),
          ],
          note: "Each deal rests on one report. Neither report describes the data centres as AI computing facilities, so they are not coded as AI compute.",
        },
        {
          topic: "Skills & education", date: "2026-02-16",
          text: "In February 2026, at the fourth annual Iraqi Artificial Intelligence Forum, Acting Higher Education Minister Helo Al-Askari called AI a strategic option for higher education. Measures under the 2024 national AI strategy include a national university robotics and AI championship and dedicated AI colleges and research centres; the University of Baghdad opened Iraq's first College of Artificial Intelligence for the 2025–26 academic year.",
          level: "single",
          sources: [
            ...iqHigherEd,
            S("Shafaq News - Digital leap, analog floor: Iraq traverses the AI divide (20 Aug 2026)", "https://shafaq.com/en/Report/Digital-leap-analog-floor-Iraq-traverses-the-AI-divide"),
          ],
          note: "Both reports are from Shafaq News, so this is badged as one source.",
        },
        {
          topic: "Strategy & readiness", date: "2024-08-21",
          text: "In August 2024 Prime Minister Mohammed Shia al-Sudani chaired the first meeting of the Supreme Committee for Artificial Intelligence, which reviewed Iraq's first National Strategy for Artificial Intelligence. Its stated aims include diversifying the economy beyond oil, bringing AI into education and ministries' services, and steering young people away from criminal and extremist groups through training programmes and AI clubs.",
          level: "corroborated",
          sources: iqStrategy,
          note: "In May 2025 Shafaq News reported the strategy as still incomplete and not fully enacted. No AI law was found when checked on 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-10-04", title: "Communications ministry signs a data centre memorandum with Huawei",
          summary: "The memorandum covers enterprise data centres across Iraq; no cost was disclosed.",
          level: "single",
          sources: [S("Enterprise AM - Huawei signs Iraq data center MoU (4 Oct 2026)", "https://enterpriseam.com/ai/2026/10/05/huawei-signs-iraq-data-center-mou-aiq-lands-india-camera-deal/")],
        },
        {
          date: "2026-02-16", title: "Iraq pushes AI into universities",
          summary: "New AI colleges, research centres and a national university AI championship were presented as part of the 2024 national AI strategy.",
          level: "single",
          sources: iqHigherEd,
        },
      ],
    },

    // ------------------------------------------------------------------ ARGENTINA
    {
      id: "ar", name: "Argentina", flag: "🇦🇷", region: "South America", group: "Americas", geo: [-58.38, -34.6], isoN: "032",
      stance: "Investment and alignment with Washington: a joined US-led AI supply-chain coalition and an announced OpenAI data centre, with only voluntary AI rules",
      summary:
        "Argentina has no AI law; its only formal rules are voluntary recommendations for reliable AI issued for the public sector in 2023. In October 2025 the government announced Stargate Argentina, a planned data centre of up to 500 MW backed by OpenAI and estimated at up to US$25 billion, but a year later no construction had been recorded. In June 2026 Argentina joined the US-led Pax Silica coalition on AI supply chains, and in April 2026 it signed an AI cooperation agreement with Israel. In December 2026 the Senate passed, with changes, a bill of tax breaks for investments of US$1 billion or more in new industries such as AI data centres; the bill went back to the lower house. On 14 December 2026 Argentina and the United States signed a non-binding Technology Prosperity Deal memorandum that covers AI.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 45851378, year: 2025 }, gdpPerCapita: { v: 14898, year: 2025 }, internet: { v: 89.7, year: 2024 } },
      oxford: { rank: 56, scores: [73.0, 50.26, 84.69, 71.06, 32.09, 70.03] },
      msAdoption: { h1_2025: 17.8, h2_2025: 19.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-06-24",
          text: "In June 2026 Argentina joined Pax Silica, the US-led coalition on AI supply chains: Ambassador Alejandro Oxenford signed the Joint Statement on AI Opportunity Partnership at the Pax Silica summit in Washington, one of 35 countries to do so. Foreign Minister Pablo Quirno announced the move on 24 June. Signatories commit to cooperate on energy infrastructure, critical minerals, trusted semiconductors, data centres and AI models.",
          level: "verified",
          sources: arPax,
          note: "Exact signing date not given; Chequeado's report of 25 June says it took place the day before.",
        },
        {
          topic: "International", date: "2026-04",
          text: "Argentina and Israel signed an AI cooperation agreement in April 2026, covering joint model development, applications in productive and civil sectors, talent training and international governance, according to Israel's ambassador speaking at the government's second AI Week.",
          level: "single",
          sources: [
            S("Argentina.gob.ar - 'Invertir en IA es invertir en inteligencia humana', reflexionó la Secretaria Baravalle durante el cierre de la 2da Semana de la IA (27 Nov 2026)", "https://www.argentina.gob.ar/noticias/invertir-en-ia-es-invertir-en-inteligencia-humana-reflexiono-la-secretaria-baravalle"),
          ],
          note: "Reported second-hand on the government's news page; the agreement text and exact date were not found.",
        },
        {
          topic: "Compute & infrastructure", date: "2025-10-10",
          text: "On 10 October 2025 the government announced Stargate Argentina: Sur Energy and OpenAI plan a data centre in Patagonia of up to 500 MW, run on renewable energy and estimated at US$20–25 billion, with OpenAI as a possible buyer of its capacity. The project was to seek the RIGI large-investment incentive regime. A year later Chequeado found no construction under way and no RIGI application filed.",
          level: "corroborated",
          sources: arStargate,
        },
        {
          topic: "Regulation", date: "2023-06-01",
          text: "Provision 2/2023 of the Undersecretariat of Information Technologies, published on 2 June 2023, approved 'Recommendations for Reliable Artificial Intelligence' for public-sector AI projects, citing UNESCO's Recommendation on the Ethics of AI. They are guidance, not binding rules.",
          level: "single",
          sources: [
            S("Boletín Oficial - Disposición 2/2023, Subsecretaría de Tecnologías de la Información (2 Jun 2023)", "https://www.boletinoficial.gob.ar/detalleAviso/primera/287679/20230602"),
          ],
          note: "No AI law had been passed when checked on 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-06-24", title: "Argentina joins the US-led Pax Silica coalition",
          summary: "Argentina signed the Joint Statement on AI Opportunity Partnership in Washington, linking the move to its critical-minerals ties with the United States.",
          level: "verified",
          sources: arPax,
        },
        {
          date: "2025-10-10", title: "Stargate Argentina data centre announced",
          summary: "Sur Energy and OpenAI plan a 500 MW data centre in Patagonia estimated at up to US$25 billion; a year on, no construction had begun.",
          level: "corroborated",
          sources: arStargate,
        },
      ],
    },

    // ------------------------------------------------------------------ AFGHANISTAN
    {
      id: "af", name: "Afghanistan", flag: "🇦🇫", region: "South Asia", group: "Asia-Pacific", geo: [69.17, 34.53], isoN: "004",
      stance: "No AI policy on record: the Taliban administration speaks of AI in general terms, with no strategy, law or body",
      summary:
        "Afghanistan, run since 2021 by the Taliban administration, has no national AI strategy, law or body on record. Its communications ministry has spoken in general terms of AI's value, said its use is expanding under unpublished 'defined frameworks', and called at a 2024 conference in China for AI not to be used as a tool of pressure. In November 2026 the Taliban intelligence chief warned a regional security meeting that ISIS-K could use AI to learn to make weapons.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 43844111, year: 2025 }, gdpPerCapita: { v: 417, year: 2024 }, internet: { v: 16.1, year: 2024 } },
      oxford: { rank: 188, scores: [0.0, 19.27, 11.25, 26.8, 11.76, 22.56] },
      msAdoption: { h1_2025: 5.1, h2_2025: 5.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-11-06",
          text: "At the first Shanghai Plus expert meeting on security, in Samarkand, Uzbekistan, on 5–6 November 2026, Taliban intelligence chief Abdul Haq Wasiq warned that ISIS-K could use AI to learn how to make toxic substances and lethal weapons.",
          level: "single",
          sources: afWarning,
        },
        {
          topic: "Public sector", date: "2026-02-17",
          text: "In February 2026 the communications ministry's spokesperson, Eniyatullah Alkhozi, said AI use in Afghanistan was expanding gradually 'under supervision and within defined frameworks', citing limited digital infrastructure and a shortage of specialists. The frameworks have not been made public.",
          level: "single",
          sources: afMinistry,
        },
        {
          topic: "International", date: "2025-05-09",
          text: "In May 2025 acting Communications Minister Najibullah Hayat Haqqani met the head of China's MCC, which holds the Mes Aynak copper mine contract, to discuss telecoms and AI cooperation; MCC said Afghan staff were being trained in AI in China.",
          level: "single",
          sources: [
            S("Pajhwok Afghan News - Afghan, Chinese officials discuss telecom, AI cooperation (9 May 2025)", "https://pajhwok.com/2025/05/09/afghan-chinese-officials-discuss-telecom-ai-cooperation/"),
          ],
          note: "A meeting with a company, not a government agreement.",
        },
        {
          topic: "International", date: "2024-11",
          text: "At the World Internet Conference in China in November 2024, Communications Minister Najibullah Hayat Haqqani called for international cooperation so that developing countries can benefit from the internet and AI, and said AI and technology should be kept apart from politics and not used as a tool of pressure and threats.",
          level: "single",
          sources: [
            S("Ministry of Communications and Information Technology (Afghanistan) - Minister's speech at the International Internet Conference in China (PDF, Nov 2024)", "https://mcit.gov.af/sites/default/files/2024-11/%D8%AF%20%D9%85%D8%AE%D8%A7%D8%A8%D8%B1%D8%A7%D8%AA%D9%88%20%D8%A7%D9%88%20%D9%85%D8%B9%D9%84%D9%88%D9%85%D8%A7%D8%AA%D9%8A%20%D9%BC%DA%A9%D9%86%D8%A7%D9%84%D9%88%D8%AC%DB%8D%20%D9%88%D8%B2%D8%A7%D8%B1%D8%AA%20%D9%88%D8%B2%DB%8C%D8%B1%20%DA%86%DB%8C%D9%86%20%D9%87%DB%90%D9%88%D8%A7%D8%AF%20%D8%A7%D9%86%DA%AF%D9%84%DB%8C%D8%B4_0.pdf"),
          ],
          note: "The ministry's document gives no date; the month is from its upload folder, matching the conference held in Wuzhen in November 2024.",
        },
      ],
      news: [
        {
          date: "2026-11-06", title: "Taliban intelligence chief warns of ISIS-K use of AI",
          summary: "At a regional security meeting in Samarkand, Abdul Haq Wasiq said the group could use AI to learn to make toxic substances and weapons.",
          level: "single",
          sources: afWarning,
        },
        {
          date: "2026-02-17", title: "Ministry says AI use is expanding 'within defined frameworks'",
          summary: "The communications ministry cited limited infrastructure and few specialists; experts asked for the frameworks to be published.",
          level: "single",
          sources: afMinistry,
        },
      ],
    },
  );

  // ---- Spain: source the 2020 strategy named in its glance
  const es = nation("es");
  if (es) es.facts.push({
    topic: "Strategy & readiness", date: "2020-12-02",
    text: "On 2 December 2020 Prime Minister Pedro Sánchez presented Spain's National Artificial Intelligence Strategy (ENIA), with €600 million of public investment for 2021–2023 and six axes: research, skills and talent, data and infrastructure, AI in the economy, AI in public administration, and an ethical and regulatory framework. Its measures included a national Data Office and a Charter of Digital Rights.",
    level: "corroborated",
    sources: [
      S("La Moncloa - Pedro Sánchez presenta la Estrategia Nacional de Inteligencia Artificial (ENIA) (2 Dec 2020)", "https://www.lamoncloa.gob.es/presidente/actividades/Paginas/2020/021220-sanchezenia.aspx"),
      S("El Derecho - Se presenta la Estrategia Nacional de Inteligencia Artificial con una inversión pública de 600 millones en el periodo 2021-2023 (2 Dec 2020)", "https://elderecho.com/se-presenta-la-estrategia-nacional-de-inteligencia-artificial-con-una-inversion-publica-de-600-millones-en-el-periodo-2021-2023"),
    ],
  });

  // ---- coded governance model
  Object.assign(A.model.codes, {
    dz: { posture: ["adopt", "On 25 May 2026 Prime Minister Sifi", "In August 2026 Higher Education Mi"], route: ["regional", "#au"], compute: ["own", "In July 2025 the National School of"], bloc: ["none"] }, // Algeria
    iq: { posture: ["adopt", "In August 2024 Prime Minister Moham"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Iraq
    ar: { posture: ["adopt", "On 10 October 2025 the government a", "Provision 2/2023 of the Undersecret"], route: ["none"], compute: ["none"], bloc: ["us", "In June 2026 Argentina joined Pax S"] }, // Argentina
    af: { posture: ["absent", "In February 2026 the communications"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Afghanistan
  });

  // ---- key documents (official files)
  Object.assign(A.docs, {
    ar: [
      { t: "Disposición 2/2023: Recomendaciones para una Inteligencia Artificial Fiable", kind: "Guidance", year: "2023", by: "Undersecretariat of Information Technologies", u: "https://www.boletinoficial.gob.ar/detalleAviso/primera/287679/20230602", note: "Published in the Boletín Oficial as a web page; the recommendations are in its annex. In Spanish." },
    ],
  });

  // ---- news pictures (each page's own og:image; site logos left out)
  Object.assign(A.images, {
    "https://www.wearetech.africa/fr/fils/actualites/gestion-publique/algerie-un-projet-de-centre-de-donnees-dedie-a-l-ia-a-l-etude-avec-la-chine": "https://www.wearetech.africa/media/k2/items/cache/2e44fe8dbe12084f2f549e0b2b9266e7_M.jpg",
    "https://news.radioalgerie.dz/en/node/86938": "https://news.radioalgerie.dz/sites/default/data/2026-05/ijtamaaa3_ffff.jpg",
    "https://www.dzair-tube.dz/en/kamel-baddari-launches-implementation-of-algerias-national-artificial-intelligence-strategy/": "https://www.dzair-tube.dz/wp-content/uploads/2026/08/1536x1025-1.jpeg",
    "https://buenosairesherald.com/?p=1084565": "https://buenosairesherald.com/wp-content/uploads/2026/06/pax-silica-1.jpg",
    "https://chequeado.com/el-explicador/argentina-se-sumo-a-pax-silica-una-coalicion-creada-por-estados-unidos-para-el-desarrollo-de-ia-que-es-y-que-implica-para-nuestro-pais/": "https://chequeado.com/wp-content/uploads/2026/06/edits-5-450x253.webp",
    "https://www.bloomberglinea.com/latinoamerica/argentina/argentina-profundiza-vinculos-con-estados-unidos-que-es-pax-silica-la-nueva-alianza-con-foco-en-ia/": "https://www.bloomberglinea.com/resizer/v2/4FE5N56B4CDRLDTMNXEVKKJLTY.jpg?auth=4c1b3fa0c116e34d3467ed46e80b2fa0ce12a87aee2946452419474476075d9a&width=1200&height=630&quality=80&smart=true",
    "https://www.lanacion.com.ar/economia/de-cuanto-es-la-inversion-que-anunciaron-sur-energy-y-openai-para-el-desarrollo-de-un-centro-de-nid10102025/": "https://www.lanacion.com.ar/resizer/v2/ejecutivos-de-ambas-companias-le-presentaron-el-7Z7HB7W32FCJXMBO53VEPHFSGY.jpeg?auth=26ed3af9ebc6a4952751a3e9ed7af4e9438cd9cf9dcf628def7cdf7ff3060299&width=1200&height=800&quality=70&smart=true",
    "https://chequeado.com/nota/stargate-argentina-a-un-ano-del-anuncio-no-hay-avances-en-la-construccion-del-data-center-de-us-25-000-millones-para-openai": "https://chequeado.com/wp-content/uploads/2025/10/urna-4-450x253.webp",
    "https://shafaq.com/en/Middle-East/Iraq-fast-tracks-AI-in-higher-education": "https://media.shafaq.com/media/arcella/1771234793112.webp",
    "https://enterpriseam.com/ai/2026/10/05/huawei-signs-iraq-data-center-mou-aiq-lands-india-camera-deal/": "https://i0.wp.com/ent.news/2026/10/131.jpg?fit=%2C&ssl=1",
    "https://atlaspress.news/en/?p=7088": "https://atlaspress.news/en/wp-content/uploads/2026/02/vlcsnap-2026-02-17-02h26m30s610.png",
    "https://www.afintl.com/en/202611077276": "https://i.afintl.com/images/rdk9umy0/production/3275e477411ceb1cb7f5b5a87a7d74b8f473cf84-800x580.jpg?rect=0,80,800,420&w=1200&h=630&q=66&fit=max&auto=format",
  });
})();
