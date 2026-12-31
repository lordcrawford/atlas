// Archipelago: news sweep and audit, 31 Dec 2026, africa-es. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Kenya: central bank directive, Olkaria data centre stalled, US-backed study
  const keCbk = [
    S("CIO Africa - CBK tightens AI rules for payment providers over identity fraud (22 Dec 2026)", "https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud/"),
    S("TechAfrica News - Kenya's central bank puts limits on AI-only customer and merchant onboarding (21 Dec 2026)", "https://techafricanews.com/2026/12/21/kenyas-central-bank-puts-limits-on-ai-only-customer-and-merchant-onboarding/"),
  ];
  const keOlkaria = [
    S("Semafor - Energy shortfall 'problem' scuppers Kenya's $1B Microsoft data center (6 May 2026)", "https://semafor.com/article/05/06/2026/energy-shortfall-problem-scuppers-kenyas-1b-microsoft-data-center"),
    S("Citizen Digital - Kenya's Ksh.129B Microsoft data centre project still on, Ambassador Thigo clarifies (9 May 2026)", "https://www.citizen.digital/article/kenyas-ksh129b-microsoft-data-centre-project-still-on-ambassador-thigo-clarifies-n382386"),
  ];
  addNews("ke",
    {
      date: "2026-12-21", title: "Central bank limits AI-only onboarding by payment providers",
      summary: "The Central Bank of Kenya told licensed payment providers not to accept or keep customers and merchants on AI decisions alone. They must add human oversight, have AI systems independently validated and use checks that can detect deepfakes.",
      level: "corroborated", sources: keCbk,
      note: "Dated by the first report; the directive's own date was not given. The central bank's site was behind a bot check, so the directive itself was not read.",
    },
    {
      date: "2026-05-06", title: "Olkaria data centre stalls over electricity",
      summary: "President William Ruto said Kenya would need to shut off power for half the country to run the US$1 billion data centre planned by Microsoft and G42. The government's tech envoy said the project had not been halted.",
      level: "corroborated", sources: keOlkaria,
    }
  );
  addFacts("ke",
    {
      topic: "Regulation", date: "2026-12-21",
      text: "In December 2026 the Central Bank of Kenya issued a directive under the National Payment System Act on the use of AI by licensed payment service providers. They may not set up or keep a customer or merchant relationship solely on an AI-generated decision, and need human oversight for complex, high-risk, rejected or disputed cases. AI systems must be independently validated before use and tested periodically, remote biometric checks must be able to detect deepfakes, and material incidents must be reported to the bank within 24 hours.",
      level: "corroborated", sources: keCbk,
      note: "Dated by the first report; neither article gives the directive's issue or in-force date. The directive itself was not read. Both articles also mention a separate draft guidance note on AI in banking, not reported as final by 31 Dec 2026.",
    },
    {
      topic: "Compute & infrastructure", date: "2026-12-14",
      text: "On 14 December 2026 the US Trade and Development Agency approved funding for a feasibility study for a data centre campus in Kenya designed for AI and cloud services with trusted networking equipment. The approval covers the study only, not construction.",
      level: "single",
      sources: [S("TechTrendsKE - Kenya's technology ambitions meet growing US investment interest in AI, data centres and critical minerals (30 Dec 2026)", "https://techtrendske.co.ke/2026/12/30/kenya-us-technology-partnership/")],
      note: "The amount, site and developer were not given, and the agency's own announcement was not found.",
    },
    {
      topic: "Compute & infrastructure", date: "2026-05-06",
      text: "The US$1 billion data centre that Microsoft and G42 planned at Olkaria had stalled by May 2026. President William Ruto said running it would mean shutting off power for half the country, whose installed capacity is about 3,000 megawatts, and Semafor reported that the National Treasury had not approved the project's funding. Special Tech Envoy Philip Thigo said the project had not been halted. In December 2026 ICT Cabinet Secretary William Kabogo said discussions were continuing.",
      level: "corroborated",
      sources: [...keOlkaria, S("TechTrendsKE - Kenya's technology ambitions meet growing US investment interest in AI, data centres and critical minerals (30 Dec 2026)", "https://techtrendske.co.ke/2026/12/30/kenya-us-technology-partnership/")],
      note: "Outlets differ on whether the President's remarks amount to a suspension. The December statement by the Cabinet Secretary is from TechTrendsKE alone.",
    }
  );

  // ---- South Africa: financial regulators' AI discussion paper
  const zaFin = [
    S("South African Reserve Bank - Financial sector authorities consult on governance and regulatory considerations for AI in the sector (1 Dec 2026)", "https://www.resbank.co.za/en/home/publications/publication-detail-pages/media-releases/2026/ai-discussion-paper-release"),
    S("FSCA, Prudential Authority and South African Reserve Bank - Governance and regulatory considerations for artificial intelligence in the South African financial sector (Dec 2026, PDF)", "https://www.resbank.co.za/content/dam/sarb/publications/prudential-authority/pa-public-awareness/financial-sector-awareness/2026/discussion-paper-ai-sa-finance.pdf"),
    S("TimesLIVE - Reserve Bank flags AI risks in SA's financial sector (7 Dec 2026)", "https://www.timeslive.co.za/news/2026-12-07-reserve-bank-flags-ai-risks-in-sas-financial-sector/"),
  ];
  addNews("za", {
    date: "2026-12-01", title: "Financial regulators open AI paper for comment",
    summary: "The Financial Sector Conduct Authority, the Prudential Authority and the Reserve Bank published a joint discussion paper on governing AI in finance. Comments are open until 26 February 2027; the paper sets no new requirements.",
    level: "corroborated", sources: zaFin,
  });
  addFacts("za", {
    topic: "Regulation", date: "2026-12-01",
    text: "On 1 December 2026 the Financial Sector Conduct Authority, the Prudential Authority and the South African Reserve Bank published a joint discussion paper on governing and regulating AI in the financial sector, open for comment until 26 February 2027. It asks for views on a three-tier risk classification, accountability, data governance, model risk (including large language models and AI agents) and reliance on outside providers. It does not set requirements. It builds on the regulators' November 2025 survey, which found that only 30% of institutions using AI had board-level oversight of it.",
    level: "corroborated", sources: zaFin,
    note: "The three authorities' documents count as one source.",
  });

  // ---- Tanzania: WAICO signature, education guidelines
  addFacts("tz",
    {
      topic: "International", date: "2026-07-31",
      text: "On 31 July 2026 Tanzania's ambassador to China, Suleiman Haji Suleiman, signed the agreement establishing the World Artificial Intelligence Cooperation Organization (WAICO) for the government. Communication and IT Minister Beng'i Mazana Issa travelled to Shanghai for the WAICO council meeting of 17–20 December 2026.",
      level: "corroborated",
      sources: [
        S("Ministry of Foreign Affairs (China) - Assistant Foreign Minister Liu Bin has a group meeting with foreign representatives signing the WAICO agreement (31 Jul 2026)", "https://www.mfa.gov.cn/eng/xw/wjbxw/202608/t20260804_11998300.html"),
        S("Ministry of Communication and Information Technology (Tanzania) - Waziri Beng'i ashiriki mkutano wa kimataifa wa Akili Unde China (21 Dec 2026)", "https://www.mawasiliano.go.tz/news/waziri-beng-i-ashiriki-mkutano-wa-kimataifa-wa-akili-unde-china"),
      ],
      note: "Tanzania's ministry calls the country one of the 29 founding members. The published list of the 29 states that signed on 16 July does not include it; China's foreign ministry records its signature on 31 July.",
    },
    {
      topic: "Skills & education", date: "2025-01",
      text: "Tanzania's Ministry of Education has National Guidelines for Artificial Intelligence in Education, part of the National Digital Education Strategy 2024/25–2029/30. They ask every institution, from primary school to university, to draw up its own framework for using AI. The University of Dar es Salaam has since issued AI guidelines of its own that cite them.",
      level: "corroborated",
      sources: [
        S("University of Dar es Salaam - UDSM AI Guidelines (2026, PDF)", "https://www.udsm.ac.tz/sites/default/files/2026-06/UDSM%20AI%20Guidelines.pdf"),
        S("The Citizen - Revealed: The AI dilemma in Tanzanian classrooms (23 May 2025)", "https://thecitizen.co.tz/tanzania/news/national/revealed-the-ai-dilemma-in-tanzanian-classrooms-5054134"),
      ],
      note: "The university's text dates the national guidelines to January 2025, though its reference list says 2024. The guidelines themselves were not found on the ministry's site.",
    }
  );

  // ---- Uganda: ministry still without a policy or strategy; talks with Egypt
  const ugPs = [S("Ministry of ICT and National Guidance (Uganda) - Prof. Akandwanaho challenges Ministry of ICT staff to spearhead AI revolution (18 Dec 2026)", "https://ict.go.ug/media/news/prof-akandwanaho-challenges-ministry-of-ict-staff-to-spearhead-ai-revolution")];
  addNews("ug", {
    date: "2026-12-18", title: "New ICT ministry head says AI policy is urgent",
    summary: "Stephen Mugisha Akandwanaho, who is also the President's special assistant on AI, took over as the ICT ministry's Permanent Secretary on 11 December. The ministry said Uganda urgently needs to formulate an AI policy and strategy.",
    level: "single", sources: ugPs,
  });
  addFacts("ug",
    {
      topic: "Strategy & readiness", date: "2026-12-18",
      text: "In December 2026 the ICT ministry reported that Uganda still urgently needed to formulate an AI policy and strategy. Its new Permanent Secretary, Stephen Mugisha Akandwanaho, took office on 11 December and is also the President's special assistant on AI. Akandwanaho said AI systems should speak Uganda's local languages.",
      level: "single", sources: ugPs,
      note: "No adoption of the National AI and Emerging Technologies Strategy was found when checked on 31 Dec 2026.",
    },
    {
      topic: "International", date: "2026-10-29",
      text: "On 29 October 2026 State Minister for ICT Joyce Ssebugwawo met Egypt's communications minister, Raafat Hendy, in Cairo to discuss AI, digital transformation and skills. The two sides are working on a cooperation roadmap before any memorandum of understanding.",
      level: "single",
      sources: [S("FurtherAfrica - Uganda AI strategy draws on Egypt's playbook (2 Nov 2026)", "https://furtherafrica.com/2026/11/02/uganda-ai-strategy-draws-on-egypts-playbook/")],
      note: "Talks only; nothing was signed.",
    }
  );

  // ---- Ethiopia: data governance bill; first WAICO council
  addFacts("et",
    {
      topic: "International", date: "2026-12-19",
      text: "Ethiopia took part in the first council meeting of the World Artificial Intelligence Cooperation Organization (WAICO) in Shanghai on 19 December 2026, represented by Shambel Yilma of the Ethiopian Artificial Intelligence Institute. The institute said Ethiopia presented its National AI Policy, the Digital Ethiopia 2030 strategy and the Medemer AI University.",
      level: "single",
      sources: [S("Ethiopian Artificial Intelligence Institute - Ethiopia participates in the first council meeting of the World AI Cooperation Organization (22 Dec 2026)", "https://aii.et/news/e379f094-ea47-4dc4-a8b7-0fdf8a7b3278")],
    },
    {
      topic: "Regulation", date: "2026-09-28",
      text: "In September 2026 the Council of Ministers sent a draft National Data Governance Proclamation to the House of Peoples' Representatives. It is meant to secure data sovereignty, make government systems work together and develop AI research.",
      level: "single",
      sources: [S("Ethiopian News Agency (via allAfrica) - Éthiopie: le Conseil des ministres transmet à la HPR des projets de loi essentiels portant sur la gouvernance, les données, l'énergie et la défense (28 Sep 2026)", "https://fr.allafrica.com/stories/202609280333.html")],
      note: "A bill on data, not an AI law. Dated by the report. No parliamentary vote was found when checked on 31 Dec 2026.",
    }
  );

  // ---- Zimbabwe: what the AI Charter provides
  const zwCharter = [S("The Zambian Observer - Zimbabwe approves National AI Charter (5 Dec 2026)", "https://zambianobserver.com/?p=763497")];
  addNews("zw", {
    date: "2026-12-02", title: "Ministries told to appoint AI liaison officers",
    summary: "ICT Minister Tatenda Mavetera said every ministry must appoint an AI liaison officer and draw up a plan under the new National AI Charter. The Charter also provides for an independent AI ombudsman.",
    level: "single", sources: zwCharter,
    note: "The Herald and ZBC also covered the event, but their pages refused automated reading.",
  });
  addFacts("zw", {
    topic: "Institutions", date: "2026-12-02",
    text: "Speaking at Zimbabwe AI and Innovation Week in Harare on 2 December 2026, ICT Minister Tatenda Mavetera set out how the National AI Charter is to work. It provides for a National Digital Regulatory Committee, an AI Strategy Implementation Office and an independent AI Ombudsman, and requires an algorithmic impact assessment before high-risk AI is used. Every ministry must appoint an AI liaison officer and draw up a plan; the officers are to meet in the first quarter of 2027.",
    level: "single", sources: zwCharter,
    note: "The Charter's text was not found, and no evidence was found that the bodies exist yet. Checked 31 Dec 2026.",
  });

  // ---- Zambia: successor strategy
  addFacts("zm",
    {
      topic: "Strategy & readiness", date: "2026-07-17",
      text: "In July 2026 Kusobile Kamwambi, head of the Presidential Delivery Unit, said a new National AI Strategy was nearing completion, and a technology ministry official referred to a forthcoming strategy and a Startup Bill. The current strategy covers 2024 to 2026.",
      level: "single",
      sources: [S("TechAfrica News - Zambia eyes AI leadership following global robotics challenge milestone (17 Jul 2026)", "https://techafricanews.com/2026/07/17/zambia-eyes-ai-leadership-following-global-robotics-challenge-milestone/")],
      note: "No new strategy was found published when checked on 31 Dec 2026.",
    },
    {
      topic: "International", date: "2026-07-14",
      text: "In July 2026 Zambia's technology ministry, the regional bloc COMESA and the World Bank held a workshop on AI in Lusaka under COMESA's regional digital programme. Its results are to feed into a COMESA regional AI strategy.",
      level: "single",
      sources: [S("TechAfrica News - Zambia and COMESA launch AI initiative to advance regional digital transformation (14 Jul 2026)", "https://techafricanews.com/2026/07/14/zambia-and-comesa-launch-ai-initiative-to-advance-regional-digital-transformation/")],
      note: "Dated by the report.",
    }
  );

  // ---- South Sudan (thin record)
  const ssMedia = [S("Sudans Post - Media Authority gives green light for AI adoption in newsrooms (2 Jun 2026)", "https://www.sudanspost.com/media-authority-gives-green-light-for-ai-adoption-in-newsrooms/")];
  addNews("ss", {
    date: "2026-06-02", title: "Media Authority says newsrooms may use AI",
    summary: "A director general of the South Sudan Media Authority told journalists in Juba that AI is not forbidden in the media. Journalists should check AI output and make clear, where needed, what a machine helped to produce.",
    level: "single", sources: ssMedia,
  });
  addFacts("ss",
    {
      topic: "Society & ethics", date: "2026-06-02",
      text: "On 2 June 2026 Sapana Abuyi, Director General for Information and Media Compliance at the South Sudan Media Authority, said media houses may use AI if they do so responsibly. Abuyi asked journalists to verify AI-generated information before publishing it and to distinguish human-made from machine-assisted content where necessary.",
      level: "single", sources: ssMedia,
      note: "Advice given at a media event; no written rules were reported.",
    },
    {
      topic: "Compute & infrastructure", date: "2026-04-30",
      text: "At the Connected Africa Summit in Nairobi in April 2026, ICT Minister Ateny Wek Ateny said South Sudan's national data centre was half built, about 2,700 km of fibre was being laid and an ICT Authority was being set up. Ateny said a data protection act was in progress and that the Cybercrime and Computer Misuse Act 2025 had received the President's assent in 2026.",
      level: "single",
      sources: [S("Eye Radio - Ateny outlines S. Sudan's digital transformation plans at Nairobi summit (30 Apr 2026)", "https://www.eyeradio.org/ateny-outlines-s-sudans-digital-transformation-plans-at-nairobi-summit/")],
      note: "The report does not link these projects to AI.",
    }
  );

  // ---- Burundi (thin record): what the strategy contains
  addFacts("bi", {
    topic: "Strategy & readiness", date: "2026-04-22",
    text: "Burundi's National AI Strategy sets out work on governance, ethics and inclusion, infrastructure and data, skills, and support for innovation. It plans a National AI Commission and a Strategic Intelligence Centre, an ethical charter, modernised data centres and a sovereign cloud, training for more than 1,000 public officials, and about 15 pilot projects, mainly in health and agriculture.",
    level: "corroborated",
    sources: [
      S("We Are Tech Africa - Burundi rolls out six-pillar AI strategy to accelerate digital economy (23 Apr 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/burundi-rolls-out-six-pillar-ai-strategy-to-accelerate-digital-economy"),
      S("Digital Business Africa - Burundi : la Stratégie nationale de l'intelligence artificielle validée (22 Apr 2026)", "https://www.digitalbusiness.africa/burundi-la-strategie-nationale-de-lintelligence-artificielle-validee-axes-et-objectifs/"),
      S("We Are Tech Africa - Burundi takes AI ambitions to Seoul as it seeks infrastructure investment (Sep 2026)", "https://www.wearetech.africa/en/fils-uk/news/tech/burundi-takes-ai-ambitions-to-seoul-as-it-seeks-infrastructure-investment"),
    ],
    note: "The commission and centre are from Digital Business Africa alone; the training and pilot figures are from We Are Tech Africa alone. The strategy's text was not found, and no decree creating the commission was found by 31 Dec 2026.",
  });

  // ---- Djibouti (thin record): Digital Code
  addFacts("dj", {
    topic: "Regulation", date: "2025-06-30",
    text: "On 30 June 2025 the National Assembly adopted Djibouti's first Digital Code, with eight books and nearly 800 articles covering personal data protection, cybersecurity, e-commerce and digital services. UNESCO's readiness assessment, presented in September 2026, found that the country has no law dedicated to AI.",
    level: "corroborated",
    sources: [
      S("OSIRIS (press article) - Djibouti se dote d'un Code du numérique pour structurer son écosystème digital (Jul 2025)", "https://www.osiris.sn/djibouti-se-dote-d-un-code-du-numerique-pour-structurer-son-ecosysteme-digital.html"),
      S("We Are Tech Africa - Djibouti se dote d'une stratégie d'IA sur fond de préparation encore limitée (4 Sep 2026)", "https://www.wearetech.africa/fr/fils/actualites/tech/djibouti-se-dote-d-une-strategie-d-ia-sur-fond-de-preparation-encore-limitee"),
    ],
    note: "The second source confirms the Code and its data protection rules, not the date or the number of articles. The Code's text was not read, and neither report says that it contains rules on AI.",
  });

  // ---- Eswatini
  addFacts("sz", {
    topic: "Economy", date: "2026-06-11",
    text: "At the International Labour Organization's conference in Geneva in June 2026, Labour Minister Phila Buthelezi said Eswatini needs technical help to assess its readiness for AI and to draft a National AI and Decent Work Strategy.",
    level: "single",
    sources: [S("Swazi Daily News - 'AI must serve people, protect workers' – Labour Minister (11 Jun 2026)", "https://swazidailynews.com/?p=8044")],
    note: "A request for help; no such strategy was found when checked on 31 Dec 2026.",
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL.
  Object.assign(A.images, {
    "https://cioafrica.co/cbk-tightens-ai-rules-for-payment-providers-over-identity-fraud/": "https://cioafrica.co/wp-content/uploads/2026/12/CBK.jpeg",
    "https://semafor.com/article/05/06/2026/energy-shortfall-problem-scuppers-kenyas-1b-microsoft-data-center": "https://img.semafor.com/61ec1494bbd1db2d63f9e24ffe04fe70a48b6dfb-2048x1365.jpg?rect=0,146,2048,1075&w=1200&h=630&q=75&auto=format",
    "https://www.timeslive.co.za/news/2026-12-07-reserve-bank-flags-ai-risks-in-sas-financial-sector/": "https://www.timeslive.co.za/resizer/v2/YCTUZXQ32ZE7PG3IKHYL2KXGSI.JPG?smart=true&auth=cafcc6d2e1a1958b12bea1ac8992987ecfb5e99891f20c430ffff698b861d16a&width=1200&height=630",
    "https://www.sudanspost.com/media-authority-gives-green-light-for-ai-adoption-in-newsrooms/": "https://www.sudanspost.com/wp-content/uploads/2026/06/Media_Authority_Sudans_Post.png",
    "https://www.plataformamedia.com/2026/05/05/comissao-passa-a-aconselhar-governo-no-uso-de-ia-em-mocambique/": "https://cdn.plataformamedia.com/2026/02/AFP__20250625__63RG4PM__v2__MidRes__MozambiquePoliticsIndependenceAnniversary.webp",
  });
})();
