// Archipelago: news sweep and audit, 14 Dec 2026, americas. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Chile: government files its substitute text for the AI bill
  const clSub = [
    S("Diario Financiero - Ministra Lincolao sobre indicación sustitutiva al proyecto de ley de IA que ingresó al Senado: 'Consagra la libertad para innovar' (7 Dec 2026)", "https://www.df.cl/df-lab/tech-empresas/ministra-lincolao-sobre-indicacion-sustitutiva-al-proyecto-de-ley-de-ia-que"),
    S("Diario Financiero - Expertos valoran libertad para innovar de indicación sustitutiva de IA, pero advierten que hay vacíos (10 Dec 2026)", "https://www.df.cl/df-lab/tech-empresas/expertos-valoran-libertad-para-innovar-de-indicacion-sustitutiva-de-ia"),
    S("Radio Agricultura - Regulación de la IA: expertos y parlamentarios analizan los desafíos de la legislación (18 Dec 2026)", "https://www.radioagricultura.cl/noticias/nacional/regulacion-de-la-ia-expertos-y-parlamentarios-analizan-los-desafios-de-la-legislacion_20261218/"),
  ];
  addFacts("cl", {
    topic: "Regulation", date: "2026-12-04",
    text: "On 4 December 2026 the government filed its substitute text for the AI bill in the Senate. It has 23 articles in five titles and four transitional articles. It drops the earlier bill's risk classification and replaces it with a framework law built on 'freedom to innovate', with no prior authorisation to develop or test AI systems. It sets no AI-specific fines and leaves sanctions to existing sectoral and general laws. It provides for regulatory sandboxes and an AI action plan led by the science ministry within 60 days of the law's approval. Tax incentives in an earlier draft were left out. The text had not been voted on.",
    level: "corroborated",
    sources: clSub,
    note: "Diario Financiero gives the filing day as 'last Friday' and the article count; Radio Agricultura gives the date as 4 December. The Senate's own record was not read (checked 24 Dec 2026).",
  });
  addNews("cl", {
    date: "2026-12-04", title: "Government files its substitute text for the AI bill",
    summary: "The 23-article text sent to the Senate drops the risk classification for a framework law with sandboxes and no AI-specific fines. It has not been voted on.",
    level: "corroborated",
    sources: clSub,
  });

  // ---- Mexico: forums on AI regulation to start in 2027
  const mxForums = [
    S("El Imparcial - Sheinbaum anuncia foros para regular la inteligencia artificial en México durante 2027 (3 Dec 2026)", "https://www.elimparcial.com/mexico/2026/12/03/sheinbaum-anuncia-foros-para-regular-la-inteligencia-artificial-en-mexico-durante-2027/"),
    S("Mexico News Daily - Sheinbaum 'optimistic' as Mexico, US near interim trade deal: Thursday's mañanera recapped (3 Dec 2026)", "https://mexiconewsdaily.com/politics/sheinbaum-us-interim-trade-deal-december-3-mananera/"),
  ];
  addFacts("mx", {
    topic: "Regulation", date: "2026-12-03",
    text: "On 3 December 2026 President Claudia Sheinbaum said the federal government plans discussion forums with specialists and legislators, starting in 2027, before writing rules on AI. She called regulation indispensable and said the forums would cover AI in education, business, public service and data centres. No bill or timetable was presented.",
    level: "corroborated",
    sources: mxForums,
  });
  addNews("mx", {
    date: "2026-12-03", title: "Sheinbaum plans forums on AI regulation in 2027",
    summary: "The president said regulation is indispensable and that forums with specialists and legislators will come first. No bill or timetable was presented.",
    level: "corroborated",
    sources: mxForums,
  });

  // ---- Guyana: president sets out a planned framework of AI safeguards
  const gySafe = [
    S("Jamaica Gleaner (CMC) - Guyana to establish safeguards for use of artificial intelligence (11 Dec 2026)", "https://jamaica-gleaner.com/article/world-news/20261211/guyana-establish-safeguards-use-artificial-intelligence"),
  ];
  addFacts("gy", {
    topic: "Regulation", date: "2026-12-11",
    text: "On 11 December 2026 President Irfaan Ali told a news conference that the government was moving to set up a national framework of safeguards against the misuse of AI, and that he had asked the Attorney General to examine options. He said it should include criminal penalties for non-consensual intimate AI-generated images, labelling of AI-generated content, human oversight and impact assessments for AI in essential services, and a national register of AI systems with testing and audits for high-risk ones. No bill or timetable was given.",
    level: "single",
    sources: gySafe,
    note: "A Caribbean Media Corporation wire report carried by the Gleaner.",
  });
  addNews("gy", {
    date: "2026-12-11", title: "President Ali sets out planned safeguards against AI misuse",
    summary: "Ali said the Attorney General is examining options, including penalties for abusive AI-generated images, content labelling and a national register of AI systems. No bill was presented.",
    level: "single",
    sources: gySafe,
  });

  // ---- Ecuador: committee hearings on the new AI bill
  addFacts("ec", {
    topic: "Regulation", date: "2026-12-08",
    text: "On 8 December 2026 the National Assembly's education committee was still taking evidence on the draft Organic Law for the Development, Ethical Use and Governance of AI. Witnesses proposed regulatory sandboxes for universities, a single offence for creating and sharing non-consensual deepfakes, consent and payment for works used to train AI, and treating the voice as sensitive biometric data. The committee took no vote.",
    level: "single",
    sources: [S("Asamblea Nacional - Comisión de Educación analiza propuestas para impulsar la innovación y proteger derechos en la regulación de la IA (8 Dec 2026)", "https://www.asambleanacional.gob.ec/es/noticia/120943-comision-de-educacion-analiza-propuestas-para-impulsar")],
  });
})();
