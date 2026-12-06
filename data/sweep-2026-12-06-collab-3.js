// Archipelago: government-to-government AI agreements checked in the 6 December 2026 audit, each source read. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };

  const inJp = [
    S("The Tribune (ANI) - India, Japan deepen AI cooperation across full tech stack; agree on safe, secure, human-centric AI ecosystem (2 Jul 2026)", "https://www.tribuneindia.com/news/world/india-japan-deepen-ai-cooperation-across-full-tech-stack-agree-on-safe-secure-human-centric-ai-ecosystem/"),
    S("The Week - How India, Japan forged a new AI pact to build trusted tech ecosystem (3 Jul 2026)", "https://www.theweek.in/news/sci-tech/2026/07/03/artificial-intelligence-partnership-india-japan.html"),
  ];
  const esMx = [
    S("La Moncloa - Spain and Mexico sign an agreement to strengthen cooperation on AI, connectivity and cybersecurity (4 Sep 2026)", "https://www.lamoncloa.gob.es/lang/en/gobierno/news/paginas/2026/20260904-spain-mexico-agreement-on-ia.aspx"),
    S("DPL News - Gobierno de México acuerda colaboración con Ministerio para la Transformación Digital y de la Función Pública de España (4 Sep 2026)", "https://dplnews.com/gobierno-de-mexico-acuerda-colaboracion-con-ministerio-para-la-transformacion-digital-y-de-la-funcion-publica-de-espana/"),
  ];
  const azIl = [
    S("Ministry of Digital Development and Transport (Azerbaijan) - MoU on AI cooperation signed during Rashad Nabiyev's Israel visit (4 Feb 2026)", "https://mincom.gov.az/en/media-en/news/mou-on-ai-cooperation-signed-during-rashad-nabiyevs-israel-visit"),
    S("Trend - Azerbaijan, Israel sign AI cooperation memorandum in Jerusalem (3 Feb 2026)", "https://www.trend.az/azerbaijan/4149286.html"),
    S("The Jerusalem Post - US pact with Azerbaijan aided by friendship with Israel, sources say (1 Dec 2026)", "https://www.jpost.com/international/article-916774"),
  ];

  A.collaborations.push(
    {
      id: "in-jp", kind: "bilateral", date: "2026-07-02",
      title: "India–Japan joint statement on AI cooperation",
      short: "AI joint statement",
      a: "in", b: "jp",
      text: "Adopted by Prime Ministers Narendra Modi and Sanae Takaichi at the 16th India–Japan Annual Summit in New Delhi on 2 July 2026. The two governments agreed to hold regular strategic dialogues on AI and to become strategic research and development partners in AI, cooperating across the technology stack from data centres, GPU compute and semiconductors to multilingual, open-source and domain-specific models. They plan joint work on model evaluation and safety tools, reaffirmed the goal of bringing 500 skilled Indian AI professionals to Japan by 2030, and agreed to coordinate in the G20, OECD, GPAI and the UN.",
      level: "corroborated",
      sources: inJp,
      note: "The statement is on India's PIB and the Indian Prime Minister's site, which refused automated reading. Memoranda signed alongside it, such as the one between IIT Bombay's BharatGen and Japan's National Institute of Informatics, are between institutions, not governments.",
    },
    {
      id: "es-mx", kind: "bilateral", date: "2026-09-04",
      title: "Spain–Mexico memorandum on AI, supercomputing and connectivity",
      short: "AI and digital memorandum",
      a: "es", b: "mx",
      text: "Signed at the headquarters of Mexico's Agency for Digital Transformation and Telecommunications (ATDT) in Mexico City by Spain's Minister for Digital Transformation, Óscar López, and the agency's head, José Antonio Peña Merino. It covers AI, supercomputing, data centres, connectivity and cybersecurity, as well as AI in public services, digital identity and disaster management, and comes with an action plan and a timetable. It builds on existing work between the Barcelona Supercomputing Center and Mexico's Coatlicue supercomputer project.",
      level: "corroborated",
      sources: esMx,
      note: "The date is that of the Spanish and Mexican announcements (4 September 2026); neither gives the signing day.",
    },
    {
      id: "az-il", kind: "bilateral", date: "2026-02-03",
      title: "Azerbaijan–Israel memorandum on AI cooperation",
      short: "AI memorandum",
      a: "az", b: "il",
      text: "Signed in Jerusalem on 3 February 2026 by Azerbaijan's Minister of Digital Development and Transport, Rashad Nabiyev, and Erez Eskel, head of the National AI Directorate in Israel's Prime Minister's Office, at a ceremony where Prime Minister Benjamin Netanyahu spoke. It covers supercomputing infrastructure, AI in key civilian sectors, joint research and human capital.",
      level: "verified",
      sources: azIl,
      note: "The scope is reported by Trend from the Israeli side; the Azerbaijani ministry's page names no Israeli signatory and gives no detail of the text.",
    },
  );

  addNews("in", {
    date: "2026-07-02", title: "India and Japan adopt a joint statement on AI cooperation",
    summary: "At their annual summit in New Delhi, Prime Ministers Modi and Takaichi agreed regular AI dialogues and a strategic AI research partnership covering compute, semiconductors, models and safety evaluation.",
    level: "corroborated", sources: inJp,
  });
  addNews("jp", {
    date: "2026-07-02", title: "Japan and India adopt a joint statement on AI cooperation",
    summary: "Prime Minister Takaichi and Prime Minister Modi agreed regular AI dialogues and a strategic AI research partnership covering compute, semiconductors, models and safety evaluation, and kept the goal of bringing 500 Indian AI professionals to Japan by 2030.",
    level: "corroborated", sources: inJp,
  });
  addNews("es", {
    date: "2026-09-04", title: "Spain and Mexico sign a memorandum on AI and supercomputing",
    summary: "Digital Transformation Minister Óscar López signed a memorandum with Mexico's digital agency in Mexico City on AI, supercomputing, data centres, connectivity and cybersecurity, with an action plan and timetable.",
    level: "corroborated", sources: esMx,
  });
  addNews("mx", {
    date: "2026-09-04", title: "Mexico and Spain sign a memorandum on AI and supercomputing",
    summary: "Mexico's Agency for Digital Transformation and Telecommunications signed a memorandum with Spain's digital ministry on AI, supercomputing, data centres, connectivity and cybersecurity, with an action plan and timetable.",
    level: "corroborated", sources: esMx,
  });
  addNews("az", {
    date: "2026-02-03", title: "Azerbaijan and Israel sign a memorandum on AI cooperation",
    summary: "Digital Development Minister Rashad Nabiyev signed a memorandum with Israel's National AI Directorate in Jerusalem covering supercomputing, AI in civilian sectors, joint research and skills.",
    level: "verified", sources: azIl,
  });

  // Preview pictures: og:image tags read from each source page.
  Object.assign(A.images, {
    "https://www.tribuneindia.com/news/world/india-japan-deepen-ai-cooperation-across-full-tech-stack-agree-on-safe-secure-human-centric-ai-ecosystem/": "https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYTFlNmRlZGQwLTc2MmUtMTFmMS1hZmFlLTJkNzNlMTMwYzExYi5qcGc=",
    "https://www.lamoncloa.gob.es/lang/en/gobierno/news/paginas/2026/20260904-spain-mexico-agreement-on-ia.aspx": "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transformacion-digital-y-funcion-publica/PublishingImages/2026/040926-acuerdo-colaboracion-mexico.jpg",
    "https://dplnews.com/gobierno-de-mexico-acuerda-colaboracion-con-ministerio-para-la-transformacion-digital-y-de-la-funcion-publica-de-espana/": "https://dplnews.com/wp-content/uploads/2026/09/dplnewsGobierno-de-Mexico-acuerda-colaboracion-con-Ministerio-para-la-Transformacion-Digital-y-de-la-Funcion-Publica-de-Espana_rp04092026-1024x644.jpg",
    "https://mincom.gov.az/en/media-en/news/mou-on-ai-cooperation-signed-during-rashad-nabiyevs-israel-visit": "https://mincom.gov.az/resized/fit1600x900/center/pages/3959/cover-2.jpg",
    "https://www.trend.az/azerbaijan/4149286.html": "https://www.trend.az/media/2026/02/03/israil_memorandum_2.jpg",
  });
})();
