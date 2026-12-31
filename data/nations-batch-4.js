// Archipelago dataset: larger countries inside the scope, batch 4 (added 29 Nov 2026, largest first).
// Ukraine, Morocco, Uzbekistan, Saudi Arabia, Poland, Malaysia, Mozambique and Ghana. Angola was researched but left
// out: no official or news source on its AI policy could be found and read when checked on 29 Nov 2026.
// Same verification rules as the other data files (see METHODOLOGY.md): every source was fetched and its dates,
// names and figures checked by hand. Polish, Ukrainian, Russian, French, Malay and Portuguese sources were read in
// the original. Readiness ranks and pillar scores are from the Oxford Insights 2025 table (validated January 2026
// report, pp. 59-68), AI usage from the appendix of Microsoft's H2 2025 AI Diffusion report, and population, GDP per
// capita and internet use from the World Bank API.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  // ---- shared source lists
  const plAct = [
    S("Dziennik Ustaw - Ustawa z dnia 3 lipca 2026 r. o systemach sztucznej inteligencji, Dz.U. 2026 poz. 1003 (27 Jul 2026, PDF)", "https://dziennikustaw.gov.pl/D2026000100301.pdf"),
    S("Prawo.pl (PAP) - Prezydent podpisał ustawę wdrażającą AI Act (24 Jul 2026)", "https://www.prawo.pl/biznes/prezydent-podpisal-ustawe-o-systemach-ai,1541891.html"),
    S("PurePC - Polska ma wreszcie organ nadzoru nad AI. Prezydent Nawrocki podpisał ustawę (25 Jul 2026)", "https://www.purepc.pl/prezydent-nawrocki-podpisal-ustawe-o-systemach-ai-krib-si-listopad-2026"),
    S("Ministry of Digital Affairs - Projekt ustawy o systemach sztucznej inteligencji przyjęty przez Radę Ministrów (31 Mar 2026)", "https://www.gov.pl/web/cyfryzacja/koniec-ery-nieuchwytnych-algorytmow--projekt-ustawy-o-systemach-sztucznej-inteligencji-przyjety-przez-rade-ministrow"),
  ];
  const plKribsi = [
    S("KRiBSI (gov.pl) - Informacje bieżące: Pierwsze posiedzenie Komisji (read 29 Nov 2026)", "https://www.gov.pl/web/kribsi/aktualnosci"),
    S("Prawo.pl - Pamela Krzypkowska przewodniczącą KRiBSI (24 Sep 2026)", "https://www.prawo.pl/biznes/pamela-krzypkowska-przewodniczaca-kribsi,1553478.html"),
    S("TVP Info - Sejm powołał Pamelę Krzypkowską na szefową Komisji Rozwoju i Bezpieczeństwa AI (18 Sep 2026)", "https://www.tvp.info/95454369/sejm-powolal-pamele-krzypkowska-na-szefowa-komisji-rozwoju-i-bezpieczenstwa-ai"),
  ];
  const myLaunch = [
    S("AI Malaysia - Siaran media: AI Malaysia, pemacu utama menuju Negara AI 2030 (28 Jul 2026, PDF)", "https://strapi.naio.okie.my/uploads/28072026_SIARAN_MEDIA_AI_MALAYSIA_PEMACU_UTAMA_MENUJU_NEGARA_AI_2030_a6f8fbbbf3.pdf"),
    S("Bernama - AI Malaysia pemangkin realisasi aspirasi Negara AI 2030 (28 Jul 2026)", "https://www.bernama.com/bm/am/news.php?id=2587121"),
  ];
  const uzLaw = [
    S("Lex.uz (national legislation database) - Law No. ZRU-1115 of 21 January 2026 on amendments in connection with regulating relations arising from the use of AI", "https://lex.uz/ru/docs/8008401"),
    S("Gazeta.uz - Штраф за незаконную обработку персональных данных при помощи ИИ составит до 41,2 млн сумов (22 Jan 2026)", "https://www.gazeta.uz/ru/2026/01/22/artificial-intelligence/"),
  ];
  const uzFive = [
    S("President of Uzbekistan - Стартовал проект «Пять миллионов лидеров искусственного интеллекта» (28 Nov 2025)", "https://president.uz/ru/lists/view/8719"),
    S("Gazeta.uz - Uzbekistan launches Five Million Artificial Intelligence Leaders project (2 Dec 2025)", "https://www.gazeta.uz/en/2025/12/02/five-million/"),
  ];
  const maMinistry = [
    S("Le Matin - Qui est Ahmed Rahhou, ministre de l'Intelligence artificielle, de la Transformation numérique et de la Réforme de l'administration ? (16 Oct 2026)", "https://lematin.ma/nation/qui-est-ahmed-rahhou-ministre-de-lintelligence-artificielle/370804"),
    S("Hespress English - Morocco joins countries giving artificial intelligence a ministerial portfolio (17 Oct 2026)", "https://en.hespress.com/147528-morocco-joins-countries-giving-artificial-intelligence-a-ministerial-portfolio.html"),
  ];
  const maPlan = [
    S("Le Matin (MAP) - Rahhou détaille les grands chantiers de l'intelligence artificielle au Maroc (17 Nov 2026)", "https://lematin.ma/nation/rahhou-expose-les-grands-chantiers-de-lintelligence-artificielle-au-maroc/376083"),
    S("LesEco.ma - Stratégie numérique: Rahhou dessine les prochaines étapes de l'offensive sur l'IA (18 Nov 2026)", "https://leseco.ma/business/strategie-numerique-rahhou-dessine-les-prochaines-etapes-de-loffensive-sur-lia.html"),
  ];
  const ghStrategy = [
    S("Ministry of Communication, Digital Technology and Innovations - Ghana launches National AI Strategy (24 Apr 2026) (Internet Archive copy)", "https://web.archive.org/web/20260516144242/https://moc.gov.gh/2026/04/24/ghana-launches-national-ai-strategy-to-drive-digital-transformation-and-economic-growth/"),
    S("MyJoyOnline (opinion, Kwami Ahiabenu) - Ghana's new AI strategy: bold vision, effective implementation holds the key (26 Apr 2026)", "https://www.myjoyonline.com/ghanas-new-ai-strategy-bold-vision-effective-implementation-holds-the-key/"),
  ];

  A.nations.push(
    // ------------------------------------------------------------------ UKRAINE
    {
      id: "ua", name: "Ukraine", flag: "🇺🇦", region: "Eastern Europe", group: "Europe", geo: [30.52, 50.45], isoN: "804",
      stance: "AI as a wartime state project: a draft strategy to 2030, a national language model and AI factory, and an AI law to follow EU rules",
      summary:
        "Ukraine's Ministry of Digital Transformation runs its AI policy. It chose a 'bottom-up' approach: a roadmap, a white paper and a regulatory sandbox first, and in June 2026 it said a working group would draft a dedicated AI law during the year to bring Ukrainian rules in line with the EU's. A draft Strategy for AI development to 2030 was put out for comment in March 2026 and, revised, in June; its adoption is not confirmed. The state is building an AI factory with NVIDIA and a national language model with Kyivstar.",
      glance: { firstStrategy: "—", latestStrategy: "2026 (draft Strategy for AI development to 2030)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 38980376, year: 2025 }, gdpPerCapita: { v: 5866, year: 2025 }, internet: { v: 82.5, year: 2024 } },
      oxford: { rank: 41, scores: [73.5, 52.4, 83.0, 80.24, 40.34, 58.21] },
      msAdoption: { h1_2025: 9.1, h2_2025: 9.0, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-06-15",
          text: "On 15 June 2026 the Ministry of Digital Transformation said a joint working group would draft a dedicated law on artificial intelligence during 2026, to bring Ukraine's rules in line with the EU's. Until then it has followed a 'bottom-up' approach: a roadmap and a white paper on AI regulation to prepare companies for the EU AI Act, 11 sets of recommendations for using AI in key sectors, and a regulatory sandbox that received 90 applications in its first year.",
          level: "single",
          sources: [
            S("Ministry of Digital Transformation - Від саморегуляції до європейських правил: готуємо профільний закон про штучний інтелект (15 Jun 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/vid-samorehuliatsiyi-do-yevropeyskykh-pravyl-hotuyemo-profilnyy-zakon-pro-shtuchnyy-intelekt-v-ukrayini"),
          ],
          note: "No draft law had been published when this was checked on 29 Nov 2026.",
        },
        {
          topic: "International", date: "2026-06-15",
          text: "According to the Ministry of Digital Transformation, Ukraine has signed the Bletchley Declaration on AI safety and the Council of Europe Framework Convention on Artificial Intelligence, and has run workshops on HUDERIA, the Council of Europe's method for assessing the impact of AI systems on human rights.",
          level: "single",
          sources: [
            S("Ministry of Digital Transformation - Від саморегуляції до європейських правил: готуємо профільний закон про штучний інтелект (15 Jun 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/vid-samorehuliatsiyi-do-yevropeyskykh-pravyl-hotuyemo-profilnyy-zakon-pro-shtuchnyy-intelekt-v-ukrayini"),
          ],
          note: "The signature date could not be checked: the Council of Europe's treaty office blocked automated access on 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2026-06",
          text: "The Ministry of Digital Transformation says the state is deploying an AI Factory together with NVIDIA and, with the operator Kyivstar, building a national large language model, Siaivo, meant to understand Ukrainian context and run on servers in Ukraine. The ministry had planned a first beta release of the model for spring 2026.",
          level: "single",
          sources: [
            S("Ministry of Digital Transformation - Від саморегуляції до європейських правил: готуємо профільний закон про штучний інтелект (15 Jun 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/vid-samorehuliatsiyi-do-yevropeyskykh-pravyl-hotuyemo-profilnyy-zakon-pro-shtuchnyy-intelekt-v-ukrayini"),
            S("Ministry of Digital Transformation - Будуємо фундамент для українського Gemini: коли запрацює національна LLM", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/buduyemo-fundament-dlia-ukrayinskoho-gemini-koly-zapratsiuye-natsionalna-llm"),
          ],
          note: "Both pages are the ministry's own; the size and cost of the AI Factory were not given.",
        },
        {
          topic: "Strategy & readiness", date: "2026-03-31",
          text: "On 31 March 2026 the Ministry of Digital Transformation published a draft Strategy for the development of AI to 2030 and asked for comments by 14 April. It aims to train 50,000 highly qualified AI specialists, quadruple the number of Ukrainian AI companies to 1,000, turn the Diia app into an AI agent for public services, prioritise battlefield data analysis and autonomous systems in defence, and build an AI Factory and a national language model.",
          level: "single",
          sources: [
            S("Ministry of Digital Transformation - Шлях розвитку ШІ до 2030 року: знайомтеся з проєктом Стратегії та давайте фідбек (31 Mar 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/shliakh-rozvytku-shi-do-2030-roku-znayomtesia-z-proyektom-stratehiyi-ta-davayte-fidbek"),
          ],
          note: "A revised draft went to consultation in June 2026, with some targets changed; whether the Cabinet has adopted it was not confirmed on 31 Dec 2026 (see the June 2026 fact). Ukraine's earlier Concept for the Development of AI (2020) is not listed because the government's legal pages could not be reached.",
        },
        {
          topic: "International", date: "2025-10-09",
          text: "At the Tallinn Digital Summit on 9 October 2025, Estonia and Ukraine signed a memorandum on joint digitalisation and cybersecurity projects, including a joint AI accelerator for testing AI in government institutions and an AI sandbox.",
          level: "verified",
          sources: [
            S("Ministry of Digital Transformation of Ukraine - Ukraine and Estonia to develop joint projects in digitalisation and cybersecurity (9 Oct 2025)", "https://digitalstate.gov.ua/news/govtech/ukraine-and-estonia-to-develop-joint-projects-in-digitalisation-and-cybersecurity"),
            S("Global Government Forum - Ukraine deepens cooperation with Estonia in digital governance and cybersecurity", "https://www.globalgovernmentforum.com/ukraine-deepens-cooperation-with-estonia-in-digital-governance-and-cybersecurity/"),
            S("UNN - Ukraine and Estonia unite efforts in digitalization and cybersecurity (9 Oct 2025)", "https://unn.ua/en/news/ukraine-and-estonia-unite-efforts-in-digitalization-and-cybersecurity-ministry-of-digital-transformation"),
          ],
        },
      ],
      news: [
        {
          date: "2026-06-15", title: "Ukraine to draft an AI law aligned with EU rules",
          summary: "The digital ministry said a joint working group will write a dedicated AI law during 2026, after a period of self-regulation, a white paper and a regulatory sandbox.",
          level: "single",
          sources: [
            S("Ministry of Digital Transformation - Від саморегуляції до європейських правил: готуємо профільний закон про штучний інтелект (15 Jun 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/vid-samorehuliatsiyi-do-yevropeyskykh-pravyl-hotuyemo-profilnyy-zakon-pro-shtuchnyy-intelekt-v-ukrayini"),
          ],
        },
        {
          date: "2026-03-31", title: "Draft AI strategy to 2030 opens for comment",
          summary: "The draft sets targets of 50,000 AI specialists and 1,000 AI companies, and puts AI agents, defence and a national language model at the centre.",
          level: "single",
          sources: [
            S("Ministry of Digital Transformation - Шлях розвитку ШІ до 2030 року: знайомтеся з проєктом Стратегії та давайте фідбек (31 Mar 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/shliakh-rozvytku-shi-do-2030-roku-znayomtesia-z-proyektom-stratehiyi-ta-davayte-fidbek"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ MOROCCO
    {
      id: "ma", name: "Morocco", flag: "🇲🇦", region: "North Africa", group: "Africa", geo: [-6.84, 34.02], isoN: "504",
      stance: "A minister for AI and a national roadmap: 'AI Made in Morocco', with rules still to come",
      summary:
        "Morocco launched a national AI roadmap, 'AI Made in Morocco', in January 2026 as part of its Digital Morocco 2030 strategy, with targets for growth, training and jobs and a network of Al-Jazari research institutes. In October 2026 the new government gave AI its own ministerial portfolio under Ahmed Rahhou. Morocco has no AI law. A draft digital framework law, Digital X.0, which covers data governance and AI use, was still with the government's General Secretariat in September 2026, and in December the minister told parliament the government plans to submit an AI bill in 2027.",
      glance: { firstStrategy: "2026 (AI Made in Morocco roadmap)", latestStrategy: "2026 (AI Made in Morocco roadmap)", newestBody: "Ministry of Artificial Intelligence, Digital Transformation and Administrative Reform", newestBodyDate: "2026-10-16" },
      stats: { population: { v: 38430770, year: 2025 }, gdpPerCapita: { v: 4672, year: 2025 }, internet: { v: 91.2, year: 2024 } },
      oxford: { rank: 86, scores: [23.0, 48.12, 78.75, 34.9, 30.81, 39.78] },
      msAdoption: { h1_2025: 10.5, h2_2025: 10.9, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-11-16",
          text: "On 16 November 2026 Ahmed Rahhou, minister of artificial intelligence, digital transition and administrative reform, set out the government's AI priorities in the House of Representatives: anticipating changes to jobs, AI assistants for businesses and the administration, the network of Jazari institutes, national capacity in data, language models, cloud and computing power, and a start-up financing mechanism meant to raise 2.5 billion dirhams.",
          level: "corroborated",
          sources: maPlan,
        },
        {
          topic: "Institutions", date: "2026-10-16",
          text: "Ahmed Rahhou joined Prime Minister Fatima Ezzahra El Mansouri's government on 16 October 2026 as head of a ministry whose name now begins with artificial intelligence, the first time Morocco has given AI a ministerial portfolio. He previously chaired the Competition Council and led CIH Bank.",
          level: "corroborated",
          sources: maMinistry,
          note: "Outlets render the full title slightly differently ('Transformation numérique' or 'Transition numérique').",
        },
        {
          topic: "Strategy & readiness", date: "2026-01-12",
          text: "On 12 January 2026 the Ministry of Digital Transition and Administrative Reform launched 'AI Made in Morocco', a national AI roadmap within the Digital Morocco 2030 strategy (launched in 2024). It targets up to $10 billion of added GDP by 2030, 200,000 graduates trained in AI skills and 50,000 AI-related jobs, and announced JAZARI ROOT, the hub of a network of Al-Jazari institutes. A cooperation agreement was signed with the French company Mistral AI for a research laboratory.",
          level: "corroborated",
          sources: [
            S("Hespress English - Morocco unveils national AI roadmap aiming to add $10 billion to GDP by 2030 (12 Jan 2026)", "https://en.hespress.com/129285-morocco-unveils-national-ai-roadmap-aiming-to-add-10-billion-to-gdp-by-2030.html"),
            maPlan[1],
          ],
          note: "The targets and the Mistral AI agreement are reported by Hespress (citing Reuters for the GDP figure); LesEco confirms the roadmap and its place alongside Digital Morocco 2030.",
        },
        {
          topic: "Regulation", date: "2026-01-12",
          text: "Morocco has no AI law. At the launch of the national roadmap in January 2026 the government said it was preparing legislation to regulate AI technologies and ensure their ethical use. In November 2026 the AI minister said the ministry would draw up standards, practical guides and technical solutions to govern AI use in the administration.",
          level: "single",
          sources: [
            S("Hespress English - Morocco unveils national AI roadmap aiming to add $10 billion to GDP by 2030 (12 Jan 2026)", "https://en.hespress.com/129285-morocco-unveils-national-ai-roadmap-aiming-to-add-10-billion-to-gdp-by-2030.html"),
            maPlan[1],
          ],
          note: "Each part rests on one outlet. No draft AI law had been published when checked on 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-11-16", title: "AI minister sets out Morocco's next steps in parliament",
          summary: "Ahmed Rahhou told MPs that Morocco wants to build AI, not only use it, and listed AI assistants for the administration, the Jazari institutes and a 2.5-billion-dirham start-up fund.",
          level: "corroborated",
          sources: maPlan,
        },
        {
          date: "2026-10-16", title: "Morocco gives AI its own ministry",
          summary: "Former Competition Council chair Ahmed Rahhou leads the renamed Ministry of Artificial Intelligence, Digital Transformation and Administrative Reform in the new government.",
          level: "corroborated",
          sources: maMinistry,
        },
        {
          date: "2026-01-12", title: "'AI Made in Morocco' roadmap launched",
          summary: "The roadmap targets $10 billion of added GDP, 200,000 AI-trained graduates and 50,000 AI jobs by 2030.",
          level: "single",
          sources: [
            S("Hespress English - Morocco unveils national AI roadmap aiming to add $10 billion to GDP by 2030 (12 Jan 2026)", "https://en.hespress.com/129285-morocco-unveils-national-ai-roadmap-aiming-to-add-10-billion-to-gdp-by-2030.html"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ UZBEKISTAN
    {
      id: "uz", name: "Uzbekistan", flag: "🇺🇿", region: "Central Asia", group: "Asia-Pacific", geo: [69.24, 41.3], isoN: "860",
      stance: "A presidential AI strategy to 2030, a first AI law and a national Uzbek-language corpus",
      summary:
        "Uzbekistan's AI policy is set by presidential decree: a Strategy for the development of AI technologies to 2030, approved in October 2024, targets $1.5 billion of AI software and services and a national language model. In January 2026 the president signed a law that defines AI in legislation, bars relying solely on AI for legally significant decisions and fines unlawful processing of personal data with AI. With the UAE it runs a programme to train five million people in AI by 2030, and a December 2026 resolution puts AI lessons into schools from 2027/2028.",
      glance: { firstStrategy: "2024 (Strategy for AI development to 2030)", latestStrategy: "2024 (Strategy for AI development to 2030)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 37053428, year: 2025 }, gdpPerCapita: { v: 3968, year: 2025 }, internet: { v: 89.5, year: 2024 } },
      oxford: { rank: 62, scores: [80.5, 47.05, 79.13, 64.42, 43.83, 38.04] },
      msAdoption: { h1_2025: 5.7, h2_2025: 6.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Research & models", date: "2026-11-24",
          text: "On 24 November 2026 the minister of digital technologies, Sherzod Shermatov, told the Legislative Chamber that Uzbekistan had compiled a 20-billion-token national corpus of the Uzbek language and given it free of charge to Anthropic, Alibaba, Meta and OpenAI. The ministry published the corpus on Hugging Face; version 1.4 holds 5.6 million documents and about 6 billion words.",
          level: "single",
          sources: [
            S("Gazeta.uz - Uzbekistan provides Uzbek language corpus to OpenAI, Anthropic, Meta and other companies for AI training (26 Nov 2026)", "https://www.gazeta.uz/en/2026/11/26/uzbek-language-corpus/"),
          ],
        },
        {
          topic: "Regulation", date: "2026-01-21",
          text: "On 21 January 2026 President Shavkat Mirziyoyev signed Law No. ZRU-1115, which amends the law on informatisation and the Code of Administrative Responsibility to regulate the use of AI. It defines AI, sets duties for an authorised state body, says AI-based information resources must not harm people's life, health, freedom, honour or dignity, bars legally significant decisions from resting solely on AI, and fines unlawful processing of personal data with AI by 50 to 100 base units.",
          level: "corroborated",
          sources: uzLaw,
          note: "The Legislative Chamber passed the bill in first reading on 15 April 2025 (Gazeta.uz, 18 April 2025).",
        },
        {
          topic: "Skills & education", date: "2025-11-28",
          text: "On 28 November 2025, at an international AI forum in Tashkent, President Mirziyoyev and the UAE launched the Five Million AI Leaders project, a sequel to the One Million Uzbek Coders programme run with the UAE since 2019. By 2030 it aims to train 4.75 million school and university students, 150,000 teachers and 100,000 civil servants.",
          level: "corroborated",
          sources: uzFive,
          note: "The breakdown of the five million is from Gazeta.uz.",
        },
        {
          topic: "Compute & infrastructure", date: "2025-11-10",
          text: "In November 2025 the Ministry of Digital Technologies said it planned, by 2026, to prepare two AI computing clusters with a combined capacity of up to 1 MW: one for education and research, the other for AI projects in digital government, health and industry. In August 2025 a ministry official said a small GPU cluster had been brought in for health projects and a larger one was due in 2026.",
          level: "single",
          sources: [
            S("Gazeta.uz - Узбекистан создаст Центр передового опыта и кластеры искусственного интеллекта при участии Nvidia (10 Nov 2025)", "https://www.gazeta.uz/ru/2025/11/10/nvidia/"),
            S("Gazeta.uz - Узбекистан создаёт национальную языковую модель искусственного интеллекта (5 Aug 2025)", "https://www.gazeta.uz/ru/2025/08/05/artificial-intelligence/"),
          ],
          note: "Both reports are from one outlet, quoting the ministry.",
        },
        {
          topic: "Public sector", date: "2025-10-21",
          text: "On 21 October 2025 President Mirziyoyev announced advisers on digitalisation and AI to the heads (hokims) of every city and district, made the deputy ministers responsible for digitalisation also responsible for AI in their sectors, and told all ministries and hokimiyats to set up units for AI.",
          level: "single",
          sources: [
            S("Gazeta.uz - В Узбекистане появятся советники хокимов по цифровизации и искусственному интеллекту (21 Oct 2025)", "https://www.gazeta.uz/ru/2025/10/21/ai-uzbekistan-supercomputer/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-10-14",
          text: "Presidential resolution PP-358 of 14 October 2024 approved the Strategy for the development of AI technologies to 2030. Its targets include $1.5 billion of AI-based software and services by 2030, AI research laboratories and high-performance computing servers, and it set the work on a national Uzbek language model in motion.",
          level: "corroborated",
          sources: [
            S("Lex.uz (national legislation database) - Resolution PP-358 of 14 October 2024 on approving the Strategy for the development of AI technologies to 2030", "https://lex.uz/ru/docs/7158606"),
            S("Gazeta.uz - Узбекистан создаёт национальную языковую модель искусственного интеллекта (5 Aug 2025)", "https://www.gazeta.uz/ru/2025/08/05/artificial-intelligence/"),
          ],
          note: "The resolution has been amended since, most recently by a decree of 24 July 2026.",
        },
      ],
      news: [
        {
          date: "2026-11-24", title: "Uzbek language corpus given to AI developers",
          summary: "The digital ministry handed a 20-billion-token Uzbek corpus to major AI developers free of charge and published it on Hugging Face.",
          level: "single",
          sources: [
            S("Gazeta.uz - Uzbekistan provides Uzbek language corpus to OpenAI, Anthropic, Meta and other companies for AI training (26 Nov 2026)", "https://www.gazeta.uz/en/2026/11/26/uzbek-language-corpus/"),
          ],
        },
        {
          date: "2026-10-08", title: "Mirziyoyev proposes shared computing for Central Asia",
          summary: "At a meeting of Central Asian leaders and Azerbaijan in Turkmenistan, the president proposed a regional computing infrastructure built on a network of national data centres.",
          level: "single",
          sources: [
            S("Gazeta.uz - Президент Узбекистана предложил создать общую вычислительную инфраструктуру в ЦА (8 Oct 2026)", "https://www.gazeta.uz/ru/2026/10/08/ai-infrastructure/"),
          ],
        },
        {
          date: "2026-01-21", title: "Uzbekistan signs its first AI law",
          summary: "The law defines AI, bars sole reliance on AI for legally significant decisions and fines unlawful AI processing of personal data.",
          level: "corroborated",
          sources: uzLaw,
        },
      ],
    },

    // ------------------------------------------------------------------ SAUDI ARABIA
    {
      id: "sa", name: "Saudi Arabia", flag: "🇸🇦", region: "Middle East / Gulf", group: "Middle East", geo: [46.72, 24.71], isoN: "682",
      stance: "State capital at scale: a data and AI authority under the prime minister, a PIF-owned AI champion and a US technology pact",
      summary:
        "Saudi Arabia's AI policy runs through the Saudi Data and AI Authority (SDAIA), set up in 2019 and linked to the prime minister, and the National Strategy for Data and AI approved in 2020. The state is investing through HUMAIN, the Public Investment Fund's AI company launched in May 2025, which plans gigawatts of data-centre capacity with NVIDIA chips. In November 2025 the kingdom signed an AI memorandum of understanding with the United States, and the Cabinet named 2026 the Year of Artificial Intelligence. SDAIA's ethics principles, a risk management framework of July 2026 and an 'AI First' policy for public bodies of December 2026 guide AI use; there is no AI law, and a draft Global AI Hub Law on hosting foreign data and AI services went to consultation in 2025.",
      glance: { firstStrategy: "2020 (National Strategy for Data & AI)", latestStrategy: "2020 (National Strategy for Data & AI)", newestBody: "Saudi Data & AI Authority (SDAIA)", newestBodyDate: "2019-08-30" },
      stats: { population: { v: 36973555, year: 2025 }, gdpPerCapita: { v: 34537, year: 2025 }, internet: { v: 100.0, year: 2024 } },
      oxford: { rank: 15, scores: [92.0, 62.93, 93.21, 88.62, 54.48, 57.39] },
      msAdoption: { h1_2025: 23.7, h2_2025: 26.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2025-11-18",
          text: "On 18 November 2025, during Crown Prince Mohammed bin Salman's visit to Washington, the United States and Saudi Arabia signed an AI Memorandum of Understanding. The White House said it gives the kingdom access to leading American AI systems while protecting US technology from foreign influence.",
          level: "single",
          sources: [
            S("The White House - Fact Sheet: President Donald J. Trump solidifies economic and defense partnership with the Kingdom of Saudi Arabia (18 Nov 2025)", "https://www.whitehouse.gov/fact-sheets/2025/11/fact-sheet-president-donald-j-trump-solidifies-economic-and-defense-partnership-with-the-kingdom-of-saudi-arabia/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-05-12",
          text: "HUMAIN, an AI company owned by the Public Investment Fund, was launched by Crown Prince Mohammed bin Salman on 12 May 2025. The next day NVIDIA announced that HUMAIN would build AI factories in the kingdom with up to 500 megawatts of capacity over five years, starting with 18,000 GB300 chips. In November 2026 Aramco completed the purchase of a 49% stake for about $2.6 billion; the fund keeps 51%, and HUMAIN plans 3 gigawatts of AI data-centre capacity by 2030.",
          level: "corroborated",
          sources: [
            S("Arab News (Asharq Bloomberg) - From launch to IPO: how Saudi AI firm Humain grew in 16 months (7 Sep 2026)", "https://www.arabnews.com/business/from-launch-to-ipo-how-saudi-ai-firm-humain-grew-in-16-months-3000770"),
            S("NVIDIA - Saudi Arabia and NVIDIA to build AI factories to power next wave of intelligence for the age of reasoning (13 May 2025)", "https://nvidianews.nvidia.com/news/saudi-arabia-and-nvidia-to-build-ai-factories-to-power-next-wave-of-intelligence-for-the-age-of-reasoning"),
            S("Arab News - Aramco closes $2.6bn deal for 49% stake in Humain (1 Nov 2026)", "https://www.arabnews.com/finance/aramco-closes-26bn-deal-for-49-stake-in-humain-3009220"),
          ],
          note: "The Aramco deal and the 3-gigawatt target rest on Arab News alone.",
        },
        {
          topic: "Society & ethics", date: "2025-05",
          text: "SDAIA's AI Ethics Principles, issued as a regulatory document (current version dated May 2025), set out ethics principles and controls for entities that develop or use AI, with roles and responsibilities across the AI life cycle.",
          level: "single",
          sources: [
            S("SDAIA - AI Ethics Principles (version 1, May 2025, PDF)", "https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2020-07-17",
          text: "King Salman approved the National Strategy for Data and AI on 17 July 2020. Drawn up by SDAIA, it aims to make the kingdom a global hub for data and AI by 2030, rank among the top 15 countries in AI and the top 10 in open data, and build a workforce of more than 20,000 data and AI specialists.",
          level: "single",
          sources: [
            S("SDAIA - National Strategy for Data & AI", "https://sdaia.gov.sa/en/SDAIA/SdaiaStrategies/Pages/NationalStrategyforDataandAI.aspx"),
          ],
        },
        {
          topic: "Institutions", date: "2019-08-30",
          text: "The Saudi Data and AI Authority (SDAIA) was set up by Royal Order No. A/471 of 29/12/1440 AH (30 August 2019). It reports directly to the prime minister, and its arms are the National Data Management Office, the National Center for AI and the National Information Center.",
          level: "single",
          sources: [
            S("SDAIA - About SDAIA", "https://sdaia.gov.sa/en/SDAIA/about/Pages/About.aspx"),
          ],
          note: "The Gregorian date is converted from the Hijri date on SDAIA's page.",
        },
      ],
      news: [
        {
          date: "2026-11-01", title: "Aramco completes 49% stake in HUMAIN",
          summary: "The Public Investment Fund keeps 51% of the AI company, which plans 3 gigawatts of data-centre capacity by 2030.",
          level: "single",
          sources: [
            S("Arab News - Aramco closes $2.6bn deal for 49% stake in Humain (1 Nov 2026)", "https://www.arabnews.com/finance/aramco-closes-26bn-deal-for-49-stake-in-humain-3009220"),
          ],
        },
        {
          date: "2025-11-18", title: "Saudi Arabia and the US sign an AI memorandum",
          summary: "The memorandum, signed during the crown prince's Washington visit, gives the kingdom access to American AI systems.",
          level: "single",
          sources: [
            S("The White House - Fact Sheet: President Donald J. Trump solidifies economic and defense partnership with the Kingdom of Saudi Arabia (18 Nov 2025)", "https://www.whitehouse.gov/fact-sheets/2025/11/fact-sheet-president-donald-j-trump-solidifies-economic-and-defense-partnership-with-the-kingdom-of-saudi-arabia/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ POLAND
    {
      id: "pl", name: "Poland", flag: "🇵🇱", region: "Central Europe (EU)", group: "Europe", geo: [21.01, 52.23], isoN: "616",
      stance: "EU AI Act made enforceable at home: a national AI law and regulator, two EuroHPC AI factories and a policy to 2030",
      summary:
        "As an EU member, Poland is bound by the EU AI Act. Its own Act on AI systems, signed in July 2026 and in force since August, sets up the Commission for the Development and Security of AI (KRiBSI) to supervise the market, take complaints and fine breaches; the commission met for the first time in October 2026. The Ministry of Digital Affairs published an updated Policy for AI development to 2030 in November 2025, and Poland hosts EuroHPC AI factories in Poznań and Kraków.",
      glance: { firstStrategy: "2020 (Policy for the Development of AI)", latestStrategy: "2025 (Policy for AI development to 2030, awaiting adoption)", newestBody: "KRiBSI (AI market supervisor)", newestBodyDate: "2026-10-28" },
      stats: { population: { v: 36435861, year: 2025 }, gdpPerCapita: { v: 28420, year: 2025 }, internet: { v: 88.6, year: 2024 } },
      oxford: { rank: 24, scores: [96.0, 64.79, 85.0, 74.84, 47.18, 75.73] },
      msAdoption: { h1_2025: 26.4, h2_2025: 28.5, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Institutions", date: "2026-10-28",
          text: "The Commission for the Development and Security of Artificial Intelligence (KRiBSI), Poland's AI market supervisor, held its first sitting on 28 October 2026, chaired by Pamela Krzypkowska. The Sejm had appointed her chair on 18 September 2026; she previously ran the research and innovation department of the Ministry of Digital Affairs.",
          level: "verified",
          sources: plKribsi,
        },
        {
          topic: "Regulation", date: "2026-07-24",
          text: "On 24 July 2026 President Karol Nawrocki signed the Act of 3 July 2026 on artificial intelligence systems, which gives Poland the means to enforce the EU AI Act. Published in the Journal of Laws on 27 July (Dz.U. 2026 item 1003), it creates KRiBSI as the national market-surveillance authority, able to inspect, hear complaints and impose fines, and provides for regulatory sandboxes. The Council of Ministers had approved the bill on 31 March 2026.",
          level: "verified",
          sources: plAct,
          note: "The Sejm's legal-acts database gives 11 August 2026 as the date of entry into force. Poland missed the AI Act's 2 August 2025 deadline for naming a market-surveillance authority (PurePC).",
        },
        {
          topic: "Strategy & readiness", date: "2025-11-17",
          text: "On 17 November 2025 the Ministry of Digital Affairs published the updated 'Policy for the development of artificial intelligence in Poland to 2030', revised after public consultation. It lists the PLGrid network, the AI factories in Poznań and Kraków and the planned Baltic AI GigaFactory as infrastructure, plans an AI HUB Poland platform for the public sector and pilots of the Polish language model PLLuM, and expects most public services to be available with AI by 2030.",
          level: "single",
          sources: [
            S("Ministry of Digital Affairs - 'Polityka rozwoju sztucznej inteligencji w Polsce do 2030 roku' (17 Nov 2025)", "https://www.gov.pl/web/cyfryzacja/polityka-rozwoju-sztucznej-inteligencji-w-polsce-do-2030-roku--bezpieczne-i-odpowiedzialne-wykorzystanie-sztucznej-inteligencji"),
            S("Ministry of Digital Affairs - Projekt uchwały Rady Ministrów w sprawie ustanowienia Polityki rozwoju sztucznej inteligencji w Polsce do 2030 roku (ID260) (16 Apr 2026)", "https://www.gov.pl/web/cyfryzacja/projekt-uchwaly-rady-ministrow-w-sprawie-ustanowienia-polityki-rozwoju-sztucznej-inteligencji-w-polsce-do-2030-roku-id260"),
          ],
          note: "A draft Council of Ministers resolution to adopt the policy was published on 16 April 2026. Its adoption was not confirmed when checked on 29 Nov 2026 or on 14 Dec 2026; the ministry's page for the draft still shows only the April publication.",
        },
        {
          topic: "Compute & infrastructure", date: "2025-03-12",
          text: "On 12 March 2025 the EuroHPC Joint Undertaking selected Poland to host one of six new AI factories: PIAST, led by the Poznań Supercomputing and Networking Center. The Ministry of Digital Affairs' AI policy lists AI factories in Poznań and Kraków and the planned Baltic AI GigaFactory as national infrastructure, and Poland is also a partner in the Finnish-led LUMI AI Factory.",
          level: "corroborated",
          sources: [
            S("EuroHPC JU - The EuroHPC JU selects additional AI Factories to strengthen Europe's AI leadership (12 Mar 2025)", "https://www.eurohpc-ju.europa.eu/eurohpc-ju-selects-additional-ai-factories-strengthen-europes-ai-leadership-2025-03-12_en"),
            S("Ministry of Digital Affairs - 'Polityka rozwoju sztucznej inteligencji w Polsce do 2030 roku' (17 Nov 2025)", "https://www.gov.pl/web/cyfryzacja/polityka-rozwoju-sztucznej-inteligencji-w-polsce-do-2030-roku--bezpieczne-i-odpowiedzialne-wykorzystanie-sztucznej-inteligencji"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2020-12-28",
          text: "Poland's first AI strategy, the 'Policy for the development of artificial intelligence in Poland from 2020', was adopted by Council of Ministers Resolution No. 196 of 28 December 2020 and published in Monitor Polski on 12 January 2021.",
          level: "single",
          sources: [
            S("Sejm ELI (Monitor Polski 2021 item 23) - Uchwała nr 196 Rady Ministrów z dnia 28 grudnia 2020 r. (PDF)", "https://api.sejm.gov.pl/eli/acts/MP/2021/23/text.pdf"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-28", title: "Poland's AI regulator holds its first meeting",
          summary: "KRiBSI, chaired by Pamela Krzypkowska, met for the first time and opened online forms for applications and complaints.",
          level: "single",
          sources: [plKribsi[0]],
        },
        {
          date: "2026-07-24", title: "President signs Poland's AI systems act",
          summary: "The law creates a national AI supervisor with powers to inspect, hear complaints and fine, and opens the way to regulatory sandboxes.",
          level: "verified",
          sources: [
            plAct[1],
            S("Super Biznes - Prezydent podpisał ustawę regulującą rynek AI w Polsce. Co się zmieni? (24 Jul 2026)", "https://superbiz.se.pl/wiadomosci/prezydent-podpisal-ustawe-regulujaca-rynek-ai-w-polsce-co-sie-zmieni-aa-6BZp-uqa1-Nffr.html"),
            plAct[2],
            S("Samorzad.gov.pl - Ustawa o systemach AI - bezpieczny rozwój sztucznej inteligencji w Polsce", "https://samorzad.gov.pl/web/gov/ustawa-o-systemach-ai---bezpieczny-rozwoj-sztucznej-inteligencji-w-polsce"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ MALAYSIA
    {
      id: "my", name: "Malaysia", flag: "🇲🇾", region: "Southeast Asia", group: "Asia-Pacific", geo: [101.69, 3.14], isoN: "458",
      stance: "From roadmap to action plan: a national AI agency, an AI Nation 2030 plan and an AI governance bill in preparation",
      summary:
        "Malaysia's first national AI framework was the AI Roadmap 2021–2025. In July 2026 Prime Minister Anwar Ibrahim launched AI Malaysia, a national AI body under the Ministry of Digital that grew out of the National AI Office set up in December 2024, together with the National AI Action Plan 2026–2030. The plan proposes a government-owned national supercomputing centre and a principles-based AI regulatory framework, and in October 2026 the digital minister said the drafting of an AI Governance Bill was complete and that it would be tabled in Parliament in early 2027.",
      glance: { firstStrategy: "2021 (AI Roadmap 2021–2025)", latestStrategy: "2026 (National AI Action Plan 2026–2030)", newestBody: "AI Malaysia (successor to the National AI Office)", newestBodyDate: "2026-07-28" },
      stats: { population: { v: 35977838, year: 2025 }, gdpPerCapita: { v: 13125, year: 2025 }, internet: { v: 98.0, year: 2024 } },
      oxford: { rank: 38, scores: [80.5, 60.52, 78.48, 64.78, 55.36, 38.33] },
      msAdoption: { h1_2025: 18.3, h2_2025: 19.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Institutions", date: "2026-07-28",
          text: "On 28 July 2026 Prime Minister Anwar Ibrahim launched AI Malaysia Berhad, a national AI entity under the Ministry of Digital that formalises the National AI Office (NAIO) set up on 12 December 2024. It coordinates AI policy and delivery across government, monitors the national action plan, develops governance frameworks, codes of ethics and standards, and serves as Malaysia's AI Safety Institute.",
          level: "corroborated",
          sources: myLaunch,
        },
        {
          topic: "Strategy & readiness", date: "2026-07-28",
          text: "The National AI Action Plan 2026–2030 ('AI Nation 2030'), launched with AI Malaysia, has 14 sectoral initiatives and 14 supporting initiatives built on five enablers. It succeeds the AI Roadmap 2021–2025, builds on the National Guidelines on AI Governance and Ethics, and proposes a government-owned National Supercomputing Centre and a principles-based AI regulatory framework as the basis for future legislation.",
          level: "corroborated",
          sources: [
            S("Ministry of Digital - AI Nation 2030: National AI Action Plan 2026–2030 (PDF)", "https://strapi.naio.okie.my/uploads/AI_Nation_2030_National_AI_Action_Plan_2026_2030_EN_V_180826_ddf0221683.pdf"),
            myLaunch[1],
          ],
          note: "The supercomputing centre and the regulatory framework are proposals in the plan, not yet built or enacted.",
        },
        {
          topic: "Regulation", date: "2026-07-28",
          text: "At the launch of AI Malaysia the Ministry of Digital said it was committed to drafting an AI Governance Bill and setting up a Malaysia AI Safety Institute, so that AI is built on trust, safety and strong governance.",
          level: "single",
          sources: [myLaunch[1]],
          note: "The bill is mentioned in Bernama's report; no draft had been published when checked on 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2021",
          text: "Malaysia's first structured national AI framework was the AI Roadmap 2021–2025 (AI-Rmap), which focused on foundations: governance, research and development, digital infrastructure and talent.",
          level: "single",
          sources: [
            S("Ministry of Digital - AI Nation 2030: National AI Action Plan 2026–2030 (PDF)", "https://strapi.naio.okie.my/uploads/AI_Nation_2030_National_AI_Action_Plan_2026_2030_EN_V_180826_ddf0221683.pdf"),
          ],
        },
      ],
      news: [
        {
          date: "2026-07-28", title: "Anwar launches AI Malaysia and an action plan to 2030",
          summary: "The new national AI body replaces the National AI Office, and the action plan sets 28 initiatives towards 'AI Nation 2030'.",
          level: "corroborated",
          sources: myLaunch,
        },
        {
          date: "2026-09", title: "AI Malaysia names its first board",
          summary: "The board, chaired by Aireen Omar, includes the Ministry of Digital's secretary-general and senior officials from government and industry.",
          level: "single",
          sources: [
            S("AI Malaysia - Media statement: Announcement of the inaugural Board of Directors of AI Malaysia Berhad (PDF)", "https://strapi.naio.okie.my/uploads/SEPT_11_PRESS_STATEMENT_ANNOUNCEMENT_INAUGURAL_BOARD_OF_DIRECTORS_OF_AI_MALAYSIA_BERHAD_docx_1_a21d06a8a8.pdf"),
          ],
          note: "The statement is undated; its file name gives 11 September.",
        },
      ],
    },

    // ------------------------------------------------------------------ MOZAMBIQUE
    {
      id: "mz", name: "Mozambique", flag: "🇲🇿", region: "Southern Africa", group: "Africa", geo: [32.57, -25.97], isoN: "508",
      stance: "Drafting stage: a national AI strategy out for consultation and an AI sandbox built with the ITU",
      summary:
        "Mozambique has no adopted AI strategy or law. In May 2026 the national ICT institute, INTIC, published a proposed National AI Strategy (ENIA) for public consultation, drawing on UNESCO's readiness assessment, and it is developing an AI regulatory sandbox with the International Telecommunication Union. In March 2026 the Council of Ministers created a National AI Commission to advise the government on AI ethics and risks. A new Ministry of Communications and Digital Transformation leads the digital agenda.",
      glance: { firstStrategy: "—", latestStrategy: "2026 (draft National AI Strategy, in consultation)", newestBody: "National AI Commission (CNIA)", newestBodyDate: "2026-03" },
      stats: { population: { v: 35631653, year: 2025 }, gdpPerCapita: { v: 627, year: 2025 }, internet: { v: 20.5, year: 2024 } },
      oxford: { rank: 161, scores: [8.0, 29.21, 30.79, 21.2, 11.46, 35.42] },
      msAdoption: { h1_2025: 8.9, h2_2025: 9.7, q1_2026: null, q2_2026: null, rankLatest: null, regional: true, regionLabel: "Southern Africa" },
      facts: [
        {
          topic: "Regulation", date: "2026-10-22",
          text: "In October 2026 INTIC and the International Telecommunication Union reviewed progress on an AI regulatory sandbox that INTIC is developing with ITU support. The meeting took place in Seoul on the margins of the Global AI and Digital Summit, where Mozambique's delegation was led by the minister of communications and digital transformation, Américo Muchanga.",
          level: "single",
          sources: [
            S("INTIC - INTIC e ITU avaliam progressos do Projecto de Sandbox Regulatório de Inteligência Artificial (22 Oct 2026)", "https://intic.gov.mz/intic-e-itu-avaliam-progressos-do-projecto-de-sandbox-regulatorio-de-inteligencia-artificial/"),
          ],
        },
        {
          topic: "Institutions", date: "2026-10",
          text: "Speaking at the October 2026 summit in Seoul, Minister Américo Muchanga pointed to the reform of the sector: the creation of the Ministry of Communications and Digital Transformation (MCTD) and of the Agency for Digital Transformation and Innovation (ATDI), which implements the government's digital transformation agenda.",
          level: "single",
          sources: [
            S("INTIC - INTIC e ITU avaliam progressos do Projecto de Sandbox Regulatório de Inteligência Artificial (22 Oct 2026)", "https://intic.gov.mz/intic-e-itu-avaliam-progressos-do-projecto-de-sandbox-regulatorio-de-inteligencia-artificial/"),
          ],
          note: "The ministry's creation date was not found. iAfrica reported on 20 March 2026 that the Council of Ministers had created the agency together with the National AI Commission (see the March 2026 fact).",
        },
        {
          topic: "Strategy & readiness", date: "2026-05-05",
          text: "On 5 May 2026 INTIC published the first version of a proposed National AI Strategy (ENIA) for public consultation, with comments invited until 4 September. The draft, later revised (draft 6), has four strategic pillars and an action plan and budget for 2026–2031, and draws on the 11 recommendations of UNESCO's AI readiness assessment.",
          level: "single",
          sources: [
            S("INTIC - Consulta pública da proposta da Estratégia Nacional de Inteligência Artificial (5 May 2026)", "https://intic.gov.mz/consulta-publica-da-proposta-da-estrategia-nacional-de-inteligencia-artificial/"),
            S("INTIC - Proposta (Draft 6) da Estratégia Nacional de Inteligência Artificial (Word document)", "https://intic.gov.mz/wp-content/uploads/2026/08/Proposta-Draft-6-da-ENIA.docx"),
          ],
          note: "Both are INTIC's own. Adoption by the Council of Ministers was not confirmed when checked on 29 Nov 2026.",
        },
        {
          topic: "Public sector", date: "2025-12",
          text: "INTIC has published drafts of a National Data Governance Policy and Strategy prepared with the UN Economic Commission for Africa, the latest dated December 2025.",
          level: "single",
          sources: [
            S("INTIC - Política e Estratégia Nacional de Governação de Dados", "https://intic.gov.mz/politica-e-estrategia-nacional-de-governacao-de-dados/"),
          ],
          note: "The dates come from the file names and upload folders of the drafts.",
        },
      ],
      news: [
        {
          date: "2026-05-05", title: "Draft national AI strategy opens for comment",
          summary: "INTIC published the proposed National AI Strategy and invited comments from institutions, academia, partners and citizens.",
          level: "single",
          sources: [
            S("INTIC - Consulta pública da proposta da Estratégia Nacional de Inteligência Artificial (5 May 2026)", "https://intic.gov.mz/consulta-publica-da-proposta-da-estrategia-nacional-de-inteligencia-artificial/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ GHANA
    {
      id: "gh", name: "Ghana", flag: "🇬🇭", region: "West Africa", group: "Africa", geo: [-0.19, 5.6], isoN: "288",
      stance: "A ten-year national AI strategy launched by the president, with AI focal persons in every ministry",
      summary:
        "President John Mahama launched Ghana's National AI Strategy 2025–2035 in April 2026. Built on eight pillars, it plans a National AI Fund and a Responsible AI Office and projects that AI could add 500 billion cedis to GDP by 2035. The communications ministry has since placed AI focal persons in every ministry and is building a national data exchange for government. There is no AI law; the ministry said in 2026 that it was developing an Emerging Technologies Bill and a new Data Protection Bill that would cover AI. The Bank of Ghana said in October 2026 that it was preparing a directive on AI in the financial sector.",
      glance: { firstStrategy: "2026 (National AI Strategy 2025–2035)", latestStrategy: "2026 (National AI Strategy 2025–2035)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 35064272, year: 2025 }, gdpPerCapita: { v: 3257, year: 2025 }, internet: { v: 72.2, year: 2024 } },
      oxford: { rank: 78, scores: [53.5, 46.12, 66.25, 53.35, 33.68, 41.81] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null, regional: true, regionLabel: "West Africa" },
      facts: [
        {
          topic: "Public sector", date: "2026-10-18",
          text: "In October 2026 the communications minister, Sam George, said the government was building a national data exchange hub to connect 48 data registries across public institutions, so that planning and budgets can draw on shared data analysed with AI.",
          level: "single",
          sources: [
            S("MyJoyOnline - Sam George unveils plan to connect 48 government data registries for AI-driven planning (18 Oct 2026)", "https://www.myjoyonline.com/sam-george-unveils-plan-to-connect-48-government-data-registries-for-ai-driven-planning/"),
          ],
        },
        {
          topic: "Public sector", date: "2026-10-17",
          text: "By October 2026 the government had appointed AI focal persons in every ministry and run an AI boot camp for cabinet ministers, with training for senior civil servants to follow. With UNESCO it carried out an AI readiness assessment mapping every ministry and agency.",
          level: "corroborated",
          sources: [
            S("MyJoyOnline - Government appoints AI focal persons across ministries to drive national strategy (17 Oct 2026)", "https://www.myjoyonline.com/government-appoints-ai-focal-persons-across-ministries-to-drive-national-strategy/"),
            ghStrategy[0],
          ],
          note: "The ministry's April 2026 release confirms AI training for ministers; the focal persons and the UNESCO assessment are from the minister's interview.",
        },
        {
          topic: "Skills & education", date: "2026-09-07",
          text: "In September 2026 the government signed memoranda with 11 universities, including the University of Ghana and KNUST, to build certifications from its One Million Coders Programme into degree and diploma courses. Courses include AI Essentials and AI Professional alongside cybersecurity and data analytics.",
          level: "single",
          sources: [
            S("Ghana News Agency - 11 universities to embed One Million Coders certification in tertiary programmes (9 Sep 2026)", "https://gna.org.gh/2026/09/11-universities-to-embed-one-million-coders-certification-in-tertiary-programmes/"),
          ],
          note: "The ministry's own release (7 Sep 2026) no longer loads and has no Internet Archive copy; the Ghana News Agency report names four of the universities and lists AI Essentials and AI Professional among the programme's courses.",
        },
        {
          topic: "Strategy & readiness", date: "2026-04-24",
          text: "On 24 April 2026 President John Mahama launched the National Artificial Intelligence Strategy 2025–2035 in Accra. The strategy, dated December 2025, rests on eight pillars, proposes a National AI Fund, a Responsible AI Office and a National AI Office for inter-ministerial coordination, and projects that AI will add 500 billion cedis to GDP by 2035. Implementation involves the National Information Technology Agency, the Data Protection Commission and the Cyber Security Authority, with GIZ, UNDP, UNESCO and KNUST's Responsible AI Lab as partners.",
          level: "corroborated",
          sources: [
            ghStrategy[0],
            S("Ministry of Communication, Digital Technology and Innovations - National Artificial Intelligence Strategy 2025–2035 (PDF) (Internet Archive copy)", "https://web.archive.org/web/20260828051341/https://moc.gov.gh/wp-content/uploads/2023/03/National-Artificial-Intelligence-Strategy.pdf"),
            ghStrategy[1],
          ],
          note: "The details are from the ministry's release and the strategy itself; the MyJoyOnline column confirms the launch.",
        },
      ],
      news: [
        {
          date: "2026-10-17", title: "AI focal persons named in every ministry",
          summary: "The communications minister said cabinet ministers have had AI training and a UNESCO readiness assessment has mapped all ministries and agencies.",
          level: "single",
          sources: [
            S("MyJoyOnline - Government appoints AI focal persons across ministries to drive national strategy (17 Oct 2026)", "https://www.myjoyonline.com/government-appoints-ai-focal-persons-across-ministries-to-drive-national-strategy/"),
          ],
        },
        {
          date: "2026-04-24", title: "Mahama launches Ghana's national AI strategy",
          summary: "The 2025–2035 strategy aims to make Ghana a leading AI hub in West Africa, with a human-centred approach to adoption.",
          level: "corroborated",
          sources: ghStrategy,
        },
      ],
    },
  );

  // ---- coded governance model (see data/models.js)
  Object.assign(A.model.codes, {
    ua: { posture: ["adopt", "On 31 March 2026 the Ministry", "The Ministry of Digital Transformation says"], route: ["own", "On 15 June 2026 the Ministry"], compute: ["own", "The Ministry of Digital Transformation says"], bloc: ["eu", "According to the Ministry of Digital"] }, // Ukraine
    ma: { posture: ["adopt", "On 12 January 2026 the Ministry", "On 16 November 2026 Ahmed Rahhou"], route: ["own", "Morocco has no AI law. At the"], compute: ["none"], bloc: ["none"] }, // Morocco
    uz: { posture: ["adopt", "Presidential resolution PP-358", "On 28 November 2025, at an"], route: ["own", "On 21 January 2026 President"], compute: ["own", "In November 2025 the Ministry"], bloc: ["none"] }, // Uzbekistan
    sa: { posture: ["adopt", "King Salman approved the National", "HUMAIN, an AI company owned"], route: ["none"], compute: ["own", "HUMAIN, an AI company owned"], bloc: ["us", "On 18 November 2025, during"] }, // Saudi Arabia
    pl: { posture: ["regulate", "On 24 July 2026 President Karol", "The Commission for the Development"], route: ["eu", "#eu", "On 24 July 2026 President Karol"], compute: ["shared", "On 12 March 2025 the EuroHPC", "@lumi"], bloc: ["eu", "#eu"] }, // Poland
    my: { posture: ["adopt", "The National AI Action Plan 2026", "Malaysia's first structured"], route: ["own", "At the launch of AI Malaysia"], compute: ["none"], bloc: ["none"] }, // Malaysia
    mz: { posture: ["align", "On 5 May 2026 INTIC published", "In October 2026 INTIC and the"], route: ["regional", "#au"], compute: ["none"], bloc: ["none"] }, // Mozambique
    gh: { posture: ["adopt", "On 24 April 2026 President John"], route: ["regional", "#au"], compute: ["none"], bloc: ["none"] }, // Ghana
  });

  // ---- key documents (official files; see data/documents.js)
  Object.assign(A.docs, {
    uz: [
      { t: "Strategy for the development of AI technologies to 2030 (Resolution PP-358)", kind: "Strategy", year: "2024", by: "President of Uzbekistan", u: "https://lex.uz/ru/docs/7158606", note: "Published as a page of the national legislation database (lex.uz), not a file. In Russian, with Uzbek and English versions." },
      { t: "Law No. ZRU-1115 on amendments regulating the use of AI", kind: "Law", year: "2026", by: "President of Uzbekistan", u: "https://lex.uz/ru/docs/8008401", note: "Published as a page of the national legislation database (lex.uz), not a file." },
    ],
    sa: [
      { t: "AI Ethics Principles", kind: "Guidance", year: "2025", by: "SDAIA", u: "https://sdaia.gov.sa/en/SDAIA/about/Documents/ai-principles.pdf" },
      { t: "National Strategy for Data & AI", kind: "Strategy", year: "2020", by: "SDAIA", u: "https://sdaia.gov.sa/en/SDAIA/SdaiaStrategies/Pages/NationalStrategyforDataandAI.aspx", note: "Published as a web page, not a file." },
    ],
    pl: [
      { t: "Act of 3 July 2026 on artificial intelligence systems (Dz.U. 2026 item 1003)", kind: "Law", year: "2026", by: "Sejm (Journal of Laws)", u: "https://dziennikustaw.gov.pl/D2026000100301.pdf", note: "In Polish. Implements the EU AI Act, which applies directly." },
      { t: "Policy for the development of AI in Poland to 2030", kind: "Strategy", year: "2025", by: "Ministry of Digital Affairs", u: "https://www.gov.pl/attachment/5fd7430e-4dff-496b-8c81-a1bcd5af61d6", from: { t: "Ministry of Digital Affairs: Polityka rozwoju sztucznej inteligencji w Polsce do 2030 roku", u: "https://www.gov.pl/web/cyfryzacja/polityka-rozwoju-sztucznej-inteligencji-w-polsce-do-2030-roku--bezpieczne-i-odpowiedzialne-wykorzystanie-sztucznej-inteligencji" }, note: "Updated version of 17 November 2025, in Polish; awaiting adoption by the Council of Ministers." },
    ],
    my: [
      { t: "AI Nation 2030: National AI Action Plan 2026–2030", kind: "Strategy", year: "2026", by: "Ministry of Digital / AI Malaysia", u: "https://strapi.naio.okie.my/uploads/AI_Nation_2030_National_AI_Action_Plan_2026_2030_EN_V_180826_ddf0221683.pdf", from: { t: "AI Malaysia: AI Action Plan 2030", u: "https://ai.gov.my/aiactionplan2030/" }, note: "The file is served from AI Malaysia's content server, linked from ai.gov.my." },
    ],
    mz: [
      { t: "Proposed National AI Strategy (ENIA), draft 6", kind: "Strategy", year: "2026", by: "INTIC", u: "https://intic.gov.mz/wp-content/uploads/2026/08/Proposta-Draft-6-da-ENIA.docx", from: { t: "INTIC: Consulta pública da proposta da ENIA", u: "https://intic.gov.mz/consulta-publica-da-proposta-da-estrategia-nacional-de-inteligencia-artificial/" }, note: "A consultation draft, published as a Word document; not adopted. In Portuguese." },
    ],
    gh: [
      { t: "National Artificial Intelligence Strategy 2025–2035", kind: "Strategy", year: "2025", by: "Ministry of Communication, Digital Technology and Innovations", u: "https://web.archive.org/web/20260828051341/https://moc.gov.gh/wp-content/uploads/2023/03/National-Artificial-Intelligence-Strategy.pdf", noteKey: "doc:gh:https://moc.gov.gh/wp-content/uploads/2023/03/National-Artificial-Intelligence-Strategy.pdf", from: { t: "MoCDTI: Policies", u: "https://moc.gov.gh/policies/" }, note: "Dated December 2025; launched by the president on 24 April 2026. The ministry's copy no longer opens, so the link is the Internet Archive copy of 28 Aug 2026." },
    ],
  });

  // ---- preview images: each news source page's own og:image (site-wide logos left out)
  Object.assign(A.images, {
    "https://thedigital.gov.ua/news/shtuchnyy-intelekt/vid-samorehuliatsiyi-do-yevropeyskykh-pravyl-hotuyemo-profilnyy-zakon-pro-shtuchnyy-intelekt-v-ukrayini": "https://storage.thedigital.gov.ua/thumbs/1200x630/4/24/8aae694340ebd03dea89b0d8d0267244.webp?v=0161",
    "https://thedigital.gov.ua/news/shtuchnyy-intelekt/shliakh-rozvytku-shi-do-2030-roku-znayomtesia-z-proyektom-stratehiyi-ta-davayte-fidbek": "https://storage.thedigital.gov.ua/thumbs/1200x630/f/6f/15a4930dc07b7b958b5a3bc2f295d6f9.png?v=1735",
    "https://lematin.ma/nation/rahhou-expose-les-grands-chantiers-de-lintelligence-artificielle-au-maroc/376083": "https://lematin.ma/lematin/uploads/images/2026/11/17/577096.jpg",
    "https://leseco.ma/business/strategie-numerique-rahhou-dessine-les-prochaines-etapes-de-loffensive-sur-lia.html": "https://leseco.ma/wp-content/uploads/2026/11/Ahmed-Rahhou.jpg",
    "https://lematin.ma/nation/qui-est-ahmed-rahhou-ministre-de-lintelligence-artificielle/370804": "https://lematin.ma/lematin/uploads/images/2026/10/16/567588.jpg",
    "https://en.hespress.com/147528-morocco-joins-countries-giving-artificial-intelligence-a-ministerial-portfolio.html": "https://e2.hespress.com/wp-content/overlay/2026/10/Rahhou-I.webp?v2",
    "https://en.hespress.com/129285-morocco-unveils-national-ai-roadmap-aiming-to-add-10-billion-to-gdp-by-2030.html": "https://e2.hespress.com/wp-content/overlay/2025/11/forum_afrique_numerique_seghrouchni.webp?v2",
    "https://www.gazeta.uz/en/2026/11/26/uzbek-language-corpus/": "https://www.gazeta.uz/media/img/2026/11/11mq2na0kt9k2lYcLNX17956036852935_211728_og.webp?r=1795707923",
    "https://www.gazeta.uz/ru/2026/10/08/ai-infrastructure/": "https://www.gazeta.uz/media/img/2026/10/vc1avhrb3oqubyVZRHK17914525910578_208116_og.webp?r=1791464938",
    "https://www.gazeta.uz/ru/2026/01/22/artificial-intelligence/": "https://www.gazeta.uz/media/img/2024/03/tpv2ck17108548198616_190482_og.webp?r=1769084363",
    "https://www.arabnews.com/finance/aramco-closes-26bn-deal-for-49-stake-in-humain-3009220": "https://assets.maestronewsroom.com/media/30f6532d-717b-4366-9158-9c455299fcd9/1793522339677-b002be8d326ff025.jpg",
    "https://www.prawo.pl/biznes/prezydent-podpisal-ustawe-o-systemach-ai,1541891.html": "https://www.prawo.pl/storage/files/2023/3/3/fd1b1c02-9e39-4dd2-9192-d1ba07c5e2eb/sztuczna_inteligencja_00001_istock.jpg",
    "https://superbiz.se.pl/wiadomosci/prezydent-podpisal-ustawe-regulujaca-rynek-ai-w-polsce-co-sie-zmieni-aa-6BZp-uqa1-Nffr.html": "https://cdn.galleries.smcloud.net/thumbs/gf-snVj-Peqz-9uMT_karol-nawrocki-15-j.jpg",
    "https://samorzad.gov.pl/web/gov/ustawa-o-systemach-ai---bezpieczny-rozwoj-sztucznej-inteligencji-w-polsce": "https://samorzad.gov.pl/photo/format/d6d7853a-2564-412e-988a-9b954d52bbf1/resolution/1328x560",
    "https://www.bernama.com/bm/am/news.php?id=2587121": "https://www.bernama.com/storage/photos/0751e2633b61373e5388de5322ca1a566a688133f1c4b",
    "https://www.myjoyonline.com/government-appoints-ai-focal-persons-across-ministries-to-drive-national-strategy/": "https://www.myjoyonline.com/wp-content/uploads/2026/10/Ghana-National-AI-Strategy-Briefing-1200x630.png",
  });
})();
