// Archipelago: news sweep and audit, 14 Dec 2026, americas-b. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Bahamas: AI Governance Act promised, committee to draft the first AI law (older items the record was missing)
  const bsLaw = [
    S("ZNS Bahamas - Innovation Ministry to establish a National AI Committee to draft the country's first AI legislation (18 Jun 2026)", "https://znsbahamas.com/innovation-ministry-to-establish-a-national-ai-committee-to-draft-the-countrys-first-ai-legislation/"),
    S("The Tribune - Govt outlines plans for AI Governance Act (21 May 2026)", "https://www.tribune242.com/news/2026/may/21/govt-outlines-plans-for-ai-governance-act/"),
  ];
  addFacts("bs",
    {
      topic: "Regulation", date: "2026-08-20",
      text: "Data Protection Commissioner Michael Wright said on 20 August 2026 that AI legislation was being drafted. He gave no details of its provisions and no timetable.",
      level: "single",
      sources: [S("The Tribune - Data commissioner says focus on AI should be 'new opportunities,' not job losses (21 Aug 2026)", "https://www.tribune242.com/news/2026/aug/21/data-commissioner-says-focus-on-ai-should-be-new-opportunities-not-job-losses/")],
    },
    {
      topic: "Regulation", date: "2026-06-15",
      text: "The May 2026 Speech from the Throne said the government intends to introduce an Artificial Intelligence Governance Act that would set up a national AI commission and ethical safeguards. In the budget debate on 15 June 2026, Innovation and National Development Minister Sebastian Bastian said his ministry would form a National AI Committee, drawn from the public service, private sector, legal community and international experts, to help draft the country's first AI legislation, which would create a permanent Artificial Intelligence Authority.",
      level: "corroborated",
      sources: bsLaw,
      note: "The Tribune reports the Throne Speech and does not give its date; ZNS reports the minister's budget speech. No bill had been tabled in reports read by 14 Dec 2026.",
    },
    {
      topic: "Strategy & readiness", date: "2025-09-19",
      text: "Attorney General Ryan Pinder told a banking conference in Nassau that the government would soon seat an expert committee to draft a first national AI policy, including an assessment of AI's strengths and risks across the country, with financial services a priority. In May 2026 The Tribune reported that the committee's status was unclear.",
      level: "single",
      sources: [
        S("The Tribune - AG: Govt to assemble expert committee to draft first AI policy (19 Sep 2025)", "https://www.tribune242.com/news/2025/sep/19/ag-govt-to-assemble-expert-committee-to-draft-first-ai-policy"),
        S("The Tribune - Govt outlines plans for AI Governance Act (21 May 2026)", "https://www.tribune242.com/news/2026/may/21/govt-outlines-plans-for-ai-governance-act/"),
      ],
      note: "Both reports are from the same outlet, so they count as one source.",
    });
  addNews("bs", {
    date: "2026-06-15", title: "Bahamas plans a first AI law and a permanent AI authority",
    summary: "The innovation minister said a National AI Committee would help draft the legislation. The Throne Speech in May had promised an AI Governance Act with a national AI commission.",
    level: "corroborated",
    sources: bsLaw,
  });

  // ---- Saint Lucia: consultancy to write a first AI policy and legislative framework
  addFacts("lc", {
    topic: "Regulation", date: "2026-04-22",
    text: "The Ministry of the Public Service, Transport, Information and Utilities Regulations invited consulting firms to modernise the legal framework for Saint Lucia's digital transformation, with expressions of interest due by 22 April 2026. The notice says Saint Lucia has no national legislation or policy on AI and asks the firm to develop its first national AI policy and legislative framework, including risk classification, ethical safeguards and guidance for public-sector adoption, alongside frameworks for fintech, cloud computing and cybersecurity. The work is financed by a World Bank (IDA) credit under the Caribbean Digital Transformation Project.",
    level: "single",
    sources: [S("Government of Saint Lucia - Request for expressions of interest: Advisory services to modernize the legal framework for Saint Lucia's digital transformation agenda (PDF, 2026)", "https://www.govt.lc/media.govt.lc/www/Vacancies/Consultancies/reoi---legal-framework-for-saint-lucia-s-digital-transformation-agenda-1.pdf")],
    note: "The notice is undated; the date used is its submission deadline. Whether a firm has been hired was not found.",
  });

  // ---- Belize: intention to develop a national AI policy; bid to host a regional AI hub
  const bzPolicy = [
    S("Government of Belize Press Office - Belize Advances Strategic Priorities at the 66th Ordinary Meeting of the CABEI Board of Governors (1 Jul 2026)", "https://www.pressoffice.gov.bz/?p=18193"),
    S("Greater Belize Media - Dr. Osmond Martinez Champions Belize's AI Ambitions (1 Jul 2026)", "https://www.greaterbelize.com/dr-osmond-martinez-champions-belizes-ai-ambitions/"),
  ];
  addFacts("bz", {
    topic: "Strategy & readiness", date: "2026-06-26",
    text: "At the Central American Bank for Economic Integration (CABEI) governors' meeting on 26 June 2026, Belize said it intends to develop a national AI policy. Minister of State Osmond Martinez said a request for assistance had gone to the Inter-American Development Bank, and argued for Belize to host a regional AI hub for Central America that CABEI lists among its investment priorities.",
    level: "corroborated",
    sources: bzPolicy,
    note: "The press release states the intention; the request to the IDB is reported by Greater Belize Media only.",
  });
  addNews("bz", {
    date: "2026-06-26", title: "Belize says it will develop a national AI policy",
    summary: "At a regional development bank meeting, Belize also offered to host a proposed AI hub for Central America.",
    level: "corroborated",
    sources: bzPolicy,
  });

  // ---- Antigua and Barbuda: readiness assessment report; court AI policy
  const agRam = [S("Real News Antigua - Antigua and Barbuda unveils National AI Readiness Assessment Report (8 May 2026)", "https://realnewsantigua.com/business-finance/antigua-barbuda-national-ai-readiness-assessment-report")];
  addFacts("ag",
    {
      topic: "Strategy & readiness", date: "2026-05-08",
      text: "The government released a National AI Readiness Assessment Report in May 2026, reported as produced with UNESCO and the International Telecommunication Union. It found strong connectivity and digital government services, said AI teaching in secondary and tertiary education needs to speed up, and recommended a National AI Centre of Excellence. Prime Minister Gaston Browne said digital transformation and AI readiness would be central to his new term.",
      level: "single",
      sources: [...agRam, S("Caribbean Telecommunications Union - Caribbean AI Task Force, Final Report (Jul 2026, PDF)", "https://ctu.int/wp-content/uploads/2026/07/CAITF-Final-Report.pdf")],
      note: "The findings are from one outlet. The Caribbean AI Task Force's July 2026 report confirms only that Antigua and Barbuda completed the UNESCO assessment. The assessment report itself was not read.",
    },
    {
      topic: "Public sector", date: "2026-01-12",
      text: "Opening the 2026 law year, the Acting Chief Justice of the Eastern Caribbean Supreme Court, Margaret Price Findlay, said the court is developing a formal policy on the use of AI by judges and lawyers and is upgrading the AI transcription service it installed in 2024. The court serves Antigua and Barbuda and the other Eastern Caribbean states.",
      level: "single",
      sources: [S("Antigua.news - ECSC opens 2026 law year, plans announced to develop AI policy for courtrooms (13 Jan 2026)", "https://antigua.news/2026/01/13/ecsc-opens-2026-law-year-plans-announced-to-develop-ai-policy-for-courtrooms")],
    });
  addNews("ag", {
    date: "2026-05-08", title: "Antigua and Barbuda releases AI readiness assessment",
    summary: "The report recommends a National AI Centre of Excellence and faster AI teaching in schools and colleges.",
    level: "single",
    sources: agRam,
  });

  // ---- Honduras: AI training for teachers
  const hnTeachers = [S("El Heraldo - Unos 60 mil profesores hondureños aprenderán a utilizar la inteligencia artificial (20 Oct 2026)", "https://www.elheraldo.hn/honduras/unos-60-mil-profesores-hondurenos-aprenderan-utilizar-inteligencia-artificial-EK32384275")];
  addFacts("hn", {
    topic: "Skills & education", date: "2026-10-20",
    text: "Honduran officials announced at a Google public-sector event in Washington on 20 October 2026 that about 60,000 teachers would be trained to use AI with Google's Gemini, in a programme run by the education ministry and the Digital Government Directorate (Diger).",
    level: "single",
    sources: hnTeachers,
  });
  addNews("hn", {
    date: "2026-10-20", title: "Honduras to train 60,000 teachers in AI with Google",
    summary: "The education ministry and the digital government office will run the programme, which uses Google's Gemini.",
    level: "single",
    sources: hnTeachers,
  });

  // ---- Barbados: government AI and data partnership
  addFacts("bb", {
    topic: "Public sector", date: "2026-01-12",
    text: "On 12 January 2026 the Ministry of Industry, Innovation, Science and Technology launched a 12-week fellowship with the AI company Amini, in which ten young people are trained to help digitise government data. The company said it would turn public-sector data into structured pipelines and build an AI workspace for government on local data. Technology Minister Jonathan Reid spoke of future investment in high-performance computing, data centres and cloud infrastructure.",
    level: "single",
    sources: [S("Barbados Today - Govt deepens digital sovereignty drive with AI partnership (12 Jan 2026)", "https://barbadostoday.bb/2026/01/12/govt-deepens-digital-sovereignty-drive-with-ai-partnership/")],
  });

  // ---- Suriname: AI chatbot in the e-visa service
  addFacts("sr", {
    topic: "Public sector", date: "2025-04-30",
    text: "On 30 April 2025 the foreign ministry launched a new e-visa application with a built-in AI chatbot that answers common questions. At the same event the director of e-Government said clear policy frameworks and guidelines were needed for safe AI use in public administration, and officials were considering whether to develop a standing AI policy for government bodies.",
    level: "single",
    sources: [S("Key News - Suriname lanceert nieuwe e-visumapplicatie en AI-chatbot tijdens bewustwordingssessie (2 May 2025)", "https://keynews.sr/suriname-lanceert-nieuwe-e-visumapplicatie-en-ai-chatbot-tijdens-bewustwordingssessie")],
  });

  // ---- Haiti: central bank and finance ministry AI summit
  addFacts("ht", {
    topic: "Economy", date: "2025-06-27",
    text: "The Bank of the Republic of Haiti and the Ministry of Economy and Finance co-organised the first Ayiti AI Summit in Port-au-Prince on 27 June 2025, with UNDP and private partners. Afterwards the central bank was reported to be setting up an Artificial Intelligence Fund to support AI development in Haiti; no amount was given.",
    level: "corroborated",
    sources: [
      S("Le Nouvelliste - Haiti hosts inaugural Ayiti AI Summit on artificial intelligence (27 Jun 2025)", "https://lenouvelliste.com/en/article/257613/haiti-hosts-inaugural-ayiti-ai-summit-on-artificial-intelligence"),
      S("Prensa Latina - Banco de Haití creará fondo a favor de la Inteligencia Artificial (30 Jun 2025)", "https://www.prensa-latina.cu/?p=1592397"),
    ],
    note: "The fund is reported by Prensa Latina only; whether it was set up was not found.",
  });
})();
