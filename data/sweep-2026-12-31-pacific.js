// Archipelago: news sweep and audit, 31 Dec 2026, pacific. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Australia
  const OAIC = S("Office of the Australian Information Commissioner - New AI transparency rule gives Australians greater control over their data (10 Dec 2026, archived copy)", "https://web.archive.org/web/2026/https://www.oaic.gov.au/news/media-centre/new-ai-transparency-rule-gives-australians-greater-control-over-their-data");
  const POLA = S("Federal Register of Legislation - Privacy and Other Legislation Amendment Act 2024, Part 15", "https://www.legislation.gov.au/C2024A00128/asmade/text");
  addNews("au", {
    date: "2026-12-10",
    title: "Privacy policies must now disclose automated decisions",
    summary: "From 10 December, organisations and Commonwealth agencies covered by the Privacy Act must say in their privacy policies how they use automated decision-making, including AI tools, where it significantly affects people.",
    level: "single",
    note: "The regulator's release and the act are both official sources and count as one.",
    sources: [OAIC, POLA],
  });
  addFacts("au",
    {
      topic: "Regulation", date: "2026-12-10",
      text: "Since 10 December 2026 organisations and Commonwealth agencies covered by the Privacy Act must explain in their privacy policies how they use computer programs, including AI tools, to make or substantially support decisions that significantly affect people. The policy must state the kinds of personal information used and the kinds of decisions made. The duty was added by the Privacy and Other Legislation Amendment Act 2024.",
      level: "single",
      note: "The regulator's release and the act are both official sources and count as one. The regulator published guidance on the duty in September 2026.",
      sources: [OAIC, POLA],
    },
    {
      topic: "International", date: "2026-04-01",
      text: "The government and the AI company Anthropic signed a memorandum of understanding in Canberra on 1 April 2026. Anthropic agreed to share findings on model capabilities and risks with the Australian AI Safety Institute, to take part in joint safety and security evaluations, and to follow government expectations on data centres.",
      level: "corroborated",
      note: "The memorandum is not legally binding, according to an academic quoted by AAP. The day is taken from AAP's report of a Wednesday signing and its photo date. The minister's release could not be opened.",
      sources: [
        S("AAP - AI giant Anthropic signs safety pact with Australia (1 Apr 2026)", "https://aapnews.aap.com.au/news/ai-giant-anthropic-signs-safety-pact-with-australia"),
        S("GovTech Review - Federal Government and Anthropic sign MOU for AI safety research (8 Apr 2026)", "https://www.govtechreview.com.au/content/gov-cloud/news/federal-government-and-anthropic-sign-mou-for-ai-safety-research-740853558"),
      ],
    }
  );

  // ---- New Zealand
  addFacts("nz",
    {
      topic: "Regulation", date: "2026-05-20",
      text: "A member's bill to criminalise sexually explicit deepfakes made without consent passed its first reading on 20 May 2026 with support from every party. The Deepfake Digital Harm and Exploitation Bill, put forward by ACT MP Laura McClure, would widen the definition of an intimate visual recording in the Crimes Act and the Harmful Digital Communications Act to cover created, synthesised or altered images.",
      level: "corroborated",
      note: "Submissions to the Social Services and Community Committee closed on 19 June 2026. The bill's status since then, including after the November election, was not established.",
      sources: [
        S("Otago Daily Times (RNZ) - Deepfake bill gets unanimous support (20 May 2026)", "https://www.odt.co.nz/news/national/deepfake-bill-pases-first-hurdle-rnz"),
        S("1News - 'Yes, this kind of crime is sexual': Deepfake porn victim speaks out (28 May 2026)", "https://1news.co.nz/2026/05/28/yes-this-kind-of-crime-is-sexual-deepfake-porn-victim-speaks-out"),
      ],
    },
    {
      topic: "Public sector", date: "2026-05-27",
      text: "The Ministry for Regulation published guidance in May 2026 to help regulators use AI. It advises starting with small, low-risk uses, keeping people accountable for decisions, and taking care in dealings with AI vendors, and it covers Te Tiriti o Waitangi in regulatory practice.",
      level: "single",
      sources: [
        S("Ministry for Regulation - Helping regulators use AI with confidence (27 May 2026)", "https://www.regulation.govt.nz/news/helping-regulators-use-ai-with-confidence/"),
        S("Ministry for Regulation - Responsible AI in Action: guidance (May 2026, PDF)", "https://www.regulation.govt.nz/assets/Resource-Documents/Responsible-AI-in-action-Guidance.pdf"),
      ],
    },
    {
      topic: "Regulation", date: "2025-11-03",
      text: "The Privacy Commissioner's Biometric Processing Privacy Code 2025 took effect on 3 November 2025, and organisations already using biometrics had until 3 August 2026 to comply. It sets rules for automated systems that recognise or classify people from their faces, voices or other features, and limits their use to predict emotions or infer traits such as ethnicity or sex.",
      level: "corroborated",
      sources: [
        S("Office of the Privacy Commissioner - Biometric Processing Privacy Code", "https://www.privacy.org.nz/privacy-principles/codes-of-practice/biometric-processing-privacy-code/"),
        S("RNZ - Stronger rules planned for use of biometric data (6 Aug 2025)", "https://www.rnz.co.nz/news/political/569163/stronger-rules-planned-for-use-of-biometric-data"),
      ],
    }
  );

  // ---- Fiji
  addFacts("fj", {
    topic: "Strategy & readiness", date: "2025-04",
    text: "Fiji's National Digital Strategy 2025–2030 plans a National AI Framework by 2027, to cover data privacy, accountability and governance in government and private services. It also plans legal provisions for emerging technologies such as AI, and an AI chatbot for government services.",
    level: "single",
    sources: [S("Government of Fiji - National Digital Strategy 2025–2030 (PDF, hosted by Telecommunications Authority of Fiji)", "https://taf.org.fj/wp-content/uploads/2025/04/Fiji-National-Digital-Strategy-2025-2030.pdf")],
  });

  // ---- Papua New Guinea
  addFacts("pg", {
    topic: "Regulation", date: "2026-11-09",
    text: "The revised draft National AI Policy, dated 9 November 2026, would sort AI into low, high and unacceptable risk, with prior approval from the telecoms regulator NICTA for high-risk uses and a ban on social scoring that unfairly denies rights. NICTA would regulate AI under a wider mandate, and a public AI register would be kept. Government bodies would submit costed adoption plans within six months of approval.",
    level: "single",
    note: "A consultation draft for an indicative 2027–2031 term. It says the policy alone creates no offence, fine or regulatory power. No consultation dates were listed when checked on 31 Dec 2026.",
    sources: [
      S("DICT PNG - National Artificial Intelligence Policy, consultation draft (9 Nov 2026, PDF)", "https://www.ict.gov.pg/wp-content/uploads/2026/11/PNG_National_AI_Policy_Revised_09Nov2026-1.pdf"),
      S("DICT PNG - Draft policies", "https://www.ict.gov.pg/draft-policies/"),
    ],
  });

  // ---- Tonga
  addFacts("to", {
    topic: "Regulation", date: "2026-01-06",
    text: "The Tonga Independent reported on 6 January 2026 that the Privacy Act 2025 had received Royal Assent, been published in the Government Gazette and come into force. A UN regional commission overview of November 2026 still listed it as not yet in force.",
    level: "single",
    note: "The two sources disagree and the act's commencement clause was not read.",
    sources: [
      S("Tonga Independent - report on the 2025 law reform package (6 Jan 2026)", "https://tongaindependent.com/?p=20419"),
      S("UN ESCAP - Artificial Intelligence in the Pacific, seminar pre-read (Dec 2026, PDF)", "https://www.unescap.org/sites/default/d8files/event-documents/AIAPI%20pre-read.pdf"),
    ],
  }, {
    topic: "Public sector", date: "2025-08",
    text: "The corporate plan of Tonga's communications ministry (MEIDECC) for 2025/26 to 2027/28 includes AI-powered chatbots and analytics tools for dealing with citizens. It aims to have 50% of citizen service support automated by 2027/28, from none at the start.",
    level: "single",
    sources: [S("Government of Tonga - MEIDECC Corporate Plan and Budget 2025/26–2027/28 (Aug 2025, PDF)", "https://pmo.gov.to/wp-content/uploads/2026/01/23.-Final-Final-MEIDECC-Corporate-Plan-FY2025-2026-_August-2025.pdf")],
  });

  // ---- Solomon Islands
  addFacts("sb", {
    topic: "Strategy & readiness", date: "2025-09",
    text: "The government's Digital - Data, People, Technology and Cyber Strategy 2026–2030 includes an AI for Government initiative. It is to run from January 2026 to December 2030 and deliver a national AI governance framework, AI capability assessments, staff training and pilot projects. A separate data governance initiative plans guidelines for the ethical use of AI in government.",
    level: "single",
    note: "These are plans. No AI governance framework had been found when checked on 31 Dec 2026.",
    sources: [S("Solomon Islands Government ICT Services - Digital: Data, People, Technology and Cyber Strategy 2026–2030 (Sep 2025, PDF)", "https://solomons.gov.sb/wp-content/uploads/2025/09/SIG-ICTS-Digital_final.pdf")],
  });

  // ---- Palau
  addFacts("pw", {
    topic: "Regulation", date: "2026-07-21",
    text: "The Palau Cybersecurity Act (RPPL 12-8) was signed on 21 July 2026, a day after its final passage in the Senate. It creates a Bureau of Cybersecurity under the Ministry of Public Infrastructure and Industries, led by a Chief Information Security Officer. Reports of the act mention no AI provisions.",
    level: "single",
    note: "Both reports are from one outlet. The act itself was not read. Island Times said the bureau's role may overlap with the president's technology office.",
    sources: [
      S("Island Times - OEK passes cybersecurity bill as new presidential tech office raises overlap questions (24 Jul 2026)", "https://islandtimes.org/oek-passes-cybersecurity-bill-as-new-presidential-tech-office-raises-overlap-questions/"),
      S("Island Times - Palau extends interim ship registry contract through Cybersecurity Act rider (28 Jul 2026)", "https://islandtimes.org/palau-extends-interim-ship-registry-contract-through-cybersecurity-act-rider/"),
    ],
  });

  // ---- Vanuatu
  addFacts("vu",
    {
      topic: "Regulation", date: "2025-12-17",
      text: "Vanuatu's Digital Transformation Act No. 42 of 2025, in force since 17 December 2025, lists AI and AI-related data services among the ICT services that need a yearly permit from the Director of Communications and Digital Transformation. Operating without a permit can bring a fine of up to 20 million vatu for a company. The act also tasks the department with developing and enforcing national AI frameworks and overseeing AI initiatives in the public sector.",
      level: "single",
      note: "Sections 1, 3, 13, 17 and 31 of the act. It sets no rules on how AI systems must behave. Whether any AI permits have been issued was not established.",
      sources: [S("Government of Vanuatu - Digital Transformation Act No. 42 of 2025 (PDF)", "https://digital.gov.vu/images/dossier%20legislation/EN%20-%20DT%20Act%20No%2042%20of%202025.pdf")],
    },
    {
      topic: "Public sector", date: "2025",
      text: "The Ministry of Health's Digital Health Strategy 2025–2030 plans an AI governance policy for healthcare, to be drawn up with the digital transformation department. It sees uses for AI in clinical support, medical imaging and disease surveillance.",
      level: "single",
      sources: [S("Vanuatu Ministry of Health - Digital Health Strategy 2025–2030 (PDF)", "https://moh.gov.vu/images/Reports/Vanuatu%20Digital%20Health%20Strategy_2025-2030.pdf")],
    }
  );

  // ---- Micronesia
  addFacts("fm", {
    topic: "Regulation", date: "2026-05",
    text: "A personal data protection bill, C.B. 24-17, was before the Congress of the Federated States of Micronesia in May 2026. The judiciary committee reported on hearings in Yap, Chuuk and Kosrae and left the recommendation to the resources and development committee. The report does not mention AI.",
    level: "single",
    note: "Read from a scanned report of poor quality. The bill's status since May 2026 was not established.",
    sources: [S("Congress of the FSM - Standing Committee Report No. 24-30 (May 2026, PDF)", "https://www.cfsm.gov.fm/wp-content/uploads/2026/05/SCR-No.-24-30.pdf")],
  });

  // ---- Marshall Islands
  addFacts("mh", {
    topic: "Regulation", date: "2025-10-07",
    text: "The Personal Data Protection Act 2025 (P.L. 2025-43) was passed by the Nitijela on 19 September 2025 and certified on 7 October 2025. It takes effect 12 months after certification, which is 7 October 2026. It covers core government ministries and agencies, leaves out law enforcement and national security, and contains no AI provisions.",
    level: "single",
    note: "Read from the scanned act on the Nitijela's site, 31 Dec 2026. No report confirming that it is being applied was found.",
    sources: [S("Nitijela of the Marshall Islands - P.L. 2025-43, Personal Data Protection Act 2025 (PDF)", "https://rmiparliament.org/cms/library/rmi-regulations/3-public-laws/60-2025.html?download=893:pl-2025-43-personal-data-protection-act-2025&start=20")],
  });

  // ---- Seychelles
  addFacts("sc", {
    topic: "Compute & infrastructure", date: "2026-11-25",
    text: "The World Bank is preparing a US$25 million loan to Seychelles for a digital economy project, with US$4 million more from the government. The project document of 25 November 2026 includes AI-enabled public services and AI literacy training.",
    level: "single",
    note: "Board approval was estimated for 17 December 2026 and had not been confirmed when checked on 31 Dec 2026.",
    sources: [S("World Bank - Seychelles Transformative and Resilient Inclusive Digital Economy, project information document (25 Nov 2026, PDF)", "https://documents.worldbank.org/curated/en/099112526071519757/pdf/P519389-d33d6fe4-595b-43fa-98b5-f4e98f294d19.pdf")],
  });

  // ---- Comoros
  addFacts("km", {
    topic: "Strategy & readiness", date: "2026-09-16",
    text: "On 16 September 2026 UNDP and the national digital agency ANADEN signed a memorandum for a national digital readiness assessment. The same report says the government data centre was inaugurated in May 2025.",
    level: "single",
    note: "The report does not mention AI.",
    sources: [S("OSIRIS (We Are Tech Africa) - Transformation numérique : les Comores passent à l'évaluation (18 Sep 2026)", "https://www.osiris.sn/transformation-numerique-les-comores-passent-a-l-evaluation.html")],
  });

  // ---- Madagascar
  const MG = S("Newsmada - Intelligence artificielle (IA) : Madagascar veut participer, pas seulement consommer (22 Dec 2026)", "https://newsmada.com/2026/12/22/intelligence-artificielle-ia-madagascar-veut-participer-pas-seulement-consommer/");
  addNews("mg", {
    date: "2026-12-22",
    title: "Madagascar attends world AI body's council in Shanghai",
    summary: "Madagascar took part in the council of the World AI Cooperation Organization in Shanghai from 17 to 20 December. Acting digital minister Ndaohialy Manda-Vy Ravonimanantsoa said the country would contribute to its work.",
    level: "single",
    note: "The report does not say whether Madagascar is a member. No strategy or law was announced.",
    sources: [MG],
  });
  addFacts("mg", {
    topic: "International", date: "2026-12-20",
    text: "Madagascar took part in the council of the World AI Cooperation Organization (WAICO) in Shanghai from 17 to 20 December 2026, represented by acting digital minister Ndaohialy Manda-Vy Ravonimanantsoa, who said the country would contribute to the organisation's work.",
    level: "single",
    note: "The report does not say whether Madagascar is a member.",
    sources: [MG],
  });
})();
