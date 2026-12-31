// Archipelago dataset, part 3: 20 more small nations (added 10 Oct 2026).
// Same verification rules as the other data files (see METHODOLOGY.md). Every claim here was run through
// the automated source audit before publication; badges reflect sources that were readable and confirmed the claim.
// msRegional: true marks Microsoft figures that are a shared regional estimate, not a national measurement.

(function () {
  const S = (t, u) => ({ t, u });
  window.ATLAS.nations.push(
    // ------------------------------------------------------------------ SWEDEN
    {
      id: "se", name: "Sweden", flag: "🇸🇪", region: "Northern Europe (EU)", group: "Europe", geo: [18.07, 59.33], isoN: "752",
      stance: "Commission-led catch-up: a 2026 strategy aiming for the global top ten, with PTS leading AI Act supervision by government decision until a law is passed",
      summary:
        "Sweden had a short AI 'national approach' from 2018 but was widely seen as falling behind. A government AI Commission delivered a roadmap of 75 proposals, and in February 2026 the government published a national AI strategy that aims to put Sweden among the world's top ten AI nations. In October 2025 a government inquiry proposed AI Act legislation with the telecoms regulator PTS as the main market-surveillance authority; in June 2026, pending that law, the government named PTS and four other agencies as its AI Act authorities by decision, first until the end of 2026; on 10 December 2026 it extended that to 1 September 2027. PTS merges with the digital government agency Digg into Digitaliseringsmyndigheten on 1 January 2027.",
      glance: { firstStrategy: "2018", latestStrategy: "2026 (National AI Strategy)", newestBody: "Digitaliseringsmyndigheten (merger of PTS and Digg)", newestBodyDate: "2027-01-01" },
      stats: { population: { v: 10596620, year: 2025 }, gdpPerCapita: { v: 63133, year: 2025 }, internet: { v: 95.8, year: 2025 } },
      oxford: { rank: 23, scores: [89.04, 67.49, 81.52, 73.81, 57.03, 61.17] },
      msAdoption: { h1_2025: 31.2, h2_2025: 33.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2018-05",
          text: "Sweden's first AI policy, the 'National approach to artificial intelligence', was published in May 2018. It covers education, research, innovation and use, and frameworks and infrastructure.",
          level: "corroborated",
          sources: [
            S("Ministry of Enterprise and Innovation - National approach to artificial intelligence (PDF, May 2018; Internet Archive copy, the file has since been removed)", "https://web.archive.org/web/20220901061718/https://www.government.se/4a7451/contentassets/fe2ba005fb49433587574c513a837fac/national-approach-to-artificial-intelligence.pdf"),
            S("EC AI Watch - Sweden AI strategy report (Internet Archive copy; the page has since been removed)", "https://web.archive.org/web/20261001043717/https://ai-watch.ec.europa.eu/countries/sweden/sweden-ai-strategy-report_en"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-02-25",
          text: "Sweden published a national AI strategy and action plan in February 2026, aiming to be among the world's top ten nations in AI.",
          level: "single",
          sources: [
            S("Government.se - Sweden's AI Strategy (Feb 2026)", "https://www.government.se/information-material/2026/02/swedens-ai-strategy/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-11",
          text: "The government's AI Commission delivered a roadmap of 75 proposals. They include an extra €1.5 billion or so for AI over five years and a task force under the Prime Minister's Office to speed implementation.",
          level: "single",
          sources: [
            S("Computer Weekly - Swedish commission delivers roadmap to drive AI reforms", "https://www.computerweekly.com/news/366618880/Swedish-commission-delivers-roadmap-to-drive-Artificial-Intelligence-reforms"),
            S("Government.se - Sweden leading the way in artificial intelligence (Sep 2025)", "https://www.government.se/articles/2025/09/sweden-leading-the-way-in-artificial-intelligence/"),
          ],
          note: "The report was delivered in November 2024 and published as SOU 2025:12.",
        },
        {
          topic: "Regulation", date: "2025-10-06",
          text: "On 6 October 2025 a government inquiry report (SOU 2025:101) proposed Swedish legislation to complement the AI Act. It would make the Post and Telecom Authority (PTS) the main market-surveillance authority, with 11 market-surveillance and 2 notifying authorities in total.",
          level: "single",
          sources: [
            S("Government Offices of Sweden - Anpassningar till AI-förordningen, SOU 2025:101 (6 Oct 2025)", "https://www.regeringen.se/rattsliga-dokument/statens-offentliga-utredningar/2025/10/sou-2025101/"),
          ],
          note: "The proposal still needs a government bill and a Riksdag vote. In the meantime the government designated the authorities by decision on 4 June 2026, until 31 December 2026 (see the June 2026 entry). The European Commission's list of 25 November 2026 still marked PTS's designation as pending final adoption.",
        },
      ],
      news: [
        {
          date: "2026-02-25", title: "Sweden publishes national AI strategy",
          summary: "The strategy and action plan set a goal of a top-ten global position in AI. Most measures were already adopted in 2025 in response to the AI Commission.",
          level: "single",
          sources: [
            S("Government.se", "https://www.government.se/information-material/2026/02/swedens-ai-strategy/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ AUSTRIA
    {
      id: "at", name: "Austria", flag: "🇦🇹", region: "Central Europe (EU)", group: "Europe", geo: [16.37, 48.21], isoN: "040",
      stance: "Strategy since 2021 and an AI Service Desk at the regulator RTR, with a draft law of December 2026 to place the AI Act authority there",
      summary:
        "Austria's AI strategy, 'AIM AT 2030', dates from 2021, with a 2024 implementation plan across twelve ministries. It set up an AI Service Desk at the regulator RTR as an information hub and planned to turn it into a full AI authority. By late November 2026 it had still not named its AI Act single point of contact to the European Commission. On 16 December 2026 the government sent a draft AI implementing law out for consultation until 27 January 2027; it would set up an AI market-surveillance authority at RTR as single point of contact and is meant to take effect on 1 April 2027. A new AI agenda, presented in November 2026, is also in consultation and is to lead to a coordinated national strategy in the first half of 2027.",
      glance: { firstStrategy: "2021", latestStrategy: "2021 (AIM AT 2030)", newestBody: "RTR AI Service Desk", newestBodyDate: "2024" },
      stats: { population: { v: 9208163, year: 2025 }, gdpPerCapita: { v: 62930, year: 2025 }, internet: { v: 91.9, year: 2025 } },
      oxford: { rank: 20, scores: [66.0, 61.39, 87.0, 81.6, 58.06, 79.69] },
      msAdoption: { h1_2025: 29.1, h2_2025: 31.4, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2021",
          text: "Austria's national AI strategy, 'Artificial Intelligence Mission Austria 2030' (AIM AT 2030), was published in 2021. It sets three goals: human-centred AI for the common good, Austria as a research location, and competitiveness.",
          level: "single",
          sources: [
            S("EU Digital Skills & Jobs - Austria AIM AT 2030", "https://digital-skills-jobs.europa.eu/en/initiatives/national-strategies/austria-artificial-intelligence-mission-2030-aim-2030"),
          ],
        },
        {
          topic: "Institutions", date: "2024",
          text: "An AI Service Desk at the regulator RTR acts as a public contact point and information hub supporting implementation of the EU AI Act. It is advised by an AI Advisory Board.",
          level: "single",
          sources: [
            S("RTR - AI Service Desk", "https://www.rtr.at/rtr/service/ki-servicestelle/KI-Servicestelle.en.html"),
            S("European Commission - Market Surveillance Authorities under the AI Act (updated 25 Nov 2026)", "https://digital-strategy.ec.europa.eu/en/policies/market-surveillance-authorities-under-ai-act"),
          ],
          note: "The government's plan is to upgrade it into a full AI authority. Some third-party sites already describe RTR as the enforcement authority, which official sources do not confirm. The European Commission's list of single points of contact, updated on 25 November 2026, still named no authority for Austria. On 16 December 2026 the government sent out a draft law that would set up the AI market-surveillance authority at RTR (see the December 2026 entry).",
        },
      ],
      news: [
      ],
    },

    // ------------------------------------------------------------------ PORTUGAL
    {
      id: "pt", name: "Portugal", flag: "🇵🇹", region: "Southern Europe (EU)", group: "Europe", geo: [-9.14, 38.72], isoN: "620",
      stance: "Language sovereignty: a fully open national LLM for European Portuguese, with a National AI Agenda for 2026 to 2030",
      summary:
        "Portugal's flagship AI project is Amália, an open large language model for European Portuguese. It was announced by the Prime Minister in November 2024 and released openly in July 2026. In January 2026 the government approved a National AI Agenda (ANIA) with an action plan for 2026 to 2030 and more than €400 million of investment, mostly from EU funds. In September 2025 the government said it would name ANACOM, the communications regulator, as its main EU AI Act market-surveillance authority.",
      glance: { firstStrategy: "2019", latestStrategy: "2026 (National AI Agenda, ANIA)", newestBody: "ANACOM (AI Act authority)", newestBodyDate: "2025-09" },
      stats: { population: { v: 10804871, year: 2025 }, gdpPerCapita: { v: 32082, year: 2025 }, internet: { v: 88.5, year: 2024 } },
      oxford: { rank: 28, scores: [57.5, 55.38, 93.55, 81.87, 52.86, 69.68] },
      msAdoption: { h1_2025: 22.4, h2_2025: 24.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2019",
          text: "Portugal's national AI strategy, 'AI Portugal 2030', was published in 2019 as part of the INCoDe.2030 digital-skills initiative.",
          level: "corroborated",
          sources: [
            S("EU Digital Skills & Jobs - AI Portugal 2030", "https://digital-skills-jobs.europa.eu/en/initiatives/national-strategies/portugal-national-artificial-intelligence-strategy-ai-portugal-2030"),
            S("Portugal Digital - Estratégia Nacional de Inteligência Artificial", "https://digital.gov.pt/en/estrategia-digital/plano-de-acao-para-a-transicao-digital/estrategias-para-a-transicao-digital/estrategia-nacional-de-inteligencia-artificial"),
          ],
          note: "Sources give February, April or June 2019 for the launch.",
        },
        {
          topic: "Research & models", date: "2026-07-01",
          text: "Portugal released Amália, an open large language model for European Portuguese, in July 2026. The model, training data and code are all open, and it builds on the European EuroLLM-9B model.",
          level: "verified",
          sources: [
            S("The Next Web - Portugal open-sources Amália", "https://thenextweb.com/news/portugal-open-source-ai-model-amalia"),
            S("Cybernews - Portugal launches its own open-source AI model", "https://cybernews.com/ai-news/portugal-ai-model/"),
            S("EU Interoperable Europe - Portugal launches open source AI", "https://interoperable-europe.ec.europa.eu/collection/open-source-observatory-osor/news/portugal-launches-open-source-ai-drive-digital-sovereignty"),
          ],
          note: "Reported funding varies (about €5.5M vs €7M by 2027).",
        },
        {
          topic: "Research & models", date: "2024-11",
          text: "Prime Minister Luís Montenegro first announced the national LLM at Web Summit in November 2024.",
          level: "single",
          sources: [
            S("Instituto de Telecomunicações - AMALIA: the first Portuguese-language LLM", "https://www.it.pt/News/NewsPost/5065"),
          ],
        },
        {
          topic: "Regulation", date: "2025-09",
          text: "In September 2025 the government said it would name ANACOM, the communications regulator, as Portugal's main EU AI Act market-surveillance authority and as the contact point for companies and citizens.",
          level: "corroborated",
          sources: [
            S("ECO - Anacom quer \"regras claras\" para implementar IA e promoção de \"ambientes de teste\" (19 Sep 2025)", "https://eco.sapo.pt/2025/09/19/anacom-quer-regras-claras-para-implementar-ia-e-promocao-de-ambientes-de-teste/"),
            S("Pplware - ANACOM vai regular inteligência artificial em Portugal (20 Sep 2025)", "https://pplware.sapo.pt/internet/anacom-vai-regular-inteligencia-artificial-em-portugal/"),
          ],
          note: "Secretary of State Bernardo Correia said the government 'intends to appoint' ANACOM. Whether the law or decree making the designation has been adopted was not confirmed when checked on 6 Dec 2026. Law-firm sources (Andersen, CMS) were replaced on 6 Dec 2026 under the sourcing rules.",
        },
      ],
      news: [
        {
          date: "2026-07-01", title: "Amália, an open LLM for European Portuguese, released",
          summary: "It is released as a platform for others to build on, not a consumer chatbot.",
          level: "verified",
          sources: [
            S("The Next Web", "https://thenextweb.com/news/portugal-open-source-ai-model-amalia"),
            S("Cybernews", "https://cybernews.com/ai-news/portugal-ai-model/"),
            S("ActuIA - Portugal delivered its own for €7 million", "https://www.actuia.com/en/news/while-france-debates-ai-sovereignty-portugal-delivered-its-own-for-eur7-million/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ GREECE
    {
      id: "gr", name: "Greece", flag: "🇬🇷", region: "Southern Europe (EU)", group: "Europe", geo: [23.73, 37.98], isoN: "300",
      stance: "Partnership-driven: OpenAI in schools, an EU AI Factory and a new national supercomputer, with a national AI Act law passed in 2026",
      summary:
        "Greece signed one of the first national education deals with OpenAI in 2025, bringing ChatGPT Edu into secondary schools. It hosts 'Pharos', one of the EU's first seven AI Factories, built around the new Daedalus national supercomputer. In July 2026 Parliament passed a law applying the EU AI Act, with the data protection authority as the main market-surveillance body, and Law 5364/2026, in force since 4 December 2026, sets rules for AI and algorithms at work and protects platform workers.",
      glance: { firstStrategy: "2024", latestStrategy: "2024 (AI Blueprint)", newestBody: "Pharos AI Factory", newestBodyDate: "2024-12" },
      stats: { population: { v: 10413962, year: 2025 }, gdpPerCapita: { v: 26948, year: 2025 }, internet: { v: 86.3, year: 2024 } },
      oxford: { rank: 42, scores: [76.5, 52.39, 75.53, 78.76, 41.5, 62.47] },
      msAdoption: { h1_2025: 17.7, h2_2025: 19.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2024-11",
          text: "In November 2024 a high-level advisory committee chaired by MIT professor Constantinos Daskalakis published the 'Blueprint for Greece's AI Transformation', which sets eight principles and six flagship programmes.",
          level: "corroborated",
          sources: [
            S("Special Secretariat of Foresight - Blueprint for Greece's AI Transformation (PDF)", "https://foresight.gov.gr/wp-content/uploads/2024/11/Blueprint_GREECES_AI_TRANSFORMATION.pdf"),
            S("US Trade.gov - Greece National AI Strategy", "https://www.trade.gov/market-intelligence/greece-national-ai-strategy"),
            S("OECD - EU Coordinated Plan on AI progress: Greece", "https://www.oecd.org/en/publications/progress-in-implementing-the-european-union-coordinated-plan-on-artificial-intelligence-volume-1_6d530a88-en/greece_e5215c30-en.html"),
          ],
        },
        {
          topic: "Skills & education", date: "2025-09-05",
          text: "On 5 September 2025 OpenAI and the Greek government launched 'OpenAI for Greece', bringing ChatGPT Edu into secondary schools and supporting start-ups, with the Onassis Foundation and Endeavor Greece.",
          level: "verified",
          sources: [
            S("OpenAI - OpenAI and Greek Government launch 'OpenAI for Greece'", "https://openai.com/global-affairs/openai-for-greece/"),
            S("Tech.eu - OpenAI to roll out ChatGPT Edu in Greek schools", "https://tech.eu/2025/09/08/openai-to-roll-out-chatgpt-edu-in-greek-schools-and-support-startups/"),
            S("Global Government Forum - Greek government strikes deal with OpenAI", "https://www.globalgovernmentforum.com/greek-government-strikes-deal-with-open-ai-to-use-tools-for-education-and-start-ups/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2024-12",
          text: "Pharos, the Greek AI Factory, was selected in December 2024 as one of the EU's first seven AI Factories. It has a €30 million budget split equally between EuroHPC and Greece.",
          level: "corroborated",
          sources: [
            S("FORTH-ICS - Pharos, the Greek AI Factory", "https://www.ics.forth.gr/new/15925"),
            S("EuroHPC JU - AI Factory Greece", "https://www.eurohpc-ju.europa.eu/ai-factories/greece_en"),
            S("Greek News Agenda - Pharos AI Factory and a Greek LLM", "https://www.greeknewsagenda.gr/faros-ai-factory-greek-llm/"),
          ],
        },
      ],
      news: [
        {
          date: "2025-09-05", title: "OpenAI for Greece: ChatGPT Edu in secondary schools",
          summary: "The 'AI in Schools' rollout began with teacher training in 20 high schools. In April 2026 opposition MPs questioned the data-protection assessment.",
          level: "corroborated",
          sources: [
            S("OpenAI", "https://openai.com/global-affairs/openai-for-greece/"),
            S("To Vima - The introduction of ChatGPT Edu in Greek schools", "https://www.tovima.com/society/the-introduction-of-chatgpt-edu-in-greek-schools/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ LATVIA
    {
      id: "lv", name: "Latvia", flag: "🇱🇻", region: "Northern Europe (EU)", group: "Europe", geo: [24.11, 56.95], isoN: "428",
      stance: "Built a National AI Centre by law; AI Act coordination led by the digital ministry",
      summary:
        "Latvia passed a law in 2025 creating a National AI Centre that links government, industry and universities and can run a testing sandbox. The Ministry of Smart Administration and Regional Development (VARAM) leads its EU AI Act implementation. Since February 2026 the Ombudsman can ask for AI system documentation and technical testing.",
      glance: { firstStrategy: "2020", latestStrategy: "2020 (update in drafting)", newestBody: "National AI Centre", newestBodyDate: "2025-03" },
      stats: { population: { v: 1847785, year: 2025 }, gdpPerCapita: { v: 26312, year: 2025 }, internet: { v: 92.7, year: 2024 } },
      oxford: { rank: 51, scores: [72.5, 53.07, 82.35, 81.44, 37.18, 47.58] },
      msAdoption: null,
      facts: [
        {
          topic: "Strategy & readiness", date: "2020-02-04",
          text: "On 4 February 2020 Latvia adopted the report 'On the Development of Artificial Intelligence Solutions', its first government AI policy document, prepared by VARAM.",
          level: "corroborated",
          sources: [
            S("VARAM - Minister Pūce: AI solutions should boost economic productivity", "https://www.varam.gov.lv/en/article/minister-puce-artificial-intelligence-solutions-should-be-used-boost-economic-productivity"),
            S("EC AI Watch - Latvia AI strategy report (Internet Archive copy; the page has since been removed)", "https://web.archive.org/web/20260608023305/https://ai-watch.ec.europa.eu/countries/latvia-0/latvia-ai-strategy-report_en"),
          ],
        },
        {
          topic: "Institutions", date: "2025-03-06",
          text: "On 6 March 2025 the Saeima passed the Artificial Intelligence Centre Law in its final reading (73 votes to 9). It set up a National AI Centre as a foundation of three ministries, the ICT industry association and the universities' association, to be established by 31 March, with the right to run a regulatory sandbox for testing AI systems.",
          level: "corroborated",
          sources: [
            S("LSM English (Latvian Public Media) - Latvia to set up AI Center by end of March (6 Mar 2025)", "https://eng.lsm.lv/article/politics/saeima/06.03.2025-latvia-to-set-up-ai-center-by-end-of-march.a590506/"),
            S("Research Latvia (Labs of Latvia) - National Artificial Intelligence Center will be established in Latvia (6 Mar 2025)", "https://researchlatvia.gov.lv/en/national-artificial-intelligence-center-will-be-established-latvia"),
          ],
          note: "LSM was read in a browser because it blocks automated requests.",
        },
        {
          topic: "Regulation", date: "2025-02",
          text: "VARAM, the Ministry of Smart Administration and Regional Development, leads coordination of Latvia's EU AI Act implementation.",
          level: "single",
          sources: [
            S("VARAM - Government examines implementation plan for the AI Act", "https://www.varam.gov.lv/en/article/latvia-takes-step-towards-safe-and-responsible-artificial-intelligence-government-examines-implementation-plan-ai-act"),
          ],
        },
      ],
      news: [
        {
          date: "2025-03-06", title: "National AI Centre created by law",
          summary: "Latvia chose a dedicated national centre to coordinate AI between the state, business and academia.",
          level: "corroborated",
          sources: [
            S("LSM English (Latvian Public Media) - Latvia to set up AI Center by end of March (6 Mar 2025)", "https://eng.lsm.lv/article/politics/saeima/06.03.2025-latvia-to-set-up-ai-center-by-end-of-march.a590506/"),
            S("Research Latvia (Labs of Latvia) - National Artificial Intelligence Center will be established in Latvia (6 Mar 2025)", "https://researchlatvia.gov.lv/en/national-artificial-intelligence-center-will-be-established-latvia"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ ALBANIA
    {
      id: "al", name: "Albania", flag: "🇦🇱", region: "Southeast Europe", group: "Europe", geo: [19.82, 41.33], isoN: "008",
      stance: "Headline experiment: an AI 'minister' for public procurement",
      summary:
        "In September 2025 Prime Minister Edi Rama presented Diella, an AI system shown as an avatar, as a member of his new cabinet responsible for public procurement, a sector long flagged for corruption. Diella had already worked as a virtual assistant on the e-Albania services portal. The information society agency put a draft national AI strategy for 2025–2030 out for consultation in August 2025 and a draft AI law modelled on the EU AI Act in May 2026; neither is on record as adopted. Albania ratified the Council of Europe AI convention in December 2026.",
      glance: { firstStrategy: "—", latestStrategy: "2026 (draft National AI Strategy 2026–2030)", newestBody: "Diella (AI procurement 'minister')", newestBodyDate: "2025-09-11" },
      stats: { population: { v: 2349580, year: 2025 }, gdpPerCapita: { v: 12998, year: 2025 }, internet: { v: 85.9, year: 2024 } },
      oxford: { rank: 85, scores: [23.0, 51.21, 51.67, 68.95, 24.35, 41.6] },
      msAdoption: { h1_2025: 15.8, h2_2025: 16.5, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Public sector", date: "2025-09-11",
          text: "On 11 September 2025 Prime Minister Edi Rama presented Diella, an AI system, as a member of his new cabinet responsible for public procurement. He said tender decisions would move to it step by step to make them 'incorruptible'.",
          level: "verified",
          sources: [
            S("Gulf News - Albania appoints world's first AI-generated minister", "https://gulfnews.com/world/europe/albania-appoints-worlds-first-ai-generated-minister-to-combat-corruption-1.500266826"),
            S("bne IntelliNews - Albania names world's first AI-generated minister", "https://www.intellinews.com/albania-names-world-s-first-ai-generated-minister-as-rama-unveils-fourth-term-cabinet-400806/"),
            S("Gazeta Tema - Albania names virtual AI procurement minister", "https://english.gazetatema.net/politics/albania-names-virtual-ai-procurement-minister-i341814"),
            S("Espreso Global - Albania appoints world's first AI minister", "https://global.espreso.tv/russia-ukraine-war-albania-appoints-worlds-first-ai-minister"),
          ],
          note: "Sources describe her formal status differently ('minister', 'cabinet member'). How far tender decisions have actually moved to the system was not reported.",
        },
        {
          topic: "Public sector", date: "2025-01",
          text: "Before the appointment, Diella worked from January 2025 as a virtual assistant on the e-Albania government services platform.",
          level: "corroborated",
          sources: [
            S("Gulf News - Albania appoints world's first AI-generated minister to combat corruption (12 Sep 2025)", "https://gulfnews.com/world/europe/albania-appoints-worlds-first-ai-generated-minister-to-combat-corruption-1.500266826"),
            S("bne IntelliNews - Albania names world's first AI-generated minister as Rama unveils fourth-term cabinet", "https://www.intellinews.com/albania-names-world-s-first-ai-generated-minister-as-rama-unveils-fourth-term-cabinet-400806/"),
          ],
        },
      ],
      news: [
        {
          date: "2025-09-11", title: "Albania names an AI system as cabinet member for procurement",
          summary: "The move was presented as an anti-corruption measure, an area the EU has repeatedly flagged in Albania's accession reviews.",
          level: "verified",
          sources: [
            S("Gulf News - Albania appoints world's first AI-generated minister to combat corruption (12 Sep 2025)", "https://gulfnews.com/world/europe/albania-appoints-worlds-first-ai-generated-minister-to-combat-corruption-1.500266826"),
            S("bne IntelliNews - Albania names world's first AI-generated minister as Rama unveils fourth-term cabinet", "https://www.intellinews.com/albania-names-world-s-first-ai-generated-minister-as-rama-unveils-fourth-term-cabinet-400806/"),
            S("Espreso Global", "https://global.espreso.tv/russia-ukraine-war-albania-appoints-worlds-first-ai-minister"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ GEORGIA
    {
      id: "ge", name: "Georgia", flag: "🇬🇪", region: "South Caucasus", group: "Europe", geo: [44.79, 41.72], isoN: "268",
      stance: "Early stage: readiness assessment with the EU and UNESCO, strategy in development",
      summary:
        "Georgia has no adopted national AI strategy yet. In 2025 an EU- and UNESCO-backed readiness assessment began to identify institutional and regulatory gaps, and in 2026 the country was reported to be developing a strategy. Georgia signed the agreement founding the China-based World AI Cooperation Organization in July 2026, and parliament ratified it in December.",
      glance: { firstStrategy: "—", latestStrategy: "In development (2026)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 3935766, year: 2025 }, gdpPerCapita: { v: 9692, year: 2025 }, internet: { v: 83.8, year: 2024 } },
      oxford: { rank: 87, scores: [19.0, 49.35, 74.17, 47.44, 27.24, 34.63] },
      msAdoption: { h1_2025: 17.3, h2_2025: 18.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2025-05-12",
          text: "An AI readiness assessment based on UNESCO's methodology was commissioned for Georgia in May 2025, under a UNESCO partnership with the European Commission. The work covers a national steering committee, consultations with stakeholders, a policy-oriented country report and a national AI forum, and is meant to inform a national AI strategy.",
          level: "single",
          sources: [
            S("UN Global Marketplace (UNESCO) - Organization to complete the RAM and multistakeholder consultation, and preparation of AI readiness country report (12 May 2025)", "https://www.ungm.org/Public/Notice/266486"),
          ],
          note: "UNESCO's tender notice. The implementing firm's own pages (dropped as a consultancy source) dated the public kick-off to 26 September 2025 and a national forum to April 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-10",
          text: "Georgia was reported in October 2026 to be developing a national AI strategy and seeking closer EU research ties.",
          level: "single",
          sources: [S("Georgia Today - EU-Georgia collaboration is a win-win for AI research and innovation (10 Oct 2026)", "https://georgiatoday.ge/eu-georgia-collaboration-is-a-win-win-for-ai-research-and-innovation/")],
        },
      ],
      news: [
        {
          date: "2026-10", title: "Georgia developing a national AI strategy",
          summary: "A report on EU–Georgia research ties said Georgia is developing a national AI strategy while seeking closer European links.",
          level: "single",
          sources: [S("Georgia Today", "https://georgiatoday.ge/eu-georgia-collaboration-is-a-win-win-for-ai-research-and-innovation/")],
        },
      ],
    },

    // ------------------------------------------------------------------ ARMENIA
    {
      id: "am", name: "Armenia", flag: "🇦🇲", region: "South Caucasus", group: "Europe", geo: [44.51, 40.18], isoN: "051",
      stance: "Compute-first bet: the region's largest NVIDIA AI factory, backed by the government",
      summary:
        "Armenia's AI story centres on Firebird, a Yerevan- and San Francisco-based company building an NVIDIA-powered AI factory with government backing. It was announced as a $500 million project in June 2025, secured a US export licence for tens of thousands of GPUs in 2026, and opened in Hrazdan in August 2026. The same month parliament voted to rename the high-tech ministry the Ministry of High-Tech Industry and Artificial Intelligence, and in November the government approved a seven-year programme on robotics and physical AI at three universities. Gen-AI use, at around 6.6%, remains among the lowest in this set.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "Firebird AI factory (Hrazdan)", newestBodyDate: "2026-08-08" },
      stats: { population: { v: 3086700, year: 2025 }, gdpPerCapita: { v: 9474, year: 2025 }, internet: { v: 81.3, year: 2024 } },
      oxford: { rank: 103, scores: [27.0, 41.02, 56.75, 57.4, 24.37, 27.75] },
      msAdoption: { h1_2025: 6.2, h2_2025: 6.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2025-06",
          text: "In June 2025 Firebird announced a $500 million AI factory project in Armenia with the Armenian government and NVIDIA, for launch in 2026.",
          level: "corroborated",
          sources: [
            S("EU4Digital - Landmark $500 million AI project to launch in Armenia", "https://eufordigital.eu/landmark-500-million-ai-project-to-launch-in-armenia/"),
            S("DCD - Firebird.ai launches 300MW Nvidia-powered AI data center in Armenia", "https://www.datacenterdynamics.com/en/news/firebirdai-launches-300mw-nvidia-powered-ai-data-center-in-armenia/"),
            S("ArkaTelecom - Firebird preparing to build $4 billion AI factory", "https://arkatelecom.am/en/news/telecom/firebird-is-preparing-to-begin-construction-of-4-billion-ai-factory-in-armenia/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2026-08-08",
          text: "Firebird opened the AI factory in Hrazdan on 8 August 2026, with remarks from Prime Minister Nikol Pashinyan and NVIDIA's Jensen Huang. It plans to scale beyond 70,000 GPUs and 300 MW by the end of 2027.",
          level: "verified",
          sources: [
            S("Prime Minister of Armenia - The Prime Minister attends the official opening of the Firebird AI factory (8 Aug 2026)", "https://primeminister.am/en/press-release/item/2026/08/08/Nikol-Pashinyan-visit-to-AI-factory"),
            S("The AI Insider - Firebird opens Armenia AI factory, plans 70,000-plus GPUs", "https://theaiinsider.tech/2026/08/09/firebird-opens-armenia-ai-factory-plans-70000-plus-nvidia-gpus-by-2027/"),
            S("Armenpress - 'The future is now,' Pashinyan says as Firebird opens AI megaproject (8 Aug 2026)", "https://armenpress.am/en/article/1257541"),
            S("ARKA - Firebird AI factory financed by Ardshinbank officially opens in Armenia", "https://arka.am/en/news/technology/firebird-ai-factory-financed-by-ardshinbank-officially-opens-in-armenia/"),
          ],
          note: "The 70,000-GPU and 300 MW figures are targets, not current capacity.",
        },
      ],
      news: [
        {
          date: "2026-08-08", title: "Firebird's NVIDIA AI factory opens in Hrazdan",
          summary: "Perplexity was named as an early customer. A second phase would bring total planned investment to about $4 billion.",
          level: "corroborated",
          sources: [
            S("The AI Insider - Firebird opens Armenia AI factory, plans 70,000-plus Nvidia GPUs by 2027 (9 Aug 2026)", "https://theaiinsider.tech/2026/08/09/firebird-opens-armenia-ai-factory-plans-70000-plus-nvidia-gpus-by-2027/"),
            S("Armenpress - 'The future is now,' Pashinyan says as Firebird opens AI megaproject (8 Aug 2026)", "https://armenpress.am/en/article/1257541"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ KUWAIT
    {
      id: "kw", name: "Kuwait", flag: "🇰🇼", region: "Middle East / Gulf", group: "Middle East", geo: [47.98, 29.38], isoN: "414",
      stance: "No adopted AI strategy or AI law; adoption led by the government IT agency",
      summary:
        "Kuwait has no adopted national AI strategy, though a draft for 2025–2028 was out by December 2024, and no dedicated AI law or regulator. The telecoms regulator CITRA said in November 2025 that it was updating its rules on AI use, and in 2026 it posted a guide to adopting AI for government and private bodies. Government adoption runs through the Central Agency for Information Technology, which reported more than 40,000 Copilot licences across 79 government entities in November 2026. Infrastructure constraints, including data centres and power, are a recurring concern.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 4865298, year: 2025 }, gdpPerCapita: { v: 32312, year: 2025 }, internet: { v: 100, year: 2025 } },
      oxford: { rank: 83, scores: [35.0, 53.31, 52.63, 51.43, 30.19, 38.01] },
      msAdoption: { h1_2025: 17.7, h2_2025: 19.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-11-09",
          text: "Kuwait's national AI strategy exists only as a draft for 2025–2028, out by December 2024; no adopted text has been found. Government AI adoption is led by the Central Agency for Information Technology (CAIT) under the Kuwait Vision 2035 plan: by November 2026 more than 40,000 Microsoft 365 Copilot licences had been activated across 79 government entities.",
          level: "single",
          sources: [
            S("Kuwait Times - Kuwait activates over 40,000 Copilot licenses in AI push (9 Nov 2026)", "https://kuwaittimes.com/article/53330/kuwait/kuwait-activates-over-40000-copilot-licenses-in-ai-push/"),
            S("Library of Congress - FALQs: AI regulations in the Gulf Cooperation Council member states, part two (Dec 2024)", "https://blogs.loc.gov/law/2024/12/falqs-ai-regulations-in-the-gulf-cooperation-council-member-states-part-two/"),
          ],
          note: "The draft strategy rests on the Library of Congress, which links to a file on CAIT's site that could not be opened when checked on 31 Dec 2026; the licence figures are from the Kuwait Times. The Kuwait Times report on the 2026 Kuwait Digital Transformation Conference mentions no strategy. An earlier version of this fact rested on a law firm's blog.",
        },
        {
          topic: "Regulation", date: "2025-11-16",
          text: "Kuwait has no dedicated AI law or AI regulator. In November 2025 the chairman of the telecoms regulator CITRA, Khaled Al-Zamil, said it was updating its rules on AI use to protect users, prevent misuse of data and set standards across sectors, with workshops and consultations to come first.",
          level: "single",
          sources: [
            S("Arab Times - Kuwait targets AI misuse with new regulations (16 Nov 2025)", "https://www.arabtimesonline.com/news/kuwait-targets-ai-misuse-with-new-regulations"),
          ],
          note: "An earlier version of this fact rested on a law firm's blog. Whether CITRA has since issued the updated rules was not confirmed.",
        },
      ],
      news: [
        {
          date: "2026-10-19", title: "France and Kuwait agree data and AI cooperation",
          summary: "During President Macron's visit, Kuwait and France signed eight agreements. One covers exploratory cooperation on data and AI between Kuwait's communications and IT authorities and the French company Pertimm.",
          level: "single",
          note: "Read in a browser; the page blocks automated requests.",
          sources: [
            { t: "bne IntelliNews (KUNA) - Macron begins Gulf tour in Kuwait with eight cooperation agreements (19 Oct 2026)", u: "https://www.intellinews.com/macron-begins-gulf-tour-in-kuwait-with-eight-cooperation-agreements-477038/" },
          ],
        },
        {
          date: "2026-02", title: "AI rollout runs into infrastructure limits",
          summary: "Analysts point to only five data centres, data-residency rules and an unreliable grid as hurdles.",
          level: "single",
          sources: [S("AGBI", "https://www.agbi.com/analysis/ai/2026/02/kuwaits-dedication-to-ai-rollout-faces-challenges/")],
        },
      ],
    },

    // ------------------------------------------------------------------ OMAN
    {
      id: "om", name: "Oman", flag: "🇴🇲", region: "Middle East / Gulf", group: "Middle East", geo: [58.41, 23.59], isoN: "512",
      stance: "Programme-driven: national AI programme (2024–2026) feeding a new digital-economy roadmap",
      summary:
        "Oman's Ministry of Transport, Communications and IT launched a National Programme for AI and Advanced Digital Technologies in 2024 under Vision 2040. It ran government pilots in health, justice and procurement, and planned an Omani language model. A public policy on the safe and ethical use of AI, for public and private bodies, was announced in May 2025. A 2026–2030 digital-economy roadmap followed in March 2026, a second phase of the AI programme to 2030 was set out in July, and a royal decree of April 2026 created an Artificial Intelligence Special Zone in Muscat. In December 2026 another royal decree ratified the agreement founding the China-based World AI Cooperation Organization, which Oman signed in July.",
      glance: { firstStrategy: "2022 (executive programme)", latestStrategy: "2024 (National AI Programme 2024–2026)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 5494691, year: 2025 }, gdpPerCapita: { v: 19947, year: 2025 }, internet: { v: 95.3, year: 2024 } },
      oxford: { rank: 61, scores: [88.5, 47.22, 72.0, 71.0, 40.29, 41.09] },
      msAdoption: { h1_2025: 22.6, h2_2025: 24.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2024-09",
          text: "In 2024 Oman launched a National Programme for AI and Advanced Digital Technologies (2024–2026) under Vision 2040, upgrading a 2022 executive programme.",
          level: "corroborated",
          sources: [
            S("MTCIT - Oman AI & Digital Future Program (2024–2026)", "https://mtcit.gov.om/media-4/news-announcements-11/news-85/oman-ai-digital-future-program-20242026-171"),
            S("Telecom Review - Oman launches National AI and Advanced Digital Technologies Program", "https://www.telecomreview.com/articles/reports-and-coverage/8411-oman-launches-national-ai-and-advanced-digital-technologies-program/"),
          ],
        },
        {
          topic: "Economy", date: "2026-03-10",
          text: "In March 2026 the ministry unveiled initiatives to expand the digital economy over the next five years.",
          level: "single",
          sources: [S("Muscat Daily - MTCIT unveils new drive to expand digital economy", "https://www.muscatdaily.com/2026/03/10/mtcit-unveils-new-drive-to-expand-digital-economy/")],
          note: "A secondary summary says the plan includes a national AI platform for government and more than RO 79 million invested in AI. This was not confirmed in official sources.",
        },
      ],
      news: [
        {
          date: "2026-03-10", title: "Ministry unveils a five-year drive to expand the digital economy",
          summary: "The initiatives follow Oman's national AI programme.",
          level: "single",
          sources: [S("Muscat Daily", "https://www.muscatdaily.com/2026/03/10/mtcit-unveils-new-drive-to-expand-digital-economy/")],
        },
      ],
    },

    // ------------------------------------------------------------------ MONGOLIA
    {
      id: "mn", name: "Mongolia", flag: "🇲🇳", region: "East Asia", group: "Asia-Pacific", geo: [106.92, 47.92], isoN: "496",
      stance: "A national big data and AI strategy adopted in 2025, plus a home-grown Mongolian-language LLM",
      summary:
        "Mongolia's digital ministry developed a National Strategy for Big Data and AI with UNDP in 2025, and the government adopted it in September 2025, with 66 measures for 2026–2030. A July 2026 amendment to the public information law requires human review when public bodies use AI in decisions that affect people's rights. Mongolia pitches its cold climate and energy mix for data centres. A local start-up, Egune AI, builds Mongolian-language models to keep the language from being sidelined by global AI.",
      glance: { firstStrategy: "2025", latestStrategy: "2025 (National Strategy for Big Data and AI)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 3568978, year: 2025 }, gdpPerCapita: { v: 7108, year: 2025 }, internet: { v: 85.1, year: 2024 } },
      oxford: { rank: 94, scores: [35.0, 44.37, 49.0, 69.4, 20.5, 33.84] },
      msAdoption: { h1_2025: 12.6, h2_2025: 14.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2025-02",
          text: "Mongolia's Ministry of Digital Development, Innovation and Communications worked with UNDP in 2025 to develop a national strategy for AI and big data, starting with a readiness assessment.",
          level: "single",
          sources: [
            S("Montsame - Mongolian Government developing a national strategy for AI and big data", "https://montsame.mn/en/read/361946"),
          ],
        },
        {
          topic: "Research & models", date: "2025",
          text: "Egune AI builds large language models specialised in the Mongolian language and culture, and received a $3.5 million investment from Golomt Bank.",
          level: "corroborated",
          sources: [
            S("Rest of World - Egune AI, the LLM that specializes in Mongolia's language", "https://restofworld.org/2025/mongolia-egune-ai-llm/"),
            S("The Fast Mode - Mongolian AI startup secures $3.5 million", "https://www.thefastmode.com/investments-and-expansions/41648-mongolian-ai-startup-secures-3-5-million-to-drive-national-ai-infrastructure"),
            S("FF News - Mongolian AI startup secures $3.5 million", "https://ffnews.com/newsarticle/funding/mongolian-ai-startup-secures-3-5-million-usd-to-advance-national-ai-infrastructure-and-digital-future/"),
          ],
        },
      ],
      news: [
        {
          date: "2025", title: "Egune AI raises $3.5M for Mongolian-language AI",
          summary: "The company frames its work as digital sovereignty for a small language.",
          level: "single",
          sources: [
            S("The Fast Mode", "https://www.thefastmode.com/investments-and-expansions/41648-mongolian-ai-startup-secures-3-5-million-to-drive-national-ai-infrastructure"),
            S("FF News", "https://ffnews.com/newsarticle/funding/mongolian-ai-startup-secures-3-5-million-usd-to-advance-national-ai-infrastructure-and-digital-future/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ BRUNEI
    {
      id: "bn", name: "Brunei", flag: "🇧🇳", region: "Southeast Asia", group: "Asia-Pacific", geo: [114.95, 4.89], isoN: "096",
      stance: "A Data and AI Strategy inside Digital Brunei 2030, with voluntary, ASEAN-aligned guidance and a data-protection law in force",
      summary:
        "Brunei governs AI through a voluntary Guide on AI Governance and Ethics from the regulator AITI (2025), aligned with the ASEAN guide and updated in a second edition in 2026. Its new Personal Data Protection Order applies to AI that processes personal data from 2026. In June 2026 the Digital Brunei Council launched Digital Brunei 2030, a five-year plan that includes a Data and AI Strategy and plans for an AI-capable data centre, a sovereign cloud and a Brunei language model.",
      glance: { firstStrategy: "2026 (Data and AI Strategy in Digital Brunei 2030)", latestStrategy: "2026 (Data and AI Strategy in Digital Brunei 2030)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 466330, year: 2025 }, gdpPerCapita: { v: 32235, year: 2025 }, internet: { v: 96.3, year: 2024 } },
      oxford: { rank: 97, scores: [31.0, 47.39, 35.06, 65.14, 25.37, 41.92] },
      msAdoption: null,
      facts: [
        {
          topic: "Regulation", date: "2025-04-11",
          text: "AITI issued a voluntary, risk-based Guide on AI Governance and Ethics for Brunei Darussalam in April 2025, drawing on the ASEAN Guide on AI Governance and Ethics.",
          level: "single",
          sources: [
            S("AITI - Guide on AI Governance and Ethics for Brunei Darussalam", "https://www.aiti.gov.bn/news/2025/guide-on-artificial-intelligence-governance-and-ethics-for-brunei-darussalam/"),
          ],
        },
        {
          topic: "Regulation", date: "2026-05-01",
          text: "AITI published a second edition of the guide in 2026, after a public consultation that began in November 2025.",
          level: "single",
          sources: [S("The Star - Brunei ramps up efforts to ensure ethical AI practices (1 May 2026)", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/01/brunei-ramps-up-efforts-to-ensure-ethical-ai-practices")],
        },
      ],
      news: [
        {
          date: "2026-05-01", title: "Second edition of Brunei's AI governance guide",
          summary: "It was updated after consultation with government, industry and academia.",
          level: "single",
          sources: [S("The Star", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/05/01/brunei-ramps-up-efforts-to-ensure-ethical-ai-practices")],
        },
      ],
    },

    // ------------------------------------------------------------------ TUNISIA
    {
      id: "tn", name: "Tunisia", flag: "🇹🇳", region: "North Africa", group: "Africa", geo: [10.18, 36.81], isoN: "788",
      stance: "A first national AI strategy for 2026–2030 after years of drafting, with adoption project by project",
      summary:
        "Four ministries agreed in 2022 to draft a national AI strategy, and Tunisia's strategy for 2026–2030 was presented to ministers in August 2026. In November 2026 the minister told parliament it had been validated and implementation had begun. Adoption runs project by project, including AI-assisted civil protection funded by a French development loan.",
      glance: { firstStrategy: "2026 (National AI Strategy 2026–2030)", latestStrategy: "2026 (National AI Strategy 2026–2030, validated)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 12348573, year: 2025 }, gdpPerCapita: { v: 4657, year: 2025 }, internet: { v: 76.5, year: 2024 } },
      oxford: { rank: 88, scores: [19.5, 43.61, 59.0, 51.19, 36.68, 36.76] },
      msAdoption: { h1_2025: 12.3, h2_2025: 12.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2022-02-19",
          text: "Tunisia's national AI Roadmap for 2021–2025 is not on record as an adopted document. On 19 February 2022 the ministers of communication technologies, industry, economy and higher education signed a memorandum to draft a national AI strategy and implementation plan. In February 2025 a communication technologies ministry official said the strategy was in its final drafting phase.",
          level: "single",
          note: "Each step rests on one outlet: the 2022 memorandum on WMC (with TAP), the 2025 statement on L'Économiste Maghrébin, citing Mosaïque FM. An earlier version of this fact cited OECD.AI for a completed 2021–2025 roadmap; no official text of such a roadmap was found.",
          sources: [
            S("WMC (TAP) - Tunisie : Quatre ministères se mobilisent en faveur de l'Intelligence artificielle (21 Feb 2022)", "https://www.webmanagercenter.com/2022/02/21/480963/tunisie-quatre-ministeres-se-mobilisent-en-faveur-de-lintelligence-artificielle/"),
            S("L'Économiste Maghrébin - La Tunisie finalise sa stratégie nationale pour l'intelligence artificielle (24 Feb 2025)", "https://www.leconomistemaghrebin.com/2025/02/24/tunisie-strategie-nationale-intelligence-artificielle-ia/"),
          ],
        },
        {
          topic: "Public sector", date: "2025-08",
          text: "Tunisia secured a 150 million dinar (about $51 million) loan from the French Development Agency to modernise civil protection, including AI-powered operations rooms and drones.",
          level: "corroborated",
          sources: [
            S("Ecofin - Tunisia plans $51 million AI and drones programme", "https://www.ecofinagency.com/news-digital/2708-48183-tunisia-plans-51-million-ai-and-drones-program-to-modernize-civil-protection-services"),
            S("iAfrica - Tunisia secures $51M loan to modernise civil protection with AI", "https://iafrica.com/tunisia-secures-51m-loan-to-modernize-civil-protection-with-ai-drones-and-digital-operations"),
          ],
        },
      ],
      news: [
        {
          date: "2026-05-22", title: "Customs adds AI to national screening",
          summary: "An AI-driven unit is being added to customs screening as part of a wider customs modernisation.",
          level: "single",
          sources: [S("TechAfrica News", "https://techafricanews.com/2026/05/22/tunisian-customs-integrates-artificial-intelligence-into-national-screening-system/")],
        },
      ],
    },

    // ------------------------------------------------------------------ BOTSWANA
    {
      id: "bw", name: "Botswana", flag: "🇧🇼", region: "Southern Africa", group: "Africa", geo: [25.91, -24.65], isoN: "072",
      stance: "Policy in final drafting after a UNESCO readiness assessment",
      summary:
        "Botswana has been finalising its first National AI Policy after a UNESCO readiness assessment, but none had been adopted by mid-December 2026; in July 2026 a draft was reported to be under debate by stakeholders. A draft National Data Policy and a Data Strategy for 2027–2032 were under review in late 2026, and a state-run Tier III national data centre opened in November 2025.",
      glance: { firstStrategy: "—", latestStrategy: "Draft National AI Policy (2025–26)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 2562122, year: 2025 }, gdpPerCapita: { v: 7778, year: 2025 }, internet: { v: 57.5, year: 2024 } },
      oxford: { rank: 109, scores: [19.5, 40.13, 60.63, 39.11, 27.83, 32.04] },
      msAdoption: { h1_2025: 12.8, h2_2025: 13.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2025-08-13",
          text: "In August 2025 the government said it was finalising a National AI Policy following an AI readiness assessment carried out with UNESCO. Assistant Minister of Communications and Innovation Shawn Ntlhaile said so at the Botswana Tech Summit.",
          level: "single",
          sources: [
            S("Daily News (Botswana Government) - Artificial Intelligence Policy in final stage (13 Aug 2025) (Internet Archive copy)", "https://web.archive.org/web/20261017042303/https://dailynews.gov.bw/news-detail/88106"),
          ],
          note: "The Daily News page returned a server error on 6 Dec 2026; the Internet Archive copy of 17 Oct 2026 was read. No adoption of the policy was found when checked on 6 Dec 2026.",
        },
      ],
      news: [
        {
          date: "2026-05", title: "Government ties AI and broadband to Vision 2036",
          summary: "At the Huawei ICT Congress, officials linked AI to the Economic Transformation Plan introduced in 2025.",
          level: "corroborated",
          sources: [
            S("BW Tech Zone - Botswana bets on AI and broadband", "https://www.bwtechzone.com/2026/05/botswana-bets-on-ai-and-broadband-to.html"),
            S("Broadcast Media Africa - Botswana partners with Huawei for AI", "https://news.broadcastmediaafrica.com/2026/05/11/botswana-partners-with-huawei-for-ai-and-rural-connectivity-solutions/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ SIERRA LEONE
    {
      id: "sl", name: "Sierra Leone", flag: "🇸🇱", region: "West Africa", group: "Africa", geo: [-13.23, 8.48], isoN: "694",
      stance: "Problem-first: World Bank-backed readiness work feeding a national AI strategy",
      summary:
        "Sierra Leone's communications ministry, with the World Bank, began a national AI readiness assessment in October 2025. It is developing a national AI strategy aimed at specific national problems. The World Bank published the resulting Sierra Leone AI Readiness Diagnostic in November 2026, with a sequenced roadmap for government; the strategy itself had not been issued by late December 2026. With about 25% internet use and an AI-readiness rank of 159th of 196, access is the binding constraint.",
      glance: { firstStrategy: "—", latestStrategy: "In development (2026, with World Bank)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 8819794, year: 2025 }, gdpPerCapita: { v: 846, year: 2025 }, internet: { v: 25.1, year: 2024 } },
      oxford: { rank: 175, scores: [27.5, 25.64, 15.92, 15.28, 10.91, 31.16] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null, regional: true },
      facts: [
        {
          topic: "Strategy & readiness", date: "2025-10",
          text: "In October 2025 the Ministry of Communication, Technology and Innovation and the World Bank launched a national AI readiness assessment covering compute, skills, and policy and regulation.",
          level: "corroborated",
          sources: [
            S("Ecofin - Sierra Leone, World Bank launch AI readiness assessment", "https://www.ecofinagency.com/news-digital/0310-49267-sierra-leone-world-bank-launch-ai-readiness-assessment-to-drive-inclusive-digital-transformation"),
            S("iAfrica - Sierra Leone launches national AI readiness assessment", "https://iafrica.com/sierra-leone-launches-national-ai-readiness-assessment-with-world-bank-support/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-05",
          text: "In May 2026 the government held stakeholder consultations on a national AI strategy being developed with the World Bank Group.",
          level: "single",
          sources: [
            S("Ecofin - Sierra Leone advances national AI strategy", "https://www.ecofinagency.com/news-digital/2605-55944-sierra-leone-advances-national-ai-strategy-to-support-digital-expansion"),
            S("Premier Media - Sierra Leone advances national AI strategy", "https://www.premiermedia-sl.com/sierra-leone-advances-national-ai-strategy-to-support-digital-expansion/"),
          ],
          note: "Premier Media republishes Ecofin's report word for word, so this counts as one source.",
        },
      ],
      news: [
        {
          date: "2026-05", title: "Consultations on a national AI strategy",
          summary: "A three-day consultation brought together media, civil society, public institutions and business.",
          level: "single",
          sources: [
            S("Ecofin", "https://www.ecofinagency.com/news-digital/2605-55944-sierra-leone-advances-national-ai-strategy-to-support-digital-expansion"),
            S("Premier Media", "https://www.premiermedia-sl.com/sierra-leone-advances-national-ai-strategy-to-support-digital-expansion/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ TOGO
    {
      id: "tg", name: "Togo", flag: "🇹🇬", region: "West Africa", group: "Africa", geo: [1.23, 6.13], isoN: "768",
      stance: "Ministry-by-ministry adoption while a national strategy is drafted",
      summary:
        "Togo is drafting a national AI strategy, starting with AI use in public administration. Meanwhile individual ministries are deploying AI, such as an AI market-fraud platform launched in 2026, and Togo AI Lab is building datasets and tools for Togolese languages. In July 2026 Togo signed the agreement creating the China-based World AI Cooperation Organization (WAICO).",
      glance: { firstStrategy: "—", latestStrategy: "In drafting (2025–26)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 8591626, year: 2025 }, gdpPerCapita: { v: 1384, year: 2025 }, internet: { v: 39.5, year: 2024 } },
      oxford: { rank: 124, scores: [16.0, 32.13, 55.0, 41.04, 12.04, 35.37] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null, regional: true },
      facts: [
        {
          topic: "Strategy & readiness", date: "2025-12",
          text: "In December 2025 Togo was reported to be drafting a national AI strategy to guide AI use in public administration.",
          level: "single",
          sources: [S("Togo First - Togo drafts national strategy to guide the use of AI", "https://www.togofirst.com/en/itc/0112-17691-togo-drafts-national-strategy-to-guide-the-use-of-artificial-intelligence")],
        },
        {
          topic: "Public sector", date: "2026-03-12",
          text: "On 12 March 2026 the economy minister launched a Digital Market Intelligence platform that uses AI and data analytics to detect fraud involving consumer goods.",
          level: "single",
          sources: [S("Togo First - Togo deploys digital intelligence platform to combat market fraud", "https://www.togofirst.com/en/economic-governance/1303-18457-togo-deploys-digital-intelligence-platform-to-combat-market-fraud")],
        },
      ],
      news: [
        {
          date: "2026-07", title: "AI project for Togo's national languages presented in Geneva",
          summary: "Togo AI Lab, with Zindi and Umbaji, aims to collect speech and translation data for 50 Togolese languages.",
          level: "single",
          sources: [S("Togo First - Togo unveils AI project to promote national languages", "https://www.togofirst.com/en/culture/1407-19561-togo-unveils-ai-project-to-promote-national-languages")],
        },
      ],
    },

    // ------------------------------------------------------------------ EL SALVADOR
    {
      id: "sv", name: "El Salvador", flag: "🇸🇻", region: "Central America", group: "Americas", geo: [-89.19, 13.69], isoN: "222",
      stance: "Deregulatory 'AI sandbox' bet: promotion law, national agency, Big Tech deals",
      summary:
        "El Salvador passed a Law for the Promotion of AI and Technologies in February 2025, creating a National AI Agency (ANIA) and offering light regulation and tax incentives. A 2025 agency resolution requires those who use AI for consequential decisions, such as credit, hiring or medical diagnosis, to register their systems. The country signed a letter of intent with NVIDIA, and in May 2026 published a National AI Strategy that targets a large AI share of GDP. Much of the coverage is government-aligned, and critics question the claims.",
      glance: { firstStrategy: "2026", latestStrategy: "2026 (National AI Strategy)", newestBody: "National AI Agency (ANIA)", newestBodyDate: "2025-02-26" },
      stats: { population: { v: 6365503, year: 2025 }, gdpPerCapita: { v: 5767, year: 2025 }, internet: { v: 66.5, year: 2024 } },
      oxford: { rank: 104, scores: [12.0, 32.62, 49.75, 64.19, 28.58, 52.9] },
      msAdoption: { h1_2025: 14.6, h2_2025: 16.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2025-02-26",
          text: "On 26 February 2025 the Legislative Assembly passed the Law for the Promotion of Artificial Intelligence and Technologies. It creates a National AI Agency (ANIA) under the presidency to promote and regulate AI.",
          level: "verified",
          sources: [
            S("El Salvador in English - El Salvador pioneers AI law", "https://elsalvadorinenglish.com/2025/02/27/el-salvador-pioneers-global-innovation-with-groundbreaking-artificial-intelligence-law/"),
            S("US Trade.gov - El Salvador ICT: Artificial Intelligence Law", "https://www.trade.gov/market-intelligence/el-salvador-ict-artificial-intelligence-law"),
            S("Diario El Mundo - Aprobada ley de Inteligencia Artificial (26 Feb 2025)", "https://diario.elmundo.sv/politica/aprobada-ley-inteligencia-artificial-desarrolladores-registrados-tendran-beneficios"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-04",
          text: "In April 2025 El Salvador signed a letter of intent with NVIDIA to develop sovereign AI capabilities, including a first national AI lab.",
          level: "single",
          sources: [
            S("DCD - El Salvador becomes first country to receive sovereign quota of Nvidia B300 chips (mentions the letter of intent)", "https://www.datacenterdynamics.com/en/news/el-salvador-becomes-first-country-to-receive-sovereign-quota-of-nvidia-b300-chips/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-05-15",
          text: "ANIA published a National AI Strategy on 15 May 2026. The government says it aims for AI to contribute to 20% of GDP.",
          level: "corroborated",
          sources: [
            S("El Salvador in English - El Salvador unveils 2026 National AI Strategy", "https://elsalvadorinenglish.com/2026/05/15/el-salvador-unveils-2026-national-ai-strategy-a-new-blueprint-for-global-sovereign-ai/"),
            S("DPL News - El Salvador: national AI strategy aims for AI to contribute 20% of GDP", "https://dplnews.com/?p=321516"),
          ],
          note: "The 20% target is the government's claim, and no independent assessment was found.",
        },
      ],
      news: [
        {
          date: "2026-10-20", title: "El Salvador joins the AI Index adopters",
          summary: "El Salvador scored 37.9 out of 100 in the fourth Latin American AI Index (ILIA), published by Chile's CENIA and ECLAC on 20 October, entering the 'adopters' group (35 to 60 points) for the first time.",
          level: "verified",
          sources: [
            S("CENIA - ILIA 2026: 4th edition of the Latin American AI Index (20 Oct 2026, Spanish)", "https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/"),
            S("Bloomberg Línea - Los países de América Latina más preparados para la IA, según ranking de Cepal (22 Oct 2026)", "https://www.bloomberglinea.com/tecnologia/los-paises-de-america-latina-mas-preparados-para-la-inteligencia-artificial-segun-ranking-de-cepal/"),
            S("Infobae - Lo que el Índice Latinoamericano de IA expone sobre El Salvador (21 Oct 2026)", "https://www.infobae.com/el-salvador/2026/10/21/lo-que-el-indice-latinoamericano-de-inteligencia-artificial-expone-sobre-las-fortalezas-y-las-brechas-de-el-salvador-frente-a-sus-vecinos-centroamericanos/"),
            S("Revista E&N - Ranking de Centroamérica en el Índice Latinoamericano de IA de CEPAL 2026 (21 Oct 2026)", "https://www.revistaeyn.com/inteligencia-eyn/ranking-de-centroamerica-en-el-indice-latinoamericano-de-ia-de-cepal-2026-FL32395716"),
          ],
        },
        {
          date: "2026-05-15", title: "National AI Strategy published",
          summary: "It is built around innovation, sovereignty, human potential and 'abundance', with a deliberately minimal regulatory posture.",
          level: "single",
          sources: [
            S("El Salvador in English", "https://elsalvadorinenglish.com/2026/05/15/el-salvador-unveils-2026-national-ai-strategy-a-new-blueprint-for-global-sovereign-ai/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ PANAMA
    {
      id: "pa", name: "Panama", flag: "🇵🇦", region: "Central America", group: "Americas", geo: [-79.52, 8.98], isoN: "591",
      stance: "Strategy approved in 2026; a first AI bill passed the legislature but was returned with a partial veto",
      summary:
        "Panama's Cabinet approved a National AI Strategy on 11 August 2026. In the same month the National Assembly passed a bill on 'adaptive governance' of AI. On 28 September President José Raúl Mulino returned it to the Assembly with a partial objection instead of signing it.",
      glance: { firstStrategy: "2026", latestStrategy: "2026 (approved by Cabinet)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 4571189, year: 2025 }, gdpPerCapita: { v: 19790, year: 2025 }, internet: { v: 72.8, year: 2024 } },
      oxford: { rank: 102, scores: [23.0, 53.03, 41.75, 61.33, 20.84, 30.73] },
      msAdoption: { h1_2025: 20.3, h2_2025: 21.5, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-08-11",
          text: "Panama's Cabinet Council approved the National AI Strategy on 11 August 2026 by Cabinet Resolution No. 75, published in the Official Gazette on 18 August. The strategy was drawn up by the AI subcommission of the National Commission for Critical and Emerging Technologies, coordinated by the science secretariat, Senacyt, and was presented with the Ministry of the Presidency.",
          level: "corroborated",
          sources: [
            S("Gaceta Oficial - No. 30592-A, Resolución de Gabinete N° 75 que aprueba la Estrategia Nacional de Inteligencia Artificial (18 Aug 2026)", "https://www.gacetaoficial.gob.pa/storage/gacetas/2026/08/30592_A/GacetaNo_30592a_20260818.pdf"),
            S("Panamá América - Estrategia Nacional de IA: el plan para convertir a Panamá en 'hub' tecnológico (11 Aug 2026)", "https://www.panamaamerica.com.pa/sociedad/estrategia-nacional-de-ia-el-plan-para-convertir-panama-en-hub-tecnologico-1265071"),
          ],
          note: "Panamá América gives the number as Resolution 89-26; the Gazette's contents page lists it as Resolution No. 75 of 11 August 2026. The Gazette's resolution pages are images and their text could not be read. A reprint on newsinamerica.com and a claim that a microelectronics strategy was approved alongside it were removed on 6 Dec 2026; a La Estrella de Panamá original was not found.",
        },
        {
          topic: "Regulation", date: "2026-08",
          text: "In August 2026 the National Assembly passed Bill 588, proposed by deputy Jorge Bloise, which establishes 'adaptive governance' of AI. It was on the plenary agenda for second debate on 13 August and was then sent to the President, who returned it with a partial objection on 28 September.",
          level: "single",
          sources: [
            S("Asamblea Nacional - Acta de la sesión ordinaria del 13 de agosto de 2026 (PDF)", "https://s3-legispan.asamblea.gob.pa/legispan/ACTAS/2020/2026/PLENO/2026_8_13_A_PLENO.pdf"),
            S("Panamá América - Presidente Mulino objeta ocho proyectos de ley en solo dos días (4 Oct 2026)", "https://www.panamaamerica.com.pa/sociedad/presidente-mulino-objeta-ocho-proyectos-de-ley-en-solo-dos-dias-1267051"),
          ],
          note: "The Assembly's minutes list the bill for second debate but the session ended before it was reached; the date of the final vote was not found. That the Assembly passed it follows from the President's objection. A law-firm blog was removed as a source on 6 Dec 2026.",
        },
      ],
      news: [
        {
          date: "2026-10-20", title: "Panama 39.3 in the 2026 Latin American AI Index",
          summary: "In the fourth Latin American AI Index (ILIA), published by Chile's CENIA and ECLAC on 20 October, Panama scored 39.3 out of 100, placing it among the 'adopters' (35 to 60 points), behind Costa Rica and the Dominican Republic.",
          level: "verified",
          sources: [
            S("CENIA - ILIA 2026: 4th edition of the Latin American AI Index (20 Oct 2026, Spanish)", "https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/"),
            S("Bloomberg Línea - Los países de América Latina más preparados para la IA, según ranking de Cepal (22 Oct 2026)", "https://www.bloomberglinea.com/tecnologia/los-paises-de-america-latina-mas-preparados-para-la-inteligencia-artificial-segun-ranking-de-cepal/"),
            S("Revista E&N - Ranking de Centroamérica en el Índice Latinoamericano de IA de CEPAL 2026 (21 Oct 2026)", "https://www.revistaeyn.com/inteligencia-eyn/ranking-de-centroamerica-en-el-indice-latinoamericano-de-ia-de-cepal-2026-FL32395716"),
          ],
        },
        {
          date: "2026-09-23", title: "Panama pitches itself to Google, Meta, NVIDIA, Microsoft and Anthropic",
          summary: "Officials presented investment opportunities to AI companies in New York.",
          level: "single",
          sources: [S("Newsroom Panama - What do the AI giants see in Panama?", "https://newsroompanama.com/2026/09/23/what-do-the-ai-giants-see-in-panama-google-meta-nvidia-microsoft-anthropic/")],
        },
      ],
    },

    // ------------------------------------------------------------------ PARAGUAY
    {
      id: "py", name: "Paraguay", flag: "🇵🇾", region: "South America", group: "Americas", geo: [-57.58, -25.26], isoN: "600",
      stance: "Hydropower-backed compute and a Taiwan alliance, ahead of a formal strategy",
      summary:
        "Paraguay is using its surplus hydropower to attract AI compute. In May 2026 it signed an agreement with Taiwan on sovereign AI infrastructure, starting with a 10 MW data centre. Critics note the country still lacks an approved national AI strategy, working instead from a ministry roadmap.",
      glance: { firstStrategy: "—", latestStrategy: "Roadmap only (no approved strategy)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 7013078, year: 2025 }, gdpPerCapita: { v: 7027, year: 2025 }, internet: { v: 81.6, year: 2024 } },
      oxford: { rank: 111, scores: [12.0, 46.38, 55.29, 50.05, 19.15, 34.6] },
      msAdoption: { h1_2025: 10.1, h2_2025: 11.0, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2026-05",
          text: "In May 2026 Paraguay and Taiwan signed a memorandum to develop sovereign AI infrastructure. The first stage is a 10 MW data centre, estimated by the ICT ministry at about US$300 million.",
          level: "corroborated",
          sources: [
            S("MITIC - Alianza con Taiwán abre camino al desarrollo de la IA en Paraguay", "https://mitic.gov.py/alianza-con-taiwan-abre-camino-al-desarrollo-de-la-ia-en-paraguay/"),
            S("Diario HOY - MITIC liderará fase piloto del plan de IA junto a Taiwán", "https://www.hoy.com.py/nacionales/2026/05/20/mitic-liderara-fase-piloto-del-ambicioso-plan-de-ia-junto-a-taiwan"),
          ],
          note: "One international outlet reported US$200M. The US$300M figure is from official communications.",
        },
        {
          topic: "Strategy & readiness", date: "2026-07",
          text: "Paraguay has a ministry AI roadmap but no formally approved national AI strategy.",
          level: "single",
          sources: [
            S("Agencia IP - MITIC presenta avances del país en IA", "https://www.ip.gov.py/ip/2026/06/26/mitic-presenta-avances-del-pais-en-inteligencia-artificial-en-cumbre-regional-sobre-etica-de-la-ia/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-20", title: "Paraguay 32.6 in the 2026 Latin American AI Index",
          summary: "Paraguay scored 32.6 out of 100 in the fourth Latin American AI Index (ILIA), published by Chile's CENIA and ECLAC on 20 October, in the 'explorers' group of countries below 35 points.",
          level: "single",
          sources: [
            S("Bloomberg Línea - Los países de América Latina más preparados para la IA, según ranking de Cepal (22 Oct 2026)", "https://www.bloomberglinea.com/tecnologia/los-paises-de-america-latina-mas-preparados-para-la-inteligencia-artificial-segun-ranking-de-cepal/"),
          ],
        },
        {
          date: "2026-10-23", title: "Paraguay formally joins Pax Silica",
          summary: "Foreign Minister Rubén Ramírez Lezcano signed the US-led Pax Silica declaration at the State Department in Washington, making Paraguay its 26th signatory, four months after it took part in the June summit.",
          level: "verified",
          sources: [
            S("Diario HOY - EEUU da la bienvenida a Paraguay al acuerdo Pax Silica de IA (23 Oct 2026)", "https://www.hoy.com.py/nacionales/2026/10/23/eeuu-da-la-bienvenida-a-paraguay-al-acuerdo-pax-silica-de-ia"),
            S("DPL News - Paraguay se suma a Pax Silica, la iniciativa de IA de EE. UU. (26 Oct 2026)", "https://dplnews.com/paraguay-se-suma-pax-silica/"),
            S("Prensa Mercosur - Paraguay se suma a Pax Silica para atraer inversiones en IA (24 Oct 2026)", "https://prensamercosur.org/2026/10/24/paraguay-se-suma-a-pax-silica-para-atraer-inversiones-en-inteligencia-artificial-y-tecnologia"),
          ],
        },
        {
          date: "2026-06-26", title: "Paraguay signs Joint Declaration on AI Opportunities in Washington",
          summary: "The ICT minister signed at the Pax Silica summit, committing to innovation-friendly regulation and infrastructure.",
          level: "corroborated",
          sources: [
            S("MITIC - Paraguay fortalece su posicionamiento internacional en inteligencia artificial con adhesión a declaración estratégica en Washington", "https://mitic.gov.py/paraguay-fortalece-su-posicionamiento-internacional-en-inteligencia-artificial-con-adhesion-a-declaracion-estrategica-en-washington/"),
            S("La Nación (Paraguay) - Paraguay se adhiere a pacto para impulsar el desarrollo responsable de la inteligencia artificial (26 Jun 2026)", "https://www.lanacion.com.py/negocios/2026/06/26/paraguay-se-adhiere-a-pacto-para-impulsar-el-desarrollo-responsable-de-la-inteligencia-artificial/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ DOMINICAN REPUBLIC
    {
      id: "do", name: "Dominican Republic", flag: "🇩🇴", region: "Caribbean", group: "Americas", geo: [-69.93, 18.49], isoN: "214",
      stance: "Early Caribbean strategy now pivoting to mass AI skills training",
      summary:
        "The Dominican Republic launched a National AI Strategy (ENIA) in October 2023, one of the first in the Caribbean. The government agency OGTIC later acknowledged delays and funding limits. In September 2026 the government launched 'RD Inteligente', which aims to train one million people in AI, alongside 50,000 AWS scholarships.",
      glance: { firstStrategy: "2023", latestStrategy: "2023 (ENIA)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 11520487, year: 2025 }, gdpPerCapita: { v: 11059, year: 2025 }, internet: { v: 91.0, year: 2024 } },
      oxford: { rank: 84, scores: [61.0, 36.86, 55.38, 70.62, 22.39, 39.19] },
      msAdoption: { h1_2025: 22.0, h2_2025: 22.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2023-10-11",
          text: "President Luis Abinader launched the National AI Strategy (ENIA) on 11 October 2023, led by OGTIC as a priority project of the National Innovation Policy 2030.",
          level: "corroborated",
          sources: [
            S("Presidencia - Abinader encabeza lanzamiento de Estrategia Nacional de IA", "https://presidencia.gob.do/noticias/presidente-luis-abinader-encabeza-lanzamiento-de-estrategia-nacional-de-inteligencia"),
            S("OGTIC - Presidente Luis Abinader lanza la Estrategia Nacional de IA", "https://ogtic.gob.do/presidente-luis-abinader-lanza-la-estrategia-nacional-de-ia/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025",
          text: "OGTIC acknowledged delays in implementing ENIA, citing technical and financial constraints and weak coordination. Pending items include updating the data-protection law and creating a regulatory sandbox committee.",
          level: "single",
          sources: [S("Acento - ¿En qué quedó la Estrategia de IA de República Dominicana?", "https://acento.com.do/actualidad/en-que-quedo-la-estrategia-de-inteligencia-artificial-de-republica-dominicana-9533130.html")],
        },
        {
          topic: "Skills & education", date: "2026-09-10",
          text: "In September 2026 the government launched 'RD Inteligente', aiming to train one million Dominicans in AI, alongside 50,000 AI scholarships with Amazon Web Services to run until 2028.",
          level: "corroborated",
          sources: [
            S("Noticias SIN - Gobierno lanza 'RD Inteligente'", "https://noticiassin.com/pais/nacional/2026/09/10/gobierno-lanza-rd-inteligente-con-meta-de-capacitar-a-un-millon-de-dominicanos-en-inteligencia-artificial-2114297/"),
            S("Infobae - Gobierno dominicano y AWS lanzan 50,000 becas de IA", "https://www.infobae.com/republica-dominicana/2026/09/10/gobierno-dominicano-y-amazon-web-lanzan-50000-becas-de-inteligencia-artificial-mientras-crece-el-uso-empresarial-en-el-pais/"),
            S("Prensa Latina - Gobierno dominicano impulsa formación en IA", "https://www.prensa-latina.cu/2026/09/11/gobierno-dominicano-impulsa-formacion-en-inteligencia-artificial/"),
          ],
          note: "The 50,000 AWS scholarships and the 2028 end date appear only in Infobae's report.",
        },
      ],
      news: [
        {
          date: "2026-10-20", title: "Dominican Republic tenth in the 2026 Latin American AI Index",
          summary: "The Dominican Republic scored 45.1 in the fourth Latin American AI Index (ILIA), tenth of 20 countries, in the 'adopter' group.",
          level: "corroborated",
          sources: [
            { t: "CENIA - ILIA 2026: 4th edition", u: "https://cenia.cl/2026/10/20/ilia-2026-4ta-edicion-revela-que-america-latina-y-el-caribe-se-juegan-su-futuro-en-ia-en-la-colaboracion-regional-para-datos-talento-y-computo/" },
            { t: "Amexi - ILIA 2026 regional ranking", u: "https://amexi.com.mx/economia-y-negocios/mexico-octavo-lugar-inteligencia-artificial-america-latina-2026/" },
          ],
        },
        {
          date: "2026-09-10", title: "'RD Inteligente' aims to train one million people in AI",
          summary: "The President said the goal is to give people tools for their existing work, not to make them programmers.",
          level: "verified",
          sources: [
            S("Noticias SIN", "https://noticiassin.com/pais/nacional/2026/09/10/gobierno-lanza-rd-inteligente-con-meta-de-capacitar-a-un-millon-de-dominicanos-en-inteligencia-artificial-2114297/"),
            S("Infobae", "https://www.infobae.com/republica-dominicana/2026/09/10/gobierno-dominicano-y-amazon-web-lanzan-50000-becas-de-inteligencia-artificial-mientras-crece-el-uso-empresarial-en-el-pais/"),
            S("N Digital - 50 mil becas de IA antes de 2028", "https://n.com.do/2026/09/09/aws-50-mil-becas-inteligencia-artificial-republica-dominicana/"),
          ],
        },
      ],
    }
  );
})();
