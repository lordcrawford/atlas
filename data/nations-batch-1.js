// Archipelago dataset: batch 1 of the larger countries inside the scope (added 29 Nov 2026, largest first):
// Bangladesh, Russia, Ethiopia, Mexico, Japan, Egypt, Philippines, DR Congo, Vietnam.
// Same verification rules as the other data files (see METHODOLOGY.md): every source was fetched and its key details
// checked. Readiness ranks are from the Oxford Insights 2025 table (validated January 2026 report, pp. 59-68), AI use
// from Microsoft's H2 2025 appendix (Ethiopia and DR Congo are regional estimates), and population, GDP and internet
// use from the World Bank API. Pages that block automated requests were read in Internet Archive copies and say so.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  A.nations.push(
    // ------------------------------------------------------------------ BANGLADESH
    {
      id: "bd", name: "Bangladesh", flag: "🇧🇩", region: "South Asia", group: "Asia-Pacific", geo: [90.41, 23.81], isoN: "050",
      stance: "Strategy since 2020; a risk-based National AI Policy 2026-2030 is still in draft, with an AI Act planned later",
      summary:
        "Bangladesh's ICT Division published a National Strategy for AI in March 2020 and a draft National AI Policy in 2024 that was never finalised. A new draft National AI Policy 2026-2030 was put out for public comment in January 2026 (version 2 dated 9 February 2026): it bans social scoring and mass surveillance, plans shared state GPUs at the National Data Center and asks for an AI Act to be drafted by 2028. Prime Minister Tarique Rahman's government said in July 2026 that it was still preparing the policy, and in August 2026 it decided to join the China-led WAICO as an observer.",
      glance: { firstStrategy: "2020 (National Strategy for Artificial Intelligence)", latestStrategy: "2026 (draft National AI Policy 2026-2030, v2, not yet adopted)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 175686899, year: 2025 }, gdpPerCapita: { v: 2597, year: 2025 }, internet: { v: 53.4, year: 2024 } },
      oxford: { rank: 75, scores: [69.00, 39.02, 63.93, 82.78, 26.97, 29.64] },
      msAdoption: { h1_2025: 6.5, h2_2025: 7.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-08-01",
          text: "The Ministry of Foreign Affairs said on 1 August 2026 that Bangladesh had decided to join the Shanghai-based World Artificial Intelligence Cooperation Organization (WAICO), initially as an observer rather than a full member.",
          level: "corroborated",
          sources: [
            S("UNB - Bangladesh decides to join Shanghai-based WAICO as observer: MoFA (1 Aug 2026)", "https://unb.com.bd/category/Bangladesh/bangladesh-decides-to-join-shanghai-based-waico-as-observer-mofa/192071"),
            S("bdnews24.com - Bangladesh set to join China-led AI bloc WAICO as observer (2 Aug 2026)", "https://bdnews24.com/bangladesh/dce94693910d"),
          ],
          note: "Whether observer status has since been formally granted was not confirmed; checked 29 Nov 2026. The Financial Express copy of the same story is bdnews24 wire copy and is not counted separately.",
        },
        {
          topic: "Strategy & readiness", date: "2026-07-18",
          text: "At the World Artificial Intelligence Conference in Shanghai on 18 July 2026, Posts, Telecommunications and IT Minister Faqir Mahbub Anam said the government of Prime Minister Tarique Rahman was still drafting an integrated, human-rights-based National AI Policy, alongside public-sector AI guidelines and regional AI Centres of Excellence.",
          level: "corroborated",
          sources: [
            S("The Financial Express - Govt drafting Bangladesh's AI governance framework (19 Jul 2026)", "https://thefinancialexpress.com.bd/home/govt-drafting-bangladeshs-ai-governance-framework"),
            S("UNB - Bangladesh formulating human-centric AI policy: Faqir Mahbub Anam (18 Jul 2026)", "https://unb.com.bd/category/Bangladesh/bangladesh-formulating-human-centric-ai-policy-faqir-mahbub-anam/190941"),
          ],
          note: "No report of cabinet approval of the policy was found; checked 29 Nov 2026.",
        },
        {
          topic: "Regulation", date: "2026-02-09",
          text: "The draft policy sets risk tiers, bans social scoring and mass surveillance, requires algorithmic impact assessments for high-risk uses, and tells the Ministry of Law to start drafting a comprehensive Artificial Intelligence Act by 2028. Bangladesh has no AI law in force.",
          level: "corroborated",
          sources: [
            S("ICT Division - Bangladesh National AI Policy 2026-2030, Draft v2 (9 Feb 2026)", "https://web.archive.org/web/20260227141536/https://aipolicy.gov.bd/docs/national-ai-policy-bangladesh-2026-2030-draft-v2.0.pdf"),
            S("The Daily Star - Draft AI policy targets innovation, better public services (26 Jan 2026)", "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431"),
            S("The Financial Express - Draft AI policy tightens state oversight (29 Jan 2026)", "https://thefinancialexpress.com.bd/national/draft-ai-policy-tightens-state-oversight"),
          ],
          note: "The Daily Star (on the January draft) says the policy runs until 2030, when an AI Act replaces it; Draft v2 says drafting of the Act starts by 2028. In April 2024 the then law minister said an AI Act would be drafted by September 2024 (TBS, 4 Apr 2024); no such draft was found.",
        },
        {
          topic: "Compute & infrastructure", date: "2026-02-09",
          text: "The draft policy says the government will buy shared GPUs for all agencies, host them at the state National Data Center, and adopt a National AI Compute Strategy to expand high-performance computing there.",
          level: "corroborated",
          sources: [
            S("ICT Division - Bangladesh National AI Policy 2026-2030, Draft v2 (9 Feb 2026)", "https://web.archive.org/web/20260227141536/https://aipolicy.gov.bd/docs/national-ai-policy-bangladesh-2026-2030-draft-v2.0.pdf"),
            S("The Daily Star - Draft AI policy targets innovation, better public services (26 Jan 2026)", "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431"),
          ],
          note: "This is a plan in a draft; no GPU purchase or compute facility under construction was found. Checked 29 Nov 2026.",
        },
        {
          topic: "Institutions", date: "2026-02-09",
          text: "Draft v2 would make the National Data Governance Authority (NDGA) the central coordinating and regulatory body for AI governance across government, including a new AI Data Exchange.",
          level: "single",
          sources: [
            S("ICT Division - Bangladesh National AI Policy 2026-2030, Draft v2 (9 Feb 2026)", "https://web.archive.org/web/20260227141536/https://aipolicy.gov.bd/docs/national-ai-policy-bangladesh-2026-2030-draft-v2.0.pdf"),
          ],
          note: "Proposed only; whether the NDGA has been set up was not confirmed. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-01-28",
          text: "The interim government published a draft National AI Policy 2026-2030 for public consultation on 28 January 2026; a revised Draft v2 is dated 9 February 2026. It replaces a 2024 draft that was never finalised and includes a Bangla large language model and an AI Innovation Fund.",
          level: "verified",
          sources: [
            S("The Financial Express - Draft AI policy tightens state oversight (29 Jan 2026)", "https://thefinancialexpress.com.bd/national/draft-ai-policy-tightens-state-oversight"),
            S("The Daily Star - Draft AI policy targets innovation, better public services (26 Jan 2026)", "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431"),
            S("Digibangla - Draft National AI Policy Released for Public Review and Feedback (28 Jan 2026)", "https://digibanglatech.news/165642"),
            S("ICT Division - Bangladesh National AI Policy 2026-2030, Draft v2 (9 Feb 2026)", "https://web.archive.org/web/20260227141536/https://aipolicy.gov.bd/docs/national-ai-policy-bangladesh-2026-2030-draft-v2.0.pdf"),
          ],
          note: "The Daily Star story is dated 26 Jan 2026, two days before the public release reported by the other outlets. The aipolicy.gov.bd site did not respond from here; the draft was read from its Internet Archive copy.",
        },
        {
          topic: "Strategy & readiness", date: "2024-07-09",
          text: "The ICT Division published a draft National AI Policy in 2024. The law minister said in April 2024 that a planned AI Act should follow this 2024 draft. The draft was never finalised; the Awami League-led government fell after the July 2024 uprising.",
          level: "corroborated",
          sources: [
            S("The Daily Star - Govt drafts AI policy to tap its potential, tackle concerns (9 Jul 2024)", "https://www.thedailystar.net/business/news/govt-drafts-ai-policy-tap-its-potential-tackle-concerns-3653106"),
            S("The Business Standard - Draft by Sept to enact law checking AI misuse: Anisul (4 Apr 2024)", "https://www.tbsnews.net/node/823051"),
            S("The Daily Star - Draft AI policy targets innovation, better public services (26 Jan 2026)", "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2020-03",
          text: "The ICT Division issued the National Strategy for Artificial Intelligence - Bangladesh in March 2020, Bangladesh's first national AI strategy.",
          level: "single",
          sources: [
            S("ICT Division - National Strategy for Artificial Intelligence - Bangladesh (Mar 2020)", "https://web.archive.org/web/20231025003757/https://ictd.gov.bd/sites/default/files/files/ictd.portal.gov.bd/legislative_information/c2fafbbe_599c_48e2_bae7_bfa15e0d745d/National%20Strategy%20for%20Artificial%20Intellgence%20-%20Bangladesh%20.pdf"),
          ],
          note: "The live ICT Division link now returns 404; the file was read from its Internet Archive copy (Oct 2023).",
        },
      ],
      news: [
        {
          date: "2026-08-01", title: "Bangladesh to join China-led WAICO as observer", level: "corroborated",
          summary: "The foreign ministry said Bangladesh will join the Shanghai-based World AI Cooperation Organization, initially as an observer. The next day a US envoy said Bangladesh could later join the US-led Pax Silica initiative.",
          sources: [
            S("UNB - Bangladesh decides to join Shanghai-based WAICO as observer: MoFA (1 Aug 2026)", "https://unb.com.bd/category/Bangladesh/bangladesh-decides-to-join-shanghai-based-waico-as-observer-mofa/192071"),
            S("bdnews24.com - Bangladesh set to join China-led AI bloc WAICO as observer (2 Aug 2026)", "https://bdnews24.com/bangladesh/dce94693910d"),
            S("UNB - Bangladesh could become a partner in US-led Pax Silica initiative, hopes Gor (2 Aug 2026)", "https://unb.com.bd/category/Bangladesh/bangladesh-could-become-a-partner-in-us-led-pax-silica-initiative-hopes-gor/192112"),
          ],
        },
        {
          date: "2026-07-18", title: "Minister says national AI policy still being drafted", level: "corroborated",
          summary: "At WAIC 2026 in Shanghai, ICT minister Faqir Mahbub Anam said the new government was preparing a human-rights-based AI policy and public-sector AI guidelines.",
          sources: [
            S("The Financial Express - Govt drafting Bangladesh's AI governance framework (19 Jul 2026)", "https://thefinancialexpress.com.bd/home/govt-drafting-bangladeshs-ai-governance-framework"),
            S("UNB - Bangladesh formulating human-centric AI policy: Faqir Mahbub Anam (18 Jul 2026)", "https://unb.com.bd/category/Bangladesh/bangladesh-formulating-human-centric-ai-policy-faqir-mahbub-anam/190941"),
          ],
        },
        {
          date: "2026-02-05", title: "Bangladesh said its first AI policy would come in February", level: "single",
          summary: "At the Digital Cooperation Organization assembly in Kuwait, ICT Division secretary Shish Haider Chowdhury said the policy would hopefully be in place within February. It had not been adopted by late 2026.",
          sources: [
            S("bdnews24.com - Bangladesh pledges maiden AI policy at DCO General Assembly in Kuwait (5 Feb 2026)", "https://bdnews24.com/technology/646c0c12e29b"),
          ],
        },
        {
          date: "2026-01-28", title: "Draft National AI Policy 2026-2030 opened for comment", level: "verified",
          summary: "The interim government published a risk-based draft AI policy that bans social scoring and mass surveillance, and opened an online feedback portal.",
          sources: [
            S("The Financial Express - Draft AI policy tightens state oversight (29 Jan 2026)", "https://thefinancialexpress.com.bd/national/draft-ai-policy-tightens-state-oversight"),
            S("Digibangla - Draft National AI Policy Released for Public Review and Feedback (28 Jan 2026)", "https://digibanglatech.news/165642"),
            S("The Daily Star - Draft AI policy targets innovation, better public services (26 Jan 2026)", "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ RUSSIA
    {
      id: "ru", name: "Russia", flag: "🇷🇺", region: "Eastern Europe", group: "Europe", geo: [37.62, 55.76], isoN: "643",
      stance: "Strategy-led and sovereignty-focused: a 2019 national AI strategy updated in 2024, a July 2026 law supporting 'sovereign' foundation models, a new presidential AI commission, and AI ties through BRICS, the SCO and China-led WAICO",
      summary:
        "Russia's National Strategy for the Development of AI to 2030 was approved by Decree No. 490 in October 2019 and amended in February 2024. After Putin called at AI Journey in November 2025 for an AI headquarters and domestic models for state use, a Presidential Commission on AI was set up in February 2026, and in July 2026 he signed a law supporting large 'sovereign' and 'national' foundation models, in force from September 2026. Internationally, Russia backs AI work in BRICS and the SCO and says it was a founding member of the China-led WAICO.",
      glance: { firstStrategy: "2019 (National Strategy for the Development of AI to 2030, Decree No. 490)", latestStrategy: "2024 (Decree No. 124 amending the 2019 strategy)", newestBody: "Presidential Commission on the Development of Artificial Intelligence Technologies", newestBodyDate: "2026-02" },
      stats: { population: { v: 143513328, year: 2025 }, gdpPerCapita: { v: 17547, year: 2025 }, internet: { v: 94.4, year: 2024 } },
      oxford: { rank: 49, scores: [65.50, 57.23, 74.14, 69.78, 49.64, 47.13] },
      msAdoption: { h1_2025: 7.6, h2_2025: 8.0, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-09-12",
          text: "At the BRICS summit in New Delhi on 12 September 2026, Putin said China, Russia and other BRICS countries were among the founding members of the World Artificial Intelligence Cooperation Organisation, set up in Shanghai in July 2026.",
          level: "single",
          sources: [
            S("President of Russia - BRICS Summit (12 Sep 2026)", "http://en.kremlin.ru/events/president/news/80748"),
          ],
          note: "The Kremlin page blocks automated requests; its statement was read in the Internet Archive copy of 16 Nov 2026. No WAICO founding document was found. Checked 29 Nov 2026.",
        },
        {
          topic: "International", date: "2026-09-01",
          text: "At the SCO summit in Bishkek on 1 September 2026, Putin backed the adoption of an SCO Memorandum on Cooperation in Artificial Intelligence. The leaders also adopted a Concept for establishing regional data centres and computing capacity and developing the AI industry.",
          level: "single",
          sources: [
            S("President of Russia - Meeting of the SCO Heads of State Council (1 Sep 2026)", "http://en.kremlin.ru/events/president/news/80652"),
          ],
          note: "The Kremlin page names the AI memorandum in Putin's remarks and lists the data-centre and AI concept among the adopted decisions (read in the Internet Archive copy of 13 Sep 2026). No SCO Secretariat source was found. Checked 29 Nov 2026.",
        },
        {
          topic: "Regulation", date: "2026-07-26",
          text: "Putin signed the law 'On supporting the development of artificial intelligence technologies', published on the official legal portal on 26 July 2026. It sets a legal basis for large foundation AI models with at least 1 billion parameters, creates 'sovereign' and 'national' model categories whose developers can get state support, and requires sites and social networks with more than 500,000 daily users to let users label AI-generated content. It takes effect on 1 September 2026, with some provisions later.",
          level: "verified",
          sources: [
            S("M24 - Владимир Путин подписал закон о регулировании ИИ в России (26 Jul 2026)", "https://www.m24.ru/news/26072026/923763"),
            S("Business Online - Путин подписал закон о регулировании искусственного интеллекта (26 Jul 2026)", "https://www.business-gazeta.ru/news/707603"),
            S("Pravo.ru - Путин подписал закон об искусственном интеллекте (27 Jul 2026)", "https://pravo.ru/news/264955/"),
          ],
          note: "The 1 billion parameter threshold is from Pravo.ru; the 1 September 2026 start date from Business Online. The law is Federal Law No. 243-FZ of 26 July 2026, as listed by Parlamentskaya Gazeta, the Federal Assembly's newspaper (read 24 Dec 2026: pnp.ru/law/2026/07/26/federalnyy-zakon-243-fz.html).",
        },
        {
          topic: "Institutions", date: "2026-02-26",
          text: "Putin signed an executive order on 26 February 2026 creating the Presidential Commission on the Development of Artificial Intelligence Technologies, co-chaired by Deputy Prime Minister Dmitry Grigorenko and Deputy Chief of Staff Maxim Oreshkin.",
          level: "single",
          sources: [
            S("President of Russia - Presidential Commission on the Development of Artificial Intelligence Technologies established (26 Feb 2026)", "http://en.kremlin.ru/acts/news/79224"),
          ],
          note: "Not confirmed whether this commission is the 'headquarters' Putin called for in November 2025. Checked 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2026-01-03",
          text: "Putin's instructions of 3 January 2026, issued after AI Journey, told the government to draft a national plan for AI use across the economy and public administration, with priority for domestic foundation models in government, and to draw up a data-centre plan to 2030, with projections to 2036, with Rosatom and Rosseti.",
          level: "single",
          sources: [
            S("President of Russia - Instructions following the AI Journey international conference (3 Jan 2026)", "http://en.kremlin.ru/acts/assignments/orders/78992"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-11-19",
          text: "At AI Journey on 19 November 2025, Putin called for an operational headquarters to lead the AI sector and a national plan for generative AI. He said only domestic models should be used in public administration, security services and law enforcement, and repeated the strategy's target of over 11 trillion roubles of AI contribution to GDP by 2030.",
          level: "verified",
          sources: [
            S("President of Russia - AI Journey international conference (19 Nov 2025)", "http://en.kremlin.ru/events/president/news/78498"),
            S("Fontanka.ru - Putin says a headquarters is needed to lead the AI industry (19 Nov 2025)", "https://www.fontanka.ru/2025/11/19/76129918/"),
            S("Devdiscourse (Reuters) - Russia's Putin calls for national AI task force (19 Nov 2025)", "https://www.devdiscourse.com/article/technology/3703675-russias-putin-calls-for-national-ai-task-force"),
            S("TechRadar - Did an AI war just get one step closer? Putin confirms Russia is planning its own national AI taskforce (23 Nov 2025)", "https://www.techradar.com/pro/did-the-ai-war-just-get-one-step-closer-putin-confirms-russia-is-planning-its-own-national-ai-taskforce"),
          ],
        },
        {
          topic: "Regulation", date: "2025-11-19",
          text: "At AI Journey in November 2025 Putin warned against overly strict AI regulation and said new rules should first be tested in experimental legal regimes, which already operated in Moscow, Sakhalin and other regions and would be extended to the whole Far East.",
          level: "corroborated",
          sources: [
            S("President of Russia - AI Journey international conference (19 Nov 2025)", "http://en.kremlin.ru/events/president/news/78498"),
            S("Devdiscourse (Reuters) - Russia's Putin calls for national AI task force (19 Nov 2025)", "https://www.devdiscourse.com/article/technology/3703675-russias-putin-calls-for-national-ai-task-force"),
          ],
          note: "Reuters copy confirms the warning against excessive regulation; the experimental legal regimes detail is from the Kremlin transcript only.",
        },
        {
          topic: "Regulation", date: "2020-04-24",
          text: "Federal Law No. 123-FZ of 24 April 2020 set up a five-year experimental legal regime for developing and deploying AI in Moscow, starting on 1 July 2020, so that companies could build and test AI technologies that existing legislation does not cover.",
          level: "single",
          sources: [
            S("ComNews - Первая пятилетка для ИИ (27 Apr 2020)", "https://www.comnews.ru/content/205833/2020-04-27/2020-w18/pervaya-pyatiletka-dlya-ii"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2019-10-10",
          text: "Presidential Decree No. 490 of 10 October 2019 approved the National Strategy for the Development of Artificial Intelligence to 2030. Decree No. 124 of 15 February 2024 amended it.",
          level: "single",
          sources: [
            S("President of Russia - Decree No. 490 of 10 Oct 2019 On the development of artificial intelligence in the Russian Federation", "http://kremlin.ru/acts/bank/44731"),
          ],
          note: "The 2024 amendment is shown in the Kremlin's consolidated text ('as amended by Decree No. 124 of 15.02.2024'); no independent report of the amendment was fetched. Checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-07-26", title: "Putin signs Russia's first law on AI models", level: "verified",
          summary: "The law covers large foundation models, defines 'sovereign' and 'national' models eligible for state support, and lets users label AI-generated content.",
          sources: [
            S("M24 - Владимир Путин подписал закон о регулировании ИИ в России (26 Jul 2026)", "https://www.m24.ru/news/26072026/923763"),
            S("Business Online - Путин подписал закон о регулировании искусственного интеллекта (26 Jul 2026)", "https://www.business-gazeta.ru/news/707603"),
            S("Pravo.ru - Путин подписал закон об искусственном интеллекте (27 Jul 2026)", "https://pravo.ru/news/264955/"),
          ],
        },
        {
          date: "2026-09-01", title: "SCO summit backs AI memorandum", level: "single",
          summary: "At the Bishkek summit, SCO leaders adopted a concept on regional data centres and AI, and Putin backed an SCO AI cooperation memorandum.",
          sources: [
            S("President of Russia - Meeting of the SCO Heads of State Council (1 Sep 2026)", "http://en.kremlin.ru/events/president/news/80652"),
          ],
        },
        {
          date: "2026-02-26", title: "Putin creates a presidential AI commission", level: "single",
          summary: "A new Presidential Commission on the Development of AI Technologies is co-chaired by Dmitry Grigorenko and Maxim Oreshkin.",
          sources: [
            S("President of Russia - Presidential Commission on the Development of Artificial Intelligence Technologies established (26 Feb 2026)", "http://en.kremlin.ru/acts/news/79224"),
          ],
        },
        {
          date: "2025-11-19", title: "Putin calls for an AI headquarters and domestic models", level: "verified",
          summary: "At AI Journey, Putin said Russia cannot allow critical dependence on foreign AI and asked for a national generative AI plan and data centres.",
          sources: [
            S("Fontanka.ru - Putin says a headquarters is needed to lead the AI industry (19 Nov 2025)", "https://www.fontanka.ru/2025/11/19/76129918/"),
            S("TechRadar - Did an AI war just get one step closer? Putin confirms Russia is planning its own national AI taskforce (23 Nov 2025)", "https://www.techradar.com/pro/did-the-ai-war-just-get-one-step-closer-putin-confirms-russia-is-planning-its-own-national-ai-taskforce"),
            S("President of Russia - AI Journey international conference (19 Nov 2025)", "http://en.kremlin.ru/events/president/news/78498"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ ETHIOPIA
    {
      id: "et", name: "Ethiopia", flag: "🇪🇹", region: "East Africa", group: "Africa", geo: [38.75, 9.03], isoN: "231",
      stance: "State-led adopter: a 2024 National AI Policy and a well-funded AI institute under the Prime Minister, but no AI law",
      summary:
        "Ethiopia's Council of Ministers approved the country's first National AI Policy on 27 June 2024, but the text had still not been made public a year later. The Ethiopian Artificial Intelligence Institute, started in 2020 and later re-established by Council of Ministers regulation, reports to the Prime Minister, runs a Tier III data centre for government, and had its budget raised 42% in 2025. There is no dedicated AI proclamation; in 2026 the cabinet approved a regulation creating an AI University.",
      glance: { firstStrategy: "2024 (National Artificial Intelligence Policy)", latestStrategy: "2024 (National Artificial Intelligence Policy)", newestBody: "Ethiopian Artificial Intelligence Institute (re-established as an institute about 2022)", newestBodyDate: "" },
      stats: { population: { v: 135472051, year: 2025 }, gdpPerCapita: { v: 933, year: 2025 }, internet: { v: 21.9, year: 2024 } },
      oxford: { rank: 91, scores: [49.50, 28.45, 54.88, 44.65, 38.70, 49.09] },
      msAdoption: { h1_2025: 6.4, h2_2025: 6.8, q1_2026: null, q2_2026: null, rankLatest: null, regional: true, regionLabel: "East Africa" },
      facts: [
        {
          topic: "Skills & education", date: "2026-03-02",
          text: "At its 53rd regular session the Council of Ministers approved a regulation establishing an autonomous Artificial Intelligence University under Proclamation No. 1294/2015, a month after Prime Minister Abiy Ahmed told parliament in early February 2026 that the university would open in the next Ethiopian year.",
          level: "corroborated",
          sources: [
            S("Shega - Ethiopia Approves Regulation to Establish Artificial Intelligence University (2 Mar 2026)", "https://shega.co/news/ethiopia-approves-regulation-to-establish-artificial-intelligence-university"),
            S("iAfrica - Ethiopia Approves AI University and $324 Million in International Financing (6 Mar 2026)", "https://iafrica.com/?p=281820"),
            S("Ethiopian News Agency - Ethiopia's first AI university to become functional next Ethiopian year (3 Feb 2026)", "https://www.ena.et/web/eng/w/eng_8234034"),
          ],
          note: "Shega says the regulation takes effect on publication in the Federal Negarit Gazette; publication was not confirmed. Shega dates the Prime Minister's address to 2 February 2026, ENA to 3 February. The ENA report covers the announcement only, so the Council's approval rests on two sources. Checked 6 Dec 2026.",
        },
        {
          topic: "Regulation", date: "2025-12-28",
          text: "Ethiopia has no dedicated proclamation governing AI. Officials at a December 2025 panel said AI-enabled crimes fall under the Computer Crime Proclamation (No. 958/2016), and that AI is otherwise covered only by the 2024 National AI Policy, the National Cybersecurity Policy and data-protection rules.",
          level: "single",
          sources: [
            S("Shega - Can Ethiopia Contain AI Threats Before Cyber Defenses Fall Behind? (28 Dec 2025)", "https://shega.co/news/can-ethiopia-contain-ai-threats-before-cyber-defenses-fall-behind"),
          ],
          note: "No AI bill before parliament was found; checked 29 Nov 2026.",
        },
        {
          topic: "Institutions", date: "2025-07-10",
          text: "The federal budget ratified in July 2025 gave the Ethiopian Artificial Intelligence Institute (EAII) 1.13 billion birr, 42% more than the previous year's 795 million birr. The institute reports directly to the Prime Minister and also has national security duties, including certifying imported AI technology.",
          level: "single",
          sources: [
            S("Shega - Ethiopia Doubles Down on AI with 42% Budget Boost to Government Institute (10 Jul 2025)", "https://shega.co/news/ethiopia-doubles-down-on-ai-with-42-budget-boost-to-government-institute"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-07-10",
          text: "The state Ethiopian Artificial Intelligence Institute runs its own Tier III data centre, which serves government agencies and financial institutions.",
          level: "single",
          sources: [
            S("Shega - Ethiopia Doubles Down on AI with 42% Budget Boost to Government Institute (10 Jul 2025)", "https://shega.co/news/ethiopia-doubles-down-on-ai-with-42-budget-boost-to-government-institute"),
          ],
          note: "Shega attributes this to a GSMA report. Its capacity, and whether it hosts GPU computing for AI, were not confirmed; checked 29 Nov 2026.",
        },
        {
          topic: "Society & ethics", date: "2024-07-20",
          text: "According to The Reporter, the policy promotes AI for financial inclusion (credit scoring, fraud detection) and for national security, including aerial surveillance, communications monitoring and counter-terrorism.",
          level: "single",
          sources: [
            S("The Reporter - Gov't policy favors deploying AI in finance, national security (20 Jul 2024)", "https://www.thereporterethiopia.com/41126/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-06-27",
          text: "The Council of Ministers approved Ethiopia's first National Artificial Intelligence Policy at its 37th regular session on 27 June 2024. EAII says the policy took two years to prepare. A year later the text had still not been published.",
          level: "verified",
          sources: [
            S("Fana - Council of Ministers endorses several draft bills, enacts strategies and policies (27 Jun 2024)", "https://fanabc.com/english/?p=62170"),
            S("Ethiopian News Agency via AllAfrica - Ethiopia's Council of Ministers Approves Draft Bills, Policies (27 Jun 2024)", "https://allafrica.com/stories/202406280084.html"),
            S("The Reporter - Gov't policy favors deploying AI in finance, national security (20 Jul 2024)", "https://www.thereporterethiopia.com/41126/"),
            S("Shega - Ethiopia Doubles Down on AI with 42% Budget Boost to Government Institute (10 Jul 2025)", "https://shega.co/news/ethiopia-doubles-down-on-ai-with-42-budget-boost-to-government-institute"),
          ],
          note: "A December 2024 Shega article dates the approval to July 2024. Fana, ENA and the EAII director (Fana, 21 Jul 2024) say June.",
        },
        {
          topic: "Institutions", date: "2020",
          text: "Prime Minister Abiy Ahmed inaugurated the Artificial Intelligence Center in 2020. About two years later a Council of Ministers regulation re-established it, with wider powers, as the Ethiopian Artificial Intelligence Institute.",
          level: "single",
          sources: [
            S("Shega - Ethiopia Doubles Down on AI with 42% Budget Boost to Government Institute (10 Jul 2025)", "https://shega.co/news/ethiopia-doubles-down-on-ai-with-42-budget-boost-to-government-institute"),
            S("Shega - Headless Chicken or Emergent Nation: Ethiopia's AI Prospects (5 Dec 2024)", "https://shega.co/news/headless-chicken-or-emergent-nation-ethiopias-ai-prospects"),
          ],
          note: "Both sources are from Shega, so this counts as one. The regulation number and year (reported elsewhere as No. 510/2022) were not confirmed from a primary source; checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-03-02", title: "Cabinet approves an Artificial Intelligence University", level: "corroborated",
          summary: "The Council of Ministers approved a regulation creating an autonomous AI University that will train AI specialists and reserve 100 scholarships for other African students.",
          sources: [
            S("Shega - Ethiopia Approves Regulation to Establish Artificial Intelligence University (2 Mar 2026)", "https://shega.co/news/ethiopia-approves-regulation-to-establish-artificial-intelligence-university"),
            S("iAfrica - Ethiopia Approves AI University and $324 Million in International Financing (6 Mar 2026)", "https://iafrica.com/?p=281820"),
          ],
        },
        {
          date: "2025-12-28", title: "Panel finds no dedicated AI law as AI cyber threats grow", level: "single",
          summary: "Officials from INSA, the AI institute and the justice ministry said AI crimes fall under the 2016 computer crime law, and no proclamation governs AI systems.",
          sources: [
            S("Shega - Can Ethiopia Contain AI Threats Before Cyber Defenses Fall Behind? (28 Dec 2025)", "https://shega.co/news/can-ethiopia-contain-ai-threats-before-cyber-defenses-fall-behind"),
          ],
        },
        {
          date: "2025-07-10", title: "AI institute's budget rises 42%", level: "single",
          summary: "The federal budget allocated 1.13 billion birr to the Ethiopian Artificial Intelligence Institute; the 2024 AI policy was still not public.",
          sources: [
            S("Shega - Ethiopia Doubles Down on AI with 42% Budget Boost to Government Institute (10 Jul 2025)", "https://shega.co/news/ethiopia-doubles-down-on-ai-with-42-budget-boost-to-government-institute"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ MEXICO
    {
      id: "mx", name: "Mexico", flag: "🇲🇽", region: "North America", group: "Americas", geo: [-99.13, 19.43], isoN: "484",
      stance: "State-led AI build-out under a new digital agency, with a public supercomputer under way and no AI law yet",
      summary:
        "Mexico's Digital Transformation and Telecommunications Agency (ATDT), created in November 2024, published a National AI Plan in April 2026 built around ethics and law, public software and talent, and sovereign infrastructure. The government is paying for Coatlicue, a public supercomputer of about 15,000 GPUs announced in November 2025, and runs an interim supercomputing centre from Barcelona. Congress has several AI bills and constitutional amendments before it, including a general AI law filed by senators from five groups in December 2026, but none has passed.",
      glance: { firstStrategy: "2026 (National AI Plan, ATDT)", latestStrategy: "2026 (National AI Plan, ATDT)", newestBody: "Digital Transformation and Telecommunications Agency (ATDT)", newestBodyDate: "2024-11" },
      stats: { population: { v: 131946900, year: 2025 }, gdpPerCapita: { v: 13889, year: 2025 }, internet: { v: 83.1, year: 2024 } },
      oxford: { rank: 77, scores: [35.00, 52.10, 67.64, 66.11, 34.07, 32.22] },
      msAdoption: { h1_2025: 16.7, h2_2025: 17.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-08",
          text: "Mexico has no general AI law. As of mid-2026, initiatives in both chambers to let Congress legislate on AI by amending Article 73 of the Constitution, and a separate AI framework bill by Ricardo Monreal that would create a specialised authority, were still pending.",
          level: "corroborated",
          sources: [
            S("ITSitio - Regulación de IA en México: todavía no hay una ley general, pero las reglas ya avanzan por sectores (3 Aug 2026)", "https://www.itsitio.com/mx/?p=195729"),
            S("Expansión - México discute una Ley de IA en medio de un vacío institucional (26 Feb 2026)", "https://expansion.mx/tecnologia/2026/02/26/mexico-discute-una-ley-de-ia-en-medio-de-un-vacio-institucional"),
          ],
          note: "ITSitio reports the Article 73 initiatives as pending in committee; the stage of the Monreal bill was not confirmed, checked 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2026-06-05",
          text: "Secihti and the ATDT installed a technical committee to coordinate the operation of the Coatlicue supercomputer on 5 June 2026, and announced that it will be housed at the National Polytechnic Institute (IPN), Zacatenco unit.",
          level: "single",
          sources: [
            S("Secihti - Instalación del Comité de Supercomputadora Coatlicue impulsa soberanía tecnológica: Secihti y ATDT (5 Jun 2026)", "https://secihti.mx/wp-content/uploads/2026/06/Comunicado_conjunto_05062026.pdf"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2026-04",
          text: "In April 2026 the ATDT published the National Artificial Intelligence Plan, the government's plan for developing and adopting AI. It rests on three pillars: an ethical and legal framework; capabilities, talent and public software; and strategic infrastructure for technological sovereignty, and includes an 'AI Factory' of government development teams.",
          level: "verified",
          sources: [
            S("ATDT - Plan Nacional de Inteligencia Artificial (Apr 2026)", "https://www.portal.atdt.gob.mx/wp-content/uploads/2026/06/Plan-Nacional-de-IA.pdf"),
            S("Mobile Time - México avanza en su estrategia nacional de inteligencia artificial (8 Sep 2026)", "https://mobiletime.la/?p=819946"),
            S("Xataka México - México ya tiene su Plan Nacional de IA: quiere crear tecnología propia, formar talento y usar inteligencia artificial para gobernar (7 Sep 2026)", "https://www.xataka.com.mx/robotica-e-ia/mexico-tiene-su-plan-nacional-ia-quiere-crear-tecnologia-propia-formar-talento-usar-inteligencia-artificial-para-gobernar"),
          ],
          note: "The ATDT site blocks automated requests; the plan (dated April 2026, 28 pages) was read in the Internet Archive copy of 13 Oct 2026. Checked 29 Nov 2026.",
        },
        {
          topic: "Society & ethics", date: "2026-01-29",
          text: "On 29 January 2026 Secihti and the ATDT presented the 'Chapultepec Principles', a Declaration of ethics and good practices for the use and development of AI with ten principles, among them that AI must expand rights and that a decision that cannot be explained should not be automated. The guidelines are non-binding.",
          level: "corroborated",
          sources: [
            S("Secihti - Presentan Declaración de ética y buenas prácticas para el uso y desarrollo de la IA en México: Secihti y ATDT (29 Jan 2026)", "https://www.secihti.mx/wp-content/uploads/2026/01/Comunicado_conjunto_Secihti_ATDT_IA_29012026.pdf"),
            S("adn Noticias - México quiere su propia Inteligencia Artificial y lanza un ambicioso plan para dejar de depender del extranjero (9 Mar 2026)", "https://www.adn40.mx/ciencia/2026-03-09/mexico-quiere-su-propia-inteligencia-artificial-y-lanza-un-ambicioso-plan-para/"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-11-26",
          text: "On 26 November 2025 the government announced Coatlicue, a public supercomputer of about 15,000 GPUs and 314 petaflops, with public investment of about 6,000 million pesos (about US$326 million), to be built in two years. While it is built, Mexico runs a Mexican Supercomputing Centre from Spain under an agreement with the Barcelona Supercomputing Center.",
          level: "verified",
          sources: [
            S("CNN en Español (EFE) - México anunció la construcción de 'Coatlicue', la supercomputadora pública más poderosa de América Latina (27 Nov 2025)", "https://cnnespanol.cnn.com/2025/11/27/mexico/mexico-supercomputadora-publica-coatlicue-orix"),
            S("Expansión - ¿De qué será capaz Coatlicue, la supercomputadora mexicana que hará el gobierno de Sheinbaum? (26 Nov 2025)", "https://expansion.mx/tecnologia/2025/11/26/de-que-sera-capaz-coatlicue-supercomputadora-mexicana"),
            S("Secihti - Instalación del Comité de Supercomputadora Coatlicue impulsa soberanía tecnológica: Secihti y ATDT (5 Jun 2026)", "https://secihti.mx/wp-content/uploads/2026/06/Comunicado_conjunto_05062026.pdf"),
          ],
        },
        {
          topic: "Institutions", date: "2024-11-28",
          text: "The decree creating the Digital Transformation and Telecommunications Agency (ATDT) was published in the Official Gazette (DOF) on 28 November 2024, after the Chamber of Deputies approved it by 321 votes to 108. It took over the resources of the Coordination of National Digital Strategy and is headed by José Antonio Peña Merino.",
          level: "corroborated",
          sources: [
            S("DPL News - Oficializan creación de la Agencia de Transformación Digital y Telecomunicaciones (29 Nov 2024)", "https://dplnews.com/?p=257937"),
            S("Expansión - Diputados aprueban la nueva Agencia de Transformación Digital y Telecomunicaciones (13 Nov 2024)", "https://expansion.mx/tecnologia/2024/11/13/aprueban-agencia-transformacion-digital-y-telecomunicaciones"),
          ],
        },
      ],
      news: [
        {
          date: "2026-06-05", title: "Committee set up to run Coatlicue supercomputer", level: "single",
          summary: "Secihti and the ATDT installed a technical committee for Coatlicue and named the IPN's Zacatenco campus as its site.",
          sources: [
            S("Secihti - Instalación del Comité de Supercomputadora Coatlicue impulsa soberanía tecnológica: Secihti y ATDT (5 Jun 2026)", "https://secihti.mx/wp-content/uploads/2026/06/Comunicado_conjunto_05062026.pdf"),
          ],
        },
        {
          date: "2026-02-26", title: "Congress debates an AI law amid institutional gaps", level: "single",
          summary: "Expansión reports that Congress is discussing AI bills, including one by Ricardo Monreal that would create a specialised authority, while digital regulators such as INAI and IFT have been dissolved or transformed.",
          sources: [
            S("Expansión - México discute una Ley de IA en medio de un vacío institucional (26 Feb 2026)", "https://expansion.mx/tecnologia/2026/02/26/mexico-discute-una-ley-de-ia-en-medio-de-un-vacio-institucional"),
          ],
        },
        {
          date: "2025-11-26", title: "Mexico announces Coatlicue public supercomputer", level: "corroborated",
          summary: "The ATDT said Coatlicue would have about 15,000 GPUs and 314 petaflops, cost about 6,000 million pesos in public money, and be built within two years.",
          sources: [
            S("CNN en Español (EFE) - México anunció la construcción de 'Coatlicue', la supercomputadora pública más poderosa de América Latina (27 Nov 2025)", "https://cnnespanol.cnn.com/2025/11/27/mexico/mexico-supercomputadora-publica-coatlicue-orix"),
            S("Expansión - ¿De qué será capaz Coatlicue, la supercomputadora mexicana que hará el gobierno de Sheinbaum? (26 Nov 2025)", "https://expansion.mx/tecnologia/2025/11/26/de-que-sera-capaz-coatlicue-supercomputadora-mexicana"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ JAPAN
    {
      id: "jp", name: "Japan", flag: "🇯🇵", region: "East Asia", group: "Asia-Pacific", geo: [139.69, 35.69], isoN: "392",
      stance: "Promotion-first AI law with a Cabinet-level headquarters, annual AI Basic Plans and state AI compute; aligned with the US and signed the Council of Europe AI convention",
      summary:
        "Japan's AI Act, passed on 28 May 2025, sets out government duties and an AI Strategic Headquarters chaired by the Prime Minister, but carries no penalties. The Cabinet adopted a first AI Basic Plan on 23 December 2025 and a second on 14 July 2026, which stresses agentic AI, compute and an expanded AI Safety Institute. In November 2026 a government working group proposed amending the Act to add duties, state orders and penalties for providers of high-performance AI; its draft report went to the AI strategy expert panel on 7 December and is open for public comment from 18 December 2026 to 17 January 2027. On 25 December the prime minister asked for faster work towards submitting a bill to the next ordinary Diet session; none has been submitted. Japan signed the Council of Europe AI convention in February 2025, a technology cooperation memorandum with the US in October 2025 and the US-led Pax Silica declaration in December 2025.",
      glance: { firstStrategy: "2019 (AI Strategy 2019)", latestStrategy: "2026 (Second AI Basic Plan, Cabinet decision 14 Jul 2026)", newestBody: "AI Strategic Headquarters", newestBodyDate: "2025-09" },
      stats: { population: { v: 123366734, year: 2025 }, gdpPerCapita: { v: 35951, year: 2025 }, internet: { v: 85.5, year: 2024 } },
      oxford: { rank: 14, scores: [70.00, 70.62, 80.46, 72.71, 66.13, 80.75] },
      msAdoption: { h1_2025: 16.7, h2_2025: 19.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-07-14",
          text: "The Cabinet adopted Japan's second Artificial Intelligence Basic Plan on 14 July 2026, months after the first plan of 23 December 2025. It focuses on agentic AI, vertical and physical AI, securing compute, data and power as national AI infrastructure, and expanding the Japan AI Safety Institute; the plan is to be updated annually.",
          level: "verified",
          sources: [
            S("Cabinet Office of Japan - Japan's Second Artificial Intelligence Basic Plan (provisional translation) (14 Jul 2026)", "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_eng_20260714.pdf"),
            S("Cabinet Office of Japan - Summary of Japan's Second AI Basic Plan (14 Jul 2026)", "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_g_eng_20260714.pdf"),
            S("Nation Thailand (Jiji Press) - Japan strengthens AI cyber defences in revised national plan (15 Jul 2026)", "https://www.nationthailand.com/news/world/40068675"),
            S("Asia News Network (Yomiuri Shimbun) - Japan cabinet approves revision to AI basic plan (16 Jul 2026)", "https://asianews.network/japan-cabinet-approves-revision-to-ai-basic-plan/"),
            S("Adnkronos English (Jiji Press) - Japan Govt Adopts 1st Basic Plan on AI (23 Dec 2025)", "https://english.adnkronos.com/2025/12/23/japan-govt-adopts-1st-basic-plan-on-ai/"),
          ],
        },
        {
          topic: "International", date: "2025-12-12",
          text: "Japan signed the US-led Pax Silica Declaration on AI and technology supply chains at the Pax Silica Summit in Washington on 12 December 2025, alongside the US, Australia, Israel, South Korea, Singapore and the UK. Japan remains on the State Department's signatory list.",
          level: "corroborated",
          sources: [
            S("Ministry of Foreign Affairs of Japan - Participation of Senior Deputy Minister AKAHORI in the Pax Silica Summit (13 Dec 2025)", "https://www.mofa.go.jp/press/release/pressite_000001_01925.html"),
            S("US Department of State - Pax Silica", "https://www.state.gov/pax-silica/"),
          ],
          note: "Both pages blocked direct fetching; read via Internet Archive copies (MOFA captured 2026; State Department captured 17 Nov 2026). Checked 29 Nov 2026.",
        },
        {
          topic: "International", date: "2025-10-28",
          text: "Japan and the United States signed a Memorandum of Cooperation on the Technology Prosperity Deal in Tokyo on 28 October 2025, covering cooperation on AI adoption and innovation, pro-innovation AI policy frameworks and exports across the AI stack, as well as quantum and other technologies.",
          level: "corroborated",
          sources: [
            S("The White House - Memorandum of Cooperation Regarding the Technology Prosperity Deal Between the Government of the United States of America and the Government of Japan (28 Oct 2025)", "https://www.whitehouse.gov/releases/2025/10/u-s-japan-technology-prosperity-deal"),
            S("Cabinet Office of Japan - Memorandum of Cooperation Regarding the Technology Prosperity Deal (28 Oct 2025)", "https://www8.cao.go.jp/cstp/kokusaiteki/nichibei/202510_moc.pdf"),
          ],
        },
        {
          topic: "Institutions", date: "2025-09-01",
          text: "The AI Strategic Headquarters was set up when the AI Act came fully into force on 1 September 2025. It is chaired by the Prime Minister with all Cabinet ministers as members; Minoru Kiuchi was the first minister in charge.",
          level: "corroborated",
          sources: [
            S("Cabinet Office of Japan - Outline of the Act on Promotion of Research and Development, and Utilization of AI-related Technology (AI Act)", "https://www8.cao.go.jp/cstp/ai/ai_hou_gaiyou_en.pdf"),
            S("Science Japan (JST) - AI Strategic Headquarters launched with Minoru Kiuchi in charge (16 Oct 2025)", "https://sj.jst.go.jp/news/202510/n1016-01k.html"),
          ],
        },
        {
          topic: "Regulation", date: "2025-05-28",
          text: "The Diet passed the Act on Promotion of Research and Development, and Utilization of AI-related Technology (Act No. 53 of 2025) on 28 May 2025; it was promulgated on 4 June 2025 and fully in force from 1 September 2025. Businesses must cooperate with government measures, but the act sets no penalties.",
          level: "corroborated",
          sources: [
            S("Japanese Law Translation (Ministry of Justice) - Act on Promotion of Research and Development, and Utilization of Artificial Intelligence-related Technology (Act No. 53 of June 4, 2025)", "https://www.japaneselawtranslation.go.jp/en/laws/download/5066/09/r07Aa000530105en18.0.pdf"),
            S("Cabinet Office of Japan - Outline of the AI Act", "https://www8.cao.go.jp/cstp/ai/ai_hou_gaiyou_en.pdf"),
          ],
        },
        {
          topic: "International", date: "2025-02-11",
          text: "Japan signed the Council of Europe Framework Convention on AI and Human Rights, Democracy and the Rule of Law on 11 February 2025, at the AI Action Summit in Paris. It had not ratified it as of the Dutch treaty database record checked in November 2026.",
          level: "corroborated",
          sources: [
            S("Ministry of Foreign Affairs of Japan - Signing of the Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law (11 Feb 2025)", "https://www.mofa.go.jp/press/release/pressite_000001_00983.html"),
            S("Overheid.nl Treaty Database - Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law", "https://verdragenbank.overheid.nl/en/Treaty/Details/013947_p.html"),
          ],
          note: "MOFA page read via Internet Archive copy (direct fetch blocked); Council of Europe pages blocked. Checked 29 Nov 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2025-01-20",
          text: "ABCI 3.0, the state research institute AIST's open AI computing system with 6,128 NVIDIA H200 GPUs, opened for general use on 20 January 2025 and was funded under a METI programme to build compute for generative AI. The second AI Basic Plan also calls for a successor flagship system to the Fugaku supercomputer.",
          level: "single",
          sources: [
            S("ASCII STARTUP (AIST press release via PR TIMES) - ABCI 3.0 proves leading AI computing capacity in Japan (11 Jun 2025)", "https://ascii.jp/elem/000/004/280/4280854/"),
            S("arXiv (AIST authors) - ABCI 3.0: Evolution of the leading AI infrastructure in Japan (14 Nov 2024)", "https://arxiv.org/abs/2411.09134v1"),
            S("Cabinet Office of Japan - Japan's Second Artificial Intelligence Basic Plan (14 Jul 2026)", "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_eng_20260714.pdf"),
          ],
          note: "Both ABCI sources come from AIST itself, so the ABCI details count as one source. Checked 29 Nov 2026.",
        },
        {
          topic: "Institutions", date: "2024-02-14",
          text: "The Japan AI Safety Institute (J-AISI) was launched on 14 February 2024, with its secretariat at the Information-technology Promotion Agency (IPA). The 2026 AI Basic Plan says the government will fundamentally strengthen it and expand its staff.",
          level: "corroborated",
          sources: [
            S("Japan AISI - About AISI", "https://aisi.go.jp/about/"),
            S("Cabinet Office of Japan - Japan's Second Artificial Intelligence Basic Plan (14 Jul 2026)", "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_eng_20260714.pdf"),
          ],
          note: "The launch date is from the AISI page only; the Basic Plan confirms that AISI exists and its planned expansion.",
        },
      ],
      news: [
        {
          date: "2026-07-14", title: "Cabinet adopts second AI Basic Plan", level: "corroborated",
          summary: "Japan revised its AI Basic Plan months after the first, adding stronger cyber defences against capable AI models and a larger AI Safety Institute.",
          sources: [
            S("Nation Thailand (Jiji Press) - Japan strengthens AI cyber defences in revised national plan (15 Jul 2026)", "https://www.nationthailand.com/news/world/40068675"),
            S("Asia News Network (Yomiuri Shimbun) - Japan cabinet approves revision to AI basic plan (16 Jul 2026)", "https://asianews.network/japan-cabinet-approves-revision-to-ai-basic-plan/"),
          ],
        },
        {
          date: "2025-12-23", title: "Japan adopts its first AI Basic Plan", level: "single",
          summary: "The Cabinet adopted the first plan under the AI Act, aiming to 'create reliable AI' and to update the plan every year for now.",
          sources: [
            S("Adnkronos English (Jiji Press) - Japan Govt Adopts 1st Basic Plan on AI (23 Dec 2025)", "https://english.adnkronos.com/2025/12/23/japan-govt-adopts-1st-basic-plan-on-ai/"),
          ],
        },
        {
          date: "2025-12-12", title: "Japan signs the Pax Silica Declaration", level: "corroborated",
          summary: "Japan was among seven countries that signed the US-led declaration on AI supply chains at the Pax Silica Summit in Washington.",
          sources: [
            S("Ministry of Foreign Affairs of Japan - Participation of Senior Deputy Minister AKAHORI in the Pax Silica Summit (13 Dec 2025)", "https://www.mofa.go.jp/press/release/pressite_000001_01925.html"),
            S("US Department of State - Pax Silica", "https://www.state.gov/pax-silica/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ EGYPT
    {
      id: "eg", name: "Egypt", flag: "🇪🇬", region: "North Africa", group: "Africa", geo: [31.24, 30.04], isoN: "818",
      stance: "Strategy-led adopter with a cabinet-level AI council and an AI law promised but not yet tabled",
      summary:
        "Egypt formed its National Council for Artificial Intelligence in 2019, launched its first AI strategy in May 2021 and a second edition for 2025-2030 in January 2025. A non-binding Charter for Responsible AI dates from 2023. The strategy says an AI law is being prepared, but no binding AI statute is in force; in November 2026 the communications ministry set controls on AI use in government bodies. In January 2026 the cabinet widened the council's remit to quantum computing and emerging technologies.",
      glance: { firstStrategy: "2021 (National AI Strategy)", latestStrategy: "2025 (National AI Strategy, 2nd edition, 2025-2030)", newestBody: "National Council for Artificial Intelligence, Quantum Computing, and Emerging Technologies (renamed)", newestBodyDate: "2026-01" },
      stats: { population: { v: 118365995, year: 2025 }, gdpPerCapita: { v: 3086, year: 2025 }, internet: { v: 74.6, year: 2024 } },
      oxford: { rank: 52, scores: [100.00, 47.71, 67.50, 60.07, 47.68, 61.14] },
      msAdoption: { h1_2025: 12.5, h2_2025: 13.4, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2025-01-22",
          text: "Egypt has no binding AI-specific statute in force. The 2025-2030 strategy says an Egyptian AI law is in its final development phase. No government AI bill before parliament was found when checked on 31 December 2026.",
          level: "single",
          note: "An earlier version of this fact also cited a law firm's guide saying the government was preparing the draft with the House of Representatives' communications committee; that claim was not confirmed by an official or news source and was removed.",
          sources: [
            S("National Council for Artificial Intelligence - Egypt National Artificial Intelligence Strategy Second Edition (2025-2030)", "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf"),
          ],
        },
        {
          topic: "Institutions", date: "2026-01-14",
          text: "On 14 January 2026 the cabinet approved renaming the National Council for Artificial Intelligence the 'National Council for Artificial Intelligence, Quantum Computing, and Emerging Technologies', widening its remit to quantum computing, biotechnology and other emerging technologies.",
          level: "corroborated",
          sources: [
            S("Maspero - Government approves renaming the National Council for Artificial Intelligence, in Arabic (14 Jan 2026)", "https://www.maspero.eg/egypt/2026/01/14/920616/%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D8%A9-%D8%AA%D9%88%D8%A7%D9%81%D9%82-%D8%B9%D9%84%D9%89-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84-%D8%A7%D8%B3%D9%85-%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A-%D9%84%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A"),
            S("Daily News Egypt - Egypt's cabinet approves state land disposal rules, expands AI council mandate (14 Jan 2026) (Internet Archive copy)", "https://web.archive.org/web/20260216055036/https://www.dailynewsegypt.com/2026/01/14/egypts-cabinet-approves-state-land-disposal-rules-expands-ai-council-mandate/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-01-22",
          text: "President Abdel Fattah El-Sisi launched the second edition of the National AI Strategy (2025-2030) on 22 January 2025. Issued by the National Council for AI, it has six pillars (governance, technology, data, infrastructure, ecosystem, talent) and targets 30,000 AI professionals and 250+ AI companies by 2030.",
          level: "verified",
          sources: [
            S("Amwal Al Ghad - Egypt launches second edition of AI strategy 2025–2030 (22 Jan 2025)", "https://en.amwalalghad.com/?p=190221"),
            S("Arab News - Egypt unveils updated AI strategy to boost Middle East leadership by 2030 (23 Jan 2025)", "https://www.arabnews.com/node/2587530"),
            S("National Council for Artificial Intelligence - Egypt National Artificial Intelligence Strategy Second Edition (2025-2030)", "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-01",
          text: "The 2025-2030 strategy reports that a 68-GPU high-performance computer was established under the first strategy, and sets goals for more supercomputers, GPU resources, domestic data centres and AI cloud services, plus a national foundation model.",
          level: "single",
          sources: [
            S("National Council for Artificial Intelligence - Egypt National Artificial Intelligence Strategy Second Edition (2025-2030)", "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf"),
          ],
        },
        {
          topic: "International", date: "2025-01",
          text: "Egypt has been an African Union member since 25 May 1963. Its 2025-2030 strategy says Egypt chairs the AU's AI Working Group, tasked with drafting a continent-wide AI strategy, and chairs the Arab League's AI Working Group.",
          level: "single",
          sources: [
            S("African Union - Member States", "https://au.int/en/member_states/countryprofiles2"),
            S("National Council for Artificial Intelligence - Egypt National Artificial Intelligence Strategy Second Edition (2025-2030)", "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf"),
          ],
          note: "Each part rests on one source: AU membership on the AU page, the working-group chairs on Egypt's own strategy; not independently confirmed, checked 29 Nov 2026.",
        },
        {
          topic: "Society & ethics", date: "2023",
          text: "Egypt launched the Egyptian Charter for Responsible AI in 2023, aligned with the OECD AI principles. It is non-binding soft law.",
          level: "single",
          sources: [
            S("National Council for Artificial Intelligence - Egypt National Artificial Intelligence Strategy Second Edition (2025-2030)", "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2021-05",
          text: "Egypt launched its first National AI Strategy in May 2021, after forming the National Council for Artificial Intelligence in 2019.",
          level: "verified",
          sources: [
            S("National Council for Artificial Intelligence - Egypt National Artificial Intelligence Strategy Second Edition (2025-2030)", "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf"),
            S("Arab News - Egypt unveils updated AI strategy to boost Middle East leadership by 2030 (23 Jan 2025)", "https://www.arabnews.com/node/2587530"),
            S("TechAfrica News - Egypt Aims for AI Leadership in the Middle East and Africa with New National Strategy (4 Sep 2025)", "https://techafricanews.com/?p=56830"),
          ],
          note: "May 2021 and the 2019 council date come from the strategy itself; the news sources confirm only the 2021 launch year.",
        },
      ],
      news: [
        {
          date: "2026-01-14", title: "Cabinet widens national AI council to quantum and emerging tech", level: "corroborated",
          summary: "The cabinet renamed the National Council for Artificial Intelligence to cover quantum computing and emerging technologies.",
          sources: [
            S("Maspero - Government approves renaming the National Council for Artificial Intelligence, in Arabic (14 Jan 2026)", "https://www.maspero.eg/egypt/2026/01/14/920616/%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D8%A9-%D8%AA%D9%88%D8%A7%D9%81%D9%82-%D8%B9%D9%84%D9%89-%D8%AA%D8%B9%D8%AF%D9%8A%D9%84-%D8%A7%D8%B3%D9%85-%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A-%D9%84%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A"),
            S("Daily News Egypt - Egypt's cabinet approves state land disposal rules, expands AI council mandate (14 Jan 2026) (Internet Archive copy)", "https://web.archive.org/web/20260216055036/https://www.dailynewsegypt.com/2026/01/14/egypts-cabinet-approves-state-land-disposal-rules-expands-ai-council-mandate/"),
          ],
        },
        {
          date: "2025-01-22", title: "Egypt launches second national AI strategy for 2025-2030", level: "corroborated",
          summary: "President El-Sisi launched the second edition of the strategy, which aims to make Egypt an AI hub for the Middle East and Africa.",
          sources: [
            S("Arab News - Egypt unveils updated AI strategy to boost Middle East leadership by 2030 (23 Jan 2025)", "https://www.arabnews.com/node/2587530"),
            S("Amwal Al Ghad - Egypt launches second edition of AI strategy 2025–2030 (22 Jan 2025)", "https://en.amwalalghad.com/?p=190221"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ PHILIPPINES
    {
      id: "ph", name: "Philippines", flag: "🇵🇭", region: "Southeast Asia", group: "Asia-Pacific", geo: [120.98, 14.6], isoN: "608",
      stance: "AI governance framework and a national AI council set by executive order in 2026, no AI law yet, and a Pax Silica signatory",
      summary:
        "The Department of Trade and Industry launched a National AI Roadmap in 2021 and an updated National AI Strategy Roadmap 2.0 with a Center for AI Research on 3 July 2024, under the Tatak Pinoy Act. On 12 November 2026 President Marcos signed Executive Order No. 131, which adopts an AI Governance Framework and creates a National Artificial Intelligence Council chaired by the Executive Secretary. No AI law is in force; in July 2026 a House working group was drafting one bill out of 26, and no state AI compute facility was confirmed. In April 2026 the Philippines signed the US-led Pax Silica declaration on semiconductor and AI supply chains.",
      glance: { firstStrategy: "2021 (National AI Roadmap)", latestStrategy: "2024 (National AI Strategy Roadmap 2.0)", newestBody: "National Artificial Intelligence Council (EO 131)", newestBodyDate: "2026-11" },
      stats: { population: { v: 116786962, year: 2025 }, gdpPerCapita: { v: 4171, year: 2025 }, internet: { v: 67.3, year: 2024 } },
      oxford: { rank: 43, scores: [84.50, 49.50, 83.34, 69.17, 43.96, 58.17] },
      msAdoption: { h1_2025: 17.1, h2_2025: 18.3, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-07-14",
          text: "In July 2026 a technical working group of the House Committee on Information and Communications Technology was drafting a substitute Artificial Intelligence Development and Regulation Act, merging 26 House bills, three resolutions and a privilege speech. The draft would require registration and safety assessments only for high-risk systems, such as those deciding on loans, jobs or health care, set up a regulatory sandbox, widen computing access for researchers and bar dismissals decided by an algorithm alone.",
          level: "corroborated",
          sources: [
            S("Daily Tribune - House pushes strict AI bill (15 Jul 2026)", "https://tribune.net.ph/2026/07/14/house-pushes-strict-ai-bill"),
            S("Philstar.com - Proposed AI bill gains momentum in Congress (14 Jul 2026)", "https://www.philstar.com/metro/2026/07/14/2542095/proposed-ai-bill-gains-momentum-congress"),
          ],
          note: "Philstar ran the story as a contributed item, so both reports may draw on the same release. No passage by the House or Senate was found; checked 29 Nov 2026.",
        },
        {
          topic: "International", date: "2026-04-17",
          text: "On 17 April 2026 Trade Undersecretary Ceferino Rodolfo signed the US-led Pax Silica declaration on secure supply chains for semiconductors and AI, making the Philippines its 13th signatory. The US Embassy said the two countries would build a 4,000-acre industrial zone in the Luzon Economic Corridor, described as the first AI-native industrial hub under Pax Silica. In July 2026 the finance secretary said Manila hoped to sign a Pax Silica framework deal with the US within the year.",
          level: "corroborated",
          sources: [
            S("Bernama (Philippine News Agency) - The Philippines joins US-led Pax Silica initiative (17 Apr 2026)", "https://www.bernama.com/en/news.php?id=2545999"),
            S("Interaksyon - Philippines eyes Pax Silica framework deal with US within this year (7 Jul 2026)", "https://interaksyon.philstar.com/politics-issues/2026/07/07/316027/philippines-eyes-pax-silica-framework-deal-with-us-within-this-year/"),
            S("US Department of State - Pax Silica (list of signatories)", "https://www.state.gov/pax-silica/"),
          ],
          note: "The State Department page shows a CAPTCHA to automated requests; its signatory list was read in the Internet Archive copy of 17 Nov 2026. Whether the framework deal has been signed was not confirmed. Checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2024-07-03",
          text: "The Department of Trade and Industry (DTI), with Asian Development Bank support, launched the National AI Strategy Roadmap 2.0 (NAISR 2.0) on 3 July 2024. It builds on the 2021 roadmap, adds generative AI, and addresses ethics and governance; officials said it would be finalised later in 2024.",
          level: "verified",
          sources: [
            S("Department of Trade and Industry - DTI launches National AI Strategy Roadmap 2.0 and Center for AI Research, positioning the Philippines as a Center of Excellence in AI R&D (2 Jul 2024) (Internet Archive copy)", "https://web.archive.org/web/20240720073734/https://www.dti.gov.ph/news/dti-launches-national-ai-strategy-roadmap-2-0-center-ai-research-positioning-philippines-center-excellence-ai-rampd/"),
            S("BusinessWorld - PHL could reap P2.6T annually from AI — Balisacan (3 Jul 2024)", "https://www.bworldonline.com/?p=606010"),
            S("Daily Tribune - AI Roadmap unveiled today (3 Jul 2024)", "https://tribune.net.ph/2024/07/02/ai-roadmap-unveiled-today"),
          ],
          note: "DTI page read via Internet Archive copy of 20 Jul 2024. Whether a final NAISR 2.0 was published was not confirmed, checked 29 Nov 2026.",
        },
        {
          topic: "Research & models", date: "2024-07-03",
          text: "The DTI's Center for AI Research (CAIR), launched with NAISR 2.0 on 3 July 2024, is meant to be a centre of excellence in AI R&D.",
          level: "single",
          sources: [
            S("Department of Trade and Industry - DTI launches National AI Strategy Roadmap 2.0 and Center for AI Research, positioning the Philippines as a Center of Excellence in AI R&D (2 Jul 2024) (Internet Archive copy)", "https://web.archive.org/web/20240720073734/https://www.dti.gov.ph/news/dti-launches-national-ai-strategy-roadmap-2-0-center-ai-research-positioning-philippines-center-excellence-ai-rampd/"),
          ],
          note: "Reported collaborations with Amazon Web Services and AI Singapore were cut in the 6 Dec 2026 audit: the only source was the US-ASEAN Business Council, a trade lobby.",
        },
        {
          topic: "Economy", date: "2024-07-03",
          text: "At the NAISR 2.0 launch, NEDA Secretary Arsenio Balisacan said the Philippines could gain P2.6 trillion a year if businesses adopt AI; DTI Secretary Alfredo Pascual said the department aims to raise R&D spending from 0.3% of GDP to the UNESCO-recommended 1%.",
          level: "single",
          sources: [
            S("BusinessWorld - PHL could reap P2.6T annually from AI — Balisacan (3 Jul 2024)", "https://www.bworldonline.com/?p=606010"),
          ],
          note: "Both figures checked in BusinessWorld (3 Jul 2024). A US-ASEAN Business Council source was removed in the 6 Dec 2026 audit.",
        },
        {
          topic: "Regulation", date: "2024-07-02",
          text: "The DTI implements NAISR 2.0 and CAIR under the Tatak Pinoy (Proudly Filipino) Act, Republic Act No. 11981, not under an AI-specific law.",
          level: "single",
          sources: [
            S("Department of Trade and Industry - DTI launches National AI Strategy Roadmap 2.0 and Center for AI Research, positioning the Philippines as a Center of Excellence in AI R&D (2 Jul 2024) (Internet Archive copy)", "https://web.archive.org/web/20240720073734/https://www.dti.gov.ph/news/dti-launches-national-ai-strategy-roadmap-2-0-center-ai-research-positioning-philippines-center-excellence-ai-rampd/"),
          ],
        },
        {
          topic: "International", date: "2024-02",
          text: "The Philippines is a founding member of ASEAN (1967), whose ASEAN Guide on AI Governance and Ethics, published in February 2024, is an ASEAN-endorsed framework for organisations in the region.",
          level: "single",
          sources: [
            S("ASEAN - Member States", "https://asean.org/member-states/"),
            S("ASEAN - ASEAN Guide on AI Governance and Ethics (Feb 2024)", "https://asean.org/wp-content/uploads/2024/02/ASEAN-Guide-on-AI-Governance-and-Ethics_beautified_201223_v2.pdf"),
          ],
          note: "Both sources are ASEAN's own; the member-states page was read via the Internet Archive copy of 22 Nov 2026 because the live site redirected.",
        },
        {
          topic: "Strategy & readiness", date: "2021-05-05",
          text: "The DTI launched the Philippines' first National Artificial Intelligence Roadmap in May 2021, aiming to make the country an 'AI Center of Excellence'.",
          level: "single",
          sources: [
            S("The Manila Times - DTI to launch PH AI roadmap (5 May 2021)", "https://www.manilatimes.net/2021/05/05/business/business-top/dti-to-launch-ph-ai-roadmap/869980/"),
          ],
          note: "The Manila Times reported on 5 May 2021 that the DTI would unveil the roadmap that day. The DTI's own page with the launch speech was removed (not found on 24 Dec 2026).",
        },
      ],
      news: [
        {
          date: "2026-04-17", title: "The Philippines signs the Pax Silica declaration", level: "corroborated",
          summary: "The Philippines became the 13th signatory of the US-led initiative on semiconductor and AI supply chains, and the US announced a 4,000-acre industrial hub in Luzon.",
          sources: [
            S("Bernama (Philippine News Agency) - The Philippines joins US-led Pax Silica initiative (17 Apr 2026)", "https://www.bernama.com/en/news.php?id=2545999"),
            S("Interaksyon - Philippines eyes Pax Silica framework deal with US within this year (7 Jul 2026)", "https://interaksyon.philstar.com/politics-issues/2026/07/07/316027/philippines-eyes-pax-silica-framework-deal-with-us-within-this-year/"),
          ],
        },
        {
          date: "2026-07-14", title: "House drafts a single AI development and regulation bill", level: "corroborated",
          summary: "A House working group merged 26 AI bills into one draft that would regulate only high-risk systems and add a sandbox for start-ups.",
          sources: [
            S("Daily Tribune - House pushes strict AI bill (15 Jul 2026)", "https://tribune.net.ph/2026/07/14/house-pushes-strict-ai-bill"),
            S("Philstar.com - Proposed AI bill gains momentum in Congress (14 Jul 2026)", "https://www.philstar.com/metro/2026/07/14/2542095/proposed-ai-bill-gains-momentum-congress"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ DR CONGO
    {
      id: "cd", name: "DR Congo", flag: "🇨🇩", region: "Central Africa", group: "Africa", geo: [15.27, -4.32], isoN: "180",
      stance: "Early adopter: a first National AI Strategy was validated by government in August 2026 and awaits Council of Ministers adoption",
      summary:
        "DR Congo validated a UNESCO-backed national AI readiness report in June 2025 and began drafting its first National AI Strategy (SNIA), alongside the 2026-2030 National Digital Plan, in October 2025. After a technical validation workshop in July 2026, ministers validated the SNIA and the digital-economy sector policy on 4 August 2026 and sent them to the Council of Ministers for adoption. There is no AI law; the country relies on its Digital Code and African Union frameworks.",
      glance: { firstStrategy: "2026 (National AI Strategy, SNIA; validated, adoption pending)", latestStrategy: "2026 (National AI Strategy, SNIA; validated, adoption pending)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 112832473, year: 2025 }, gdpPerCapita: { v: 807, year: 2025 }, internet: { v: 19.7, year: 2024 } },
      oxford: { rank: 144, scores: [23.00, 19.98, 46.75, 17.58, 23.45, 28.09] },
      msAdoption: { h1_2025: 7.0, h2_2025: 7.8, q1_2026: null, q2_2026: null, rankLatest: null, regional: true, regionLabel: "Central Africa" },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-08-04",
          text: "On 4 August 2026 in Kinshasa, government members validated the National AI Strategy (SNIA) and the Digital Economy Sector Policy (PSEN), both aimed at 2030. Digital Economy Minister Augustin Kibassa Maliba said they would go to the Council of Ministers for adoption within days.",
          level: "corroborated",
          sources: [
            S("Mediacongo - RDC : S.E Augustin Kibassa lance la Politique sectorielle de l'économie numérique et la Stratégie nationale de l'IA (5 Aug 2026)", "https://www.mediacongo.net/article-actualite-166222_rdc_s_e_augustin_kibassa_lance_la_politique_sectorielle_de_l_economie_numerique_et_la_strategie_nationale_de_l_ia_pour_batir_un_congo_souverain_connec.html"),
            S("Digital Business Africa - RDC : Augustin KIBASSA dévoile la stratégie numérique et IA (5 Aug 2026)", "https://www.digitalbusiness.africa/rdc-augustin-kibassa-devoile-la-strategie-numerique-et-ia-pour-batir-un-congo-souverain-connecte-innovant-et-inclusif/"),
          ],
          note: "Adoption by the Council of Ministers was not confirmed; checked 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-07-27",
          text: "A technical validation workshop run by the Ministry of Digital Economy, which opened on 23 July and closed on 27 July 2026, approved the draft SNIA, subject to amendments. It covered four themes: AI governance and regulation; data, infrastructure, cybersecurity and technological sovereignty; human capital and research; and sector uses, financing and international cooperation.",
          level: "single",
          sources: [
            S("Mediacongo - Économie numérique : Les participants à l'atelier de validation technique approuvent le projet de la stratégie nationale de l'intelligence artificielle (30 Jul 2026)", "https://www.mediacongo.net/article-actualite-166058_economie_numerique_les_participants_a_l_atelier_de_validation_technique_approuvent_le_projet_de_la_strategie_nationale_de_l_intelligence_artificielle.html"),
          ],
        },
        {
          topic: "Regulation", date: "2026-07-15",
          text: "DR Congo has no AI-specific law. Its digital transition rests on the National Digital Plan, the Digital Code (Code du numérique), and ratification of the African Union convention on cybersecurity and personal data protection.",
          level: "single",
          sources: [
            S("CIO Mag - Adoption de l'IA en RDC : entre ambitions politiques, défis structurels et perspectives d'avenir (15 Jul 2026)", "https://cio-mag.com/adoption-de-lia-en-rdc-entre-ambitions-politiques-defis-structurels-et-perspectives-davenir/"),
          ],
          note: "The Digital Code's 2023 date and whether it contains AI-specific provisions were not confirmed from a primary source (the official sites tried did not list it); checked 29 Nov 2026.",
        },
        {
          topic: "International", date: "2025-11-10",
          text: "On 10 November 2025 the Digital Economy Minister discussed AI cooperation and training of Congolese talent with Huawei at its training centre in Hangzhou, China. The ministry presented this as DRC-China cooperation, but no government-to-government AI agreement was reported.",
          level: "single",
          sources: [
            S("ACP - RDC-Chine: la coopération sur l'intelligence artificielle évoquée à Hangzhou (11 Nov 2025)", "https://acp.cd/economie/rdc-chine-la-cooperation-sur-lintelligence-artificielle-evoquee-a-hangzhou/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-10-08",
          text: "On 8 October 2025 Minister Augustin Kibassa Maliba formally began drafting the National Digital Plan 2026-2030 (PNN2) and the country's first National AI Strategy. The ministry said nearly US$1 billion in public money would go to digital between 2026 and 2030, plus more than US$500 million in external support already secured.",
          level: "corroborated",
          sources: [
            S("CIO Mag - RDC : lancement officiel des travaux de rédaction du plan national du numérique 2026-2030 et de la stratégie nationale de l'intelligence artificielle (10 Oct 2025)", "https://cio-mag.com/rdc-lancement-officiel-des-travaux-de-redaction-du-plan-national-du-numerique-2026-2030-et-de-la-strategie-nationale-de-lintelligence-artificielle/"),
            S("iAfrica - DRC Launches National Digital Plan and First AI Strategy to Become Regional Tech Hub by 2030 (19 Oct 2025)", "https://iafrica.com/?p=280674"),
          ],
          note: "The funding figures come only from CIO Mag, quoting the ministry communiqué.",
        },
        {
          topic: "International", date: "2025-06-19",
          text: "A national AI readiness report, prepared since December 2022, was validated in Kinshasa on 19 June 2025 at a ceremony run by the National Commission for UNESCO with the Ministry of Posts, Telecommunications and Digital.",
          level: "single",
          sources: [
            S("ACP - RDC : le rapport sur l'état de préparation à l'intelligence artificielle validé à Kinshasa (19 Jun 2025)", "https://acp.cd/nation/rdc-le-rapport-sur-letat-de-preparation-a-lintelligence-artificielle-valide-a-kinshasa/"),
          ],
          note: "No published file of the report was found; checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-08-04", title: "Government validates first National AI Strategy", level: "corroborated",
          summary: "Ministers validated the National AI Strategy and the digital-economy sector policy for 2030 and sent them to the Council of Ministers for adoption.",
          sources: [
            S("Digital Business Africa - RDC : Augustin KIBASSA dévoile la stratégie numérique et IA (5 Aug 2026)", "https://www.digitalbusiness.africa/rdc-augustin-kibassa-devoile-la-strategie-numerique-et-ia-pour-batir-un-congo-souverain-connecte-innovant-et-inclusif/"),
            S("Mediacongo - RDC : S.E Augustin Kibassa lance la Politique sectorielle de l'économie numérique et la Stratégie nationale de l'IA (5 Aug 2026)", "https://www.mediacongo.net/article-actualite-166222_rdc_s_e_augustin_kibassa_lance_la_politique_sectorielle_de_l_economie_numerique_et_la_strategie_nationale_de_l_ia_pour_batir_un_congo_souverain_connec.html"),
          ],
        },
        {
          date: "2026-07-27", title: "Experts approve draft AI strategy", level: "single",
          summary: "A technical validation workshop in Kinshasa, which closed on 27 July, approved the draft National AI Strategy, subject to amendments.",
          sources: [
            S("Mediacongo - Économie numérique : Les participants à l'atelier de validation technique approuvent le projet de la stratégie nationale de l'intelligence artificielle (30 Jul 2026)", "https://www.mediacongo.net/article-actualite-166058_economie_numerique_les_participants_a_l_atelier_de_validation_technique_approuvent_le_projet_de_la_strategie_nationale_de_l_intelligence_artificielle.html"),
          ],
        },
        {
          date: "2025-10-08", title: "Drafting begins on digital plan and first AI strategy", level: "corroborated",
          summary: "The Digital Economy Ministry launched work on the National Digital Plan 2026-2030 and the first National AI Strategy.",
          sources: [
            S("CIO Mag - RDC : lancement officiel des travaux de rédaction du plan national du numérique 2026-2030 et de la stratégie nationale de l'intelligence artificielle (10 Oct 2025)", "https://cio-mag.com/rdc-lancement-officiel-des-travaux-de-redaction-du-plan-national-du-numerique-2026-2030-et-de-la-strategie-nationale-de-lintelligence-artificielle/"),
            S("iAfrica - DRC Launches National Digital Plan and First AI Strategy to Become Regional Tech Hub by 2030 (19 Oct 2025)", "https://iafrica.com/?p=280674"),
          ],
        },
        {
          date: "2025-06-19", title: "National AI readiness report validated", level: "single",
          summary: "The National Commission for UNESCO and the digital ministry validated a report assessing the country's readiness for AI.",
          sources: [
            S("ACP - RDC : le rapport sur l'état de préparation à l'intelligence artificielle validé à Kinshasa (19 Jun 2025)", "https://acp.cd/nation/rdc-le-rapport-sur-letat-de-preparation-a-lintelligence-artificielle-valide-a-kinshasa/"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ VIETNAM
    {
      id: "vn", name: "Vietnam", flag: "🇻🇳", region: "Southeast Asia", group: "Asia-Pacific", geo: [105.85, 21.03], isoN: "704",
      stance: "Standalone AI law in force since March 2026, a new 2026 national AI strategy, and state-led compute through the military-run Viettel group and a planned national HPC centre",
      summary:
        "Vietnam's National Assembly passed a standalone Law on Artificial Intelligence (No. 134/2025/QH15) on 10 December 2025; it took effect on 1 March 2026 and repealed parts of the 2025 Law on Digital Technology Industry. An implementing decree (No. 142/2026/NĐ-CP) followed, and a Prime Minister's decision of 30 June 2026 listed 46 high-risk AI systems, in force from 15 August 2026. A new national AI strategy to 2030, with a vision to 2045, was approved on 28 August 2026 and replaced the 2021 strategy. On compute, the military-run Viettel group runs the country's first NVIDIA DGX B200 system, and the government plans a national high-performance computing centre for AI for 2026-2035.",
      glance: { firstStrategy: "2021 (Decision 127/QĐ-TTg, national AI strategy to 2030)", latestStrategy: "2026 (Decision 1671/QĐ-TTg, national AI strategy to 2030, vision 2045)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 101598527, year: 2025 }, gdpPerCapita: { v: 5066, year: 2025 }, internet: { v: 84.2, year: 2024 } },
      oxford: { rank: 45, scores: [53.50, 57.41, 88.05, 73.21, 47.03, 43.28] },
      msAdoption: { h1_2025: 21.2, h2_2025: 23.5, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-08-28",
          text: "Decision No. 1671/QĐ-TTg of 28 August 2026 approved a National Strategy on Artificial Intelligence to 2030 with a vision to 2045. It replaces Decision No. 127/QĐ-TTg of 26 January 2021 and aims for Vietnam to rank among Southeast Asia's top three in AI research and development by 2030 and among Asia's top 10 by 2045.",
          level: "corroborated",
          sources: [
            S("Viet Nam Government Portal - Gov't approves National AI Strategy (29 Aug 2026)", "https://en.baochinhphu.vn/govt-approves-national-ai-strategy-111260829094257423.htm"),
            S("Ministry of Construction (from the Government e-newspaper) - New AI strategy: from research and application to comprehensive national transformation by AI", "https://moc.gov.vn/vn/tin-tuc/1305/96685/chien-luoc-ai-moi--chuyen-tu-nghien-cuu--ung-dung-sang-chuyen-doi-toan-dien-quoc-gia-bang-ai.aspx"),
            S("VietnamPlus (VNA) - Vietnam approves AI strategy targeting regional hub status by 2030 (3 Sep 2026)", "https://en.vietnamplus.vn/vietnam-approves-ai-strategy-targeting-regional-hub-status-by-2030-post351187.vnp"),
            S("Viet Nam News - National Strategy on Artificial Intelligence announced (28 Aug 2026)", "https://vietnamnews.vn/society/1798558/national-strategy-on-artificial-intelligence-announced.html"),
          ],
          note: "The decision number and the replacement of Decision 127 come from the Ministry of Construction page, which reprints the Government e-newspaper. Sources differ on who signed: VNA/VietnamPlus and the ministry page say Deputy Prime Minister Hồ Quốc Dũng, while Viet Nam News says Prime Minister Lê Minh Hưng. Checked 29 Nov 2026.",
        },
        {
          topic: "Regulation", date: "2026-03",
          text: "Decision No. 367/QD-TTg set out the plan to implement the AI Law, including a national AI development fund for 2026-2027 and a National AI Database to be located at the National Data Center.",
          level: "single",
          sources: [
            S("Ministry of Science and Technology - Viet Nam to establish national AI development fund for 2026-2027 period (5 Mar 2026)", "https://english.mst.gov.vn/viet-nam-to-establish-national-ai-development-fund-for-2026-2027-period-197260305170804653.htm"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2026-02-06",
          text: "Viettel, the military-run telecoms and technology group, put Vietnam's first NVIDIA DGX B200 supercomputer into operation at its Hoa Lac technical centre in Hanoi; Viettel says it delivers up to 1.5 exaFLOPs (FP8) and will be used to develop Vietnamese AI models.",
          level: "corroborated",
          sources: [
            S("Tuoi Tre News - Vietnam launches 1st Nvidia DGX B200 AI supercomputer (7 Feb 2026)", "https://news.tuoitre.vn/vietnam-launches-1st-nvidia-dgx-b200-ai-supercomputer-103260207134723153.htm"),
            S("VOV5 - Vietnam's first B200 supercomputer begins operation (6 Feb 2026)", "https://vovworld.vn/news/vietnams-first-b200-supercomputer-begins-operation-2410536.vov5"),
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2025-12-29",
          text: "A national strategic project to build a high-performance computing centre for AI for 2026-2035, with an estimated budget of VND7,500 billion, aims to put Vietnam in ASEAN's top three for HPC capacity and train 1,000 HPC and AI specialists.",
          level: "single",
          sources: [
            S("VietNamNet - Vietnam aims to be among top 3 in high-performance computing capacity in ASEAN (29 Dec 2025)", "https://vietnamnet.vn/en/vietnam-aims-to-be-among-top-3-in-high-performance-computing-capacity-in-asean-2475383.html"),
          ],
          note: "Reported from a Ministry of Science and Technology official's conference presentation; formal approval of the project was not confirmed. Checked 29 Nov 2026.",
        },
        {
          topic: "Regulation", date: "2025-12-10",
          text: "The National Assembly passed the Law on Artificial Intelligence (No. 134/2025/QH15) on 10 December 2025, with 429 of 434 deputies in favour. It has 35 articles, took effect on 1 March 2026, and gives existing AI systems 12 months to comply, or 18 months in health care, education and finance.",
          level: "verified",
          sources: [
            S("Ministry of Science and Technology - First-ever Law on Artificial Intelligence approved (15 Dec 2025)", "https://english.mst.gov.vn/first-ever-law-on-artificial-intelligence-approved-197251215231241888.htm"),
            S("Viet Nam News (VNA) - NA passes first-ever Law on Artificial Intelligence (10 Dec 2025)", "https://vietnamnews.vn/politics-laws/1731611/na-passes-first-ever-law-on-artificial-intelligence.html"),
            S("Viet Nam Government Portal - Viet Nam's Law on Artificial Intelligence (15 Jul 2026)", "https://en.baochinhphu.vn/viet-nams-law-on-artificial-intelligence-111260715113551787.htm"),
          ],
          note: "The vote count is from Viet Nam News and the transition periods from Article 35 of the law's text on the government portal. A law-firm source was removed in the 6 Dec 2026 audit.",
        },
        {
          topic: "Regulation", date: "2025-06-14",
          text: "Vietnam's Law on Digital Technology Industry (No. 71/2025/QH15) was passed on 14 June 2025 and in force from 1 January 2026. It sorted AI systems into high-risk, high-impact and other groups and required human oversight. Article 33 of the 2025 AI Law repeals Chapter IV and several clauses of that law.",
          level: "single",
          sources: [
            S("Viet Nam Government Portal - Lawmakers approve Law on Digital Technology Industry (14 Jun 2025)", "https://en.baochinhphu.vn/law-on-digital-technology-industry-approved-111250614143640329.htm"),
            S("Viet Nam Government Portal - Viet Nam's Law on Artificial Intelligence (15 Jul 2026)", "https://en.baochinhphu.vn/viet-nams-law-on-artificial-intelligence-111260715113551787.htm"),
          ],
          note: "Both sources are from the government portal; the second (the AI Law's text) supports only the repeal. The repealed provisions are not described in either source. Law-firm sources were replaced in the 6 Dec 2026 audit.",
        },
        {
          topic: "Strategy & readiness", date: "2021-01-26",
          text: "Vietnam's first national AI strategy was Decision No. 127/QĐ-TTg of 26 January 2021, the national strategy on research, development and application of AI to 2030.",
          level: "single",
          sources: [
            S("Ministry of Construction (from the Government e-newspaper) - New AI strategy: from research and application to comprehensive national transformation by AI", "https://moc.gov.vn/vn/tin-tuc/1305/96685/chien-luoc-ai-moi--chuyen-tu-nghien-cuu--ung-dung-sang-chuyen-doi-toan-dien-quoc-gia-bang-ai.aspx"),
          ],
          note: "The 2021 decision text itself was not fetched. Checked 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-08-28", title: "New national AI strategy to 2030, vision 2045", level: "corroborated",
          summary: "Vietnam approved a new AI strategy with nine pillars, aiming for a top-three place in Southeast Asian AI research by 2030 and at least eight Vietnamese-language AI models.",
          sources: [
            S("Viet Nam Government Portal - Gov't approves National AI Strategy (29 Aug 2026)", "https://en.baochinhphu.vn/govt-approves-national-ai-strategy-111260829094257423.htm"),
            S("Viet Nam News - National Strategy on Artificial Intelligence announced (28 Aug 2026)", "https://vietnamnews.vn/society/1798558/national-strategy-on-artificial-intelligence-announced.html"),
          ],
        },
        {
          date: "2026-02-06", title: "Viettel switches on Vietnam's first DGX B200", level: "corroborated",
          summary: "The military-run group's AI unit will use the system to train and run Vietnamese AI models.",
          sources: [
            S("Tuoi Tre News - Vietnam launches 1st Nvidia DGX B200 AI supercomputer (7 Feb 2026)", "https://news.tuoitre.vn/vietnam-launches-1st-nvidia-dgx-b200-ai-supercomputer-103260207134723153.htm"),
            S("VOV5 - Vietnam's first B200 supercomputer begins operation (6 Feb 2026)", "https://vovworld.vn/news/vietnams-first-b200-supercomputer-begins-operation-2410536.vov5"),
          ],
        },
        {
          date: "2025-12-10", title: "National Assembly passes first AI law", level: "corroborated",
          summary: "Deputies approved the 35-article Law on Artificial Intelligence, which took effect on 1 March 2026.",
          sources: [
            S("VnExpress International - National Assembly passes first-ever Law on Artificial Intelligence (10 Dec 2025)", "https://e.vnexpress.net/news/tech/vietnam-innovation/national-assembly-passes-first-ever-law-on-artificial-intelligence-4993094.html"),
            S("Ministry of Science and Technology - First-ever Law on Artificial Intelligence approved (15 Dec 2025)", "https://english.mst.gov.vn/first-ever-law-on-artificial-intelligence-approved-197251215231241888.htm"),
          ],
        },
      ],
    },

  );

  // Coded governance model (see data/models.js): each basis is the start of a fact above, "@id" or "#au".
  Object.assign(A.model.codes, {
    bd: { posture: ["adopt","The ICT Division issued the ","The interim government publi"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Bangladesh
    ru: { posture: ["adopt","Presidential Decree No. 490","At AI Journey on 19 November"], route: ["own","Putin signed the law 'On sup","Federal Law No. 123-FZ of 24"], compute: ["none"], bloc: ["cn","@sco-ai","@waico","At the SCO summit in Bishkek","At the BRICS summit in New D"] }, // Russia
    et: { posture: ["adopt","The Council of Ministers app","The federal budget ratified "], route: ["regional","#au"], compute: ["own","The state Ethiopian Artifici"], bloc: ["none"] }, // Ethiopia
    mx: { posture: ["adopt","In April 2026 the ATDT publi","On 26 November 2025 the gove"], route: ["own","Mexico has no general AI law"], compute: ["own","On 26 November 2025 the gove","Secihti and the ATDT install"], bloc: ["none"] }, // Mexico
    jp: { posture: ["adopt","The Cabinet adopted Japan's ","The Diet passed the Act on P"], route: ["own","The Diet passed the Act on P"], compute: ["own","ABCI 3.0, the state research"], bloc: ["multi","Japan and the United States ","@pax-silica","Japan signed the Council of ","@coe"] }, // Japan
    eg: { posture: ["adopt","President Abdel Fattah El-Si","Egypt launched its first Nat"], route: ["own","Egypt has no binding AI-spec"], compute: ["own","The 2025-2030 strategy repor"], bloc: ["none"] }, // Egypt
    ph: { posture: ["adopt","The Department of Trade and ","The DTI launched the Philipp","Executive Order No. 131, sig"], route: ["own","In July 2026 a technical wor"], compute: ["none"], bloc: ["us","On 17 April 2026 Trade Under","@pax-silica"] }, // Philippines
    cd: { posture: ["align","On 4 August 2026 in Kinshasa","On 8 October 2025 Minister A"], route: ["regional","#au"], compute: ["none"], bloc: ["none"] }, // DR Congo
    vn: { posture: ["regulate","The National Assembly passed"], route: ["own","The National Assembly passed"], compute: ["own","Viettel, the military-run te","A national strategic project"], bloc: ["none"] }, // Vietnam
  });

  // Key documents (official files where one exists; see data/documents.js).
  Object.assign(A.docs, {
    bd: [
      { t: "Bangladesh National AI Policy 2026-2030 (Draft v2)", kind: "Policy", year: "2026", by: "ICT Division", u: "https://aipolicy.gov.bd/docs/national-ai-policy-bangladesh-2026-2030-draft-v2.0.pdf", from: { t: "ICT Division: National AI Policy consultation site", u: "https://aipolicy.gov.bd/" }, note: "Draft, not adopted. The site did not respond on 29 Nov 2026; archived copy: https://web.archive.org/web/20260227141536/https://aipolicy.gov.bd/docs/national-ai-policy-bangladesh-2026-2030-draft-v2.0.pdf" },
      { t: "National Strategy for Artificial Intelligence - Bangladesh", kind: "Strategy", year: "2020", by: "ICT Division", u: "https://web.archive.org/web/20231025003757/https://ictd.gov.bd/sites/default/files/files/ictd.portal.gov.bd/legislative_information/c2fafbbe_599c_48e2_bae7_bfa15e0d745d/National%20Strategy%20for%20Artificial%20Intellgence%20-%20Bangladesh%20.pdf", from: { t: "ICT Division: legislative information", u: "https://ictd.gov.bd/" }, note: "The original ictd.gov.bd file URL returns 404 (checked 29 Nov 2026); link is the Internet Archive copy." },
    ],
    ru: [
      { t: "Decree No. 490 On the development of artificial intelligence in the Russian Federation, with the National Strategy for the Development of AI to 2030 (as amended 15 Feb 2024)", kind: "Strategy", year: "2019", by: "President of the Russian Federation", u: "http://kremlin.ru/acts/bank/44731", note: "Official consolidated text on the Kremlin documents page (Russian); no separate file is published." },
    ],
    et: [
      { t: "National Artificial Intelligence Policy (2024)", kind: "Policy", year: "2024", by: "Council of Ministers / Ethiopian Artificial Intelligence Institute", u: "https://aii.et/", note: "No official file of the policy was found. Shega reported in July 2025 that it was 'yet to reach the public'. Link is the institute's official site; checked 29 Nov 2026." },
    ],
    mx: [
      { t: "Plan Nacional de Inteligencia Artificial", kind: "Plan", year: "2026", by: "Agencia de Transformación Digital y Telecomunicaciones (ATDT)", u: "https://www.portal.atdt.gob.mx/wp-content/uploads/2026/06/Plan-Nacional-de-IA.pdf", from: { t: "Agencia de Transformación Digital y Telecomunicaciones", u: "https://www.portal.atdt.gob.mx/" }, note: "In Spanish. The ATDT site blocks automated requests; the file was read in the Internet Archive copy of 13 Oct 2026." },
      { t: "Principios de Chapultepec: Declaración de ética y buenas prácticas para el uso y desarrollo de la Inteligencia Artificial", kind: "Guidance", year: "2026", by: "Secihti and ATDT", u: "https://secihti.mx/wp-content/uploads/2026/02/Principios_Chapultepec.pdf", from: { t: "Secihti: Comunicado conjunto (29 Jan 2026)", u: "https://www.secihti.mx/wp-content/uploads/2026/01/Comunicado_conjunto_Secihti_ATDT_IA_29012026.pdf" }, note: "In Spanish. Non-binding; presented on 29 January 2026." },
    ],
    jp: [
      { t: "Act on Promotion of Research and Development, and Utilization of Artificial Intelligence-related Technology (Act No. 53 of 2025)", kind: "Law", year: "2025", by: "National Diet of Japan", u: "https://laws.e-gov.go.jp/law/507AC0000000053", keyU: "https://www.japaneselawtranslation.go.jp/en/laws/download/5066/09/r07Aa000530105en18.0.pdf", from: { t: "Japanese Law Translation: English translation (open from the site's home page)", u: "https://www.japaneselawtranslation.go.jp/en/laws/view/5066" }, note: "The link is the official Japanese text on e-Gov. The Ministry of Justice's unofficial English translation no longer opens from outside links." },
      { t: "Japan's Second Artificial Intelligence Basic Plan (provisional translation)", kind: "Plan", year: "2026", by: "Cabinet of Japan", u: "https://www8.cao.go.jp/cstp/ai/ai_plan/aiplan_eng_20260714.pdf", from: { t: "Cabinet Office: Artificial Intelligence Basic Plan", u: "https://www8.cao.go.jp/cstp/ai/ai_plan/ai_plan.html" } },
    ],
    eg: [
      { t: "Egypt National Artificial Intelligence Strategy, Second Edition (2025-2030)", kind: "Strategy", year: "2025", by: "National Council for Artificial Intelligence (NCAI)", u: "https://asu.edu.eg/141090/_mediacenter/2025/pdf/c126e0d5c610f9e67ddb37b06d388bcf.pdf", from: { t: "National Council for Artificial Intelligence", u: "https://ai.gov.eg/" }, note: "Copy of the NCAI document hosted by Ain Shams University; the ai.gov.eg site did not expose a file link to automated fetches, checked 29 Nov 2026." },
    ],
    ph: [
      { t: "National AI Strategy Roadmap 2.0 (NAISR 2.0): launch announcement", kind: "Strategy", year: "2024", by: "Department of Trade and Industry", u: "https://web.archive.org/web/20240720073734/https://www.dti.gov.ph/news/dti-launches-national-ai-strategy-roadmap-2-0-center-ai-research-positioning-philippines-center-excellence-ai-rampd/", from: { t: "Department of Trade and Industry: News", u: "https://www.dti.gov.ph/news/dti-launches-national-ai-strategy-roadmap-2-0-center-ai-research-positioning-philippines-center-excellence-ai-rampd/" }, note: "No official NAISR 2.0 file was found; this is the DTI launch page (archived copy; the live page now returns not found), checked 29 Nov 2026." },
    ],
    vn: [
      { t: "Law on Artificial Intelligence (No. 134/2025/QH15), English translation", kind: "Law", year: "2025", by: "National Assembly of Viet Nam", u: "https://en.baochinhphu.vn/viet-nams-law-on-artificial-intelligence-111260715113551787.htm", note: "Full English text on the official government portal page; no separate file was found." },
    ],
  });

  // News pictures: the og:image each source page publishes (site logos left out).
  Object.assign(A.images, {
    "https://thefinancialexpress.com.bd/national/draft-ai-policy-tightens-state-oversight": "https://thefe-bd.sgp1.cdn.digitaloceanspaces.com/posts/135716/ai.jpg",
    "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431": "https://www.thedailystar.net/sites/default/files/styles/social_share/public/2026-01/ai-jobs-illus.jpg",
    "https://digibanglatech.news/165642": "https://digibanglatech.news/uploads/images/202601/image_870x580_697a6138586b9.jpg",
    "https://thefinancialexpress.com.bd/home/govt-drafting-bangladeshs-ai-governance-framework": "https://thefe-bd.sgp1.cdn.digitaloceanspaces.com/posts/163292/uj.jpg",
    "https://bdnews24.com/technology/646c0c12e29b": "https://media.assettype.com/bdnews24-english/import/english/imgAll/2026February/dco-05022026-1770229703.jpg",
    "https://bdnews24.com/bangladesh/dce94693910d": "https://media.assettype.com/bdnews24-english/import/bdnews/import/bangla/imgAll/2026August/waico-china-010826-01-1785591164.jpg",
    "https://www.fontanka.ru/2025/11/19/76129918/": "https://www.fontanka.ru/html-to-img/og/bqLAE39ZIxLdThF8aixkHg/article-id6668649-16x9.jpg?1763573191",
    "https://www.techradar.com/pro/did-the-ai-war-just-get-one-step-closer-putin-confirms-russia-is-planning-its-own-national-ai-taskforce": "https://cdn.mos.cms.futurecdn.net/pPZeDNAjDG5KieaZ9q3D5a-1920-80.png",
    "http://en.kremlin.ru/events/president/news/78498": "http://static.kremlin.ru/media/events/photos/medium/FpEFb693Qt2CdPsVA93Sg7NmpBApnKb8.jpg",
    "http://en.kremlin.ru/events/president/news/80652": "http://static.kremlin.ru/media/events/photos/medium/lUIJ12qx1m88mnBr2TnDu7ep6cf15DKp.jpg",
    "https://www.m24.ru/news/26072026/923763": "https://www.m24.ru/b/d/nBkSUhL2h1MunMa1I76BrNOp2Z318Ji-mifGnuWR9mOBdDebBizCnTY8qdJf6ReJ58vU9meMMok3Ee2nhSR6ISeO9G1N_wjJ=cIn4o8ybiCEjqFw4gX9EjA.jpg",
    "https://iafrica.com/?p=281820": "https://iafrica.com/wp-content/uploads/2026/02/Education-image-1200x517.webp",
    "https://shega.co/news/can-ethiopia-contain-ai-threats-before-cyber-defenses-fall-behind": "https://shegastrpool.blob.core.windows.net/media-prod/media-prod/large_Cybesecurity_e28f09443d.jpg",
    "https://shega.co/news/ethiopia-doubles-down-on-ai-with-42-budget-boost-to-government-institute": "https://shegastrpool.blob.core.windows.net/media-prod/media-prod/large_2020_09_AI_png_36e906e1d9.webp",
    "https://cnnespanol.cnn.com/2025/11/27/mexico/mexico-supercomputadora-publica-coatlicue-orix": "https://media.cnn.com/api/v1/images/stellar/prod/supercompu.jpg?c=16x9&q=w_800,c_fill",
    "https://expansion.mx/tecnologia/2025/11/26/de-que-sera-capaz-coatlicue-supercomputadora-mexicana": "https://cdn-3.expansion.mx/dims4/default/48ae2e1/2147483647/strip/true/crop/1800x945+0+34/resize/1200x630!/format/jpg/quality/80/?url=https%3A%2F%2Fcdn-3.expansion.mx%2F4e%2Fff%2F148291a14d2cbdc8f6c20a30851b%2Fsupercomputadora-cuatlicue.jpeg",
    "https://expansion.mx/tecnologia/2026/02/26/mexico-discute-una-ley-de-ia-en-medio-de-un-vacio-institucional": "https://cdn-3.expansion.mx/dims4/default/c605f6a/2147483647/strip/true/crop/1800x945+0+128/resize/1200x630!/format/jpg/quality/80/?url=https%3A%2F%2Fcdn-3.expansion.mx%2Fac%2Fc6%2F39b693c54945883659f6c8989c5b%2Fia-ensenanza-ingles.jpeg",
    "https://www.nationthailand.com/news/world/40068675": "https://media.nationthailand.com/uploads/images/md/2026/07/uFy4og0MJv9WqKdmPnlE.webp",
    "https://asianews.network/japan-cabinet-approves-revision-to-ai-basic-plan/": "https://asianews.network/wp-content/uploads/2026/07/kantei-1-1.jpg",
    "https://www.mofa.go.jp/press/release/pressite_000001_01925.html": "https://www.mofa.go.jp/files/100952223.jpg",
    "https://www.arabnews.com/node/2587530": "https://assets.maestronewsroom.com/media/30f6532d-717b-4366-9158-9c455299fcd9/arabnews-import/2025/01/4566507-1459202440.jpg",
    "https://www.dailynewsegypt.com/2026/01/14/egypts-cabinet-approves-state-land-disposal-rules-expands-ai-council-mandate/": "https://images.dailynewsegypt.com/2026/01/pLf0qUXX-photo.jpeg",
    "https://tribune.net.ph/2024/07/02/ai-roadmap-unveiled-today": "https://images.assettype.com/tribune/2024-07/ddacbf61-cbad-4ef3-8a41-109115ddfaa7/page10.png?w=1200&auto=format&q=70&rect=0%2C0%2C1485%2C835&h=675&fit=crop",
    "https://www.bworldonline.com/?p=606010": "https://bworldonline.com/wp-content/uploads/2023/09/AI-artificial-intelligence.jpg",
    "https://www.bernama.com/en/news.php?id=2545999": "https://www.bernama.com/storage/photos/fb3306365af5f3db18643bf0dbdfd9dc69e1e9e89c130-medium",
    "https://interaksyon.philstar.com/politics-issues/2026/07/07/316027/philippines-eyes-pax-silica-framework-deal-with-us-within-this-year/": "https://media.interaksyon.com/wp-content/uploads/2026/07/pax-silica-helberg.jpg",
    "https://www.philstar.com/metro/2026/07/14/2542095/proposed-ai-bill-gains-momentum-congress": "https://media.philstar.com/photos/2026/07/14/congress-twg_2026-07-14_13-18-16.jpg",
    "https://www.mediacongo.net/article-actualite-166222_rdc_s_e_augustin_kibassa_lance_la_politique_sectorielle_de_l_economie_numerique_et_la_strategie_nationale_de_l_ia_pour_batir_un_congo_souverain_connec.html": "https://www.mediacongo.net/cache/augustin_kibassa_economique_numerique_5_jpeg_711_473_1.jpeg",
    "https://www.digitalbusiness.africa/rdc-augustin-kibassa-devoile-la-strategie-numerique-et-ia-pour-batir-un-congo-souverain-connecte-innovant-et-inclusif/": "https://www.digitalbusiness.africa/wp-content/uploads/2026/08/RDC-1.jpeg",
    "https://www.mediacongo.net/article-actualite-166058_economie_numerique_les_participants_a_l_atelier_de_validation_technique_approuvent_le_projet_de_la_strategie_nationale_de_l_intelligence_artificielle.html": "https://www.mediacongo.net/cache/economie_numerique_a1_jpeg_711_473_1.jpeg",
    "https://iafrica.com/?p=280674": "https://iafrica.com/wp-content/uploads/2025/10/DRC.jpg",
    "https://acp.cd/nation/rdc-le-rapport-sur-letat-de-preparation-a-lintelligence-artificielle-valide-a-kinshasa/": "https://acp.cd/app/uploads/2025/06/le-rapport-sur-letat-de-preparation-a-lintelligence-artificielle-valide-a-kinshasa.jpg",
    "https://en.baochinhphu.vn/govt-approves-national-ai-strategy-111260829094257423.htm": "https://bcp.cdnchinhphu.vn/zoom/1200_630/344443456812359680/2026/8/29/ai-17879709444861647027287-32-0-518-777-crop-17879712227171526810346.jpg",
    "https://vietnamnews.vn/society/1798558/national-strategy-on-artificial-intelligence-announced.html": "https://image.vietnamnews.vn/uploadvnnews/Article/2026/8/28/526783_IMG_7309.jpg",
    "https://news.tuoitre.vn/vietnam-launches-1st-nvidia-dgx-b200-ai-supercomputer-103260207134723153.htm": "https://cdn2.tuoitre.vn/zoom/1200_630/471584752817336320/2026/2/7/36f1192e-e04a-4857-ac71-d430d20c5db1-17704467100382064933906-44-0-1049-1920-crop-177044674553381205846.jpeg",
    "https://vovworld.vn/news/vietnams-first-b200-supercomputer-begins-operation-2410536.vov5": "https://vovworld.vn/sites/default/files/styles/og_image/public/world/Uploaded/xuanhung/2026_02_06/17sieumaytinh_GIBB.jpeg",
    "https://e.vnexpress.net/news/tech/vietnam-innovation/national-assembly-passes-first-ever-law-on-artificial-intelligence-4993094.html": "https://vcdn1-english.vnecdn.net/2025/12/12/aa1718600171373517186001729747-5979-6094-1765523602.jpg?w=680&h=0&q=100&dpr=1&fit=crop&s=mFtk68sXqZazLhZ5nzqqlQ",
    "https://english.mst.gov.vn/first-ever-law-on-artificial-intelligence-approved-197251215231241888.htm": "https://mic.mediacdn.vn/thumb_w/1200/639352410187198464/2025/12/15/avatar1765814904897-1765814905354136260695.jpg",
  });
})();
