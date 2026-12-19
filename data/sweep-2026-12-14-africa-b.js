// Archipelago: news sweep and audit, 14 Dec 2026, africa-b. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Djibouti
  const djLinkwise = [
    S("Dawan Africa - Djibouti, LinkWise sign $1.35 billion investment project agreement (24 Jul 2026)", "https://www.dawan.africa/news/djibouti-linkwise-sign-dollar135-billion-investment-project-agreement"),
    S("We Are Tech Africa - Djibouti : 2000 emplois et jusqu'à 700 postes qualifiés attendus d'un projet d'IA (15 Oct 2026)", "https://www.wearetech.africa/fr/fils/actualites/tech/djibouti-2000-emplois-et-jusqu-a-700-postes-qualifies-attendus-d-un-projet-d-ia"),
  ];
  addNews("dj", { date: "2026-07-24", title: "Djibouti signs $1.35 billion AI and energy memorandum", summary: "The government and the investor LinkWise signed a memorandum of understanding for a project that includes a 100 MW computing centre for AI, renewable power and a digital industrial park.", level: "corroborated", sources: djLinkwise });
  addFacts("dj", { topic: "Compute & infrastructure", date: "2026-07-24", text: "In July 2026 the government and the investor LinkWise signed a memorandum of understanding for an integrated project put at about $1.35 billion. It covers a 100 MW high-performance computing centre for AI, up to 500 MW of solar and wind power, a digital industrial park, telecoms and data corridors, and agriculture. Mariam Hamadou Ali, Minister Delegate for Investment and Private Sector Development, signed for the government; the report says LinkWise's investors would finance it in full. On 14 October 2026 the labour ministry and LinkWise discussed local hiring and training.", note: "A memorandum, not a binding contract. No construction timetable was given. Job estimates differ between the two reports (2,500 to 3,500 in one; about 2,000 in construction and 500 to 700 in operation in the other). Checked 14 Dec 2026.", level: "corroborated", sources: djLinkwise });

  // ---- Botswana
  const bwData = [
    S("Weekend Post - Botswana plans national data exchange hub to simplify public services (Dec 2026)", "https://weekendpost.co.bw/botswana-plans-national-data-exchange-hub-to-simplify-public-services/"),
  ];
  addNews("bw", { date: "2026-12", title: "Botswana reviews draft data policy and plans a data exchange hub", summary: "A workshop in Gaborone reviewed a draft National Data Policy and a National Data Strategy for 2027–2032. The assistant minister called data the foundation for AI. Both documents still need formal approval.", level: "single", sources: bwData });
  addFacts("bw",
    { topic: "Strategy & readiness", date: "2026-12", text: "A workshop in Gaborone reviewed Botswana's draft National Data Policy and National Data Strategy for 2027–2032, written with the African Union's development agency AUDA-NEPAD and supported by Germany's GIZ. Assistant Minister of Communications and Innovation Shawn Ntlhaile said the government is working on a National Data Exchange Hub for sharing data between public bodies, asked institutions to appoint chief data officers, and called data the foundation for AI. Both documents still need formal approval, and no budget or start date was given for the hub.", note: "Dated by the Weekend Post report, read in mid-December 2026, which gives no workshop date. A Botswana Daily News report listed as 26 November 2026 could not be opened (the site refused connections).", level: "single", sources: bwData },
    { topic: "Strategy & readiness", date: "2026-07-10", text: "In July 2026 Mmegi reported that Botswana's draft AI policy was being debated by stakeholders, with adoption possible by the end of 2026. The same report said the Bank of Botswana had set up a working group on bringing AI into the central bank's operations.", note: "No adoption of the AI policy was found when checked on 14 Dec 2026.", level: "single", sources: [S("Mmegi - BoB ramps up AI adoption (10 Jul 2026)", "https://www.mmegi.bw/business/bob-ramps-up-ai-adoption/news")] },
    { topic: "Compute & infrastructure", date: "2025-11-26", text: "Botswana opened the Digital Delta Data Centre in November 2025, a Tier III, carrier-neutral national data centre built and run by the state fibre company BoFiNet. In March 2026 Communications and Innovation Minister David Tshere said the government was moving its core ICT systems into it, and that the Digital Services Act passed in 2024 had taken effect on 21 November 2025.", note: "Neither report links the data centre to AI computing; no capacity or cost was given.", level: "corroborated", sources: [
      S("TechAfrica News - Botswana launches Tier III Digital Delta Data Centre as national digital hub (26 Nov 2025)", "https://techafricanews.com/2025/11/26/botswana-launches-tier-iii-digital-delta-data-centre-as-national-digital-hub/"),
      S("Botswana Daily News (via allAfrica) - Botswana: Government pivots to digital-first economy (9 Mar 2026)", "https://allafrica.com/stories/202603100710.html"),
    ] }
  );

  // ---- Cabo Verde
  addFacts("cv",
    { topic: "Strategy & readiness", date: "2026-07-02", text: "The programme of the government that took office after the 2026 election, led by Prime Minister Francisco Carvalho of the PAICV, lists AI among the emerging technologies whose adoption it will promote and calls for reducing gender bias in AI. It does not mention the national AI strategy or the public-administration data strategy begun in April 2026. Its digital measures are an open government data policy, a single portal for digital public services and an updated Digital Transition Action Plan.", note: "The programme file is dated 2 July 2026 and was presented to parliament with a confidence motion later that month. Whether work on the AI strategy has continued was not confirmed; checked 14 Dec 2026.", level: "single", sources: [
      S("Government of Cabo Verde - Programa de Governo \"Cabo Verde para Todos\" (2 Jul 2026, PDF)", "https://www.governo.cv/wp-content/uploads/2026/07/programa-do-governo-2-07-2026_final.pdf"),
      S("RTP (Lusa) - Governo cabo-verdiano apresenta programa com foco em serviços básicos e confiança política (Jul 2026)", "https://www.rtp.pt/noticias/mundo/governo-cabo-verdiano-apresenta-programa-com-foco-em-servicos-basicos-e-confianca-politica_n1754137"),
    ] },
    { topic: "Strategy & readiness", date: "2026-04", text: "A government brochure on the digital economy, issued in April 2026 and signed by then Prime Minister Ulisses Correia e Silva, said the next term of government would implement a National AI Strategy and create a Digital Observatory to track the state's digital transformation. It also said a Digital and AI Centre of Excellence would be created to train young people and attract talent from the diaspora.", note: "Published before the 2026 election, which brought a change of government. These are stated intentions; no adopted strategy was found when checked on 14 Dec 2026.", level: "single", sources: [S("Government of Cabo Verde - Governo em Ação: Economia Digital (Apr 2026, PDF)", "https://www.governo.cv/wp-content/uploads/2026/04/economiadigital.pdf")] }
  );

  // ---- Eswatini
  const szCentre = [
    S("The Standard (Kenya) - Africa seeks control of AI safety as Eswatini launches standards centre (30 Oct 2026)", "https://www.standardmedia.co.ke/sci-tech/article/2001561221/africa-seeks-control-of-ai-safety-as-eswatini-launches-standards-centre"),
    S("Citizen Digital - Eswatini launches AI safety centre to boost Africa's technology capacity (30 Oct 2026)", "https://citizen.digital/article/eswatini-launches-ai-safety-centre-to-boost-africas-technology-capacity-n378786"),
  ];
  addNews("sz", { date: "2026-10-27", title: "Eswatini's standards body opens an AI safety and standards centre", summary: "The Eswatini Standards Authority and AICE Africa launched a centre to train auditors and regulators and to assess AI systems against international standards.", level: "single", sources: szCentre });
  addFacts("sz", { topic: "Institutions", date: "2026-10-27", text: "On 27 October 2026 the Eswatini Standards Authority (ESWASA) and the organisation AICE Africa launched an AI Safety and Standards Centre of Excellence. It is to train standards officers, auditors and regulators in AI governance and risk management, help businesses and public bodies assess AI systems against standards such as ISO/IEC 42001, and later open a testing laboratory. The partners plan an AI safety and standards summit in Mbabane in July 2027.", note: "Both reports appear to draw on the partners' own announcement, so they count as one source. Neither mentions the national AI strategy.", level: "single", sources: szCentre });

  // ---- Somalia
  const soAcademy = [S("Connecting Africa - Somalia to establish AI Academy (5 Nov 2026)", "https://www.connectingafrica.com/ai/somalia-to-establish-ai-academy")];
  addNews("so", { date: "2026-11-05", title: "Somali National AI Centre signs up to create an AI academy", summary: "The centre, part of the Somali National University, and the Mogadishu firm Tabaarak ICT Solutions signed a memorandum to set up an AI academy for training and research.", level: "single", sources: soAcademy });
  addFacts("so",
    { topic: "Skills & education", date: "2026-11-05", text: "The Somali National AI Centre, part of the Somali National University, and the private firm Tabaarak ICT Solutions signed a memorandum of understanding to set up an AI academy in Mogadishu offering training, internships and research. No opening date or funding was given.", level: "single", sources: soAcademy },
    { topic: "Strategy & readiness", date: "2026-06-14", text: "The National Communications Authority held the second AI Summit Somalia in Mogadishu in June 2026 with the AI Somalia Community, Zamzam University and the Somali National University, supported by the World Bank's SCALE-UP project. The education minister opened it and the state minister for communications spoke. The authority's account reports no AI strategy, policy or governance body.", level: "single", sources: [S("National Communications Authority (Somalia) - National Communications Authority holds the second AI Summit Somalia 2026 (14 Jun 2026)", "https://mail.nca.gov.so/news/national-communications-authority-holds-the-second-ai-summit-somalia-2026")] }
  );

  // ---- South Sudan
  addFacts("ss", { topic: "Regulation", date: "2025-06-24", text: "After a forum in St Petersburg in June 2025, Elijah Alier, managing director of the South Sudan Media Authority, called for legislation to guide the use of AI and space science. The head of the Universal Service and Access Fund said the country needs a national data centre before it can make use of government data and AI. No bill was named.", note: "These were calls by officials, not government decisions. No AI bill was found when checked on 14 Dec 2026.", level: "corroborated", sources: [
    S("Eye Radio - South Sudan to embrace AI, space science to drive development (25 Jun 2025)", "https://www.eyeradio.org/south-sudan-to-embrace-ai-space-science-to-drive-development"),
    S("ITWeb Africa - South Sudan calls for legislation on AI, space (24 Jun 2025)", "https://itweb.africa/article/south-sudan-calls-for-legislation-on-ai-space/KjlyrvwBAexqk6am"),
  ] });

  // ---- Central African Republic
  const cfCadastre = [S("Alwihda Info - La RCA mise sur l'IA pour numériser ses cadastres (10 Dec 2026)", "https://www.alwihdainfo.com/la-rca-mise-sur-lia-pour-numeriser-ses-cadastres.md")];
  addNews("cf", { date: "2026-12-08", title: "Central African Republic plans AI-based land and mining registers", summary: "The economy ministry and the start-up Amini met to advance a framework agreement to digitise the mining, land, farm and forest registers. A first mission is expected in Bangui in January 2027.", level: "single", sources: cfCadastre });
  addFacts("cf",
    { topic: "Public sector", date: "2026-12-08", text: "On 8 December 2026 Economy, Plan and International Cooperation Minister Marc Mandaba met the start-up Amini, founded by the Central African entrepreneur Kate Kallot, to move forward a framework agreement signed in New York in September 2026. It covers digitising the country's mining, land, agricultural and forestry registers with AI. A first scoping mission by Amini is expected in Bangui in January 2027.", note: "No cost or funding was given.", level: "single", sources: cfCadastre },
    { topic: "Institutions", date: "2025-06-24", text: "In June 2025 the authorities said they wanted to set up an AI centre of excellence with the Indian company Dure Technologies. No funding or timetable was made public.", note: "No sign that the centre has opened was found when checked on 14 Dec 2026.", level: "single", sources: [S("Agence Ecofin (via Osiris) - La République centrafricaine prépare la création d'un centre d'excellence en IA (25 Jun 2025)", "https://osiris.sn/la-republique-centrafricaine-prepare-la-creation-d-un-centre-d-excellence-en-ia.html")] }
  );
})();
