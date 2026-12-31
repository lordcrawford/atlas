// Archipelago dataset, batch 7 of the larger countries inside the scope (added 29 Nov 2026, largest first):
// Somalia, Romania, Senegal, Guatemala, Ecuador, the Netherlands, Cambodia, Zimbabwe and Guinea.
// Same verification rules as the other data files (see METHODOLOGY.md): every source was fetched and its key
// details checked by hand. Readiness ranks are from the Oxford Insights table (validated January 2026 report,
// pp. 59-68), AI usage from Microsoft's H2 2025 appendix, and population, GDP and internet use from the World Bank API.
// The shared web-search budget ran out early, so much of this batch was found through the publishers' own site
// search and sitemaps; several facts rest on one source (mostly official) and are marked so.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  A.nations.push(
    // ------------------------------------------------------------------ SOMALIA
    {
      id: "so", name: "Somalia", flag: "🇸🇴", region: "East Africa", group: "Africa", geo: [45.32, 2.05], isoN: "706",
      stance: "Early stage: AI sits inside a digital transformation strategy, with no AI strategy or law of its own",
      summary:
        "Somalia has no adopted national AI strategy and no AI law. AI appears briefly in the Digital Transformation Strategy 2025-2030, validated with the ITU in October 2025, which plans a regulatory sandbox for fintech and AI, and officials have spoken of an AI governance office and an AI adoption plan without publishing either. In 2026 the Somali National AI Centre moved from the communications ministry to the Somali National University, and the government said it is planning a national data centre.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "Somali National AI Centre (moved to Somali National University)", newestBodyDate: "2026-07" },
      stats: { population: { v: 19654739, year: 2025 }, gdpPerCapita: { v: 661, year: 2025 }, internet: { v: 27.9, year: 2024 } },
      oxford: { rank: 164, scores: [15.0, 25.1, 25.29, 11.21, 22.33, 29.85] },
      msAdoption: { h1_2025: 6.4, h2_2025: 6.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2026-08-07",
          text: "State Minister for Communications Ahmed Osman Dirie said in August 2026 that the federal government is developing plans for a National Data Centre for government data and services. He spoke at the launch of Garad.ai by the private Arkaan AI Centre.",
          level: "single",
          sources: [
            S("Dawan Africa - Somalia plans national data centre to strengthen digital infrastructure (7 Aug 2026)", "https://www.dawan.africa/news/somalia-plans-national-data-centre-to-strengthen-digital-infrastructure"),
          ],
          note: "No cost, site or partner was given. Checked 29 Nov 2026.",
        },
        {
          topic: "Institutions", date: "2026-07-17",
          text: "The Somali National AI Centre, previously under the Ministry of Communications and Technology, became part of the Somali National University, which launched it in Mogadishu as a research and training centre. The report notes that Somalia is not among the African countries with an adopted national AI strategy.",
          level: "single",
          sources: [
            S("Agence Ecofin (via Osiris) - Somalie : un centre d'IA universitaire pour ancrer la recherche dans les réalités (17 Jul 2026)", "https://osiris.sn/somalie-un-centre-d-ia-universitaire-pour-ancrer-la-recherche-dans-les-realites.html"),
          ],
          note: "The National Communications Authority's own page on the centre blocked automated reading. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-04-13",
          text: "At an East African Science and Technology Commission summit in April 2026, Somalia presented an AI adoption plan, and the telecommunications and technology minister reaffirmed commitments on data protection and cybersecurity law.",
          level: "single",
          sources: [
            S("iAfrica - Somalia presents AI adoption plan at East Africa summit (13 Apr 2026)", "https://iafrica.com/?p=282173"),
          ],
          note: "The plan's contents were not given and no document was found. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2025-10-12",
          text: "Somalia's Digital Transformation Strategy 2025-2030 was validated at a national workshop on 12-13 October 2025, run by the Ministry of Communications and Technology with the International Telecommunication Union. The published text, dated November 2025, mentions AI only briefly: it plans sandboxes for AI and other new technologies, including a regulatory sandbox for fintech and AI, and a national data centre for public services.",
          level: "corroborated",
          sources: [
            S("National Communications Authority (Somalia) - Digital Transformation Strategy (DTS) for Somalia (Nov 2025, PDF)", "https://nca.gov.so/uploads/documents/strategies/digital-transformation-strategy.pdf"),
            S("National Communications Authority (Somalia) - Somalia launches national consultation on the Digital Transformation Strategy (2025–2030) (12 Oct 2025)", "https://nca.gov.so/news/somalia-launches-national-consultation-on-the-digital-transformation-strategy-20252030"),
            S("ITWeb Africa - Somalia engages ITU on digital transformation (13 Oct 2025)", "https://itweb.africa/article/somalia-engages-itu-on-digital-transformation/KPNG8v8ND1XM4mwD"),
          ],
          note: "Corrected on 31 December 2026 after the strategy itself was read: an earlier version of this entry said it included building citizens' AI skills, which the text does not say. The strategy was prepared by an ITU expert with the ministry and the regulator.",
        },
        {
          topic: "Society & ethics", date: "2025-06-28",
          text: "At UNESCO's third Global Forum on the Ethics of AI in Bangkok, Somalia's deputy communications minister said Somalia had been selected to pilot UNESCO's AI governance readiness tools and was setting up a dedicated AI governance office. Data protection, e-transactions and cybersecurity laws were described as pending.",
          level: "single",
          sources: [
            S("SONNA - Somalia participates in 3rd Global Forum on the Ethics of Artificial Intelligence (28 Jun 2025)", "https://sonna.so/en/somalia-participates-in-3rd-global-forum-on-the-ethics-of-artificial-intelligence"),
          ],
          note: "No evidence was found that the AI governance office has been set up. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2024-12-04",
          text: "The first Somali AI Summit was held in Mogadishu in December 2024, co-organised by the Ministry of Communications and Technology, Zamzam University and the Somali AI Forum. Officials spoke of advancing a national AI strategy, though none has been published.",
          level: "single",
          sources: [
            S("SONNA - Somali AI Summit concludes with promises of progress (4 Dec 2024)", "https://sonna.so/en/somali-ai-summit-concludes-with-promises-of-progress/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-08-07", title: "Somalia plans a national data centre",
          summary: "The state minister for communications says the government is drawing up plans for a national data centre for state data and services.",
          level: "single",
          sources: [
            S("Dawan Africa - Somalia plans national data centre to strengthen digital infrastructure (7 Aug 2026)", "https://www.dawan.africa/news/somalia-plans-national-data-centre-to-strengthen-digital-infrastructure"),
          ],
        },
        {
          date: "2026-04-13", title: "Somalia sets out an AI adoption plan",
          summary: "At an East African science and technology summit, Somalia presented an AI adoption plan alongside commitments on data and cybersecurity laws.",
          level: "single",
          sources: [
            S("iAfrica - Somalia presents AI adoption plan at East Africa summit (13 Apr 2026)", "https://iafrica.com/?p=282173"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ ROMANIA
    {
      id: "ro", name: "Romania", flag: "🇷🇴", region: "Southeastern Europe (EU)", group: "Europe", geo: [26.10, 44.43], isoN: "642",
      stance: "EU member with a 2024-2027 AI strategy, an EuroHPC AI Factory and a minister for AI, while national AI bills stall",
      summary:
        "Romania adopted its National Strategy in the field of AI 2024-2027 in July 2024, and the EU AI Act applies directly. It was selected in October 2025 to host an EuroHPC AI Factory in Bucharest, offered to host a nuclear-powered 'Black Sea AI Gigafactory', and in 2026 mandated ministries to prepare its entry to the EU's AI investment project (IPCEI AI). The current government has a minister-delegate for digitalisation and AI, while two national AI bills were rejected by the Senate and await the Chamber of Deputies.",
      glance: { firstStrategy: "2024 (National Strategy in the field of AI 2024-2027)", latestStrategy: "2024 (National Strategy in the field of AI 2024-2027)", newestBody: "Minister-delegate for Digitalisation and AI", newestBodyDate: "2026" },
      stats: { population: { v: 19020271, year: 2025 }, gdpPerCapita: { v: 22538, year: 2025 }, internet: { v: 91.3, year: 2024 } },
      oxford: { rank: 57, scores: [84.0, 55.23, 71.72, 55.66, 38.06, 59.05] },
      msAdoption: { h1_2025: 15.3, h2_2025: 16.2, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Institutions", date: "2026-11-10",
          text: "Romania's current cabinet includes a minister-delegate for digitalisation and artificial intelligence, Costinel-Bogdan Dumitru. Prime Minister Luca Niculescu said on 10 November 2026 that the post was created to interconnect government systems, and cited Eurostat figures that only 5.2% of Romanian firms with ten or more staff used AI in 2025, against 20% in the EU.",
          level: "single",
          sources: [
            S("Government of Romania - Cabinetul de miniștri (list of ministers, read 29 Nov 2026)", "https://gov.ro/ro/guvernul/cabinetul-de-ministri"),
            S("Government of Romania - Participarea premierului Luca Niculescu la GoTech World 2026 (10 Nov 2026)", "https://gov.ro/ro/stiri/participarea-premierului-luca-niculescu-la-gotech-world-2026"),
          ],
          note: "Both pages are the government's own; the date the post was created was not found. Checked 29 Nov 2026.",
        },
        {
          topic: "International", date: "2026-10-16",
          text: "On 16 October 2026 the government approved a memorandum mandating the economy and digitalisation ministry and the European investments ministry to coordinate Romania's participation in two EU projects of common European interest, one on artificial intelligence (IPCEI AI) and one on advanced semiconductors, and to find the funding.",
          level: "single",
          sources: [
            S("Government of Romania - Informație de presă privind actele normative adoptate în ședința Guvernului din 16 octombrie 2026", "https://gov.ro/ro/stiri/informatie-de-presa-privind-actele-normative-adoptate-in-edinta-guvernului-romaniei-din-16-octombrie-2026"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-11-27",
          text: "On 27 November 2025 the government made the Ministry of Energy coordinator of the national project for a 'Black Sea AI Gigafactory', to be powered by nuclear energy. The Romanian Digitalisation Authority had sent the European Commission, through the EuroHPC Joint Undertaking, an expression of interest in hosting it.",
          level: "single",
          sources: [
            S("Government of Romania - Informație de presă privind actele normative adoptate în ședința Guvernului din 27 noiembrie 2025", "https://gov.ro/ro/stiri/informatie-de-presa-privind-actele-normative-adoptate-in-edinta-guvernului-romaniei-din-27-noiembrie-2025"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-10-10",
          text: "In October 2025 the EuroHPC Joint Undertaking selected Romania to host one of six new AI Factories. The RO AI Factory is hosted in Bucharest by the National Institute for Research and Development in Informatics (ICI Bucharest) with University Politehnica of Bucharest, and is to acquire an AI-optimised supercomputer aimed mainly at small and medium-sized firms.",
          level: "single",
          sources: [
            S("EuroHPC JU - The EuroHPC JU selects six additional AI Factories to expand Europe's AI capabilities (10 Oct 2025)", "https://eurohpc-ju.europa.eu/eurohpc-ju-selects-six-additional-ai-factories-expand-europes-ai-capabilities-2025-10-10_en"),
            S("EuroHPC JU - AI Factories (list of factories and antennas, read 29 Nov 2026)", "https://eurohpc-ju.europa.eu/ai-factories_en"),
          ],
          note: "Both pages are from EuroHPC. Its list also names Romania as a partner of the Spanish AI Factory.",
        },
        {
          topic: "Regulation", date: "2025-03-31",
          text: "Two members' bills on AI have been put to Parliament. The proposal on artificial intelligence (Senate L255/2024, Chamber PL-x 336/2024) was rejected by the Senate on 21 May 2024. The proposal on the responsible use of AI (Senate L140/2025, Chamber PL-x 184/2025), registered on 31 March 2025, drew negative opinions from the Legislative Council, the Economic and Social Council and the communications regulator and was rejected by the Senate on 2 June 2025. Both went to the Chamber of Deputies, the deciding chamber, where the committees reporting on them recommended rejection.",
          level: "single",
          sources: [
            S("Senatul României - Propunere legislativă privind Inteligența Artificială, L255/2024 (procedure record, read 6 Dec 2026)", "https://www.senat.ro/legis/lista.aspx?nr_cls=L255&an_cls=2024"),
            S("Senatul României - Propunere legislativă privind utilizarea responsabilă a inteligenței artificiale, L140/2025 (procedure record, read 6 Dec 2026)", "https://www.senat.ro/legis/lista.aspx?nr_cls=L140&an_cls=2025"),
          ],
          note: "Rewritten on 6 Dec 2026 from the Senate's own procedure records, replacing two CMS (law-firm) pages. The penalties CMS described for the 2025 bill (prison terms, fines of up to RON 100 million) were not confirmed and were cut. The Senate records show rejection reports in the Chamber (15 Apr 2025 for PL-x 336/2024, 26 Nov 2025 for PL-x 184/2025) but no final Chamber vote; the Chamber of Deputies site did not answer on 6 Dec 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2024-07-11",
          text: "On 11 July 2024 the government approved the National Strategy in the field of Artificial Intelligence 2024-2027, after public consultation from September 2023. It set up an interministerial commission, chaired by the research, innovation and digitalisation minister, to coordinate its implementation.",
          level: "single",
          sources: [
            S("Government of Romania - Informație de presă ref. actele normative aprobate în ședința Guvernului din 11 iulie 2024", "https://gov.ro/ro/stiri/informatie-de-presa-ref-actele-normative-aprobate-in-edinta-guvernului-romaniei-din-11-iulie"),
          ],
          note: "A CMS (law-firm) guide was removed on 6 Dec 2026 under the sourcing rules, with the sentence 'The strategy sets no binding rules', which rested on it.",
        },
      ],
      news: [
        {
          date: "2026-10-16", title: "Romania prepares to join the EU's AI investment project",
          summary: "A government memorandum tasks two ministries with preparing Romania's projects for the IPCEI on artificial intelligence and finding the money.",
          level: "single",
          sources: [
            S("Government of Romania - Informație de presă privind actele normative adoptate în ședința Guvernului din 16 octombrie 2026", "https://gov.ro/ro/stiri/informatie-de-presa-privind-actele-normative-adoptate-in-edinta-guvernului-romaniei-din-16-octombrie-2026"),
          ],
        },
        {
          date: "2025-11-27", title: "Romania bids for a nuclear-powered AI gigafactory",
          summary: "The Ministry of Energy will coordinate Romania's bid to host a 'Black Sea AI Gigafactory' under the EU initiative.",
          level: "single",
          sources: [
            S("Government of Romania - Informație de presă privind actele normative adoptate în ședința Guvernului din 27 noiembrie 2025", "https://gov.ro/ro/stiri/informatie-de-presa-privind-actele-normative-adoptate-in-edinta-guvernului-romaniei-din-27-noiembrie-2025"),
          ],
        },
        {
          date: "2025-10-10", title: "Bucharest to host an EU AI Factory",
          summary: "EuroHPC picked Romania for one of six new AI Factories, with an AI supercomputer for firms and researchers.",
          level: "single",
          sources: [
            S("EuroHPC JU - The EuroHPC JU selects six additional AI Factories to expand Europe's AI capabilities (10 Oct 2025)", "https://eurohpc-ju.europa.eu/eurohpc-ju-selects-six-additional-ai-factories-expand-europes-ai-capabilities-2025-10-10_en"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ SENEGAL
    {
      id: "sn", name: "Senegal", flag: "🇸🇳", region: "West Africa", group: "Africa", geo: [-17.45, 14.69], isoN: "686",
      stance: "An early African AI strategy, now folded into a sovereignty-minded digital plan built on state data centres",
      summary:
        "Senegal published a national AI strategy and roadmap in 2023 and was the first African member of the Global Partnership on AI. Since February 2025 AI sits inside the New Deal Technologique, a 2025-2034 digital strategy that pairs AI with a sovereign cloud in the state data centres at Diamniadio and Orana. There is no AI law; AI appears instead in a 2026 law creating a media regulator, whose remit covers AI-generated content.",
      glance: { firstStrategy: "2023 (National AI Strategy and roadmap)", latestStrategy: "2025 (New Deal Technologique, 2025-2034)", newestBody: "Conseil national de régulation des médias (covers AI-generated content)", newestBodyDate: "2026-03" },
      stats: { population: { v: 18931966, year: 2025 }, gdpPerCapita: { v: 1955, year: 2025 }, internet: { v: 60.1, year: 2024 } },
      oxford: { rank: 96, scores: [61.0, 37.03, 63.38, 28.47, 31.39, 36.54] },
      msAdoption: { h1_2025: 12.4, h2_2025: 12.9, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-09-08",
          text: "In his general policy statement on 8 September 2026, Prime Minister Ahmadou Alhaminou Mohamed Lo made sovereign cloud and AI the two main axes of the New Deal Technologique, with digital projects to proceed only once studies, financing and measurable results are in place. The sovereign cloud is to keep the state's sensitive data in Senegal.",
          level: "single",
          sources: [
            S("Senego - Cloud souverain et IA : le Sénégal impose faisabilité et impact aux projets (8 Sep 2026)", "https://senego.com/cloud-souverain-et-ia-le-senegal-impose-faisabilite-et-impact-aux-projets_2000984.html"),
          ],
        },
        {
          topic: "Public sector", date: "2026-04-14",
          text: "On 14 April 2026 the digital minister, Alioune Sall, and UNDP initialled a memorandum to speed up the use of AI in public services and support digital governance and innovation. A first step is a US$1 million university innovation pod at Université Amadou Mahtar Mbow.",
          level: "single",
          sources: [
            S("WeAreTech Africa - Le Sénégal signe un accord avec le PNUD pour promouvoir l'IA et l'innovation (15 Apr 2026)", "https://www.wearetech.africa/fr/fils/actualites/tech/le-senegal-signe-un-accord-avec-le-pnud-pour-promouvoir-l-ia-et-l-innovation"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2026-03-24",
          text: "Launching the New Deal's flagship projects in March 2026, the government set out cloud services in the state data centres at Diamniadio and Orana to keep sensitive data in the country, and a rise in national bandwidth from 600 Mbit/s to 20 Gbit/s.",
          level: "corroborated",
          sources: [
            S("Primature du Sénégal - Lancement des projets structurants du New Deal Technologique (2026)", "https://primature.sn/publications/actualites/lancement-des-projets-structurants-du-new-deal-technologique-0"),
            S("Senego - Cloud souverain et IA : le Sénégal impose faisabilité et impact aux projets (8 Sep 2026)", "https://senego.com/cloud-souverain-et-ia-le-senegal-impose-faisabilite-et-impact-aux-projets_2000984.html"),
          ],
          note: "The Prime Minister's Office page carries no date; the March 2026 date is from Senego.",
        },
        {
          topic: "Regulation", date: "2026-03-03",
          text: "In March 2026 the National Assembly adopted bill no. 04/2026 creating a national media regulator, the Conseil national de régulation des médias (CNRM), whose remit explicitly includes AI-generated content and large-scale disinformation. Senegal has no AI law of its own.",
          level: "corroborated",
          sources: [
            S("APS (via allAfrica) - Conseil national de régulation des médias : le texte adopté par les députés (3 Mar 2026)", "https://fr.allafrica.com/stories/202603040240.html"),
            S("Le Soleil (via allAfrica) - Médias, réseaux sociaux, IA : le Cnrm ouvre une nouvelle ère de régulation (2 Mar 2026)", "https://fr.allafrica.com/stories/202603030231.html"),
          ],
        },
        {
          topic: "International", date: "2026-02-21",
          text: "Senegal endorsed the declaration of the AI Impact Summit in New Delhi in February 2026, where digital minister Alioune Sall also spoke for Senegal within the Global Partnership on AI. Senegal joined GPAI in 2023, the first African country to do so.",
          level: "corroborated",
          sources: [
            S("Social Net Link (via Osiris) - AI Impact Summit : le Sénégal plaide pour une gouvernance inclusive de l'IA (21 Feb 2026)", "https://osiris.sn/ai-impact-summit-le-senegal-plaide-pour-une-gouvernance-inclusive-de-l.html"),
            S("Digital Business Africa - AI Impact Summit : la déclaration du Sénégal lors du GPAI (23 Feb 2026)", "https://www.digitalbusiness.africa/ai-impact-summit-la-declaration-du-senegal-lors-du-gpai-global-partnership-on-artificial-intelligence/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-02-24",
          text: "President Bassirou Diomaye Faye launched the New Deal Technologique, Senegal's digital strategy to 2034, on 24 February 2025: 12 priority programmes and about CFA 1,105 billion of financing. It names sovereign cloud, data centres and AI among the country's sovereignty capabilities and includes AI in public administration.",
          level: "verified",
          sources: [
            S("Primature du Sénégal - Stratégie numérique du Sénégal, le New Deal Technologique, horizon 2034 (25 Feb 2025)", "https://primature.sn/publications/actualites/strategie-numerique-du-senegal-le-new-deal-technologique-horizon-2034"),
            S("Le Journal de l'Economie Sénégalaise (via allAfrica) - Le Président lance son New Deal technologique pour un financement à 1 105 milliards FCfa (25 Feb 2025)", "https://fr.allafrica.com/stories/202502250306.html"),
            S("Sud Quotidien (via allAfrica) - L'IA au coeur de la gouvernance publique (19 Feb 2026)", "https://fr.allafrica.com/stories/202602190370.html"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2023-07-31",
          text: "Senegal's National AI Strategy and roadmap to 2028, published by the Ministry of Communication, Telecommunications and the Digital Economy, sets six strategic orientations and 52 actions. It was drafted with Expertise France under the EU-funded AU-EU D4D Hub.",
          level: "corroborated",
          sources: [
            S("Vie-publique.sn - Stratégie nationale d'intelligence artificielle (31 Jul 2023)", "https://www.vie-publique.sn/documents/549/srategie-nationale-intelligence-artificielle"),
            S("Sud Quotidien (via allAfrica) - L'IA au coeur de la gouvernance publique (19 Feb 2026)", "https://fr.allafrica.com/stories/202602190370.html"),
          ],
        },
      ],
      news: [
        {
          date: "2026-09-08", title: "Sovereign cloud and AI head Senegal's digital plan",
          summary: "The prime minister's policy statement makes sovereign cloud and AI the main axes of the New Deal Technologique, with projects tied to financing and measurable results.",
          level: "single",
          sources: [
            S("Senego - Cloud souverain et IA : le Sénégal impose faisabilité et impact aux projets (8 Sep 2026)", "https://senego.com/cloud-souverain-et-ia-le-senegal-impose-faisabilite-et-impact-aux-projets_2000984.html"),
          ],
        },
        {
          date: "2026-04-14", title: "Senegal and UNDP sign AI-in-government memorandum",
          summary: "The agreement aims to speed up AI in public services, starting with a US$1 million university innovation pod.",
          level: "single",
          sources: [
            S("WeAreTech Africa - Le Sénégal signe un accord avec le PNUD pour promouvoir l'IA et l'innovation (15 Apr 2026)", "https://www.wearetech.africa/fr/fils/actualites/tech/le-senegal-signe-un-accord-avec-le-pnud-pour-promouvoir-l-ia-et-l-innovation"),
          ],
        },
        {
          date: "2026-02-21", title: "Senegal backs the New Delhi AI declaration",
          summary: "Senegal's digital minister endorsed the AI Impact Summit declaration and spoke for Senegal within the Global Partnership on AI.",
          level: "corroborated",
          sources: [
            S("Digital Business Africa - AI Impact Summit : la déclaration du Sénégal lors du GPAI (23 Feb 2026)", "https://www.digitalbusiness.africa/ai-impact-summit-la-declaration-du-senegal-lors-du-gpai-global-partnership-on-artificial-intelligence/"),
            S("Social Net Link (via Osiris) - AI Impact Summit : le Sénégal plaide pour une gouvernance inclusive de l'IA (21 Feb 2026)", "https://osiris.sn/ai-impact-summit-le-senegal-plaide-pour-une-gouvernance-inclusive-de-l.html"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ GUATEMALA
    {
      id: "gt", name: "Guatemala", flag: "🇬🇹", region: "Central America", group: "Americas", geo: [-90.51, 14.63], isoN: "320",
      stance: "Starting out: a national AI strategy is being drafted with UNDP after a UNESCO readiness assessment",
      summary:
        "Guatemala has no AI strategy or AI law yet. After a UNESCO readiness assessment (RAM), the science and technology secretariat (Senacyt) drew up a government AI strategy for the public sector, and in November 2026 Senacyt and the planning secretariat (Segeplan) began building a National AI Strategy with UNDP support, due to run until January 2027. Training for civil servants in AI has started with UNESCO and the public administration institute.",
      glance: { firstStrategy: "— (National AI Strategy being drafted since November 2026)", latestStrategy: "—", newestBody: "—", newestBodyDate: "—" },
      stats: { population: { v: 18687881, year: 2025 }, gdpPerCapita: { v: 6598, year: 2025 }, internet: { v: 60.2, year: 2024 } },
      oxford: { rank: 129, scores: [15.5, 37.87, 44.5, 38.17, 11.94, 29.32] },
      msAdoption: { h1_2025: 13.7, h2_2025: 14.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-11-09",
          text: "On 9 November 2026 Guatemala began building its National Artificial Intelligence Strategy (ENIA), led by the planning secretariat Segeplan and the science and technology secretariat Senacyt with technical support from UNDP. The process runs from November 2026 to January 2027, with 24 working groups and two digital consultations, and the strategy is to have five axes, from governance and ethics to digital infrastructure and data.",
          level: "corroborated",
          sources: [
            S("AGN - Guatemala inicia la elaboración de su Estrategia Nacional de Inteligencia Artificial (9 Nov 2026)", "https://agn.gt/guatemala-inicia-la-elaboracion-de-su-estrategia-nacional-de-inteligencia-artificial"),
            S("Diario de Centro América - Guatemala construye estrategia para uso de IA (11 Nov 2026)", "https://dca.gob.gt/noticias-guatemala-diario-centro-america/guatemala-construye-estrategia-para-uso-de-ia/"),
          ],
          note: "Both outlets are state media. They give different surnames for the head of Segeplan, so no name is used here.",
        },
        {
          topic: "Public sector", date: "2026-10-26",
          text: "Senacyt has drawn up a Government AI Strategy for the public sector under the executive's digital transformation table, with five lines of action: governance and legal framework, technology and infrastructure, data and ethics, talent, and data protection and security. It drew on UNESCO's readiness assessment, which found scattered adoption across state bodies and low technical preparedness.",
          level: "single",
          sources: [
            S("Diario de Centro América - Inteligencia artificial en el Gobierno (26 Oct 2026)", "https://dca.gob.gt/noticias-guatemala-diario-centro-america/inteligencia-artificial-en-el-gobierno/"),
          ],
          note: "Described in a column in the state newspaper; no government document was found. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-08-25",
          text: "Vice-President Karin Herrera, who chairs the National Council of Science and Technology, said in August 2026 that Guatemala was applying UNESCO's AI Readiness Assessment Methodology (RAM). Senacyt later said the diagnosis found four priorities: institutional responsibility for AI, technical skills, infrastructure, and regulatory and ethical frameworks.",
          level: "corroborated",
          sources: [
            S("AGN - Vicepresidenta destaca importancia de preparar a Guatemala ante el avance de la inteligencia artificial (25 Aug 2026)", "https://agn.gt/vicepresidenta-destaca-importancia-de-preparar-a-guatemala-ante-el-avance-de-la-inteligencia-artificial"),
            S("AGN - Guatemala inicia la elaboración de su Estrategia Nacional de Inteligencia Artificial (9 Nov 2026)", "https://agn.gt/guatemala-inicia-la-elaboracion-de-su-estrategia-nacional-de-inteligencia-artificial"),
            S("Diario de Centro América - Inteligencia artificial en el Gobierno (26 Oct 2026)", "https://dca.gob.gt/noticias-guatemala-diario-centro-america/inteligencia-artificial-en-el-gobierno/"),
          ],
        },
        {
          topic: "Skills & education", date: "2026-08-06",
          text: "UNESCO and the National Institute of Public Administration (INAP) launched a virtual course, 'Artificial Intelligence and Digital Transformation in Government', for civil servants in seven departments in August 2026.",
          level: "single",
          sources: [
            S("AGN - Unesco e INAP impulsan formación en inteligencia artificial para fortalecer el servicio público (6 Aug 2026)", "https://agn.gt/unesco-e-inap-impulsan-formacion-en-inteligencia-artificial-para-fortalecer-el-servicio-publico"),
          ],
        },
      ],
      news: [
        {
          date: "2026-11-09", title: "Guatemala starts drafting a national AI strategy",
          summary: "Segeplan and Senacyt, with UNDP, opened a consultation that runs to January 2027 on how the country will adopt and govern AI.",
          level: "corroborated",
          sources: [
            S("AGN - Guatemala inicia la elaboración de su Estrategia Nacional de Inteligencia Artificial (9 Nov 2026)", "https://agn.gt/guatemala-inicia-la-elaboracion-de-su-estrategia-nacional-de-inteligencia-artificial"),
            S("Diario de Centro América - Guatemala construye estrategia para uso de IA (11 Nov 2026)", "https://dca.gob.gt/noticias-guatemala-diario-centro-america/guatemala-construye-estrategia-para-uso-de-ia/"),
          ],
        },
        {
          date: "2026-08-06", title: "AI course for Guatemala's civil servants",
          summary: "UNESCO and the public administration institute launched online AI training for officials.",
          level: "single",
          sources: [
            S("AGN - Unesco e INAP impulsan formación en inteligencia artificial para fortalecer el servicio público (6 Aug 2026)", "https://agn.gt/unesco-e-inap-impulsan-formacion-en-inteligencia-artificial-para-fortalecer-el-servicio-publico"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ ECUADOR
    {
      id: "ec", name: "Ecuador", flag: "🇪🇨", region: "South America", group: "Americas", geo: [-78.47, -0.18], isoN: "218",
      stance: "A ministry-issued AI strategy and a regulatory sandbox, with an AI bill before the National Assembly",
      summary:
        "Ecuador's telecommunications ministry (MINTEL) issued a Strategy for the Development and Ethical and Responsible Use of AI by ministerial agreement in December 2025 and presented it in March 2026, with support from the Inter-American Development Bank and UNESCO. A regulatory sandbox for AI is being designed with UNDP. In February 2026 the data protection superintendency issued a binding norm on personal data in AI systems. In September 2026 the National Assembly's plenary archived an earlier AI bill at first debate, and its education committee is now working on a unified AI bill, the Organic Law for the Development, Ethical Use and Governance of AI.",
      glance: { firstStrategy: "2025 (Strategy for the Development and Ethical and Responsible Use of AI, 2026-2029)", latestStrategy: "2025 (same)", newestBody: "—", newestBodyDate: "—" },
      stats: { population: { v: 18289896, year: 2025 }, gdpPerCapita: { v: 7125, year: 2025 }, internet: { v: 77.2, year: 2024 } },
      oxford: { rank: 66, scores: [76.5, 47.34, 61.63, 79.31, 27.94, 54.32] },
      msAdoption: { h1_2025: 17.0, h2_2025: 17.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-11-04",
          text: "The National Assembly's education, science and technology committee is processing the draft Organic Law for the Development, Ethical Use and Governance of Artificial Intelligence, into which other AI bills were merged in October 2026. In hearings in October and November 2026, officials and experts discussed risk classification, transparency and human oversight, and some industry witnesses argued that the national strategy made a general AI law unnecessary.",
          level: "single",
          sources: [
            S("Asamblea Nacional - Comisión de Educación recibió aportes para fortalecer el proyecto de Ley de Inteligencia Artificial (4 Nov 2026)", "https://www.asambleanacional.gob.ec/es/node/120591"),
            S("Asamblea Nacional - Expertos plantean ajustes al proyecto de ley sobre inteligencia artificial (28 Oct 2026)", "https://www.asambleanacional.gob.ec/es/noticia/120529-expertos-plantean-ajustes-al-proyecto-de-ley-sobre"),
            S("Asamblea Nacional - Cecilia Baltazar: Avanzamos en la construcción de una legislación responsable sobre inteligencia artificial (30 Oct 2026)", "https://www.asambleanacional.gob.ec/es/blogs/rosabaltazar/120725-avanzamos-en-la-construccion-de-una"),
          ],
          note: "All three pages are from the National Assembly. The bill has not yet had a first debate in the plenary. Checked 29 Nov 2026.",
        },
        {
          topic: "Regulation", date: "2026-03-24",
          text: "On 24 March 2026 MINTEL presented plans for a regulatory sandbox for AI, letting firms, universities and public bodies test AI applications under supervision. It rests on the Organic Law for Digital and Audiovisual Transformation and the national AI strategy, and its implementation plan is being drawn up with UNDP.",
          level: "single",
          sources: [
            S("MINTEL - Gobierno de Daniel Noboa impulsa un Sandbox Regulatorio para el desarrollo responsable de la Inteligencia Artificial (24 Mar 2026)", "https://www.telecomunicaciones.gob.ec/gobierno-de-daniel-noboa-impulsa-un-sandbox-regulatorio-para-el-desarrollo-responsable-de-la-inteligencia-artificial-en-el-ecuador/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-03-10",
          text: "MINTEL issued the Strategy for the Development and Ethical and Responsible Use of Artificial Intelligence in Ecuador by ministerial agreement MINTEL-MINTEL-2025-0030, signed on 22 December 2025, and presented it on 10 March 2026. Prepared with the Inter-American Development Bank and UNESCO, it covers 2026-2029 under three axes: governance, capacities and technology, and adoption and development.",
          level: "corroborated",
          sources: [
            S("MINTEL - Gobierno de Daniel Noboa presenta la Estrategia para la Inteligencia Artificial en Ecuador (10 Mar 2026)", "https://www.telecomunicaciones.gob.ec/gobierno-de-daniel-noboa-presenta-la-estrategia-para-la-inteligencia-artificial-en-ecuador/"),
            S("MINTEL - Acuerdo Nro. MINTEL-MINTEL-2025-0030 (22 Dec 2025, PDF)", "https://www.telecomunicaciones.gob.ec/wp-content/uploads/2026/01/ACUERDO-Nro.-MINTEL-MINTEL-2025-0030-Estrategia-para-el-fomento-del-desarrollo-y-uso-etivo-de-la-Inteligencia-Artificial.pdf"),
            S("Asamblea Nacional - Comisión de Educación recibió aportes para fortalecer el proyecto de Ley de Inteligencia Artificial (4 Nov 2026)", "https://www.asambleanacional.gob.ec/es/node/120591"),
          ],
          note: "MINTEL's sandbox release dates the agreement 19 January 2026, probably its publication; the signed agreement is dated 22 December 2025.",
        },
        {
          topic: "International", date: "2025-08-15",
          text: "In August 2025 Ecuador opened 10,000 scholarships for young people to learn AI tools, run by the higher-education secretariat, MINTEL and the education ministry and made possible by cooperation with the United Arab Emirates.",
          level: "single",
          sources: [
            S("MINTEL - Ecuador lanza 10 mil becas de Inteligencia Artificial, gracias a la cooperación con Emiratos Árabes Unidos (15 Aug 2025)", "https://www.telecomunicaciones.gob.ec/ecuador-lanza-10-mil-becas-de-inteligencia-artificial-gracias-a-la-cooperacion-con-emiratos-arabes-unidos/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-08-01",
          text: "In August 2024 MINTEL and UNDP launched an AI Readiness Assessment (AIRA) of Ecuador's public sector, alongside UNESCO's Readiness Assessment Methodology.",
          level: "single",
          sources: [
            S("MINTEL - MINTEL y PNUD trabajan en la evaluación de la Inteligencia Artificial en Ecuador en el sector público (1 Aug 2024)", "https://www.telecomunicaciones.gob.ec/mintel-y-pnud-trabajan-en-la-evaluacion-de-la-inteligencia-artificial-en-ecuador-en-el-sector-publico/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-11-04", title: "Ecuador's Assembly weighs an AI law",
          summary: "The education committee heard officials and experts on its unified AI bill, including calls to rely on the national strategy instead.",
          level: "single",
          sources: [
            S("Asamblea Nacional - Comisión de Educación recibió aportes para fortalecer el proyecto de Ley de Inteligencia Artificial (4 Nov 2026)", "https://www.asambleanacional.gob.ec/es/node/120591"),
            S("Asamblea Nacional - Expertos plantean ajustes al proyecto de ley sobre inteligencia artificial (28 Oct 2026)", "https://www.asambleanacional.gob.ec/es/noticia/120529-expertos-plantean-ajustes-al-proyecto-de-ley-sobre"),
          ],
        },
        {
          date: "2026-03-24", title: "Ecuador plans an AI regulatory sandbox",
          summary: "MINTEL and UNDP are designing a supervised test environment for AI applications.",
          level: "single",
          sources: [
            S("MINTEL - Gobierno de Daniel Noboa impulsa un Sandbox Regulatorio para el desarrollo responsable de la Inteligencia Artificial (24 Mar 2026)", "https://www.telecomunicaciones.gob.ec/gobierno-de-daniel-noboa-impulsa-un-sandbox-regulatorio-para-el-desarrollo-responsable-de-la-inteligencia-artificial-en-el-ecuador/"),
          ],
        },
        {
          date: "2026-03-10", title: "Ecuador presents its AI strategy",
          summary: "The telecommunications minister presented the 2026-2029 strategy, prepared with the IDB and UNESCO.",
          level: "single",
          sources: [
            S("MINTEL - Gobierno de Daniel Noboa presenta la Estrategia para la Inteligencia Artificial en Ecuador (10 Mar 2026)", "https://www.telecomunicaciones.gob.ec/gobierno-de-daniel-noboa-presenta-la-estrategia-para-la-inteligencia-artificial-en-ecuador/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ NETHERLANDS
    {
      id: "nl", name: "Netherlands", flag: "🇳🇱", region: "Western Europe (EU)", group: "Europe", geo: [4.90, 52.37], isoN: "528",
      stance: "EU member with a whole-of-government AI vision, an AI Factory in Groningen and a seat in the US-led Pax Silica",
      summary:
        "The Netherlands has had a national AI action plan since 2019 and adopted a government-wide vision on generative AI in 2024; in November 2026 the cabinet agreed a new Kabinetsvisie on AI, coordinated by the state secretary for the digital economy and sovereignty. The EU AI Act applies directly, and a bill to organise its national supervision, led by the data protection authority (AP) and the digital infrastructure inspectorate (RDI), went to consultation in April 2026. An EuroHPC AI Factory is being built in Groningen, and in 2026 the country published an international AI strategy and joined the US-led Pax Silica partnership on chips and AI.",
      glance: { firstStrategy: "2019 (Strategic Action Plan for AI)", latestStrategy: "2026 (Kabinetsvisie op Artificial Intelligence)", newestBody: "Special Envoy on AI (Ministry of Foreign Affairs)", newestBodyDate: "2026-07" },
      stats: { population: { v: 18087633, year: 2025 }, gdpPerCapita: { v: 73684, year: 2025 }, internet: { v: 97.0, year: 2024 } },
      oxford: { rank: 4, scores: [92.0, 69.85, 94.19, 94.01, 62.5, 66.61] },
      msAdoption: { h1_2025: 36.3, h2_2025: 38.9, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-11-06",
          text: "On 6 November 2026 the cabinet agreed the Kabinetsvisie op Artificial Intelligence, 'choosing AI for everyone', proposed by State Secretary Aerdts (Digital Economy and Sovereignty), who coordinates it. It rests on three pillars: responsible development and use, access to advanced AI and security, and steering the transition by public values. Plans for AI computing power and data centres are due in early 2027, and a Dutch AI safety institute is being studied.",
          level: "corroborated",
          sources: [
            S("Rijksoverheid - Kabinet kiest voor AI die Nederland vooruithelpt (6 Nov 2026)", "https://www.rijksoverheid.nl/actueel/nieuws/2026/11/06/kabinet-kiest-voor-ai-die-nederland-vooruithelpt"),
            S("DutchNews.nl - Cabinet sets out AI plan, seeks partners beyond US and China (6 Nov 2026)", "https://www.dutchnews.nl/2026/11/cabinet-sets-out-ai-plan-seeks-partners-beyond-us-and-china/"),
          ],
        },
        {
          topic: "International", date: "2026-07-03",
          text: "On 3 July 2026 the government sent Parliament an International AI Strategy, with three lines of action: diplomacy in Brussels and globally, new coalitions with like-minded countries, and stronger European AI capacity and infrastructure. The foreign ministry has since appointed its first Special Envoy on AI, Harry Verweij, to carry it out.",
          level: "single",
          sources: [
            S("Government of the Netherlands - Dutch Government launches International AI Strategy (3 Jul 2026)", "https://www.government.nl/latest/news/2026/07/03/international-strategy-for-safe-and-responsible-ai-transition"),
            S("Government of the Netherlands - Why the Netherlands appointed a Special Envoy on AI (29 Jul 2026)", "https://www.government.nl/latest/weblogs/the-work-of-the-ministry-of-foreign-affairs/2026/why-netherlands-appointed-special-envoy-ai"),
          ],
        },
        {
          topic: "International", date: "2026-06-24",
          text: "Foreign trade minister Sjoerd Sjoerdsma signed the Pax Silica declaration in Washington in June 2026, making the Netherlands a member of the US-led partnership on chips, AI and their supply chains. The European Commission signed up on the same day.",
          level: "corroborated",
          sources: [
            S("Government of the Netherlands - The Netherlands joins Pax Silica alliance and boosts cooperation on AI and chips (24 Jun 2026)", "https://www.government.nl/latest/news/2026/06/24/the-netherlands-joins-pax-silica-alliance-and-boosts-cooperation-on-ai-and-chips"),
            S("DutchNews.nl - Netherlands joins US chip pact while fighting ASML export curbs (24 Jun 2026)", "https://www.dutchnews.nl/2026/06/netherlands-joins-us-chip-pact-while-fighting-asml-export-curbs/"),
          ],
          note: "The government release is dated 24 June 2026 but says the announcement was made on '23 July 2026', apparently a slip for 23 June.",
        },
        {
          topic: "Regulation", date: "2026-04-20",
          text: "On 20 April 2026 the government put its bill implementing the EU AI Act (uitvoeringswet AI-verordening) out to public consultation until 1 June 2026. Existing regulators would supervise AI in their own fields, the data protection authority (AP) would cover areas without a regulator, and the AP and the digital infrastructure inspectorate (RDI) would coordinate the system.",
          level: "corroborated",
          sources: [
            S("Rijksoverheid - Kabinet zet stap met toezicht op Europese AI-regels (20 Apr 2026)", "https://www.rijksoverheid.nl/actueel/nieuws/2026/04/20/kabinet-zet-stap-met-toezicht-op-europese-ai-regels"),
            S("Binnenlands Bestuur - Nederlands toezicht op AI-verordening bekend (21 Apr 2026)", "https://www.binnenlandsbestuur.nl/juridisch/nederlands-toezicht-op-ai-verordening-bekend"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-10-10",
          text: "In October 2025 the EuroHPC Joint Undertaking selected the Netherlands to host an AI Factory (NLAIF) in Groningen, run by the AIFNL Foundation with SURF, Samenwerking Noord, TNO and AIC4NL around a new AI supercomputer. The cabinet had committed €70 million, mainly from the economy and defence ministries, alongside €60 million from regional funds, for a total of up to €200 million with EU co-funding.",
          level: "verified",
          sources: [
            S("EuroHPC JU - The EuroHPC JU selects six additional AI Factories to expand Europe's AI capabilities (10 Oct 2025)", "https://eurohpc-ju.europa.eu/eurohpc-ju-selects-six-additional-ai-factories-expand-europes-ai-capabilities-2025-10-10_en"),
            S("Rijksoverheid - Defensie investeert in AI-fabriek in Groningen (27 Jun 2025)", "https://www.rijksoverheid.nl/actueel/nieuws/2025/06/27/defensie-investeert-in-ai-fabriek-in-groningen"),
            S("Rijksoverheid - Kamerbrief over honorering EU-financiering voor AI-fabriek in Groningen (13 Oct 2025)", "https://www.rijksoverheid.nl/documenten/2025/10/13/kamerbrief-honorering-eu-financiering-voor-de-ai-fabriek-in-groningen"),
            S("DutchNews.nl - Government backs €70 million investment in Groningen AI centre (27 Jun 2025)", "https://www.dutchnews.nl/2025/06/government-backs-e70-million-investment-in-groningen-ai-centre/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-01-18",
          text: "In January 2024 the government presented a government-wide vision on generative AI, with four principles and six lines of action, funding for the Dutch language model GPT-NL (€13.5 million) and €204.5 million from the National Growth Fund for the AINEd programme.",
          level: "single",
          sources: [
            S("Government of the Netherlands - Dutch government presents vision on generative AI (18 Jan 2024)", "https://www.government.nl/latest/news/2024/01/18/dutch-government-dutch-government-presents-vision-on-generative-ai"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2019-10-09",
          text: "The Netherlands' first national AI plan, the Strategic Action Plan for Artificial Intelligence (SAPAI), was published by the government in October 2019.",
          level: "single",
          sources: [
            S("Government of the Netherlands (Internet Archive copy) - Strategic Action Plan for Artificial Intelligence (9 Oct 2019)", "http://web.archive.org/web/20220120103231/https://www.government.nl/documents/reports/2019/10/09/strategic-action-plan-for-artificial-intelligence"),
          ],
          note: "The original government page no longer loads; an archived copy was read on 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-11-06", title: "Dutch cabinet sets out its AI vision",
          summary: "The vision names middle powers such as Canada, Japan, Singapore and South Korea as partners and puts off plans for compute and data centres to early 2027.",
          level: "corroborated",
          sources: [
            S("DutchNews.nl - Cabinet sets out AI plan, seeks partners beyond US and China (6 Nov 2026)", "https://www.dutchnews.nl/2026/11/cabinet-sets-out-ai-plan-seeks-partners-beyond-us-and-china/"),
            S("Rijksoverheid - Kabinet kiest voor AI die Nederland vooruithelpt (6 Nov 2026)", "https://www.rijksoverheid.nl/actueel/nieuws/2026/11/06/kabinet-kiest-voor-ai-die-nederland-vooruithelpt"),
          ],
        },
        {
          date: "2026-06-24", title: "The Netherlands joins Pax Silica",
          summary: "The foreign trade minister signed the US-led chips and AI declaration in Washington, alongside the European Commission.",
          level: "corroborated",
          sources: [
            S("DutchNews.nl - Netherlands joins US chip pact while fighting ASML export curbs (24 Jun 2026)", "https://www.dutchnews.nl/2026/06/netherlands-joins-us-chip-pact-while-fighting-asml-export-curbs/"),
            S("Government of the Netherlands - The Netherlands joins Pax Silica alliance and boosts cooperation on AI and chips (24 Jun 2026)", "https://www.government.nl/latest/news/2026/06/24/the-netherlands-joins-pax-silica-alliance-and-boosts-cooperation-on-ai-and-chips"),
          ],
        },
        {
          date: "2026-04-20", title: "AI Act supervision bill goes to consultation",
          summary: "The draft law spreads AI supervision across existing regulators, with the data protection authority and the RDI coordinating.",
          level: "single",
          sources: [
            S("Rijksoverheid - Kabinet zet stap met toezicht op Europese AI-regels (20 Apr 2026)", "https://www.rijksoverheid.nl/actueel/nieuws/2026/04/20/kabinet-zet-stap-met-toezicht-op-europese-ai-regels"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ CAMBODIA
    {
      id: "kh", name: "Cambodia", flag: "🇰🇭", region: "Southeast Asia", group: "Asia-Pacific", geo: [104.92, 11.56], isoN: "116",
      stance: "A first national AI strategy approved in December 2026, a state data centre under construction and a founding seat in China's WAICO",
      summary:
        "Cambodia's Cabinet approved a National Strategy on Artificial Intelligence 2026–2030 on 25 December 2026; the approved text had not been found by 31 December. The post and telecommunications ministry had held a workshop on a draft in July 2025, while the science and innovation ministry worked on an AI strategy with UN-ESCAP. Cambodia has no AI law. A National Data Centre is being built with Japanese support, and in July 2026 Prime Minister Hun Manet said Cambodia was among the first signatories of the agreement founding the China-based World AI Cooperation Organisation.",
      glance: { firstStrategy: "2026 (National Strategy on AI 2026–2030)", latestStrategy: "2026 (National Strategy on AI 2026–2030)", newestBody: "—", newestBodyDate: "—" },
      stats: { population: { v: 17847982, year: 2025 }, gdpPerCapita: { v: 2872, year: 2025 }, internet: { v: 68.5, year: 2024 } },
      oxford: { rank: 118, scores: [19.5, 32.77, 53.38, 36.25, 26.19, 37.78] },
      msAdoption: { h1_2025: 4.6, h2_2025: 5.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-07-17",
          text: "Speaking at the 2026 World AI Conference in Shanghai on 17 July 2026, Prime Minister Hun Manet said Cambodia was one of the first signatories of the agreement establishing the World Artificial Intelligence Cooperation Organisation (WAICO), and praised China's Global AI Governance Initiative.",
          level: "single",
          sources: [
            S("AKP - Cambodia ready to work with China and global partners to advance the future of AI (17 Jul 2026)", "https://www.akp.gov.kh/post/detail/375937"),
          ],
          note: "From the state news agency; Reuters' report of the 29 founding signatories (16 Jul 2026) does not list the countries. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-05-22",
          text: "At Asia Tech x Singapore in May 2026, Post and Telecommunications Minister Chea Vandeth said Cambodia was formulating a national AI strategy and running AI literacy programmes, and was setting up a national data centre and an AI and data science research centre.",
          level: "single",
          sources: [
            S("AKP - Minister shares Cambodia's digital advancements at ATxSG 2026 (22 May 2026)", "https://www.akp.gov.kh/post/detail/371016"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-08-12",
          text: "At the ASEAN AI Malaysia Summit in August 2025, Minister Chea Vandeth described the preparation of a draft national AI strategy and Cambodia's work on legal frameworks for personal data protection, cybersecurity, cloud, data governance and AI ethics.",
          level: "single",
          sources: [
            S("AKP - Telecom Minister shares Cambodia's priorities for AI security at ASEAN AI Malaysia Summit 2025 (14 Aug 2025)", "https://www.akp.gov.kh/post/detail/345242"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-07-02",
          text: "The Minister of Post and Telecommunications and Japan's ambassador visited the construction sites of the Digital Park and the National Data Centre in July 2025. Japan has committed to support the data centre, built to Tier IV standards to hold government and private-sector data, with NTT Data representatives part of the visit.",
          level: "single",
          sources: [
            S("AKP - Minister Chea Vandeth and Japanese Ambassador visit Digital Park and National Data Centre construction site (3 Jul 2025)", "https://www.akp.gov.kh/post/detail/341203"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-03-10",
          text: "The National Council of Science, Technology and Innovation, chaired by the Minister of Industry, Science, Technology and Innovation, held a national forum on AI readiness with UN-ESCAP in March 2025. With ESCAP, the ministry and council are developing a national AI strategy whose first phase covers eight areas, from productivity and research to AI in the public sector and AI literacy.",
          level: "single",
          sources: [
            S("AKP - Cambodia prepares to harness potential, mitigate risks of artificial intelligence (10 Mar 2025)", "https://www.akp.gov.kh/post/detail/330980"),
            S("AKP - STI Day 2025 kicks off with launch of four innovation initiatives and forum to empower future talents (26 Mar 2025)", "https://www.akp.gov.kh/post/detail/332473"),
          ],
          note: "Both reports are from the state news agency. How this strategy relates to the telecommunications ministry's draft is not explained in the sources. Checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-07-17", title: "Hun Manet backs China-led AI body",
          summary: "At the World AI Conference in Shanghai, the prime minister said Cambodia was among the first signatories of WAICO.",
          level: "single",
          sources: [
            S("AKP - Cambodia ready to work with China and global partners to advance the future of AI (17 Jul 2026)", "https://www.akp.gov.kh/post/detail/375937"),
          ],
        },
        {
          date: "2026-05-22", title: "Cambodia outlines AI plans in Singapore",
          summary: "The telecoms minister set out the national AI strategy work, a national data centre and an AI research centre.",
          level: "single",
          sources: [
            S("AKP - Minister shares Cambodia's digital advancements at ATxSG 2026 (22 May 2026)", "https://www.akp.gov.kh/post/detail/371016"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ ZIMBABWE
    {
      id: "zw", name: "Zimbabwe", flag: "🇿🇼", region: "Southern Africa", group: "Africa", geo: [31.05, -17.83], isoN: "716",
      stance: "A presidentially launched AI strategy and a 2026 AI charter, promising new AI institutions and an AI Act",
      summary:
        "Cabinet approved Zimbabwe's National AI Strategy 2026-2030 in October 2025, and President Emmerson Mnangagwa launched it in March 2026; in November 2026 Cabinet approved a National AI Charter of ethical principles to guide it, which the ICT minister said in December provides for an AI ombudsman and impact assessments for high-risk AI. Prepared by the ICT ministry, it plans a National AI Council, an AI Strategy Implementation Office, a National Data Agency and an AI Ethics Board, a National AI Act, and an expansion of the existing Centre for High Performance Computing and state data centres. In 2025 Cassava Technologies, founded by Zimbabwean Strive Masiyiwa, chose South Africa rather than Zimbabwe for its first Nvidia-powered AI factory.",
      glance: { firstStrategy: "2026 (National AI Strategy 2026-2030)", latestStrategy: "2026 (National AI Strategy 2026-2030)", newestBody: "—", newestBodyDate: "—" },
      stats: { population: { v: 16950795, year: 2025 }, gdpPerCapita: { v: 3021, year: 2025 }, internet: { v: 41.6, year: 2024 } },
      oxford: { rank: 126, scores: [12.0, 29.37, 53.0, 27.63, 23.0, 31.45] },
      msAdoption: { h1_2025: 6.9, h2_2025: 7.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-03-13",
          text: "President Emmerson Mnangagwa launched the National Artificial Intelligence Strategy 2026-2030 at the New Parliament Building in Mount Hampden in March 2026. Prepared by the Ministry of ICT, Postal and Courier Services, it is built on pillars including talent, AI infrastructure and computational sovereignty, adoption, and governance and ethics.",
          level: "corroborated",
          sources: [
            S("NewZimbabwe - Zimbabwe launches National Artificial Intelligence Strategy: private sector urged to invest in technology (14 Mar 2026)", "https://www.newzimbabwe.com/zimbabwe-launches-national-artificial-intelligence-strategy-private-sector-urged-to-invest-in-technology/"),
            S("Ministry of ICT, Postal and Courier Services - Zimbabwe National Artificial Intelligence Strategy 2026-2030 (PDF, copy hosted by Veritas)", "https://www.veritaszim.net/sites/veritas_d/files/Zimbabwe%20National%20Artificial%20Intelligence%20Strategy.pdf"),
            S("ITWeb Africa - Zimbabwe unveils five-year strategy for AI innovation (16 Mar 2026)", "https://itweb.africa/article/zimbabwe-unveils-five-year-strategy-for-ai-innovation/PmxVEMKELYkvQY85"),
          ],
          note: "NewZimbabwe, published on Saturday 14 March 2026, and ITWeb Africa both put the launch on Friday 13 March. The strategy file was read from a copy hosted by Veritas, a legal information NGO; the ministry's site could not be reached.",
        },
        {
          topic: "Regulation", date: "2026-03-13",
          text: "The strategy's first phase (2025-2027) is to set up a National AI Council, an AI Strategy Implementation Office and an autonomous National Data Agency, with an AI Ethics Board and a parliamentary committee on AI, and to draft a National AI Act and revise the Data Protection Act.",
          level: "single",
          sources: [
            S("Ministry of ICT, Postal and Courier Services - Zimbabwe National Artificial Intelligence Strategy 2026-2030 (PDF, copy hosted by Veritas)", "https://www.veritaszim.net/sites/veritas_d/files/Zimbabwe%20National%20Artificial%20Intelligence%20Strategy.pdf"),
          ],
          note: "No evidence was found that these bodies or the AI Act exist yet. Checked 31 Dec 2026. The AI Charter announced in December 2026 names some of the bodies differently (see the December 2026 fact).",
        },
        {
          topic: "Compute & infrastructure", date: "2026-03-13",
          text: "The strategy says Zimbabwe already has a Centre for High Performance Computing and a distributed computing network, to be expanded with an open-source cloud platform for AI, and that existing state data centres will be upgraded to Tier IV standard with data localisation.",
          level: "single",
          sources: [
            S("Ministry of ICT, Postal and Courier Services - Zimbabwe National Artificial Intelligence Strategy 2026-2030 (PDF, copy hosted by Veritas)", "https://www.veritaszim.net/sites/veritas_d/files/Zimbabwe%20National%20Artificial%20Intelligence%20Strategy.pdf"),
          ],
        },
        {
          topic: "Economy", date: "2025-04-06",
          text: "In April 2025 Cassava Technologies, founded by Zimbabwean businessman Strive Masiyiwa, announced that its first Nvidia-powered AI factory would be in South Africa, not Zimbabwe; Masiyiwa said investors go where the business environment is friendly. ICT Minister Tatenda Mavetera responded that more investor-friendly ICT policies were 'essential and urgent'.",
          level: "single",
          sources: [
            S("NewZimbabwe - Zimbabwe misses the boat on billionaire Strive Masiyiwa's AI factory as South Africa strikes jackpot (6 Apr 2025)", "https://www.newzimbabwe.com/zimbabwe-misses-the-boat-on-billionaire-strive-masiyiwas-ai-factory-as-south-africa-strikes-jackpot/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-03-14", title: "Mnangagwa launches Zimbabwe's AI strategy",
          summary: "The president urged the private sector to invest in AI and promised incentives for firms that adopt it.",
          level: "corroborated",
          sources: [
            S("NewZimbabwe - Zimbabwe launches National Artificial Intelligence Strategy: private sector urged to invest in technology (14 Mar 2026)", "https://www.newzimbabwe.com/zimbabwe-launches-national-artificial-intelligence-strategy-private-sector-urged-to-invest-in-technology/"),
            S("United Nations Zimbabwe - Zimbabwe Unveils 2026–2030 AI Strategy to Advance Inclusive Digital Transformation (14 Mar 2026)", "https://zimbabwe.un.org/en/node/311859"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ GUINEA
    {
      id: "gn", name: "Guinea", flag: "🇬🇳", region: "West Africa", group: "Africa", geo: [-13.71, 9.64], isoN: "324",
      stance: "Building foundations with UNDP: a ten-year AI roadmap, with a full strategy and data rules still to come",
      summary:
        "Guinea ran a UNDP AI landscape assessment in October 2025, the first French-speaking country to use the method, and validated a ten-year AI roadmap for 2026-2035 in December 2025. It hosted Smart Africa's AI-themed Transform Africa Summit in November 2025. A full national AI strategy is in preparation. A draft national data governance strategy was validated at a workshop in November 2026 and awaits adoption by the Council of Ministers. Guinea has a Tier III national data centre, which was reported as not yet fully operational in September 2026. There is no AI law.",
      glance: { firstStrategy: "2025 (national AI roadmap 2026-2035)", latestStrategy: "2025 (national AI roadmap 2026-2035)", newestBody: "—", newestBodyDate: "—" },
      stats: { population: { v: 15099727, year: 2025 }, gdpPerCapita: { v: 1877, year: 2025 }, internet: { v: 33.3, year: 2024 } },
      oxford: { rank: 183, scores: [4.0, 28.91, 20.63, 6.01, 11.63, 32.79] },
      msAdoption: { h1_2025: 8.7, h2_2025: 9.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-06-19",
          text: "Work on a national data governance strategy began on 19 June 2026, led by the national directorate for digital technologies (DNTIEN). It is meant to set rules for public, private and citizen data and to enable new uses of AI.",
          level: "single",
          sources: [
            S("WeAreTech Africa (via Osiris) - La Guinée prépare sa stratégie nationale pour mieux valoriser les données (22 Jun 2026)", "https://www.osiris.sn/la-guinee-prepare-sa-strategie-nationale-pour-mieux-valoriser-les-donnees.html"),
          ],
        },
        {
          topic: "International", date: "2026-04-15",
          text: "On 15 April 2026 the Ministry of Communication and Digital Economy and UNDP signed a project on digital innovation and AI, a technical support framework to 2035 that includes tech hubs and AI training.",
          level: "single",
          sources: [
            S("WeAreTech Africa (via Osiris) - La Guinée et le PNUD renforcent leur coopération sur l'IA et l'innovation (16 Apr 2026)", "https://osiris.sn/la-guinee-et-le-pnud-renforcent-leur-cooperation-sur-l-ia-et-l-innovation.html"),
          ],
          note: "The report names a Ministry of Communication and Digital Economy under Mourana Soumah, replacing the former posts and digital economy ministry; this change was seen in one source only. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2025-12-20",
          text: "Guinea's digital ministry validated a national AI roadmap for 2026-2035 after a workshop with UNDP on 19 December 2025. It runs in three phases: foundations, AI in public services and regional leadership. A full national AI strategy was being prepared at the same time.",
          level: "single",
          sources: [
            S("Agence Ecofin (via Osiris) - IA : la Guinée adopte une feuille de route nationale sur dix ans (22 Dec 2025)", "https://www.osiris.sn/ia-la-guinee-adopte-une-feuille-de-route-nationale-sur-dix-ans.html"),
            S("Agence Ecofin (via Osiris) - La Guinée prépare l'élaboration d'une stratégie nationale d'IA (1 Dec 2025)", "https://osiris.sn/la-guinee-prepare-l-elaboration-d-une-strategie-nationale-d-ia.html"),
          ],
          note: "Both reports are from Agence Ecofin. No roadmap document was found. Checked 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2025-11-18",
          text: "Guinea keeps national data in a Tier III national data centre, which digital minister Rose Pola Pricemou presented in 2025 as a symbol of the country's technological independence.",
          level: "verified",
          sources: [
            S("Forbes Afrique - Rose Pola Pricemou : la Guinée mise sur le numérique pour construire son avenir (18 Nov 2025)", "https://forbesafrique.com/rose-pola-pricemou-la-guinee-mise-sur-le-numerique-pour-construire-son-avenir/"),
            S("Guineenews - La Guinée trace sa feuille de route de l'IA : l'atelier AILA débouche sur une stratégie nationale ambitieuse (18 Oct 2025)", "https://guineenews.org/2025/10/18/la-guinee-trace-sa-feuille-de-route-de-lia-latelier-aila-debouche-sur-une-strategie-nationale-ambitieuse/"),
            S("35Nord (via allAfrica) - Transform Africa Summit 2025 : Conakry devient l'épicentre de la coopération numérique en Afrique (13 Nov 2025)", "https://fr.allafrica.com/stories/202511130655.html"),
          ],
          note: "The date here is that of the Forbes Afrique interview. Agence Ecofin reported in December 2026 that the centre, inaugurated about September 2025, was not yet fully operational in September 2026.",
        },
        {
          topic: "International", date: "2025-11-12",
          text: "Conakry hosted Smart Africa's 7th Transform Africa Summit on 12-14 November 2025, themed 'AI for Africa: innovate locally, impact globally', the summit's first edition in French-speaking West Africa.",
          level: "corroborated",
          sources: [
            S("35Nord (via allAfrica) - Transform Africa Summit 2025 : Conakry devient l'épicentre de la coopération numérique en Afrique (13 Nov 2025)", "https://fr.allafrica.com/stories/202511130655.html"),
            S("Fratmat.info (via allAfrica) - Transform Africa Summit 2025 : à Conakry, l'Afrique numérique trace sa voie (13 Nov 2025)", "https://fr.allafrica.com/stories/202511130640.html"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-10-17",
          text: "The posts, telecommunications and digital economy ministry ran a national AI landscape assessment (AILA) workshop with UNDP in Conakry on 14-17 October 2025, making Guinea the first French-speaking country to use the method. It recommended an ethical national AI strategy, a legal framework, skills and infrastructure.",
          level: "verified",
          sources: [
            S("Guineenews - La Guinée trace sa feuille de route de l'IA : l'atelier AILA débouche sur une stratégie nationale ambitieuse (18 Oct 2025)", "https://guineenews.org/2025/10/18/la-guinee-trace-sa-feuille-de-route-de-lia-latelier-aila-debouche-sur-une-strategie-nationale-ambitieuse/"),
            S("Agence Ecofin (via Osiris) - La Guinée évalue son degré de préparation à l'IA (21 Oct 2025)", "https://osiris.sn/la-guinee-evalue-son-degre-de-preparation-a-l-ia.html"),
            S("35Nord (via allAfrica) - Transform Africa Summit 2025 : Conakry devient l'épicentre de la coopération numérique en Afrique (13 Nov 2025)", "https://fr.allafrica.com/stories/202511130655.html"),
          ],
        },
      ],
      news: [
        {
          date: "2026-04-15", title: "Guinea and UNDP sign AI and innovation project",
          summary: "A support framework to 2035 covers tech hubs and AI training.",
          level: "single",
          sources: [
            S("WeAreTech Africa (via Osiris) - La Guinée et le PNUD renforcent leur coopération sur l'IA et l'innovation (16 Apr 2026)", "https://osiris.sn/la-guinee-et-le-pnud-renforcent-leur-cooperation-sur-l-ia-et-l-innovation.html"),
          ],
        },
        {
          date: "2025-12-20", title: "Guinea validates a ten-year AI roadmap",
          summary: "The 2026-2035 roadmap, built on the UNDP assessment, runs in three phases.",
          level: "single",
          sources: [
            S("Agence Ecofin (via Osiris) - IA : la Guinée adopte une feuille de route nationale sur dix ans (22 Dec 2025)", "https://www.osiris.sn/ia-la-guinee-adopte-une-feuille-de-route-nationale-sur-dix-ans.html"),
          ],
        },
      ],
    },
  );

  Object.assign(A.model.codes, {
    so: { posture: ["align", "Somalia's Digital Transformation", "At UNESCO's third Global Forum o"], route: ["regional", "#au"], compute: ["none"], bloc: ["none"] }, // Somalia
    ro: { posture: ["adopt", "On 11 July 2024 the government ap", "In October 2025 the EuroHPC Joint"], route: ["eu", "#eu"], compute: ["shared", "In October 2025 the EuroHPC Joint"], bloc: ["eu", "#eu"] }, // Romania
    sn: { posture: ["adopt", "Senegal's National AI Strategy an", "President Bassirou Diomaye Faye l"], route: ["regional", "#au"], compute: ["own", "Launching the New Deal's flagship"], bloc: ["none"] }, // Senegal
    gt: { posture: ["align", "On 9 November 2026 Guatemala bega", "Vice-President Karin Herrera, who"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Guatemala
    ec: { posture: ["adopt", "MINTEL issued the Strategy for th", "On 24 March 2026 MINTEL presented"], route: ["own", "The National Assembly's education"], compute: ["none"], bloc: ["none"] }, // Ecuador
    nl: { posture: ["adopt", "On 6 November 2026 the cabinet ag", "In October 2025 the EuroHPC Joint"], route: ["eu", "#eu"], compute: ["shared", "In October 2025 the EuroHPC Joint"], bloc: ["eu", "#eu"] }, // Netherlands
    kh: { posture: ["align", "The National Council of Science, T", "At the ASEAN AI Malaysia Summit i"], route: ["regional", "@asean-guide"], compute: ["own", "The Minister of Post and Telecomm"], bloc: ["cn", "Speaking at the 2026 World AI Con"] }, // Cambodia
    zw: { posture: ["adopt", "President Emmerson Mnangagwa laun"], route: ["regional", "#au"], compute: ["own", "The strategy says Zimbabwe alread"], bloc: ["none"] }, // Zimbabwe
    gn: { posture: ["adopt", "Guinea's digital ministry validat"], route: ["regional", "#au"], compute: ["own", "Guinea keeps national data in a T"], bloc: ["none"] }, // Guinea
  });

  Object.assign(A.docs, {
    ro: [
      { t: "EU AI Act (Regulation (EU) 2024/1689)", kind: "Law", year: "2024", by: "European Parliament and Council of the EU", u: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj", keyU: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", note: "Applies directly in every EU member state. The link is the official text in the EU's Official Journal (EUR-Lex).", from: { t: "European Commission: AI Act", u: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" } },
    ],
    sn: [
      { t: "Stratégie nationale et feuille de route du Sénégal sur l'intelligence artificielle (summary version)", kind: "Strategy", year: "2023", by: "Ministry of Communication, Telecommunications and the Digital Economy", u: "https://www.vie-publique.sn/docs/87957d65-ca04-4fbb-ac05-7fdc8ac12263/srategie-nationale-intelligence-artificielle.pdf", note: "In French. Only the summary version is published.", from: { t: "Vie-publique.sn: Stratégie nationale d'intelligence artificielle", u: "https://www.vie-publique.sn/documents/549/srategie-nationale-intelligence-artificielle" } },
      { t: "Le New Deal Technologique (horizon 2034)", kind: "Strategy", year: "2025", by: "Government of Senegal", u: "https://www.vie-publique.sn/docs/00894e8f-653e-416e-91af-385cc81ceb9e/new-deal-technologique.pdf", note: "In French. The national digital strategy, with AI among its pillars.", from: { t: "Vie-publique.sn: New Deal Technologique", u: "https://www.vie-publique.sn/documents/550/new-deal-technologique" } },
    ],
    ec: [
      { t: "Estrategia para el fomento del desarrollo y uso ético y responsable de la inteligencia artificial en el Ecuador", kind: "Strategy", year: "2025", by: "Ministry of Telecommunications and the Information Society (MINTEL)", u: "https://www.telecomunicaciones.gob.ec/wp-content/uploads/2026/01/Acuerdo-Nro.-MINTEL-MINTEL-2025-0030-Estrategia-para-el-fomento-del-desarrollo-y-uso-etivo-de-la-Inteligencia-Artificial-ANEXOS.pdf", note: "In Spanish. The annex to ministerial agreement MINTEL-MINTEL-2025-0030.", from: { t: "MINTEL: Gobierno presenta la Estrategia para la Inteligencia Artificial en Ecuador", u: "https://www.telecomunicaciones.gob.ec/gobierno-de-daniel-noboa-presenta-la-estrategia-para-la-inteligencia-artificial-en-ecuador/" } },
    ],
    nl: [
      { t: "Kabinetsvisie op Artificial Intelligence: kiezen voor AI voor iedereen", kind: "Strategy", year: "2026", by: "Ministry of Economic Affairs (State Secretary for Digital Economy and Sovereignty)", u: "https://open.overheid.nl/documenten/71d01478-bff7-4fc9-bbed-c72d350d0211/pdf", note: "In Dutch. Letter to Parliament of 6 November 2026.", from: { t: "Rijksoverheid: Kabinet kiest voor AI die Nederland vooruithelpt", u: "https://www.rijksoverheid.nl/actueel/nieuws/2026/11/06/kabinet-kiest-voor-ai-die-nederland-vooruithelpt" } },
      { t: "The Netherlands' International AI Strategy", kind: "Strategy", year: "2026", by: "Ministry of Foreign Affairs", u: "https://www.government.nl/site/binaries/site-content/collections/documents/2026/07/03/international-ai-strategy/international-ai-strategy.pdf", from: { t: "Government.nl: The Netherlands' International AI Strategy", u: "https://www.government.nl/documents/2026/07/03/international-ai-strategy" } },
    ],
    zw: [
      { t: "Zimbabwe National Artificial Intelligence Strategy 2026-2030", kind: "Strategy", year: "2026", by: "Ministry of ICT, Postal and Courier Services", u: "https://www.veritaszim.net/sites/veritas_d/files/Zimbabwe%20National%20Artificial%20Intelligence%20Strategy.pdf", note: "Copy hosted by Veritas, a Zimbabwean legal information NGO; the ministry's own site could not be reached on 29 Nov 2026.", from: { t: "Veritas: Zimbabwe National Artificial Intelligence Strategy", u: "https://www.veritaszim.net/node/7809" } },
    ],
  });

  Object.assign(A.images, {
    "https://www.dawan.africa/news/somalia-plans-national-data-centre-to-strengthen-digital-infrastructure": "https://www.dawan.africa/news-image?url=https%3A%2F%2Futfs.io%2Ff%2Fv9D9ylrdiyZgdV3Jppkk9rWHXZL7hv1PyG054dJutB2RwAYi",
    "https://iafrica.com/?p=282173": "https://iafrica.com/wp-content/uploads/2026/04/126605-1024x1024-1.webp",
    "https://eurohpc-ju.europa.eu/eurohpc-ju-selects-six-additional-ai-factories-expand-europes-ai-capabilities-2025-10-10_en": "https://www.eurohpc-ju.europa.eu/sites/default/files/styles/ewcms_metatag_image/public/2025-10/AI%20factories%20visuals%203rd%20cut%20off%20v2.png?h=378c1e9e&itok=qaL91Ept",
    "https://senego.com/cloud-souverain-et-ia-le-senegal-impose-faisabilite-et-impact-aux-projets_2000984.html": "https://senego.com/wp-content/uploads/2026/09/tmp9mnuz9zd.jpg",
    "https://www.wearetech.africa/fr/fils/actualites/tech/le-senegal-signe-un-accord-avec-le-pnud-pour-promouvoir-l-ia-et-l-innovation": "https://www.wearetech.africa/media/k2/items/cache/7c2a144cc52f50f6a4f87f0515a956b6_M.jpg?t=20260416_105824",
    "https://www.digitalbusiness.africa/ai-impact-summit-la-declaration-du-senegal-lors-du-gpai-global-partnership-on-artificial-intelligence/": "https://www.digitalbusiness.africa/wp-content/uploads/2026/02/FB_IMG_1771844417917.jpg",
    "https://agn.gt/unesco-e-inap-impulsan-formacion-en-inteligencia-artificial-para-fortalecer-el-servicio-publico": "https://agn.gt/wp-content/uploads/2026/08/INAP-1.jpg",
    "https://www.dutchnews.nl/2026/11/cabinet-sets-out-ai-plan-seeks-partners-beyond-us-and-china/": "https://www.dutchnews.nl/wpcms/wp-content/uploads/2026/11/Humanoid-.jpg",
    "https://www.dutchnews.nl/2026/06/netherlands-joins-us-chip-pact-while-fighting-asml-export-curbs/": "https://www.dutchnews.nl/wpcms/wp-content/uploads/2026/06/Sjoerd.jpg",
    "https://www.akp.gov.kh/post/detail/375937": "https://cloud.vdootech.com/uploads/posts/2026/07/17/2JqBTVSRGzhArTm4DLQyt6AigOp6Drjn3vHOSVan.jpg",
    "https://www.akp.gov.kh/post/detail/371016": "https://cloud.vdootech.com/uploads/posts/2026/05/22/p69ckFZWaGsB0nuTQpMoQl9BLIKPbnMfiamOcZy2.jpg",
    "https://www.newzimbabwe.com/zimbabwe-launches-national-artificial-intelligence-strategy-private-sector-urged-to-invest-in-technology/": "https://s3-eu-west-2.amazonaws.com/newzimlive/wp-content/uploads/2026/03/14051736/IMG-20260314-WA0008.jpg",
    "https://www.osiris.sn/ia-la-guinee-adopte-une-feuille-de-route-nationale-sur-dix-ans.html": "https://www.osiris.sn/local/cache-vignettes/L1199xH630/4d4e8bf7a053949a9b8a2bf7b99e7f-4fb09.jpg",
  });
})();
