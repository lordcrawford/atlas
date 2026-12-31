// Archipelago: news sweep and audit, 31 Dec 2026, americas. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  const CTU = S("Caribbean Telecommunications Union - Caribbean AI Task Force, Final Report: Toward Harmonized AI Policies and Recommendations for the Caribbean (Jul 2026, PDF)", "https://ctu.int/wp-content/uploads/2026/07/CAITF-Final-Report.pdf");
  const CTU_NOTE = "Tables 3.3 and 4.1 of the report. The task force was set up by the CTU's conference of ministers and compiled the tables from UNESCO records, national announcements and other surveys.";
  const CPA = S("CPA UK and UNESCO - Anguilla Workshop Outcome Statement on Responsible AI and Parliamentary Actions in the Caribbean (Jun 2026, PDF)", "https://www.uk-cpa.org/media/g1tpd2m1/caribbean-ai-workshop-outcome-statements.pdf");
  const CPA_FACT = (who) => ({ topic: "International", date: "2026-06-24", level: "single", sources: [CPA],
    text: `Delegates from ${who} parliament approved an outcome statement on responsible AI at a workshop held by CPA UK and UNESCO in Anguilla from 21 to 24 June 2026. It asks parliaments to press for national AI readiness assessments, a review of existing laws on data protection and procurement, and oversight of how public bodies buy and use AI. It is not binding.` });

  // ---------- Argentina ----------
  const AR = [
    S("La Nación - El Congreso sancionó la ley del Súper RIGI, que amplía los beneficios para las grandes inversiones (22 Dec 2026)", "https://lanacion.com.ar/politica/el-congreso-sanciono-la-ley-del-super-rigi-que-amplia-los-beneficios-para-las-grandes-inversiones-nid22122026/"),
    S("Los Andes - Ya es ley el Súper RIGI: cómo funcionará el nuevo régimen para atraer inversiones (22 Dec 2026)", "https://www.losandes.com.ar/politica/ya-es-ley-el-super-rigi-como-funcionara-el-nuevo-regimen-atraer-inversiones-n6018824"),
    S("Al Jazeera (AFP) - Argentina approves tax breaks to attract AI data centre investment (23 Dec 2026)", "https://www.aljazeera.com/amp/economy/2026/12/23/argentina-approves-tax-breaks-to-attract-ai-data-centre-investment"),
  ];
  addFacts("ar", { topic: "Economy", date: "2026-12-22", level: "verified", sources: AR,
    text: "On 22 December 2026 the Chamber of Deputies passed the 'Super RIGI' into law by 134 votes to 96 with five abstentions, accepting the Senate's changes. The regime covers investments of at least US$1 billion in new industries, including AI data centres and semiconductors. It sets a 15% income tax rate, against 35% in the general regime, and guarantees stable terms for 30 years. Projects that use very large amounts of electricity must provide their own supply.",
    note: "None of the reports says the President has signed the law, and no publication in the Boletín Oficial was found (checked 31 Dec 2026)." });
  addNews("ar", { date: "2026-12-22", title: "Congress passes the 'Super RIGI' tax regime for AI data centres", level: "verified", sources: AR,
    summary: "Deputies accepted the Senate's changes by 134 votes to 96. The law gives investments of US$1 billion or more in new industries a 15% income tax rate and stable terms for 30 years." });

  // ---------- Chile ----------
  const CL = [
    S("La Tercera - Senado da luz verde a proyecto de inteligencia artificial tras cambios sustanciales del gobierno al texto aprobado por la Cámara (22 Dec 2026)", "https://www.latercera.com/nacional/noticia/senado-da-luz-verde-a-proyecto-de-inteligencia-artificial-tras-cambios-sustanciales-del-gobierno-al-texto-aprobado-por-la-camara/"),
    S("Diario Financiero - Senado aprueba idea de legislar el proyecto de ley que regula los sistemas de IA (23 Dec 2026)", "https://www.df.cl/df-lab/tech-empresas/senado-aprueba-idea-de-legislar-el-proyecto-de-ley-que-regula-los-sistemas"),
  ];
  addFacts("cl", { topic: "Regulation", date: "2026-12-22", level: "corroborated", sources: CL,
    text: "On 22 December 2026 the Senate approved the AI bill in general by 34 votes to none, with four abstentions. The bill returns to the Committee on Challenges of the Future for detailed review. Senators may file amendments to the government's substitute text until 8 January 2027." });
  addNews("cl", { date: "2026-12-22", title: "Chile's Senate approves the AI bill in general", level: "corroborated", sources: CL,
    summary: "The vote was 34 to none with four abstentions. Amendments to the government's rewritten text are due by 8 January 2027, before a detailed review in committee." });

  // ---------- Mexico ----------
  const MX = [
    S("Mobile Time - Ley General de Inteligencia Artificial (15 Dec 2026)", "https://mobiletime.la/noticias/15/12/2026/ley-general-de-inteligencia-artificial/"),
    S("DPL News - Senado mexicano propone Ley General de Inteligencia Artificial (14 Dec 2026)", "https://dplnews.com/senado-mexicano-propone-ley-general-de-inteligencia-artificial/"),
    S("Xataka México - México quiere ponerle reglas a la inteligencia artificial: primero necesita cambiar su Constitución (20 Dec 2026)", "https://www.xataka.com.mx/robotica-e-ia/mexico-quiere-ponerle-reglas-a-inteligencia-artificial-primero-necesita-cambiar-su-constitucion"),
  ];
  addFacts("mx", { topic: "Regulation", date: "2026-12-10", level: "verified", sources: MX,
    text: "On 10 December 2026 six senators from five parliamentary groups, all members of the Senate's AI commission, filed a bill for a General Law on Artificial Intelligence. It separates high-risk systems from the rest and requires impact assessments, registration, certification and human oversight for the former. It would create a National AI Authority, a national registry and regulatory sandboxes. The bill went to the joint AI and Legislative Studies committees. Congress would first need a constitutional amendment, to Article 73, to pass a general AI law.",
    note: "The provisions are from Mobile Time. The need to amend Article 73 is from Xataka México. DPL News expects discussion to run through 2027." });
  addNews("mx", { date: "2026-12-10", title: "Senators from five groups file a general AI law in Mexico", level: "verified", sources: MX,
    summary: "The bill sets duties for high-risk systems and would create a National AI Authority. Congress must first amend the Constitution to gain the power to legislate on AI." });

  // ---------- Colombia ----------
  addFacts("co",
    { topic: "Regulation", date: "2026-12-26", level: "single",
      sources: [S("Enter.co - Colombia: la ley de IA debe pasar su primer debate antes de junio (26 Dec 2026)", "https://www.enter.co/otros/colombia-la-ley-de-ia-debe-pasar-su-primer-debate-antes-de-junio/")],
      text: "By late December 2026 the House committee had not voted on Bill 025 of 2026, the AI bill filed in July, although its report for first debate was ready. Congress returns on 16 February 2027. The bill must pass its first debate by 20 June 2027 or it will be archived." },
    { topic: "Public sector", date: "2024-12-16", level: "single",
      sources: [S("Rama Judicial - Consejo Superior de la Judicatura expidió lineamientos para el uso responsable y seguro de la IA generativa en la Rama Judicial (18 Dec 2024)", "https://www.ramajudicial.gov.co/web/consejo-superior-de-la-judicatura/-/consejo-superior-de-la-judicatura-expidi%C3%B3-lineamientos-para-el-uso-responsable-y-seguro-de-la-ia-generativa-en-la-rama-judicial")],
      text: "Agreement PCSJA24-12243 of the Superior Council of the Judiciary, in effect since 16 December 2024, sets rules for the use of AI by judges and court staff. They must check the output of generative AI and disclose in the case file which tool was used, when, for what purpose and how." },
    { topic: "Regulation", date: "2024-08-21", level: "corroborated",
      sources: [
        S("Superintendencia de Industria y Comercio - Circular Externa No. 002 (21 Aug 2024, PDF)", "https://sedeelectronica.sic.gov.co/sites/default/files/normativa/Circular%20Externa%20No.%20002%20del%2021%20de%20agosto%20de%202024.pdf"),
        S("Portafolio - La SIC expidió lineamientos para el tratamiento de datos en sistemas de IA (22 Aug 2024)", "https://www.portafolio.co/tecnologia/la-sic-expidio-lineamientos-para-el-tratamiento-de-datos-en-sistemas-de-ia-611661"),
      ],
      text: "On 21 August 2024 the data protection authority, the Superintendence of Industry and Commerce, issued External Circular 002 on personal data in AI systems. It applies the existing data protection laws to developing and using AI. It calls for a privacy impact assessment before designing a system likely to pose a high risk, and says that personal data found online is not public data simply because it is accessible." });

  // ---------- Brazil ----------
  const REDATA = [
    S("Presidência da República - Lei nº 15.504, de 15 de setembro de 2026", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15504.htm"),
    S("Agência Câmara - Nova lei cria incentivo fiscal para instalação de datacenters no Brasil (16 Sep 2026)", "https://www.camara.leg.br/noticias/1304932-nova-lei-cria-incentivo-fiscal-para-instalacao-de-datacenters-no-brasil"),
    S("Teletime - Governo sanciona Redata (15 Sep 2026)", "https://teletime.com.br/15/09/2026/governo-sanciona-redata-data-centers/"),
  ];
  addFacts("br",
    { topic: "Public sector", date: "2026-12-15", level: "single",
      sources: [
        S("Convergência Digital - Governo enquadra compra de IA como bens e serviços comuns de TIC para permitir o pregão eletrônico (15 Dec 2026)", "https://convergenciadigital.com.br/governo/governo-enquadra-compra-de-ia-como-bens-e-servicos-comuns-de-tic-para-permitir-o-pregao-eletronico/"),
        S("Presidência da República - Decreto nº 13.201, de 9 de dezembro de 2026", "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13201.htm"),
      ],
      text: "In December 2026 the Management Ministry issued guidance on buying AI for more than 250 federal bodies. It treats AI as a common ICT good or service, so bodies can buy it by electronic auction. Decree 13.201 of 9 December 2026, the federal data governance policy, names data governance as the basis for responsible use of AI in government.",
      note: "The guidance is reported by Convergência Digital only. The decree was read in the official text." },
    { topic: "Compute & infrastructure", date: "2026-09-15", level: "corroborated", sources: REDATA,
      text: "Law 15.504 of 15 September 2026 created Redata, a special tax regime for data centres that covers the training and running of AI models. It suspends federal taxes on equipment bought in Brazil or imported. In return, companies must use only renewable or low-emission electricity, offer at least 10% of their capacity to the domestic market and invest 2% of the value of the equipment in Brazil.",
      note: "Teletime reported that the regime needed further regulation before it could take full effect. Whether that has been issued was not checked. The conditions are lighter in the North, Northeast and Centre-West." },
    { topic: "Regulation", date: "2026-03-02", level: "corroborated",
      sources: [
        S("CNN Brasil - TSE barra IA três dias antes das eleições e proíbe sugestão de candidatos (2 Mar 2026)", "https://www.cnnbrasil.com.br/eleicoes/tse-atualiza-regras-e-impoe-limites-a-ia-na-eleicao-de-2026/"),
        S("Senado Verifica - Inteligência artificial nas eleições? Veja o que ficou decidido pelo TSE (6 Mar 2026)", "https://www12.senado.leg.br/verifica/materias-especiais/2026/inteligencia-artificial-nas-eleicoes-veja-o-que-ficou-decidido-pelo-tse"),
      ],
      text: "On 2 March 2026 the Superior Electoral Court set AI rules for the 2026 general elections. Campaign material made or altered with AI had to be labelled. New AI content showing candidates or public figures was banned from 72 hours before the vote until 24 hours after it. AI systems were not allowed to recommend candidates." },
    { topic: "Regulation", date: "2025-12-08", level: "single",
      sources: [
        S("Presidência da República - Projeto de Lei nº 6.237, de 2025", "https://planalto.gov.br/ccivil_03/projetos/ato_2023_2026/2025/pl/pl-6237.htm"),
        S("Agência Gov - PL do governo propõe sistema de governança para a inteligência artificial no país (9 Dec 2025)", "https://agenciagov.ebc.com.br/noticias/202512/pl-do-governo-propoe-sistema-de-governanca-para-a-inteligencia-artificial-no-pais"),
      ],
      text: "In December 2025 the government sent Congress Bill 6.237/2025, which would create a national system for AI regulation and governance (SIA). A Brazilian AI Council would set policy, and the data protection agency (ANPD) would oversee AI in areas without their own regulator. The government said only the executive could give the ANPD such powers, which the main AI bill had also tried to do.",
      note: "Both sources are from the federal government. The bill's later progress was not checked." },
    { topic: "Public sector", date: "2025-03-11", level: "single",
      sources: [S("Conselho Nacional de Justiça - Resolução nº 615, de 11 de março de 2025 (PDF)", "https://atos.cnj.jus.br/files/original1555302025031467d4517244566.pdf")],
      text: "Resolution 615 of the National Council of Justice, dated 11 March 2025, governs AI in Brazil's courts. It bans systems whose results people cannot review, requires regular audits of high-risk systems and creates a National AI Committee for the Judiciary. It took effect 120 days after publication and replaced a 2020 resolution." });
  addNews("br", { date: "2026-09-15", title: "Brazil enacts tax breaks for data centres, including AI", level: "corroborated", sources: REDATA,
    summary: "Law 15.504 suspends federal taxes on data centre equipment. Companies must use renewable or low-emission power and offer part of their capacity to the domestic market." });

  // ---------- Peru ----------
  addFacts("pe", { topic: "Regulation", date: "2025-04-29", level: "corroborated",
    sources: [
      S("El Peruano (official gazette) - Ley N.° 32314 (29 Apr 2025)", "https://busquedas.elperuano.pe/dispositivo/NL/2394851-2"),
      S("Gestión - Publican ley que incluye como agravante de un delito el uso indebido de inteligencia artificial (29 Apr 2025)", "https://gestion.pe/peru/publican-ley-que-incluye-como-agravante-de-un-delito-el-uso-indebido-de-inteligencia-artificial-noticia/"),
    ],
    text: "Law 32314, published on 29 April 2025, made the use of AI to commit a crime an aggravating circumstance in the Penal Code. It also sets penalties for fraud that uses AI to imitate a person's voice or image, for defamation with deepfakes and for AI-generated child sexual abuse material. For computer crimes committed with AI, judges can go up to a third above the maximum prison term." });

  // ---------- Ecuador ----------
  addFacts("ec", { topic: "Regulation", date: "2026-02", level: "single",
    sources: [
      S("El Comercio (opinion) - El uso de la inteligencia artificial (IA) y el tratamiento de datos personales en el Ecuador (29 Jun 2026)", "https://www.elcomercio.com/opinion/uso-inteligencia-artificial-datos-personales-ecuador-lorena-naranjo-columnista/"),
      S("El Comercio (opinion) - Cómo el 2026 transformó tus derechos digitales y el cumplimiento normativo empresarial (28 Dec 2026)", "https://www.elcomercio.com/opinion/2026-transformo-derechos-digitales-cumplimiento-normativo-empresarial-lorena-naranjo-columnista/"),
    ],
    text: "In February 2026 the data protection superintendency issued a binding general norm on personal data in AI systems (Resolution SPDP-SPD-2026-0009-R). It applies to those who develop, train, deploy or supply AI systems that process Ecuadorians' data. They must assess risks and impacts before developing a system, tell people about automated processing and record it. Breaches can be sanctioned under the data protection law. A later resolution, 0037-R, clarified when data processors are responsible.",
    note: "Both sources are signed columns by the same author in one newspaper. No copy of the resolution on an official website could be opened." });

  // ---------- Paraguay ----------
  addFacts("py", { topic: "Compute & infrastructure", date: "2026-06-12", level: "single",
    sources: [S("Bloomberg Línea - Taiwán ayudará a financiar un centro de datos de IA de US$200 millones en Paraguay (12 Jun 2026)", "https://www.bloomberglinea.com/latinoamerica/taiwan-ayudara-a-financiar-un-centro-de-datos-de-ia-de-us200-millones-en-paraguay/")],
    text: "ICT minister Gustavo Villate said in June 2026 that the AI data centre planned with Taiwan would belong to a new company, Yguazu Digital, owned half by each side. The government planned to send Congress a bill creating the company in 2026 and expected the centre to operate by the end of 2027. Taiwan would supply Nvidia chips, and Paraguay land and hydropower.",
    note: "Bloomberg gives a budget of US$200 million for 10 MW. Whether the bill was filed was not confirmed." });

  // ---------- Bolivia ----------
  addFacts("bo", { topic: "Strategy & readiness", date: "2025-12-21", level: "single",
    sources: [S("eju.tv (La Razón) - Bolivia da sus primeros pasos en Inteligencia Artificial (21 Dec 2025)", "https://eju.tv/?p=4846685")],
    text: "In December 2025 La Razón reported that Bolivia had no national AI strategy, no national cybersecurity policy and no personal data protection law, and fewer than eight registered data centres, most of them small and private. It said the legislature elected in 2025 had not yet taken up AI." });

  // ---------- Costa Rica ----------
  addFacts("cr", { topic: "Regulation", date: "2025-03-24", level: "corroborated",
    sources: [
      S("Semanario Universidad - Micitt se opone a proyectos para legislar sobre inteligencia artificial (29 Jan 2025)", "https://semanariouniversidad.com/pais/micitt-se-opone-a-proyectos-para-legislar-sobre-inteligencia-artificial/"),
      S("Diario Extra - Micitt rechaza proyectos legislativos para regular IA (24 Mar 2025)", "https://www.diarioextra.com/noticia/micitt-rechaza-proyectos-legislativos-para-regular-ia/"),
    ],
    text: "In early 2025 the science ministry, MICITT, opposed the AI bills before the Legislative Assembly. Minister Paula Bogantes said data protection, data governance and cybersecurity should come first. The ministry also objected to requiring permits, studies or registration before AI systems can be used." });

  // ---------- El Salvador ----------
  addFacts("sv", { topic: "Regulation", date: "2025", level: "single",
    sources: [S("Corte Suprema de Justicia - Agencia Nacional de Inteligencia Artificial, Resolución No. 0001/2025, Disposiciones relativas a la implementación de la inteligencia artificial y tecnologías (2025, PDF)", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2025/08/10D107.PDF")],
    text: "Resolution 0001/2025 of the National AI Agency (ANIA) sets rules for applying the AI promotion law. Those who use AI for consequential decisions in health, credit and insurance, public services, employment, education or real-time biometric identification in public places must register the system with ANIA. Systems already in use have twelve months to register. General-purpose model providers and research are exempt.",
    note: "The copy read carries no signing or publication date; the court's archive files it under August 2025. It takes effect eight days after publication in the Diario Oficial." },
  { topic: "Institutions", date: "2025-07-16", level: "single",
    sources: [
      S("Corte Suprema de Justicia - Decreto Legislativo No. 363, Reformas a la Ley de Fomento a Inteligencia Artificial y Tecnologías (16 Jul 2025)", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/R/2/2020-2029/2025/03/10BF2B.HTML"),
      S("Corte Suprema de Justicia - Ley de Fomento a Inteligencia Artificial y Tecnologías, Decreto No. 234, texto con reformas (PDF)", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2025/03/108ABE.PDF"),
    ],
    text: "Legislative Decree 363 of 16 July 2025 amended the AI promotion law and turned the National AI Agency (ANIA) from an office within the presidency into a decentralised institution with its own legal personality, assets and budget. It remains the lead authority for promoting AI and also covers robotics. The amendment was published in the Diario Oficial on 18 July 2025." });

  // ---------- Guyana ----------
  addFacts("gy", { topic: "Compute & infrastructure", date: "2025-11", level: "corroborated",
    sources: [
      S("Guyana Times - Guyana, Cerebras sign MoU to build AI data centre at Wales (13 Nov 2025)", "https://guyanatimesgy.com/guyana-cerebras-sign-mou-to-build-ai-data-centre-at-wales"),
      S("Developing Telecoms - Guyana to host AI data centre of up to 100MW (14 Nov 2025)", "https://developingtelecoms.com/telecom-technology/data-centres-networks/19346-guyana-to-host-ai-data-centre-of-up-to-100mw.html"),
    ],
    text: "In November 2025 the government and the US company Cerebras Systems signed a memorandum of understanding to build and run an AI data centre of up to 100 MW at Wales, near the planned gas-to-energy plant. No timetable or investment value was given.",
    note: "A plan, not a facility. No later report on progress was found (31 Dec 2026)." });

  // ---------- Trinidad and Tobago ----------
  addFacts("tt",
    { topic: "Public sector", date: "2026-10-20", level: "single",
      sources: [S("Parliament of Trinidad and Tobago - Budget guide, Head 31: Ministry of Public Administration and Artificial Intelligence (20 Oct 2026, PDF)", "https://www.ttparliament.org/wp-content/uploads/2026/10/BG2027_31_MPAAI.pdf")],
      text: "The 2027 budget allocates about TT$1.45 billion to the Ministry of Public Administration and Artificial Intelligence, just under 2% of the national budget. This covers all the ministry's work, not only AI. Plans for 2027 include AI pilots in priority sectors, more AI centres and national guidelines for ethical and responsible AI use across the public service.",
      note: "Parliament's guide to the ministry's allocation. It does not mention a national AI strategy." },
    { topic: "Strategy & readiness", date: "2026-02-27", level: "single",
      sources: [S("TTT News - Ministry Advances National AI Readiness Through UNESCO Validation Workshop (2026)", "https://www.ttt.live/?p=143954")],
      text: "On 27 February 2026 the ministry and UNESCO held a workshop at the University of the West Indies to check the findings of the national AI readiness assessment. It followed consultations in January. The final report was tentatively due in April 2026.",
      note: "No published copy of the final report was found (31 Dec 2026)." });

  // ---------- Nicaragua ----------
  addFacts("ni",
    { topic: "Skills & education", date: "2026-11-20", level: "single",
      sources: [S("UNICEF Nicaragua - Nicaragua fortalece el uso responsable de la inteligencia artificial (20 Nov 2026)", "https://www.unicef.org/nicaragua/comunicados-prensa/nicaragua-fortalece-el-uso-responsable-de-la-inteligencia-artificial-para")],
      text: "In November 2026 the education ministry and UNICEF held a national forum on the responsible use of AI in education. No policy was announced." },
    { topic: "Public sector", date: "2026-09-17", level: "single",
      sources: [S("PAHO - Nicaragua fortalece su preparación para la adopción responsable de la inteligencia artificial (17 Sep 2026)", "https://www.paho.org/es/noticias/17-9-2026-nicaragua-fortalece-su-preparacion-para-adopcion-responsable-inteligencia")],
      text: "In September 2026 the health ministry and the Pan American Health Organization (PAHO) held a workshop in Managua to assess how ready the health system is for AI. It set priorities for the next 24 months. The results will be used to draft a national roadmap for AI in health, with AI-assisted mammography as the first case." });
  addNews("ni", { date: "2026-09-17", title: "Nicaragua assesses its health system's readiness for AI", level: "single",
    sources: [S("PAHO - Nicaragua fortalece su preparación para la adopción responsable de la inteligencia artificial (17 Sep 2026)", "https://www.paho.org/es/noticias/17-9-2026-nicaragua-fortalece-su-preparacion-para-adopcion-responsable-inteligencia")],
    summary: "The health ministry and PAHO set priorities for 24 months. The results will feed a national roadmap for AI in health." });

  // ---------- Suriname ----------
  addFacts("sr",
    { topic: "Skills & education", date: "2026-04-17", level: "single",
      sources: [S("Government of Suriname - Nieuwsbrief van de maand april 2026 (PDF)", "https://gov.sr/wp-content/uploads/2026/05/Nieuwsbrief-van-de-maand-april-2026.pdf")],
      text: "On 17 April 2026 the Ministry of Economic Affairs, Entrepreneurship and Technological Innovation gave its staff a free internal training on using AI in daily work, including drafting and summarising texts, and on using it responsibly." },
    { topic: "International", date: "2026-02", level: "single",
      sources: [S("Government of Suriname - Nieuwsbrief van de maand februari 2026 (PDF)", "https://gov.sr/wp-content/uploads/2026/02/Nieuwsbrief-van-de-maand-februari-2026.pdf")],
      text: "In February 2026 Suriname signed the declaration of the AI Impact Summit in New Delhi. Minister Andrew Baasaron also asked India to extend an existing memorandum of understanding, to deepen cooperation on AI and digital public services. The government said its UNESCO readiness assessment would guide an integrated national AI strategy." });

  // ---------- Caribbean: CTU task force report ----------
  addFacts("dm",
    { topic: "Regulation", date: "2026-07", level: "single", sources: [CTU], note: CTU_NOTE,
      text: "The Caribbean AI Task Force's final report of July 2026 lists no national AI strategy and no UNESCO AI readiness assessment for Dominica as of early 2026. It also says Dominica has no data protection law." },
    { topic: "Skills & education", date: "2026-05-14", level: "single",
      sources: [S("PAHO - Dominica Ministry of Health and PAHO strengthen clerical staff capacity in data analysis (24 Jun 2026)", "https://www.paho.org/en/news/24-6-2026-dominica-ministry-health-and-paho-strengthen-clerical-staff-capacity-data-analysis")],
      text: "On 14 May 2026 the health ministry and the Pan American Health Organization trained clerical staff in data analysis. The session included AI tools built into spreadsheet software." });
  addFacts("gd",
    { topic: "Regulation", date: "2026-07", level: "single", sources: [CTU], note: CTU_NOTE,
      text: "The Caribbean AI Task Force's final report of July 2026 lists no national AI strategy and no UNESCO AI readiness assessment for Grenada as of early 2026. It says the Data Protection Act of 2023 has been enacted but its enforcement body is not yet operating." },
    { topic: "Skills & education", date: "2026", level: "single",
      sources: [S("Caribbean Telecommunications Union - Grenada's Digital Transformation Agenda (presentation, undated, PDF)", "https://ctu.int/wp-content/uploads/2025/11/Grenada-Digital-Transformation-Agenda.pdf")],
      text: "A presentation of Grenada's Digital Transformation Agenda, published by the Caribbean Telecommunications Union, lists a Centre of Excellence for Digital Skills and Artificial Intelligence and the use of AI to make government more efficient. It gives no dates or costs.",
      note: "The presentation is undated and names no author; the file was created in August 2026." },
    { topic: "Public sector", date: "2024-11-27", level: "single",
      sources: [S("Jamaica Observer (CMC) - Grenada parliament to introduce use of AI in 2025 (27 Nov 2024)", "https://www.jamaicaobserver.com/2024/11/27/grenada-parliament-introduce-use-ai-2025/")],
      text: "In November 2024 Speaker Leo Cato said Grenada's Parliament would introduce AI tools in 2025 and train members to use them.",
      note: "Whether the tools were introduced was not found." });
  addFacts("vc", { topic: "Regulation", date: "2026-07", level: "single", sources: [CTU], note: CTU_NOTE,
    text: "The Caribbean AI Task Force's final report of July 2026 lists no national AI strategy and no UNESCO AI readiness assessment for Saint Vincent and the Grenadines as of early 2026. It says the Privacy Act of 2003 was never brought into force." });
  addFacts("lc",
    { topic: "Regulation", date: "2026-07", level: "single", sources: [CTU], note: CTU_NOTE,
      text: "The Caribbean AI Task Force's final report of July 2026 lists no national AI strategy and no UNESCO AI readiness assessment for Saint Lucia as of early 2026. It describes the Data Protection Act of 2011 as an older framework that predates the EU's GDPR." },
    CPA_FACT("Saint Lucia's"));
  addFacts("bz", CPA_FACT("Belize's"));
  addFacts("bb", CPA_FACT("Barbados's"));
  addFacts("ht", { topic: "Regulation", date: "2026-07", level: "single", sources: [CTU], note: CTU_NOTE,
    text: "The Caribbean AI Task Force's final report of July 2026 lists no national AI strategy and no UNESCO AI readiness assessment for Haiti as of early 2026. It also says Haiti has no data protection law." });
  addFacts("kn",
    { topic: "Strategy & readiness", date: "2026-07", level: "single", sources: [CTU], note: CTU_NOTE,
      text: "The Caribbean AI Task Force's final report of July 2026 lists no national AI strategy and no UNESCO AI readiness assessment for Saint Kitts and Nevis as of early 2026." },
    { topic: "Skills & education", date: "2024-12-19", level: "single",
      sources: [S("SKNIS - 2025 Budget prepares public to utilise tools for digital transformation (19 Dec 2024)", "https://www.sknis.gov.kn/2024/12/19/2025-budget-prepares-public-to-utilise-tools-for-digital-transformation")],
      text: "The 2025 budget set aside money to train workers in AI, blockchain and the Internet of Things, the government said in December 2024. It also planned a Digital Skills Academy for public officers. No amounts were given." });
})();
