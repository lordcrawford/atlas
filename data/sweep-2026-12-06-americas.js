// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for americas. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Ecuador: plenary archives an earlier AI bill; a new bill goes to committee
  const ecArchive = [
    S("Asamblea Nacional - Pleno archiva Proyecto de Ley de Inteligencia Artificial (15 Sep 2026)", "https://www.asambleanacional.gob.ec/es/noticia/119354-pleno-archiva-proyecto-de-ley-de-inteligencia"),
    S("Asamblea Nacional - Comisión de Educación conoce propuesta para regular el desarrollo y uso ético de la inteligencia artificial (30 Sep 2026)", "https://www.asambleanacional.gob.ec/es/node/119810"),
  ];
  addFacts("ec", {
    topic: "Regulation", date: "2026-09-15",
    text: "On 15 September 2026 the National Assembly's plenary, at first debate, voted 88 in favour of archiving the draft Organic Law for the Regulation and Promotion of AI. The education committee had recommended this, saying the bill would add public spending and new duties for MINTEL and the data protection superintendency, could hold back innovation, overlapped with the data protection and digital transformation laws, and that the national AI strategy should be strengthened first. On 30 September the committee began work on a new bill from its chair, Cecilia Baltazar, the Organic Law for the Development, Ethical Use and Governance of AI.",
    level: "single",
    sources: ecArchive,
    note: "Both pages are from the National Assembly.",
  });
  addNews("ec", {
    date: "2026-09-15", title: "Assembly archives an AI bill and starts on a new one",
    summary: "The plenary shelved the Organic Law for the Regulation and Promotion of AI by 88 votes. Two weeks later the education committee took up a new AI governance bill from its chair.",
    level: "single",
    sources: ecArchive,
  });

  // ---- El Salvador: special procurement regime for national AI projects
  const svProcure = [
    S("El Diario de Hoy - Proyectos de IA tendrán contratación directa en El Salvador y son declarados de utilidad pública (24 Sep 2026)", "https://www.elsalvador.com/noticias/nacional/proyectos-inteligencia-artificial-robotica/1295059/2026/"),
    S("Diario El Mundo - Excluyen de la Ley de Compras Públicas las adquisiciones en proyectos nacionales de inteligencia artificial (23 Sep 2026)", "https://diario.elmundo.sv/politica/excluyen-de-la-ley-de-compras-publicas-las-adquisiciones-en-proyectos-nacionales-de-inteligencia-artificial"),
    S("El Diario de Hoy - El Salvador prioriza inteligencia artificial al declarar de utilidad pública proyectos tecnológicos (18 Oct 2026)", "https://www.eldiariodehoy.com/noticias/nacionales/el-salvador-prioriza-inteligencia-artificial-al-declarar-de-utilidad-publica-proyectos-tecnologicos/97251/2026/"),
  ];
  addFacts("sv", {
    topic: "Regulation", date: "2026-09-23",
    text: "On 23 September 2026 the Legislative Assembly approved special provisions, proposed by the President through the economy minister, for national projects in AI and robotics. Projects that the National AI Agency (ANIA) designates as national projects, including data centres and computing infrastructure, are declared of public utility and may use direct contracting in some cases, and foreign specialists working for ANIA may be exempted from having their degrees recognised.",
    level: "corroborated",
    sources: svProcure,
    note: "Diario El Mundo gives the vote as 57 in favour and 3 against, and says these purchases are excluded from the public procurement law. El Diario de Hoy reported on 18 October 2026 that the text is Decree No. 674 and had been published in the Diario Oficial.",
  });
  addNews("sv", {
    date: "2026-09-23", title: "Assembly allows direct contracting for national AI projects",
    summary: "Special provisions let projects designated by the National AI Agency skip ordinary procurement in some cases and declare them of public utility.",
    level: "corroborated",
    sources: svProcure,
  });

  // ---- Costa Rica: AI assistant for public services; UNDP landscape assessment
  const crAgent = [
    S("Teletica - Micitt desarrolla un asistente con IA que le guiaría en trámites públicos a partir del 2027 (11 Nov 2026)", "https://www.teletica.com/noticias/micitt-desarrolla-un-asistente-con-ia-que-le-guiaria-en-tramites-publicos-a-partir-del-2027_420928"),
  ];
  addFacts("cr",
    {
      topic: "Public sector", date: "2026-11-11",
      text: "MICITT is developing a 'National Agent for Public Services' with the Center for Public Intelligence: an AI assistant that will guide people through priority state procedures by text or voice, planned for the first half of 2027. The agreement gives no access to personal data or institutional systems, and costs have not been set.",
      level: "single",
      sources: crAgent,
    },
    {
      topic: "Strategy & readiness", date: "2026-08",
      text: "An AI landscape assessment by UNDP and MICITT, published in August 2026, placed Costa Rica at a 'systematic' stage of readiness: a favourable digital and institutional base and a clear national strategy, but fragmented data, research and development spending of about 0.29% of GDP, no advanced national computing capacity, and a public sector that relies on outside procurement and isolated pilots.",
      level: "single",
      sources: [S("El Financiero - ¿Está preparada Costa Rica para la IA? Un estudio del PNUD y del Micitt muestra las fortalezas y desafíos del país (17 Sep 2026)", "https://www.elfinancierocr.com/tecnologia/esta-preparada-costa-rica-para-la-ia-un-estudio/L3HGKHRACRGZLO2K5IAPMSFGNQ/story/")],
    },
  );
  addNews("cr", {
    date: "2026-11-11", title: "Ministry designs an AI assistant for public services",
    summary: "MICITT's planned assistant would guide people through state procedures by text or voice from the first half of 2027, without access to personal data.",
    level: "single",
    sources: crAgent,
  });

  // ---- Dominican Republic: AI Centre of Excellence
  addFacts("do", {
    topic: "Compute & infrastructure", date: "2026-06-22",
    text: "In June 2026 the government began building a Centre of Excellence in AI (CEIA-RD) at the Santo Domingo Cyber Park, with the presidency ministry, OGTIC, the ITLA institute as academic lead and NVIDIA providing supercomputing capacity. In September OGTIC said the first stage (about 300 m², about RD$90 million) would open in November 2026, and a second stage (about RD$872 million, not yet allocated) in July 2027.",
    level: "corroborated",
    sources: [
      S("El Día - Centro de Excelencia en Inteligencia Artificial de RD abrirá primera etapa en noviembre (30 Sep 2026)", "https://eldia.com.do/centro-de-excelencia-inteligencia-artificial-de-rd/"),
      S("elDinero - ITLA asume liderazgo académico del primer Centro de Excelencia en Inteligencia Artificial de RD (23 Jun 2026)", "https://eldinero.com.do/369367/itla-asume-liderazgo-academico-del-primer-centro-de-excelencia-en-inteligencia-artificial-de-rd/"),
    ],
    note: "The costs and opening dates are from El Día only. Whether the first stage opened in November was not confirmed (checked 6 Dec 2026).",
  });

  // ---- Trinidad and Tobago: AI Academy pilot for the public service
  addFacts("tt", {
    topic: "Skills & education", date: "2026-02",
    text: "In February 2026 the Ministry of Public Administration and AI launched a six-month AI Academy pilot for the public service: about 100 officers trained in practical and responsible AI use, and 10 working in a secure AI sandbox on two or three prototypes. UNDP runs it with UNICC, funded by CAF, the development bank of Latin America and the Caribbean.",
    level: "single",
    sources: [S("Trinidad Guardian - Govt launches AI Academy (5 Feb 2026)", "https://guardian.co.tt/business/govt-launches-ai-academy-6.2.2508496.ed774da218")],
  });

  // ---- Argentina: government bills for AI-run companies and AI data centres
  addFacts("ar", {
    topic: "Economy", date: "2026-06",
    text: "By June 2026 the government had sent Congress bills to reform the companies law, creating 'automated companies' run by algorithms or AI without employees, and to extend the RIGI large-investment regime to AI data centres, with a 15% income tax rate and no export or import duties.",
    level: "single",
    sources: [S("Chequeado - Cuáles son los proyectos 'pro Silicon Valley' que impulsa el gobierno de Javier Milei (8 Jun 2026)", "https://chequeado.com/nota/cuales-son-los-proyectos-pro-silicon-valley-que-impulsa-el-gobierno-de-javier-milei")],
    note: "Chequeado gives no filing dates or chamber. The RIGI extension ('Super RIGI') became law in Congress on 22 December 2026; see the later facts. The companies-law bill was not checked.",
  });
})();
