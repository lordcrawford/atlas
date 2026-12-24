// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for americas-2. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Venezuela: National AI Plan 2025-2031, ethics code, AI platform access
  const vePlan = [
    S("MINCYT - Gobierno Bolivariano presenta Plan Nacional de Inteligencia Artificial 2025-2031 (27 Oct 2026)", "https://mincyt.gob.ve/gobierno-bolivariano-presenta-plan-nacional-de-inteligencia-artificial-2025-2031-para-afianzar-la-soberania-tecnologica-del-pais/"),
    S("DPL News - Venezuela apuesta por la soberanía tecnológica con su Plan Nacional de IA 2025-2031 (30 Oct 2026)", "https://dplnews.com/venezuela-apuesta-por-la-soberania-tecnologica-con-su-plan-nacional-de-ia-2025-2031/"),
  ];
  addFacts("ve", {
    topic: "Strategy & readiness", date: "2026-10-27",
    text: "On 27 October 2026 the Ministry of Science and Technology, under minister Yvan Gil, published the National AI Plan 2025–2031. It has five pillars: capacity building, data access and governance, infrastructure, research and innovation, and international alliances. It proposes a National Institute of AI and ICT to act as regulator, a national open data platform and a high-performance computing centre built on state-owned free software. DPL News reports a target of training 10,000 people.",
    level: "corroborated",
    sources: [vePlan[0], vePlan[1], S("MINCYT - Plan Nacional de Inteligencia Artificial 2025-2031 (PDF, Oct 2026)", "https://mincyt.gob.ve/wp-content/uploads/2026/10/Plan-Nacional-de-Inteligencia-Artificial.pdf")],
    note: "The PDF is the ministry's own text, so it counts with the ministry's page as one source. The 10,000 figure is from DPL News only.",
  });
  addNews("ve", {
    date: "2026-10-27", title: "Science ministry publishes a National AI Plan 2025–2031",
    summary: "The plan sets five pillars and proposes a national AI institute as regulator, an open data platform and a state computing centre.",
    level: "corroborated",
    sources: vePlan,
  });
  addFacts("ve", {
    topic: "Society & ethics", date: "2026-02-23",
    text: "The science ministry, through its Directorate General for the Development and Application of AI, presented a Code of Ethics for AI with nine principles, including human-centred AI, non-discrimination, privacy, explainability and auditability, and open access. Its legal force is not stated.",
    level: "single",
    sources: [S("DPL News - Venezuela presenta Código de Ética para el desarrollo responsable de la IA (23 Feb 2026)", "https://dplnews.com/venezuela-presenta-codigo-de-etica-para-el-desarrollo-responsable-de-la-ia/")],
    note: "The ministry's PDF of the code is too large to read with the tools used (6 Dec 2026).",
  });
  addNews("ve", {
    date: "2026-11-20", title: "Rodríguez orders work to unblock AI platforms in Venezuela",
    summary: "Acting president Delcy Rodríguez said she had told foreign minister Oliver Blanco not to sleep until all AI platforms are fully unblocked for Venezuelan users. El Diario says access to ChatGPT and Claude is blocked in the country.",
    level: "corroborated",
    sources: [S("El Diario - Delcy Rodríguez ordenó gestionar el desbloqueo de las plataformas de IA en Venezuela (20 Nov 2026)", "https://eldiario.com/2026/11/20/delcy-rodriguez-ordeno-gestionar-el-desbloqueo-de-las-plataformas-de-ia-en-venezuela/"), S("La Patilla - Delcy Rodríguez le ordenó a Oliver Blanco \"no dormir\" hasta que las plataformas de IA sean desbloqueadas (20 Nov 2026)", "https://lapatilla.com/2026/11/20/delcy-rodriguez-le-ordeno-a-oliver-blanco-no-dormir-hasta-que-las-plataformas-de-ia-sean-desbloqueadas/")],
  });

  // ---- Uruguay: draft decree on AI in public administration
  const uyDecree = [
    S("El Observador - Gobierno uruguayo redacta un decreto 'pionero' en la región para regular el uso de la IA en la administración pública (25 Nov 2026)", "https://www.elobservador.com.uy/ciencia-y-tecnologia/gobierno-uruguayo-redacta-un-decreto-pionero-la-region-regular-el-uso-la-ia-la-administracion-publica-n6065118"),
    S("la diaria - Agesic prepara reglas para el uso de inteligencia artificial en el Estado y avanza hacia trámites por Whatsapp (25 Nov 2026)", "https://ladiaria.com.uy/futuro/articulo/2026/11/agesic-prepara-reglas-para-el-uso-de-inteligencia-artificial-en-el-estado-y-avanza-hacia-tramites-por-whatsapp/"),
  ];
  addFacts("uy", {
    topic: "Regulation", date: "2026-11-25",
    text: "The government is drafting a decree, led by the digital government agency AGESIC, to regulate AI use across the central administration. The drafts require each body to keep an inventory of authorised AI systems, name an AI officer, assess risks to rights before deployment and tell people when AI supports decisions about them. AGESIC would keep a national register of AI systems, chair a strategic committee on AI and data, take complaints and publish a list of bodies that do not comply. Officials said it was still a draft.",
    level: "corroborated",
    sources: uyDecree,
    note: "Details of the draft are from El Observador, which cites El País; la diaria confirms the proposal and that it is meant for the Executive. Not signed as of 6 Dec 2026.",
  });
  addNews("uy", {
    date: "2026-11-25", title: "Government drafts a decree on AI in the public sector",
    summary: "AGESIC's draft would require risk assessments, AI officers and a public register of AI systems in central government bodies. It has not yet been signed.",
    level: "corroborated",
    sources: uyDecree,
  });

  // ---- Paraguay: AI bills in Congress (record gap)
  addFacts("py", {
    topic: "Regulation", date: "2025-05",
    text: "Two AI bills were filed in May 2025. Congress president Basilio Núñez filed a risk-based bill in the Senate, drawing on laws from the EU, the United States and China, with banned uses, stricter rules for high-risk systems and rights to an explanation and to challenge automated decisions; it went to six Senate committees. Separately, five deputies filed a 20-article bill to promote AI that names the ICT ministry, MITIC, as enforcing authority with a national register of AI systems. In June 2025 ICT minister Gustavo Villate told a Senate hearing that a personal data protection law should come before AI rules.",
    level: "single",
    sources: [
      S("Última Hora - Proyecto que regula la inteligencia artificial ya tuvo entrada en el Senado (13 May 2025)", "https://www.ultimahora.com/proyecto-que-regula-la-inteligencia-artificial-ya-tuvo-entrada-en-el-senado"),
      S("HOY - Presentan proyecto para regular y promover la inteligencia artificial en el país (2 May 2025)", "https://www.hoy.com.py/nacionales/2025/05/02/presentan-proyecto-para-regular-y-promover-la-inteligencia-artificial-en-el-pais"),
      S("Última Hora - Villate insta a aprobar ley de protección de datos personales antes de regular la IA (26 Jun 2025)", "https://www.ultimahora.com/villate-insta-a-aprobar-ley-de-proteccion-de-datos-personales-antes-de-regular-la-ia"),
    ],
    note: "Each bill rests on one report. No vote on either was found (6 Dec 2026).",
  });

  // ---- Chile: substitute text still pending
  addFacts("cl", {
    topic: "Regulation", date: "2026-11-03",
    text: "By early November 2026 the government had not formally submitted its substitute text for the AI bill. La Tercera reported that the draft, written largely by Science Minister Ximena Lincolao, was being revised by the presidency's legal teams (Segpres), who had until 4 December to agree a final version. It would drop the bill's four-tier risk classification for less prescriptive rules based on context and actual impacts, with updatable technical standards, voluntary certification and sandboxes. The finance ministry objected to a 100% accelerated depreciation incentive for tech firms. On 1 September the government had lowered the bill's urgency to 'simple'.",
    level: "single",
    sources: [S("La Tercera - La ley de IA que Ximena Lincolao \"reescribió sola\" y que ahora Segpres intenta corregir antes de enviarla al Congreso (3 Nov 2026)", "https://www.latercera.com/nacional/noticia/la-ley-de-ia-que-ximena-lincolao-reescribio-sola-y-que-ahora-segpres-intenta-corregir-antes-de-enviarla-al-congreso/")],
    note: "The text was filed in the Senate on 4 December 2026; see the later fact. The tax incentive was left out of the filed text.",
  });

  // ---- Saint Kitts and Nevis: VoiceIt legal assistant (record gap)
  addFacts("kn", {
    topic: "Public sector", date: "2025-05-17",
    text: "At a UNDP and EU workshop in Barbados, Attorney General Garth Wilkin presented the government's plan to use AI to reduce court backlogs. The justice ministry runs VoiceIt, a generative AI legal assistant trained on national law that gives free guidance through WhatsApp and web chat; the government reported more than 2,000 interactions over three months.",
    level: "single",
    sources: [S("SKNIS - Saint Kitts and Nevis showcases AI-powered justice reform at UNDP-EU workshop (17 May 2025)", "https://www.sknis.gov.kn/?p=95261")],
  });
})();
