// Archipelago dataset, batch 2 of the larger countries inside the scope (added 29 Nov 2026, largest first):
// Iran, Türkiye, Germany, Thailand, Tanzania, South Africa, Italy and Kenya. Same verification rules as the other
// data files (see METHODOLOGY.md): every source was fetched and its dates, names and figures checked by hand;
// Persian, Turkish, German, Italian, Thai and Swahili sources were read in the original. Readiness ranks and pillar
// scores are from the Oxford Insights 2025 table (validated January 2026 report, pp. 59–68), AI usage from the
// appendix of Microsoft's H2 2025 AI Diffusion report, and population, GDP per capita and internet use from the
// World Bank API. Myanmar was in this batch but is not added: no AI facts could be sourced when checked.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  // ---- shared source lists
  const irSco = [
    S("Tasnim News Agency - Iran signs key agreements at SCO summit (1 Sep 2026)", "https://www.tasnimnews.ir/en/news/2026/09/01/3686033/iran-signs-key-agreements-at-sco-summit"),
    S("Anadolu Agency - FACTBOX: What SCO leaders signed at Bishkek summit (2 Sep 2026)", "https://aa.com.tr/en/world/factbox-what-sco-leaders-signed-at-bishkek-summit/4044957"),
  ];
  const irBill = [
    S("IMNA - Iran establishes independent National Artificial Intelligence Organization under presidential supervision (26 Oct 2025)", "https://en.imna.ir/news/918397/"),
    S("Eghtesad Online - Iran to launch national artificial intelligence organization (26 Oct 2025)", "https://www.eghtesadonline.com/en/news/2002103/iran-to-launch-national-artificial-intelligence-organization"),
    S("Kazinform - Iran approves creation of national AI organisation (30 Oct 2025)", "https://qazinform.com/news/iran-approves-creation-of-national-ai-organisation-7e44c8"),
  ];
  const trCop = [
    S("TRT Haber (AA) - Türkiye'de yapay zeka çevre dostu olarak geliştirilecek (17 Nov 2026)", "https://www.trthaber.com/haber/bilim-teknoloji/turkiyede-yapay-zeka-cevre-dostu-olarak-gelistirilecek-963533.html"),
  ];
  const icaid = [
    S("Anadolu Agency - Germany, Italy, Poland, Sweden join France to set up international AI defense center (23 Nov 2026)", "https://www.aa.com.tr/en/europe/germany-italy-poland-sweden-join-france-to-set-up-international-ai-defense-center/4134769"),
  ];
  const deKimig = [
    S("Federal Ministry for Digital Transformation and Government Modernisation (BMDS) - Gesetz zur Durchführung der KI-Verordnung", "https://bmds.bund.de/service/gesetzgebungsverfahren/gesetz-zur-durchfuehrung-der-ki-verordnung"),
    S("Deutscher Bundestag - Ja zur Durchführung der Verordnung über künstliche Intelligenz (11 Jun 2026)", "https://www.bundestag.de/dokumente/textarchiv/2026/kw24-de-ki-1183820"),
  ];
  const deDc = [
    S("Federal Ministry for Digital Transformation and Government Modernisation (BMDS) - Recheninfrastruktur: Nationale Rechenzentrumsstrategie", "https://bmds.bund.de/themen/digitale-wirtschaft/recheninfrastruktur"),
  ];
  const aiFactories = [
    S("EuroHPC Joint Undertaking - Selection of the first seven AI Factories to drive Europe's leadership in AI (10 Dec 2024)", "https://www.eurohpc-ju.europa.eu/selection-first-seven-ai-factories-drive-europes-leadership-ai-2024-12-10_en"),
    S("EuroHPC Joint Undertaking - The EuroHPC JU selects additional AI Factories to strengthen Europe's AI leadership (12 Mar 2025)", "https://www.eurohpc-ju.europa.eu/eurohpc-ju-selects-additional-ai-factories-strengthen-europes-ai-leadership-2025-03-12_en"),
  ];
  const thNais = [
    S("AI Thailand (NSTDA) - Thailand National AI Strategy and Action Plan 2022–2027: Key Milestones and Progress (June 2026) (PDF)", "https://www.ai.in.th/wp-content/uploads/2026/09/20260626_Thailand-NAIS-EN.pdf"),
  ];
  const tzWaic = [
    S("Ministry of Communication and Information Technology (Tanzania) - Tanzania yaonesha mafanikio ya utekelezaji wa Akili Unde (AI) katika mkutano wa kimataifa wa WAICO 2026 (24 Jul 2026)", "https://www.mawasiliano.go.tz/news/tanzania-yaonesha-mafanikio-ya-utekelezaji-wa-akili-unde-ai-katika-mkutano-wa-kimataifa-wa-waico-2026"),
  ];
  const tzKorea = [
    S("Ministry of Communication and Information Technology (Tanzania) - Tanzania commits to strengthening cooperation with Korea in digital technology and artificial intelligence (10 Sep 2026)", "https://www.mawasiliano.go.tz/news/tanzania-commits-to-strengthening-cooperation-with-korea-in-digital-technology-and-artificial-intelligence"),
  ];
  const zaWithdraw = [
    S("SAnews - Minister announces withdrawal of draft AI Policy (26 Apr 2026)", "https://www.sanews.gov.za/south-africa/minister-announces-withdrawal-draft-ai-policy"),
    S("Daily Maverick - Malatsi withdraws draft AI policy after hallucination revelations (27 Apr 2026)", "https://www.dailymaverick.co.za/article/2026-04-27-malatsi-withdraws-draft-ai-policy-after-hallucination-revelations/"),
    S("TimesLIVE - Two officials suspended over AI-generated draft AI policy (1 May 2026)", "https://www.timeslive.co.za/news/south-africa/2026-05-01-two-officials-suspended-over-ai-generated-draft-ai-policy/"),
    S("SAnews - Cabinet approves withdrawal of AI policy (5 Jun 2026)", "https://www.sanews.gov.za/south-africa/cabinet-approves-withdrawal-ai-policy"),
  ];
  const zaDraft = [
    S("Government Gazette No. 54477 - Draft South Africa National Artificial Intelligence Policy, Notice 3880 of 2026 (10 Apr 2026) (PDF)", "https://www.gov.za/sites/default/files/gcis_document/202604/54477gen3880.pdf"),
    S("TechCentral - Cabinet approves draft AI policy for public comment (6 Apr 2026)", "https://techcentral.co.za/cabinet-approves-draft-ai-policy-for-public-comment/279807/"),
    S("SAnews - Draft AI policy approved for publication for public comment (2 Apr 2026)", "https://www.sanews.gov.za/south-africa/draft-ai-policy-approved-publication-public-comment"),
  ];
  const itLaw = [
    S("Gazzetta Ufficiale - Legge 23 settembre 2025, n. 132: Disposizioni e deleghe al Governo in materia di intelligenza artificiale (25 Sep 2025)", "https://www.gazzettaufficiale.it/eli/id/2025/09/25/25G00143/sg"),
    S("AgID - Intelligenza artificiale: la legge italiana sull'IA", "https://www.agid.gov.it/it/ambiti-intervento/intelligenza-artificiale"),
  ];
  const itPa = [
    S("AgID - Linee Guida per l'adozione di IA nella Pubblica Amministrazione (9 Nov 2026) (PDF)", "https://www.agid.gov.it/sites/agid/files/2026-11/Linee_guida_Adozione_IA_nella_PA.pdf"),
  ];
  const keBill = [
    S("Parliament of Kenya, Senate - Bill Digest: The Artificial Intelligence Bill, 2026 (Senate Bills No. 4 of 2026) (PDF)", "https://www.parliament.go.ke/sites/default/files/2026-04/Bill%20Digest%20-%20The%20Artificial%20Intelligence%20Bill%2C%20No.4%20of%202026.pdf"),
    S("Techweez - Kenya's first AI Bill stalls over fears of overregulation (16 Oct 2026)", "https://techweez.com/2026/10/16/kenya-ai-bill-2026-rejected/"),
  ];
  const kePolicy = [
    S("State Department for ICT and the Digital Economy (Kenya) - Public participation: Draft Kenya AI and Other Emerging Technologies Policy", "https://ict.go.ke/sites/default/files/AI%20Policy%20Doc/index.html"),
    S("Techweez - Kenya AI policy draft released for public comment (28 Jul 2026)", "https://techweez.com/2026/07/28/kenya-ai-policy-2026-public-consultation/"),
  ];

  A.nations.push(
    // ------------------------------------------------------------------ IRAN
    {
      id: "ir", name: "Iran", flag: "🇮🇷", region: "Middle East", group: "Middle East", geo: [51.39, 35.69], isoN: "364",
      stance: "A state-led national AI document and a presidential AI organisation, with a home-grown platform built under sanctions",
      summary:
        "Iran's National AI Document was approved by the Supreme Council of the Cultural Revolution in June 2024 and aims to place the country among the ten leading AI countries by the Iranian year 1412 (2033–34). The National AI Development Law, passed by parliament in August 2026 and approved by the Guardian Council, was sent to the government in September 2026; it makes the National AI Organisation an independent body under the President and creates a National AI Development Fund. A national AI platform with its own data centre has been built with domestic partners. In September 2026 SCO member governments, Iran among them, adopted a memorandum on AI cooperation.",
      glance: { firstStrategy: "2024 (National AI Document)", latestStrategy: "2024 (National AI Document)", newestBody: "National AI Organisation (National AI Development Law)", newestBodyDate: "2026-09-13" },
      stats: { population: { v: 92417681, year: 2025 }, gdpPerCapita: { v: 3924, year: 2025 }, internet: { v: 85.3, year: 2024 } },
      oxford: { rank: 76, scores: [84.5, 48.86, 44.01, 51.4, 37.59, 39.72] },
      msAdoption: { h1_2025: 9.6, h2_2025: 10.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-09-01",
          text: "At the Shanghai Cooperation Organisation summit in Bishkek on 1 September 2026, Iran and the other member states signed agreements covering trade, technology, artificial intelligence and security, among them a memorandum between member governments on cooperation in AI. President Masoud Pezeshkian endorsed the summit's main documents for Iran.",
          level: "corroborated",
          sources: irSco,
          note: "Neither source lists the signatories of the AI memorandum by name; Iran's part rests on Tasnim's report that Iran signed agreements covering AI alongside the other members.",
        },
        {
          topic: "Institutions", date: "2025-10-26",
          text: "On 26 October 2025 Iran's parliament approved an amendment to Article 3 of the National Artificial Intelligence Bill, creating an independent National AI Organisation that uses existing national resources. Its secretariat works under the President's supervision, the President appoints its head, and it must draft its statute within three months of the law taking effect.",
          level: "verified",
          sources: irBill,
          note: "The bill became the National AI Development Law: passed by parliament on 19 August 2026, approved by the Guardian Council on 26 August and sent to the government on 13 September 2026 (see the later fact).",
        },
        {
          topic: "Compute & infrastructure", date: "2025-03",
          text: "Iran unveiled a prototype of its national AI platform in Tehran in March 2025, developed with institutions including Sharif University of Technology and built on GPU-based processing and large language models. By August 2025 it was described as having four layers, including a specialised data centre.",
          level: "corroborated",
          sources: [
            S("Biometric Update - Iran rolls out AI platform prototype amid facial recognition surveillance accusations (17 Mar 2025)", "https://www.biometricupdate.com/202503/iran-rolls-out-ai-platform-prototype-amid-facial-recognition-surveillance-accusations"),
            S("TV BRICS - Iran unveils national AI platform to boost tech infrastructure and data security (15 Aug 2025)", "https://tvbrics.com/en/news/iran-unveils-national-ai-platform-to-boost-tech-infrastructure-and-data-security/"),
          ],
          note: "Biometric Update reported that the final version was expected in March 2026; that launch was not confirmed when checked.",
        },
        {
          topic: "Institutions", date: "2024-11-05",
          text: "The Supreme Council of the Cultural Revolution, chaired by President Pezeshkian, approved the statute of the National AI Organisation on 5 November 2024 (15 Aban 1403) and passed it to the Cabinet for review, the council's secretary announced.",
          level: "single",
          sources: [
            S("Zoomit - دبیر شورای عالی انقلاب فرهنگی از تصویب اساسنامه سازمان ملی هوش مصنوعی خبر داد (6 Nov 2024)", "https://www.zoomit.ir/tech-iran/429234-approval-of-statutes-of-national-ai-organization"),
          ],
        },
        {
          topic: "Institutions", date: "2024-07-10",
          text: "A national AI centre was inaugurated in Tehran on 10 July 2024 with acting President Mohammad Mokhber attending. It was set up under an executive order of 3 December 2023 by the late President Ebrahim Raisi that created a National Steering Committee and a National AI Centre.",
          level: "corroborated",
          sources: [
            S("Tehran Times - Govt. starts implementing national document on AI development (24 Jul 2024)", "https://www.tehrantimes.com/news/501525/"),
            S("TV BRICS - Iran opens national artificial intelligence organisation (10 Jul 2024)", "https://tvbrics.com/en/news/iran-opens-national-artificial-intelligence-organisation/"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024-06-18",
          text: "In June 2024 the Supreme Council of the Cultural Revolution approved Iran's National AI Document at its 901st session (29 Khordad 1403, 18 June 2024), and the acting President ordered government bodies to implement it. Its goals include placing Iran among the ten leading AI countries by 1412 (2033–34) and making it a regional AI research hub for South-West Asia.",
          level: "verified",
          sources: [
            S("Zoomit - سند ملی هوش مصنوعی ابلاغ شد (23 Jul 2024)", "https://www.zoomit.ir/tech-iran/424311-national-document-of-artificial-intelligence/"),
            S("Tehran Times - Govt. starts implementing national document on AI development (24 Jul 2024)", "https://www.tehrantimes.com/news/501525/"),
            S("TV BRICS - Iran opens national artificial intelligence organisation (10 Jul 2024)", "https://tvbrics.com/en/news/iran-opens-national-artificial-intelligence-organisation/"),
          ],
        },
      ],
      news: [
        {
          date: "2026-09-01", title: "Iran signs SCO agreements that include AI cooperation",
          summary: "At the Bishkek summit, SCO member governments adopted a memorandum on cooperation in artificial intelligence; Iran signed agreements covering AI.",
          level: "corroborated",
          sources: irSco,
        },
        {
          date: "2025-10-26", title: "Parliament votes for a national AI organisation",
          summary: "The amendment to the National AI Bill places the new body under the President, who appoints its head.",
          level: "verified",
          sources: irBill,
        },
      ],
    },

    // ------------------------------------------------------------------ TÜRKIYE
    {
      id: "tr", name: "Türkiye", flag: "🇹🇷", region: "Southeast Europe", group: "Europe", geo: [32.85, 39.93], isoN: "792",
      stance: "Presidential AI plans: a 2021–2025 strategy followed by an AI Action Plan for 2026–2030, with access to European AI computing",
      summary:
        "Türkiye's National Artificial Intelligence Strategy 2021–2025 was issued by presidential circular in August 2021, with six priorities and a steering board chaired by the Vice President. Its action plan was updated for 2024–2025, and in August 2026 a presidential circular put in place the Türkiye AI Action Plan 2026–2030, coordinated by the Ministry of Industry and Technology. It has no AI law; a parliamentary commission's draft report in January 2026 called for one and for a national AI authority. Through TÜBİTAK, Türkiye is a partner in the EuroHPC AI Factory at the Barcelona Supercomputing Center.",
      glance: { firstStrategy: "2021 (National AI Strategy 2021–2025)", latestStrategy: "2026 (Türkiye AI Action Plan 2026–2030)", newestBody: "Public AI Directorate General (Presidency) and the industry ministry's National Technology and AI directorate", newestBodyDate: "2025-12" },
      stats: { population: { v: 85878556, year: 2025 }, gdpPerCapita: { v: 18599, year: 2025 }, internet: { v: 89.8, year: 2025 } },
      oxford: { rank: 53, scores: [77.0, 52.76, 68.18, 77.59, 45.7, 47.27] },
      msAdoption: { h1_2025: 13.4, h2_2025: 14.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Compute & infrastructure", date: "2024-12-10",
          text: "Türkiye is one of four countries behind the BSC AI Factory, a EuroHPC AI Factory hosted by the Barcelona Supercomputing Center, which the EuroHPC Joint Undertaking selected in December 2024. It is described as a joint initiative of Spain, Portugal, Türkiye and Romania, with Türkiye represented by the Scientific and Technological Research Council (TÜBİTAK); it builds on an upgrade of the MareNostrum 5 supercomputer.",
          level: "single",
          sources: [
            S("EuroHPC Joint Undertaking - BSC AI Factory (Spain)", "https://www.eurohpc-ju.europa.eu/ai-factories/spain_en"),
            S("EuroHPC Joint Undertaking - Selection of the first seven AI Factories to drive Europe's leadership in AI (10 Dec 2024)", "https://www.eurohpc-ju.europa.eu/selection-first-seven-ai-factories-drive-europes-leadership-ai-2024-12-10_en"),
          ],
        },
        {
          topic: "Strategy & readiness", date: "2024",
          text: "The strategy's action plan was updated as the 2024–2025 Action Plan in line with the 12th Development Plan. It assigns 71 actions under the strategy's six priorities to named lead institutions, among them the Ministry of Industry and Technology, TÜBİTAK and the Council of Higher Education.",
          level: "single",
          sources: [
            S("Presidency of the Republic of Türkiye Digital Transformation Office - Ulusal Yapay Zekâ Stratejisi 2021-2025 (Internet Archive copy, 6 Mar 2025)", "http://web.archive.org/web/20250306121646/https://cbddo.gov.tr/uyzs"),
          ],
          note: "The Digital Transformation Office's site refused connections from outside Türkiye when checked on 29 Nov 2026, so its page and the action plan file were read through Internet Archive copies. The exact publication date of the action plan is not given.",
        },
        {
          topic: "Strategy & readiness", date: "2021-08-20",
          text: "Türkiye's National Artificial Intelligence Strategy 2021–2025, prepared by the Presidency's Digital Transformation Office with the Ministry of Industry and Technology, took effect through Presidential Circular 2021/18, published in the Official Gazette on 20 August 2021. It sets six strategic priorities, 24 goals and 119 measures, and a Steering Board chaired by the Vice President oversees it.",
          level: "corroborated",
          sources: [
            S("Resmî Gazete - Ulusal Yapay Zekâ Stratejisi (2021-2025) ile ilgili 2021/18 sayılı Cumhurbaşkanlığı Genelgesi (20 Aug 2021) (PDF)", "https://www.resmigazete.gov.tr/eskiler/2021/08/20210820-22.pdf"),
            S("Presidency of the Republic of Türkiye Digital Transformation Office - Ulusal Yapay Zekâ Stratejisi 2021-2025 (Internet Archive copy, 6 Mar 2025)", "http://web.archive.org/web/20250306121646/https://cbddo.gov.tr/uyzs"),
          ],
          note: "The strategy was followed by the Türkiye AI Action Plan 2026–2030, put in place by Presidential Circular 2026/9 in August 2026 (see the 2026 fact).",
        },
      ],
      news: [
        {
          date: "2026-11-17", title: "Industry minister ties AI growth to renewable power",
          summary: "At COP31 in Antalya, Industry and Technology Minister Mehmet Fatih Kacır said the energy needs of AI data centres and supercomputers should be met from renewable sources, citing plans to reach 175 gigawatts of solar and wind capacity by 2040.",
          level: "single",
          sources: trCop,
        },
      ],
    },

    // ------------------------------------------------------------------ GERMANY
    {
      id: "de", name: "Germany", flag: "🇩🇪", region: "Western Europe (EU)", group: "Europe", geo: [13.4, 52.52], isoN: "276",
      stance: "EU AI Act enforced through a lean national law, with the Federal Network Agency as the central AI supervisor",
      summary:
        "Germany adopted a federal AI strategy in November 2018 and updated it in December 2020, raising planned funding to €5 billion by 2025. Its law implementing the EU AI Act, the KI-MIG, came into force on 29 July 2026 and makes the Federal Network Agency the main market surveillance authority and coordination centre. A national data centre strategy of March 2026 aims to at least quadruple computing capacity for HPC and AI by 2030, and Germany hosts two EuroHPC AI Factories. In November 2026 the government presented a roadmap, 'Germany's path to an AI nation 2030', with 18 measures and targets for AI use by firms and federal authorities.",
      glance: { firstStrategy: "2018 (Federal AI Strategy)", latestStrategy: "2020 (AI Strategy update)", newestBody: "AI coordination centre (KoKIVO) at the Federal Network Agency", newestBodyDate: "2026-07" },
      stats: { population: { v: 83491249, year: 2025 }, gdpPerCapita: { v: 60496, year: 2025 }, internet: { v: 93.5, year: 2024 } },
      oxford: { rank: 6, scores: [84.5, 73.28, 91.17, 82.89, 66.24, 73.37] },
      msAdoption: { h1_2025: 26.5, h2_2025: 28.6, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-11-23",
          text: "Germany, Italy, Poland and Sweden announced in November 2026 that they intend to join the International Center for Artificial Intelligence in Defence (ICAID), set up by France. Its first establishment conference was held in Rennes on 19–20 November; founding texts are still to be drafted, with full operational capability planned during 2027.",
          level: "single",
          sources: icaid,
        },
        {
          topic: "Regulation", date: "2026-07-29",
          text: "Germany's law implementing the EU AI Act, whose main part is the KI-Marktüberwachungs- und Innovationsförderungsgesetz (KI-MIG), came into force on 29 July 2026. The cabinet adopted the bill on 11 February 2026 and the Bundestag passed it on 11 June 2026 with the votes of the CDU/CSU and SPD. The Federal Network Agency becomes the market surveillance authority wherever existing regulators do not cover AI, hosts a coordination and competence centre (KoKIVO) and must run at least one AI regulatory sandbox.",
          level: "corroborated",
          sources: deKimig,
        },
        {
          topic: "Compute & infrastructure", date: "2026-03-18",
          text: "On 18 March 2026 the federal cabinet published a national data centre strategy, coordinated by the digital ministry (BMDS), with 28 measures in three fields of action. It aims to at least double Germany's data centre capacity by 2030 and at least quadruple its computing capacity for high-performance computing and AI.",
          level: "single",
          sources: deDc,
        },
        {
          topic: "Compute & infrastructure", date: "2025-03-12",
          text: "Germany hosts two EuroHPC AI Factories: HammerHAI at the High-Performance Computing Center Stuttgart (HLRS), selected in December 2024, and JAIF, led by Forschungszentrum Jülich, selected in March 2025.",
          level: "single",
          sources: aiFactories,
        },
        {
          topic: "Strategy & readiness", date: "2020-12",
          text: "The federal government adopted its Artificial Intelligence Strategy in November 2018 and an update in December 2020. Under the June 2020 economic stimulus package, planned federal spending on AI rose from €3 billion to €5 billion by 2025.",
          level: "single",
          sources: [
            S("Federal Government of Germany - Artificial Intelligence Strategy of the German Federal Government: 2020 Update (Dec 2020) (PDF)", "https://www.ki-strategie-deutschland.de/?file=files/downloads/Fortschreibung_KI-Strategie_engl.pdf&cid=955"),
          ],
          note: "The economy ministry's press release on the update sits behind a bot check and was not used.",
        },
      ],
      news: [
        {
          date: "2026-11-23", title: "Germany to join a French-led AI defence centre",
          summary: "Germany, Italy, Poland and Sweden plan to join the International Center for Artificial Intelligence in Defence, which aims to be fully operational in 2027.",
          level: "single",
          sources: icaid,
        },
        {
          date: "2026-07-29", title: "Law implementing the EU AI Act comes into force",
          summary: "The KI-MIG makes the Federal Network Agency Germany's central AI supervisor, with a coordination centre, an independent AI market surveillance chamber and an AI sandbox.",
          level: "corroborated",
          sources: deKimig,
        },
        {
          date: "2026-03-18", title: "Cabinet publishes a national data centre strategy",
          summary: "The strategy aims to double data centre capacity by 2030 and at least quadruple computing capacity for HPC and AI.",
          level: "single",
          sources: deDc,
        },
      ],
    },

    // ------------------------------------------------------------------ THAILAND
    {
      id: "th", name: "Thailand", flag: "🇹🇭", region: "Southeast Asia", group: "Asia-Pacific", geo: [100.5, 13.76], isoN: "764",
      stance: "A national AI strategy and action plan to 2027, a state supercomputer, and a consolidated AI law still in draft",
      summary:
        "Thailand's Cabinet approved the National AI Strategy and Action Plan 2022–2027 on 26 July 2022, overseen by a National AI Committee. The state's LANTA supercomputer serves research and industry, and the Electronic Transactions Development Agency runs an AI Governance Center. Two earlier draft AI laws were merged into one draft Act on Artificial Intelligence, a risk-based bill that the digital economy ministry and ETDA put to public hearing in mid-2026. The government aimed to send it into the legislative process by September 2026; no Cabinet approval had been found by early December.",
      glance: { firstStrategy: "2022 (National AI Strategy and Action Plan 2022–2027)", latestStrategy: "2022 (National AI Strategy and Action Plan 2022–2027)", newestBody: "AI Governance Center (ETDA)", newestBodyDate: "2022-11" },
      stats: { population: { v: 71619863, year: 2025 }, gdpPerCapita: { v: 8057, year: 2025 }, internet: { v: 90.9, year: 2024 } },
      oxford: { rank: 34, scores: [88.0, 56.38, 70.44, 85.86, 52.58, 37.35] },
      msAdoption: { h1_2025: 9.1, h2_2025: 10.7, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-06",
          text: "Thailand is consolidating two draft AI laws, an AI Regulation Act (2022) and an AI Promotion Act (2023), into one. As of June 2026 the Electronic Transactions Development Agency (ETDA) was revising the consolidated draft with feedback from the digital economy committee and the Department of Intellectual Property, before resubmitting it to a committee under the digital economy ministry.",
          level: "single",
          sources: thNais,
        },
        {
          topic: "Strategy & readiness", date: "2025-07",
          text: "At its meetings in 2025 the National AI Committee approved in principle a budget framework of more than 25,000 million baht for the strategy, including at least 6,000 million baht for AI workforce development and 5,250 million baht for centres of excellence, and decided to revise the action plan for 2026–2027.",
          level: "single",
          sources: thNais,
          note: "The national programme's own progress report says the budget framework may change after the change of government.",
        },
        {
          topic: "International", date: "2025-06-24",
          text: "Thailand hosted UNESCO's third Global Forum on the Ethics of AI in Bangkok on 24–27 June 2025. It joined the Hiroshima AI Process Friends Group as a founding member on 2 May 2024.",
          level: "corroborated",
          sources: [
            S("UNESCO - Global Forum on the Ethics of AI (Internet Archive copy)", "https://web.archive.org/web/20261118233916/https://www.unesco.org/en/forum-ethics-ai"),
            S("AI Thailand (NSTDA) - Thailand National AI Strategy and Action Plan 2022–2027: Key Milestones and Progress (June 2026) (PDF)", "https://www.ai.in.th/wp-content/uploads/2026/09/20260626_Thailand-NAIS-EN.pdf"),
          ],
          note: "UNESCO's page confirms Bangkok as a previous host; the dates and the Hiroshima AI Process membership are from the national programme's report.",
        },
        {
          topic: "Compute & infrastructure", date: "2022",
          text: "The national supercomputer LANTA, run by the National Science and Technology Development Agency (NSTDA) with public research funding, was installed in 2022 and provides high-performance computing to public and private users; early projects included a Thai large language model. A government AI service platform with ready-to-use AI APIs runs on the Government Data Center and Cloud.",
          level: "single",
          sources: thNais,
        },
        {
          topic: "Institutions", date: "2022-11",
          text: "ETDA launched an AI Governance Center (AIGC) in November 2022 to work on AI policy and governance, advice, knowledge sharing and networking; it is being upgraded into an AI Governance Practice Center.",
          level: "single",
          sources: thNais,
        },
        {
          topic: "Strategy & readiness", date: "2022-07-26",
          text: "Thailand's Cabinet approved the National AI Strategy and Action Plan for Thailand's Development 2022–2027 on 26 July 2022. Presented by the higher education and digital economy ministries, it names ten target sectors and is overseen by a National AI Committee.",
          level: "single",
          sources: [
            S("AI Thailand - แผนปฏิบัติการด้านปัญญาประดิษฐ์แห่งชาติเพื่อการพัฒนาประเทศไทย (พ.ศ. 2565 – 2570) (PDF)", "https://www.ai.in.th/wp-content/uploads/2022/12/20220726-AI.pdf"),
            S("AI Thailand (NSTDA) - Thailand National AI Strategy and Action Plan 2022–2027: Key Milestones and Progress (June 2026) (PDF)", "https://www.ai.in.th/wp-content/uploads/2026/09/20260626_Thailand-NAIS-EN.pdf"),
          ],
          note: "Both documents come from the national AI programme; an independent report of the approval was not found when checked on 29 Nov 2026.",
        },
      ],
      news: [
        {
          date: "2026-06-26", title: "Four years of the national AI plan reviewed",
          summary: "Reviewing four years of the national AI plan, NECTEC's director argued that Thailand must move from importing AI to building its own; the programme's progress report shows the consolidated AI law still under revision.",
          level: "single",
          sources: [
            S("AI Thailand - เปิดบทเรียน 4 ปี AI แห่งชาติ (26 Jun 2026)", "https://www.ai.in.th/en/from-ai-impact-to-roadmap/"),
            S("AI Thailand (NSTDA) - Thailand National AI Strategy and Action Plan 2022–2027: Key Milestones and Progress (June 2026) (PDF)", "https://www.ai.in.th/wp-content/uploads/2026/09/20260626_Thailand-NAIS-EN.pdf"),
          ],
        },
      ],
    },

    // ------------------------------------------------------------------ TANZANIA
    {
      id: "tz", name: "Tanzania", flag: "🇹🇿", region: "East Africa", group: "Africa", geo: [35.74, -6.16], isoN: "834",
      stance: "A draft national AI strategy framework, with plans for a national AI data centre and a Swahili language model",
      summary:
        "Tanzania's Ministry of Communication and Information Technology published a draft National AI Strategy Framework in 2025, aligned with the Development Vision 2050. The minister has said the government is building a national AI data centre and a Swahili language model, and a Korean-funded Digital Technology Institute in Dodoma is to be a centre for AI research. National guidelines cover AI in schools and universities. In July 2026 Tanzania signed the agreement setting up the China-based World AI Cooperation Organization. The national strategy had not been reported as adopted by 31 December 2026.",
      glance: { firstStrategy: "2025 (draft National AI Strategy Framework)", latestStrategy: "2025 (draft National AI Strategy Framework)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 70545865, year: 2025 }, gdpPerCapita: { v: 1319, year: 2025 }, internet: { v: 31.2, year: 2024 } },
      oxford: { rank: 93, scores: [15.5, 34.68, 66.25, 69.24, 29.23, 35.98] },
      msAdoption: { h1_2025: 6.4, h2_2025: 6.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-09-10",
          text: "At the Korea-Africa Economic Cooperation ministerial meeting in Seoul in September 2026, Communication Minister Angellah Kairuki cited the Digital Technology Institute in Dodoma, built with a US$167.37 million concessional loan from Korea's Economic Development Cooperation Fund, as a future centre of excellence for AI research and skills, and asked for further concessional finance for data centres and AI infrastructure.",
          level: "single",
          sources: tzKorea,
        },
        {
          topic: "Compute & infrastructure", date: "2026-07-18",
          text: "Speaking at the World AI Conference in Shanghai on 18 July 2026, Minister Kairuki said Tanzania is building a National AI Data Centre so that data can be stored in the country and used by Tanzanian and African researchers to build AI systems, and that the Development Vision 2050 includes JAMII AI, a Swahili large language model.",
          level: "single",
          sources: tzWaic,
          note: "These are the minister's statements as reported by her ministry; the data centre's site, cost and timetable were not given.",
        },
        {
          topic: "Strategy & readiness", date: "2025-07",
          text: "The ministry published a draft Tanzania National Artificial Intelligence Strategy Framework (version 0.6, July 2025), aligned with the Tanzania Development Vision 2050 and the Digital Economy Strategic Framework 2024–2034. It sets eight pillars, from AI infrastructure and governance to skills and inclusion, and a National Technical Advisory Committee chaired by the ministry.",
          level: "single",
          sources: [
            S("Ministry of Communication and Information Technology (Tanzania) - The Tanzania National Artificial Intelligence Strategy Framework, draft (July 2025) (PDF)", "https://www.mawasiliano.go.tz/uploads/documents/sw-1753973562-Final%20Tanzania%20NAI%20Strategic%20Framework%20rev2%20wTC%20-%20AN%20Commented%20-%2031%20July%202025%20(4).pdf"),
            S("Ministry of Communication and Information Technology (Tanzania) - Mikakati (strategies)", "https://www.mawasiliano.go.tz/document-groups/strategies"),
          ],
          note: "The ministry lists the framework as a draft; no adoption was found when checked on 31 Dec 2026. A session at the ITU's WSIS Forum in 2026 still described the national strategy as in development.",
        },
        {
          topic: "Strategy & readiness", date: "2025-02-24",
          text: "The ministry published the Digital Economy Strategic Framework 2024–2034, the government's ten-year plan for the digital economy, to which the later draft AI strategy framework is aligned.",
          level: "single",
          sources: [
            S("Ministry of Communication and Information Technology (Tanzania) - Mikakati (strategies)", "https://www.mawasiliano.go.tz/document-groups/strategies"),
            S("Ministry of Communication and Information Technology (Tanzania) - Tanzania Digital Economy Strategic Framework 2024–2034 (PDF)", "https://www.mawasiliano.go.tz/uploads/documents/sw-1740402909-TANZANIA%20DIGITAL%20ECONOMY%20STRATEGIC%20FRAMEWORK%20FINAL-compressed-compressed.pdf"),
          ],
          note: "The date is the ministry's listing date for the framework.",
        },
      ],
      news: [
        {
          date: "2026-07-18", title: "Minister tells Shanghai conference of a national AI data centre",
          summary: "Angellah Kairuki said Tanzania is building a National AI Data Centre and a Swahili language model, JAMII AI, and backed global cooperation on AI governance.",
          level: "single",
          sources: tzWaic,
        },
      ],
    },

    // ------------------------------------------------------------------ SOUTH AFRICA
    {
      id: "za", name: "South Africa", flag: "🇿🇦", region: "Southern Africa", group: "Africa", geo: [28.19, -25.75], isoN: "710",
      stance: "A 2024 policy framework; the first draft national AI policy was withdrawn in 2026 over fictitious citations, with a redraft due in 2027",
      summary:
        "South Africa's communications department published a National AI Policy Framework in August 2024. A draft National AI Policy, approved by Cabinet for comment and gazetted in April 2026, proposed a National AI Commission, an AI regulator, an ombud and a safety institute. It was withdrawn later that month after fictitious, apparently AI-generated, sources were found in its reference list, and Cabinet confirmed the withdrawal in June so the policy can be reworked. The redraft is aimed at Cabinet by March 2027, and in November 2026 Cabinet backed the President's call for a national AI action plan within 90 days. In December the financial regulators and the Reserve Bank opened a discussion paper on AI governance in finance for comment until 26 February 2027.",
      glance: { firstStrategy: "2024 (National AI Policy Framework)", latestStrategy: "2026 (draft National AI Policy, withdrawn)", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 64747319, year: 2025 }, gdpPerCapita: { v: 6598, year: 2025 }, internet: { v: 78.4, year: 2024 } },
      oxford: { rank: 65, scores: [43.0, 60.05, 76.58, 64.93, 37.28, 40.81] },
      msAdoption: { h1_2025: 19.3, h2_2025: 21.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Strategy & readiness", date: "2026-04-26",
          text: "On 26 April 2026 Communications and Digital Technologies Minister Solly Malatsi withdrew the draft National AI Policy after internal checks found fictitious sources in its reference list, saying this had compromised its integrity and credibility. Two officials were suspended pending an investigation, and on 5 June 2026 Cabinet approved the withdrawal so that the policy can be reworked.",
          level: "verified",
          sources: zaWithdraw,
          note: "A seven-member advisory panel chaired by Benjamin Rosman was appointed in May 2026; by November the redraft was aimed at Cabinet by March 2027 (see the November 2026 fact). Checked 6 Dec 2026.",
        },
        {
          topic: "Regulation", date: "2026-04-10",
          text: "The draft National AI Policy, approved by Cabinet for public comment, was published in the Government Gazette on 10 April 2026 (Notice 3880). It had six pillars and proposed a National AI Commission or Office, an AI Ethics Board, an AI Regulatory Authority, an AI Ombudsperson Office and a National AI Safety Institute, with stricter rules for high-risk uses; once final it was to form the basis for future AI regulation.",
          level: "corroborated",
          sources: zaDraft,
        },
        {
          topic: "Strategy & readiness", date: "2024-08",
          text: "The Department of Communications and Digital Technologies published a South Africa National AI Policy Framework in August 2024, presented as a first step towards a national AI policy, and received 32 submissions on it. It followed a National AI Summit held in Johannesburg on 5 April 2024.",
          level: "corroborated",
          sources: [
            S("Government Gazette No. 54477 - Draft South Africa National Artificial Intelligence Policy, Notice 3880 of 2026 (10 Apr 2026) (PDF)", "https://www.gov.za/sites/default/files/gcis_document/202604/54477gen3880.pdf"),
            S("TechCentral - South Africa publishes national AI policy framework (14 Aug 2024)", "https://techcentral.co.za/south-africa-national-ai-policy-framework/249672/"),
            S("TimesLIVE - Mondli Gungubele addresses National Artificial Intelligence Summit (5 Apr 2024)", "https://www.timeslive.co.za/politics/2024-04-05-watch-live-gungubele-addresses-national-artificial-intelligence-summit/"),
          ],
          note: "The month and the 32 submissions are from the 2026 draft policy.",
        },
      ],
      news: [
        {
          date: "2026-04-26", title: "Draft AI policy withdrawn over fictitious citations",
          summary: "Minister Solly Malatsi pulled the draft after its reference list was found to include sources that do not exist; two officials were suspended, and Cabinet later approved a rework.",
          level: "verified",
          sources: zaWithdraw,
        },
        {
          date: "2026-04-10", title: "Draft national AI policy opens for comment",
          summary: "The gazetted draft proposed a National AI Commission, an AI regulator, an ombud and a safety institute.",
          level: "corroborated",
          sources: zaDraft,
        },
      ],
    },

    // ------------------------------------------------------------------ ITALY
    {
      id: "it", name: "Italy", flag: "🇮🇹", region: "Southern Europe (EU)", group: "Europe", geo: [12.5, 41.9], isoN: "380",
      stance: "The first EU state with a national AI law alongside the EU AI Act, with two national AI authorities and a €1 billion fund",
      summary:
        "Italy's Law 132 of 23 September 2025, in force since 10 October 2025, sets national rules on AI alongside the EU AI Act: it names AgID and the National Cybersecurity Agency as national AI authorities, requires parental consent for children under 14, creates a crime of harmful deepfakes and authorises up to €1 billion in venture investment. Two legislative decrees under it, published in September and October 2026, set rules for police use of AI and liability and make ACN the market surveillance authority and AgID the notifying authority. The Italian Strategy for AI 2024–2026 guides policy, and the IT4LIA AI Factory in Bologna is one of Europe's first.",
      glance: { firstStrategy: "2021 (Strategic Programme for AI 2022–2024)", latestStrategy: "2024 (Italian Strategy for AI 2024–2026)", newestBody: "AgID and ACN designated national AI authorities (Law 132/2025)", newestBodyDate: "2025-10" },
      stats: { population: { v: 58915656, year: 2025 }, gdpPerCapita: { v: 43309, year: 2025 }, internet: { v: 89.2, year: 2024 } },
      oxford: { rank: 25, scores: [69.5, 63.56, 85.77, 70.24, 61.38, 72.28] },
      msAdoption: { h1_2025: 25.8, h2_2025: 27.8, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "International", date: "2026-11-23",
          text: "Italy, with Germany, Poland and Sweden, announced in November 2026 that it intends to join the International Center for Artificial Intelligence in Defence (ICAID), set up by France, which aims to be fully operational during 2027.",
          level: "single",
          sources: icaid,
        },
        {
          topic: "Public sector", date: "2026-11-09",
          text: "AgID issued final Guidelines for the adoption of AI in the public administration on 9 November 2026, drafted with the National Cybersecurity Agency, the anti-corruption authority ANAC and other public bodies.",
          level: "single",
          sources: itPa,
        },
        {
          topic: "Regulation", date: "2025-10-10",
          text: "Law No. 132 of 23 September 2025, 'Provisions and delegations to the Government on artificial intelligence', was published in the Gazzetta Ufficiale on 25 September and came into force on 10 October 2025. It designates the Agency for Digital Italy (AgID) and the National Cybersecurity Agency (ACN) as national AI authorities, requires parental consent for children under 14 to use AI, makes the harmful spread of AI-generated or altered content a crime, authorises up to €1 billion in equity investment in AI, cybersecurity and quantum firms, and delegates further rules to the government within twelve months.",
          level: "corroborated",
          sources: itLaw,
        },
        {
          topic: "Compute & infrastructure", date: "2024-12-10",
          text: "The IT4LIA AI Factory, hosted by the CINECA consortium in Bologna and coordinated by Italy with Austria and Slovenia, was among the first seven EuroHPC AI Factories selected in December 2024. It will add a new AI-optimised supercomputer as the successor to LEONARDO.",
          level: "single",
          sources: [aiFactories[0]],
        },
        {
          topic: "Strategy & readiness", date: "2024-07-22",
          text: "AgID and the Department for Digital Transformation published the Italian Strategy for Artificial Intelligence 2024–2026 in July 2024. It groups actions under research, public administration, business and training, and follows the 2021 Strategic Programme for AI, whose actions ran from 2022 to 2024.",
          level: "single",
          sources: [
            S("AgID - Italian Strategy for Artificial Intelligence 2024–2026 (PDF)", "https://www.agid.gov.it/sites/agid/files/2024-07/Italian_strategy_for_artificial_intelligence_2024-2026.pdf"),
            S("AgID - Intelligenza artificiale", "https://www.agid.gov.it/it/ambiti-intervento/intelligenza-artificiale"),
          ],
        },
      ],
      news: [
        {
          date: "2026-11-23", title: "Italy to join a French-led AI defence centre",
          summary: "Italy is one of four countries joining France's International Center for Artificial Intelligence in Defence, with founding texts still to be drafted.",
          level: "single",
          sources: icaid,
        },
        {
          date: "2026-11-09", title: "AgID issues guidelines for AI in public administration",
          summary: "The final guidelines, drafted with national agencies, set how public offices should adopt AI.",
          level: "single",
          sources: itPa,
        },
      ],
    },

    // ------------------------------------------------------------------ KENYA
    {
      id: "ke", name: "Kenya", flag: "🇰🇪", region: "East Africa", group: "Africa", geo: [36.82, -1.29], isoN: "404",
      stance: "A national AI strategy to 2030, a draft AI policy, and a first Senate AI bill sent back by committee",
      summary:
        "Kenya launched its AI Strategy 2025–2030 in March 2025, and in July 2026 the ICT ministry opened a draft AI and Emerging Technologies Policy for comment, proposing an AI council and a governance act. A Standing Cabinet Committee on AI was set up in June 2026. In mid-December the policy was still being revised after public comment and had not reached Cabinet, with work on a government AI bill planned from January 2027. In November 2026 the data protection regulator published a guidance note applying the Data Protection Act to AI, and in December the central bank barred payment providers from onboarding customers on AI decisions alone. A Senate AI Bill that would have created an AI Commissioner was rejected by the Senate ICT committee in October 2026 as too heavy-handed. A US$1 billion Microsoft and G42 data centre planned at Olkaria has stalled, with the President citing a lack of electricity.",
      glance: { firstStrategy: "2025 (Kenya AI Strategy 2025–2030)", latestStrategy: "2026 (draft AI and Emerging Technologies Policy)", newestBody: "Standing Cabinet Committee on AI", newestBodyDate: "2026-06-30" },
      stats: { population: { v: 57532493, year: 2025 }, gdpPerCapita: { v: 2363, year: 2025 }, internet: { v: 35.0, year: 2024 } },
      oxford: { rank: 68, scores: [69.0, 39.17, 70.63, 62.14, 35.48, 70.74] },
      msAdoption: { h1_2025: 7.8, h2_2025: 8.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Regulation", date: "2026-10",
          text: "The Artificial Intelligence Bill, 2026 (Senate Bills No. 4), sponsored by Senator Karen Nyamu, was published on 19 February 2026 and read a first time on 2 April 2026. It would regulate AI and create an Office of the Artificial Intelligence Commissioner. In October 2026 the Senate's ICT committee rejected it over fears that it would overregulate the sector.",
          level: "corroborated",
          sources: [...keBill, S("TechTrendsKE - Kenya's data regulator issues AI guidance, treats offshore AI prompts as data transfers (2 Dec 2026)", "https://techtrendske.co.ke/2026/12/02/kenyas-data-regulator-issues-ai-guidance/")],
          note: "TechTrendsKE says the committee recommended that the bill should not proceed until a national AI policy is in place; Techweez calls it a rejection. The Senate's own report was not found when checked on 29 Nov 2026.",
        },
        {
          topic: "Strategy & readiness", date: "2026-07",
          text: "In July 2026 the State Department for ICT and the Digital Economy opened a draft Kenya Artificial Intelligence and Other Emerging Technologies Policy for public comment until 4 August 2026. It proposes an AI and Emerging Technologies Council for strategic oversight, supported by an office, and an AI and Emerging Technologies Governance Act to be drafted within six months and enacted within twelve.",
          level: "corroborated",
          sources: [
            kePolicy[0],
            S("State Department for ICT and the Digital Economy (Kenya) - Kenya Artificial Intelligence and Other Emerging Technologies Policy, draft (July 2026) (PDF)", "https://ict.go.ke/sites/default/files/AI%20Policy%20Doc/draft-kenya-ai-and-emerging-technologies-policy-2026.pdf"),
            kePolicy[1],
          ],
        },
        {
          topic: "Strategy & readiness", date: "2025-03",
          text: "Kenya launched its Artificial Intelligence Strategy 2025–2030 in March 2025, prepared by the Ministry of Information, Communications and the Digital Economy. An implementation roadmap published by the ministry in December 2025 sets five strategic actions, starting with building advanced digital infrastructure.",
          level: "corroborated",
          sources: [
            S("Ministry of Information, Communications and the Digital Economy (Kenya) - Kenya Artificial Intelligence Strategy 2025–2030 (March 2025) (PDF)", "https://ict.go.ke/sites/default/files/2025-03/Kenya%20AI%20Strategy%202025%20-%202030.pdf"),
            S("Ministry of Information, Communications and the Digital Economy (Kenya) - Kenya National AI Strategy 2025–2030 Implementation Roadmap (PDF)", "https://ict.go.ke/sites/default/files/2025-12/Kenya%20National%20AI%20Strategy%202025-2030%20Implementation%20Roadmap.pdf"),
            kePolicy[1],
          ],
        },
        {
          topic: "Compute & infrastructure", date: "2024-05-22",
          text: "In May 2024 Microsoft and G42 announced an initial US$1 billion package for Kenya with the ICT ministry, centred on a data centre campus at Olkaria run on geothermal energy to host a new Azure cloud region, and an open-source language model in Swahili and English. Kenya's 2025 implementation roadmap still lists the pledge.",
          level: "corroborated",
          sources: [
            S("Microsoft - Microsoft and G42 announce $1 billion comprehensive digital ecosystem initiative for Kenya (22 May 2024)", "https://news.microsoft.com/2024/05/22/microsoft-and-g42-announce-1-billion-comprehensive-digital-ecosystem-initiative-for-kenya/"),
            S("Ministry of Information, Communications and the Digital Economy (Kenya) - Kenya National AI Strategy 2025–2030 Implementation Roadmap (PDF)", "https://ict.go.ke/sites/default/files/2025-12/Kenya%20National%20AI%20Strategy%202025-2030%20Implementation%20Roadmap.pdf"),
          ],
          note: "Construction had not started by May 2026, when the project was reported as stalled (see the May 2026 fact).",
        },
      ],
      news: [
        {
          date: "2026-10-16", title: "Senate committee rejects Kenya's first AI bill",
          summary: "The Senate's ICT committee rejected the bill over fears of overregulation; Kenya still has no dedicated AI law.",
          level: "corroborated",
          sources: [keBill[1], S("TechTrendsKE - Kenya's data regulator issues AI guidance, treats offshore AI prompts as data transfers (2 Dec 2026)", "https://techtrendske.co.ke/2026/12/02/kenyas-data-regulator-issues-ai-guidance/")],
          note: "TechTrendsKE describes the outcome as a recommendation that the bill should not proceed until a national AI policy is in place.",
        },
        {
          date: "2026-07-28", title: "Draft AI policy opens for public comment",
          summary: "The draft proposes a central AI council, a safety institute and an AI governance act.",
          level: "corroborated",
          sources: kePolicy,
        },
      ],
    },
  );

  Object.assign(A.model.codes, {
    ir: { posture: ["adopt", "In June 2024 the Supreme Council", "Iran unveiled a prototype of its"], route: ["own", "On 26 October 2025 Iran's parliament"], compute: ["own", "Iran unveiled a prototype of its"], bloc: ["cn", "At the Shanghai Cooperation Organisation"] }, // Iran
    tr: { posture: ["adopt", "Türkiye's National Artificial Intelligence", "The strategy's action plan was updated"], route: ["none"], compute: ["shared", "Türkiye is one of four countries"], bloc: ["none"] }, // Türkiye
    de: { posture: ["regulate", "Germany's law implementing the EU AI Act"], route: ["eu", "#eu"], compute: ["shared", "Germany hosts two EuroHPC AI Factories"], bloc: ["eu", "#eu"] }, // Germany
    th: { posture: ["adopt", "Thailand's Cabinet approved the National", "The national supercomputer LANTA"], route: ["own", "Thailand is consolidating two draft"], compute: ["own", "The national supercomputer LANTA"], bloc: ["none"] }, // Thailand
    tz: { posture: ["align", "The ministry published a draft Tanzania"], route: ["regional", "#au"], compute: ["own", "Speaking at the World AI Conference"], bloc: ["none"] }, // Tanzania
    za: { posture: ["adopt", "The Department of Communications and", "On 26 April 2026 Communications"], route: ["regional", "#au"], compute: ["none"], bloc: ["none"] }, // South Africa
    it: { posture: ["regulate", "Law No. 132 of 23 September 2025"], route: ["eu", "#eu", "Law No. 132 of 23 September 2025"], compute: ["shared", "The IT4LIA AI Factory, hosted by"], bloc: ["eu", "#eu"] }, // Italy
    ke: { posture: ["adopt", "Kenya launched its Artificial Intelligence", "In July 2026 the State Department"], route: ["own", "The Artificial Intelligence Bill, 2026", "In July 2026 the State Department"], compute: ["foreign", "In May 2024 Microsoft and G42"], bloc: ["none"] }, // Kenya
  });

  const EU_AI_ACT = { t: "EU AI Act (Regulation (EU) 2024/1689)", kind: "Law", year: "2024", by: "European Parliament and Council of the EU", u: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj", keyU: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai", note: "Applies directly in every EU member state. The link is the official text in the EU's Official Journal (EUR-Lex).", from: { t: "European Commission: AI Act", u: "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai" } };

  Object.assign(A.docs, {
    tr: [
      { t: "Ulusal Yapay Zekâ Stratejisi 2021–2025 (National AI Strategy)", kind: "Strategy", year: "2021", by: "Digital Transformation Office and Ministry of Industry and Technology", u: "https://cbddo.gov.tr/SharedFolderServer/Genel/File/TR-UlusalYZStratejisi2021-2025.pdf", note: "In Turkish. The office's site refused connections from outside Türkiye when checked; the file was opened through an Internet Archive copy.", from: { t: "Digital Transformation Office: National AI Strategy", u: "https://cbddo.gov.tr/uyzs" } },
      { t: "Ulusal Yapay Zekâ Stratejisi 2024–2025 Eylem Planı (Action Plan)", kind: "Strategy", year: "2024", by: "Digital Transformation Office", u: "https://cbddo.gov.tr/SharedFolderServer/Genel/File/UlusalYapayZekaStratejisi2024-2025EylemPlani.pdf", note: "In Turkish. Checked through an Internet Archive copy, as above.", from: { t: "Digital Transformation Office: National AI Strategy", u: "https://cbddo.gov.tr/uyzs" } },
    ],
    de: [
      { t: "Artificial Intelligence Strategy of the German Federal Government: 2020 Update", kind: "Strategy", year: "2020", by: "Federal Government of Germany", u: "https://www.ki-strategie-deutschland.de/?file=files/downloads/Fortschreibung_KI-Strategie_engl.pdf&cid=955", from: { t: "KI-Strategie Deutschland", u: "https://www.ki-strategie-deutschland.de/" } },
      EU_AI_ACT,
    ],
    th: [
      { t: "National AI Strategy and Action Plan for Thailand's Development 2022–2027", kind: "Strategy", year: "2022", by: "Ministry of Higher Education, Science, Research and Innovation and Ministry of Digital Economy and Society", u: "https://www.ai.in.th/wp-content/uploads/2022/12/20220726-AI.pdf", note: "In Thai. The version approved by the Cabinet on 26 July 2022.", from: { t: "AI Thailand: About the national AI plan", u: "https://www.ai.in.th/about-ai-thailand/" } },
      { t: "Thailand National AI Strategy and Action Plan (2022–2027): summary in English", kind: "Strategy", year: "2022", by: "AI Thailand (NSTDA)", u: "https://www.ai.in.th/wp-content/uploads/2022/12/2022-NAIS-Presentation-eng.pdf", note: "A summary presentation, not the full plan.", from: { t: "AI Thailand: About the national AI plan", u: "https://www.ai.in.th/about-ai-thailand/" } },
    ],
    tz: [
      { t: "The Tanzania National Artificial Intelligence Strategy Framework (draft)", kind: "Strategy", year: "2025", by: "Ministry of Communication and Information Technology", u: "https://www.mawasiliano.go.tz/uploads/documents/sw-1753973562-Final%20Tanzania%20NAI%20Strategic%20Framework%20rev2%20wTC%20-%20AN%20Commented%20-%2031%20July%202025%20(4).pdf", note: "Draft version 0.6, July 2025.", from: { t: "Ministry of Communication and IT: strategies", u: "https://www.mawasiliano.go.tz/document-groups/strategies" } },
    ],
    it: [
      { t: "Italian Strategy for Artificial Intelligence 2024–2026", kind: "Strategy", year: "2024", by: "AgID and Department for Digital Transformation", u: "https://www.agid.gov.it/sites/agid/files/2024-07/Italian_strategy_for_artificial_intelligence_2024-2026.pdf", from: { t: "AgID: Intelligenza artificiale", u: "https://www.agid.gov.it/it/ambiti-intervento/intelligenza-artificiale" } },
      { t: "Legge 23 settembre 2025, n. 132 (national AI law)", kind: "Law", year: "2025", by: "Italian Parliament", u: "https://www.gazzettaufficiale.it/eli/gu/2025/09/25/223/sg/pdf", note: "In Italian. The file is the whole Gazzetta Ufficiale issue no. 223 of 25 September 2025, in which the law is published.", from: { t: "Gazzetta Ufficiale: Legge 132/2025", u: "https://www.gazzettaufficiale.it/eli/id/2025/09/25/25G00143/sg" } },
    ],
    ke: [
      { t: "Kenya Artificial Intelligence Strategy 2025–2030", kind: "Strategy", year: "2025", by: "Ministry of Information, Communications and the Digital Economy", u: "https://ict.go.ke/sites/default/files/2025-03/Kenya%20AI%20Strategy%202025%20-%202030.pdf", from: { t: "Ministry of ICT and the Digital Economy", u: "https://ict.go.ke/" } },
      { t: "Kenya AI and Other Emerging Technologies Policy (draft)", kind: "Policy", year: "2026", by: "State Department for ICT and the Digital Economy", u: "https://ict.go.ke/sites/default/files/AI%20Policy%20Doc/draft-kenya-ai-and-emerging-technologies-policy-2026.pdf", note: "Draft for public comment, July 2026.", from: { t: "Public participation: Draft Kenya AI Policy", u: "https://ict.go.ke/sites/default/files/AI%20Policy%20Doc/index.html" } },
    ],
  });

  Object.assign(A.images, {
    "https://www.tasnimnews.ir/en/news/2026/09/01/3686033/iran-signs-key-agreements-at-sco-summit": "https://newsmedia.tasnimmedia.com/Tasnim/Uploaded/Image/1405/06/10/1405061014273360638059434.jpg",
    "https://aa.com.tr/en/world/factbox-what-sco-leaders-signed-at-bishkek-summit/4044957": "https://web-cdnprod.aa.com.tr/uploads/Contents/2026/09/02/thumbs_b_c_82e02f281773458ea1d7471abec66a9f.jpg",
    "https://en.imna.ir/news/918397/": "https://media.imna.ir/d/2025/10/26/4/2291737.jpg?ts=1761485084000",
    "https://www.eghtesadonline.com/en/news/2002103/iran-to-launch-national-artificial-intelligence-organization": "https://www.eghtesadonline.com/media/8ca46384ZTp3ZWJwfGY6L2ZpbGVzL2VuL25ld3MvMjAyNS8xMC8yNi84MDA4MzczXzQwOC5qcGd8ZnVpOjQwNzUzfGw6ZW58djox.webp",
    "https://qazinform.com/news/iran-approves-creation-of-national-ai-organisation-7e44c8": "https://img.inform.kz/kazinform-photobank/media/2025-08-12/143369ec-db68-463d-955b-4443e557a0cd.jpeg",
    "https://www.trthaber.com/haber/bilim-teknoloji/turkiyede-yapay-zeka-cevre-dostu-olarak-gelistirilecek-963533.html": "https://trthaberstatic.cdn.wp.trt.com.tr/resimler/2464000/yapay-zeka-2464206.jpg",
    "https://www.aa.com.tr/en/europe/germany-italy-poland-sweden-join-france-to-set-up-international-ai-defense-center/4134769": "https://web-cdnprod.aa.com.tr/uploads/Contents/2026/11/23/thumbs_b_c_6aba2aaa0d73ef5a58871f3cfa137408.jpg",
    "https://www.bundestag.de/dokumente/textarchiv/2026/kw24-de-ki-1183820": "https://www.bundestag.de/resource/image/1183864/3x2/475/316/ea449cda6cbc5a3b3e1ec13166ff674f/0D692FDD88CCA90B47FAA075BDE1EEC7/kw24_de_ki_bild.jpg",
    "https://www.ai.in.th/en/from-ai-impact-to-roadmap/": "https://www.ai.in.th/wp-content/uploads/2026/06/From-AI-Impact-to-Roadmap-Web-Cover.jpg",
    "https://www.sanews.gov.za/south-africa/minister-announces-withdrawal-draft-ai-policy": "https://www.sanews.gov.za/sites/default/files/images/news_story_template/202604/sollymalatsi2.png",
    "https://www.dailymaverick.co.za/article/2026-04-27-malatsi-withdraws-draft-ai-policy-after-hallucination-revelations/": "https://cdn.dailymaverick.co.za/i/m4T2-sNiRsD49jaDykn-14ENNoM=/800x0/smart/filters:strip_exif()/file/dailymaverick/wp-content/uploads/2025/10/IMG1.jpg",
    "https://www.timeslive.co.za/news/south-africa/2026-05-01-two-officials-suspended-over-ai-generated-draft-ai-policy/": "https://www.timeslive.co.za/resizer/v2/HNKBUKEGSRMF7ESWCLP57JAEEU.png?smart=true&auth=2aca1b6c3c7a42e317d85377ae6a8aab64b3d2c25a072013ce6b6ae2bd07ca71&width=1200&height=630",
    "https://www.sanews.gov.za/south-africa/cabinet-approves-withdrawal-ai-policy": "https://www.sanews.gov.za/sites/default/files/images/news_story_template/202606/billgovsnipped.jpg",
    "https://www.sanews.gov.za/south-africa/draft-ai-policy-approved-publication-public-comment": "https://www.sanews.gov.za/sites/default/files/images/news_story_template/202604/tech1.jpg",
    "https://techcentral.co.za/cabinet-approves-draft-ai-policy-for-public-comment/279807/": "https://techcentral.co.za/wp-content/uploads/2025/07/ai-south-africa-dell-technologies-1500-800.jpg",
    "https://techweez.com/2026/10/16/kenya-ai-bill-2026-rejected/": "https://techweez.com/wp-content/uploads/2026/10/Senate-Committee.webp",
    "https://techweez.com/2026/07/28/kenya-ai-policy-2026-public-consultation/": "https://techweez.com/wp-content/uploads/2026/07/AI-Policy.webp",
  });
})();
