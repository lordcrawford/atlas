// Archipelago: news sweep and audit, 31 Dec 2026, europe-nw. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Slovakia: AI Act law signed and published; police use of AI
  const skAct = [S("Collection of Laws of the Slovak Republic (Slov-Lex) - Zákon č. 343/2026 Z. z. o štátnej správe v oblasti umelej inteligencie a európskej dátovej regulácie (19 Dec 2026, PDF)", "https://static.slov-lex.sk/pdf/SK/ZZ/2026/343/ZZ_2026_343.pdf")];
  const skPolice = [S("TASR (Teraz.sk) - Prezident podpísal novelu zákona o Policajnom zbore (21 Dec 2026)", "https://www.teraz.sk/slovensko/prezident-podpisal-novelu-zakona-o-pol/1017182-clanok.html")];
  addNews("sk",
    {
      date: "2026-12-21", title: "President signs law letting Slovak police use AI systems",
      summary: "President Peter Pellegrini signed an amendment to the Police Corps Act that allows the police to use AI systems in line with the EU AI Act. Most of the changes take effect on 1 February 2027.",
      level: "single", sources: skPolice,
    },
    {
      date: "2026-12-19", title: "Slovakia's AI Act law is published in the Collection of Laws",
      summary: "The law on state administration of AI and EU data rules was published as Act No. 343/2026, with the President's signature. Its main provisions apply from 1 January 2027, when the investment and informatisation ministry becomes the general AI market supervisor.",
      level: "single", note: "The source is the official text of the law.", sources: skAct,
    });
  addFacts("sk",
    {
      topic: "Public sector", date: "2026-12-21",
      text: "On 21 December 2026 the President signed an amendment to the Police Corps Act that gives the police a power to use AI systems in line with the EU AI Act. Most of the changes take effect on 1 February 2027.",
      level: "single", sources: skPolice,
    },
    {
      topic: "Regulation", date: "2026-12-19",
      text: "Act No. 343/2026 on state administration in artificial intelligence and European data regulation was published in the Collection of Laws on 19 December 2026, signed by the President, the Speaker and the Prime Minister. Its main provisions apply from 1 January 2027. The investment and informatisation ministry (MIRRI) is the general market-surveillance authority and single point of contact and runs an AI regulatory sandbox, and the standards office (ÚNMS) is the notifying authority. The justice ministry, the Inspection Service Office, the data protection office and the National Security Authority supervise set areas. Fines follow Article 99 of the AI Act.",
      level: "single", note: "The source is the official text of the law.", sources: skAct,
    });

  // ---- Austria: AI agenda in consultation, skills drive, AI in the federal administration
  const atAgenda = [
    S("Federal Chancellery of Austria - KIPPPUNKT: Pröll legt österreichische Agenda für Künstliche Intelligenz vor (19 Nov 2026)", "https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/11/kipppunkt-proell-legt-oesterreichische-agenda-fuer-kuenstliche-intelligenz-vor.html"),
    S("Federal Government of Austria - KI-Agenda: Österreichs Zukunft im KI-Zeitalter gestalten (Nov 2026)", "https://kipppunkt.gv.at/"),
  ];
  const atSkills = [S("Federal Chancellery of Austria - Pröll startet österreichweite KI-Kompetenzoffensive mit breitem Bündnis (17 Dec 2026)", "https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/12/proell-startet-oesterreichweite-ki-komptenzoffensive-mit-breitem-buendnis.html")];
  addNews("at",
    {
      date: "2026-12-17", title: "Austria starts a national AI skills drive",
      summary: "State Secretary Alexander Pröll launched a programme with more than 60 initiatives. It plans about 3,000 extra free workshops by the end of 2027, about 1,000 of them on AI, and nine regional AI dialogues between February and May 2027.",
      level: "single", sources: atSkills,
    },
    {
      date: "2026-11-19", title: "Austria opens consultation on a new AI agenda",
      summary: "State Secretary Alexander Pröll presented an AI agenda with 15 fields of action and opened it to public comment. The feedback is to be assessed in spring 2027 and a coordinated national AI strategy is planned for the first half of 2027.",
      level: "single", note: "Both sources are government pages.", sources: atAgenda,
    });
  addFacts("at",
    {
      topic: "Skills & education", date: "2026-12-17",
      text: "On 17 December 2026 the government launched an AI skills drive with more than 60 initiatives. It plans about 3,000 extra free workshops by the end of 2027, about 1,000 of them on AI, an AI competence check from spring 2027 and nine 'KI-Dialoge' across the country between February and May 2027.",
      level: "single", sources: atSkills,
    },
    {
      topic: "Strategy & readiness", date: "2026-11-19",
      text: "On 19 November 2026 State Secretary Alexander Pröll presented 'KIPPPUNKT', an AI agenda with 15 fields of action, and opened it to public consultation. Its proposals include a European Community for Computing Power, a UN-linked AI centre in Vienna and small, decentralised data centres. The feedback is to be assessed in spring 2027, and a coordinated national AI strategy is planned for the first half of 2027.",
      level: "single", note: "Both sources are government pages. The proposals are for consultation and have not been adopted.", sources: atAgenda,
    },
    {
      topic: "Public sector", date: "2026-03-19",
      text: "On 19 March 2026 the Council of Ministers took note of a Public AI Initiative for the federal administration. It rests on a shared AI infrastructure at the Federal Computing Centre (BRZ) that uses European language models and is later to open to the provinces and municipalities. All ministries are asked to use it, and an AI assistant called IDA is planned for citizens on oesterreich.gv.at and in the ID Austria app.",
      level: "single", note: "Both sources are government documents. The paper says the work is paid for from existing budgets.",
      sources: [
        S("Council of Ministers of Austria - Public AI Initiative zur Modernisierung der Verwaltung, Ministerratsvortrag 45a/1 (19 Mar 2026, PDF)", "https://www.ris.bka.gv.at/Dokumente/Mrp/MRP_20260319_45a/001_000.pdf"),
        S("Federal Chancellery of Austria - 5 konkrete KI-Anwendungen für Österreichs Bundesverwaltung (19 Mar 2026)", "https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/03/5-konkrete-ki-anwendungen-fuer-oesterreichs-bundesverwaltung.html"),
      ],
    });

  // ---- Belgium: draft law on regulatory sandboxes
  const beSandbox = [S("La Libre (Belga) - Un futur cadre légal pour permettre aux entreprises de tester leurs solutions IA (23 Dec 2026)", "https://www.lalibre.be/dernieres-depeches/2026/12/23/un-futur-cadre-legal-pour-permettre-aux-entreprises-de-tester-leurs-solutions-ia-ADF5CPKUMNHWXMA2NFPKYN2M2E/")];
  addNews("be", {
    date: "2026-12-22", title: "Belgian cabinet approves draft law on AI test environments",
    summary: "The Council of Ministers, acting in a caretaker role, approved a preliminary draft law on regulatory sandboxes, where companies could develop and test AI under the supervision of the authorities. Temporary exemptions from federal law would be possible under strict conditions.",
    level: "single", note: "The report, dated Wednesday 23 December, says the approval came on Tuesday. It gives no timetable and does not mention the EU AI Act or the regulator BIPT.", sources: beSandbox,
  });
  addFacts("be", {
    topic: "Regulation", date: "2026-12-22",
    text: "On 22 December 2026 the Council of Ministers approved a preliminary draft law on regulatory sandboxes, proposed by Digitalisation Minister Vanessa Matz and Economy Minister David Clarinval. Companies could develop and test AI, also in real conditions, with support from the authorities before launch, and could get temporary exemptions from federal laws under strict conditions and parliamentary control.",
    level: "single", note: "A preliminary draft, not yet a bill before the Chamber. The report gives no timetable.", sources: beSandbox,
  });

  // ---- Sweden: digital agency merger
  const seMerger = [
    S("Government Offices of Sweden - Vid årsskiftet bildas Digitaliseringsmyndigheten (30 Dec 2026)", "https://www.regeringen.se/pressmeddelanden/2026/12/vid-arsskiftet-bildas-digitaliseringsmyndigheten/"),
    S("Government Offices of Sweden - Digg och PTS blir Digitaliseringsmyndigheten (18 May 2026)", "https://arkiv.regeringen.se/pressmeddelanden/2026/05/digg-och-pts-blir-digitaliseringsmyndigheten/"),
    S("Digg - Agency home page, notice on the merger (read 31 Dec 2026)", "https://www.digg.se/"),
  ];
  addNews("se", {
    date: "2026-12-30", title: "Sweden merges its telecoms and digital agencies",
    summary: "The Post and Telecom Authority (PTS), Sweden's lead AI Act supervisor, and the digital government agency Digg become one agency, Digitaliseringsmyndigheten, on 1 January 2027. The responsible minister says it will play a decisive role in digitalisation and AI.",
    level: "single", note: "All sources are government pages. They do not say how PTS's AI Act tasks are carried over.", sources: seMerger,
  });
  addFacts("se", {
    topic: "Institutions", date: "2026-12-30",
    text: "From 1 January 2027 the Post and Telecom Authority (PTS), which leads Sweden's AI Act supervision, and the digital government agency Digg are merged into a new agency, Digitaliseringsmyndigheten. The responsible minister says it will play a decisive role in digitalisation and AI.",
    level: "single", note: "All sources are government pages, read on 31 December 2026. They do not say how PTS's AI Act tasks are carried over.", sources: seMerger,
  });

  // ---- Switzerland: Geneva AI Summit confirmed (older gap)
  const chSummit = [
    S("Federal Council of Switzerland - Bundesrat legt strategische Ausrichtung des Geneva AI Summit 2027 fest und ernennt Fabiola Gianotti zur Delegierten (12 Aug 2026)", "https://www.admin.ch/de/newnsb/McXrRqw1QIBiSfoeFwDlo"),
    S("Netzwoche - Bundesrat bestimmt Delegierte für Geneva AI Summit 2027 (12 Aug 2026)", "https://www.netzwoche.ch/news/2026-08-12/bundesrat-bestimmt-delegierte-fuer-geneva-ai-summit-2027"),
    S("Blick - KI-Gipfel in Genf: Rösti will Innovation statt Regulierung (15 Sep 2026)", "https://www.blick.ch/politik/roesti-zu-ki-gefahr-und-prestige-gipfel-ich-will-einfach-die-innovation-nicht-abwuergen-id22258985.html"),
    S("Federal Council of Switzerland - Bundespräsident Parmelin trifft in Neu-Delhi indischen Premierminister Modi und holt nächsten KI-Gipfel 2027 nach Genf (19 Feb 2026)", "https://www.admin.ch/de/newnsb/YZYU1gmqW9vcPFMl2VroY"),
  ];
  addNews("ch", {
    date: "2026-08-12", title: "Geneva AI Summit set for 21 and 22 June 2027",
    summary: "The Federal Council named the physicist Fabiola Gianotti as its delegate for the summit and put the cost at about CHF 6 million. The motto is 'Bridging Innovation and Trust'.",
    level: "verified", sources: chSummit,
  });
  addFacts("ch", {
    topic: "International", date: "2026-08-12",
    text: "Switzerland will host the next global AI summit in Geneva on 21 and 22 June 2027, under the motto 'Bridging Innovation and Trust'. It was confirmed as host in February 2026. On 12 August 2026 the Federal Council named Fabiola Gianotti as its delegate and put the cost at about CHF 6 million.",
    level: "verified", sources: chSummit,
  });

  // ---- Iceland: new action plan in consultation, working group report, deepfake bill, compute (older gaps)
  const isPlan = [
    S("Government of Iceland - Fyrsta sameinaða aðgerðaáætlun stjórnvalda um gervigreind og máltækni kynnt í morgun (17 Dec 2026)", "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2026-12-17-fyrsta-sameinada-adgerdaaaetlun-stjornvalda-um-gervigreind-og-maltaekni-kynnt-i-morgun/"),
    S("Ministry of Culture, Innovation and Higher Education - draft action plan on AI and language technology 2027–2029 (Dec 2026)", "https://gervigreindin.is/"),
  ];
  addNews("is", {
    date: "2026-12-17", title: "Iceland consults on a joint AI and language technology plan",
    summary: "Minister Logi Einarsson presented a draft action plan for 2027–2029 that joins AI and Icelandic language technology for the first time. It proposes 25 new actions and is open for comment until 14 January 2027.",
    level: "single", note: "Both sources are government pages.", sources: isPlan,
  });
  addFacts("is",
    {
      topic: "Strategy & readiness", date: "2026-12-17",
      text: "On 17 December 2026 the Minister of Culture, Innovation and Higher Education presented a draft action plan for 2027–2029 that joins AI and Icelandic language technology in one plan. It has six pillars, adding security, sovereignty and the Icelandic language to the earlier five, and proposes 25 new actions. The consultation closes on 14 January 2027.",
      level: "single", note: "A draft in consultation. Both sources are government pages. The plan's own page lists 42 actions in all.", sources: isPlan,
    },
    {
      topic: "Institutions", date: "2026-10-09",
      text: "On 9 October 2026 the Cabinet discussed a report by a five-person working group on AI, 'Gervigreind til góðs', with 69 proposals. They put skills for everyone, AI in Icelandic and effective use in the public sector first. The Cabinet approved one proposal the same morning: a steering group on AI across the ministries.",
      level: "single", note: "Both sources are government publications.",
      sources: [
        S("Government of Iceland - Skýrsla starfshóps um málefni gervigreindar (9 Oct 2026)", "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2026-10-09-skyrsla-starfshops-um-malefni-gervigreindar"),
        S("Working group on AI - Gervigreind til góðs, mat og tillögur starfshóps (Oct 2026, PDF)", "https://www.stjornarradid.is/library?itemid=ccb3cdc0-5eb4-4054-ba1c-37dce279dded&type=pdf"),
      ],
    },
    {
      topic: "Regulation", date: "2026-09",
      text: "The government's legislative programme for the 2026–2027 session of the Althing lists a bill on deepfakes from the Minister of Culture, Innovation and Higher Education. It would ban certain uses of AI and set rules on deepfakes in line with European rules, and was planned for November 2026.",
      level: "single", note: "Whether the bill has been introduced was not confirmed when checked on 31 December 2026. The month is that of the start of the session.",
      sources: [S("Government of Iceland - Þingmálaskrá ríkisstjórnarinnar, 158th session 2026–2027 (read 31 Dec 2026)", "https://www.stjornarradid.is/rikisstjorn/thingmalaskra/")],
    },
    {
      topic: "Compute & infrastructure", date: "2026-04-10",
      text: "Iceland's first general industrial strategy, approved by the government on 10 April 2026, has an action for 2026–2027 to build AI infrastructure. It covers public and private investment in computing hardware and the first phases of an Icelandic language model, at an estimated ISK 1.1 billion. By November 2026 the government reported talks with domestic and foreign parties, including NVIDIA, on buying and hosting GPUs.",
      level: "single", note: "Both sources are government pages.",
      sources: [
        S("Government of Iceland - Ný atvinnustefna Íslands samþykkt (10 Apr 2026)", "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2026/04/10/Ny-atvinnustefna-Islands-samthykkt/"),
        S("Government of Iceland - Byggjum gervigreindarinnviði í þágu atvinnulífs og samfélags (status Nov 2026)", "https://www.stjornarradid.is/verkefni/atvinnuvegir/atvinnustefna-islands/adgerd/3-byggjum-gervigreindarinnvidi-i-thagu-atvinnulifs-og-samfelags"),
      ],
    });

  // ---- Liechtenstein: government answer on deepfakes (older gap)
  addFacts("li", {
    topic: "Society & ethics", date: "2026-03-31",
    text: "On 31 March 2026 the government answered a parliamentary postulate on the misuse of deepfakes. It found existing law sufficient for now and proposed no national rules beyond the EU AI Act and Digital Services Act, which are to apply directly once they join the EEA Agreement. It would look again at criminal provisions once neighbouring countries legislate. It did not expect the two acts to be incorporated before the end of 2026.",
    level: "single", note: "The postulate was submitted on 26 August 2025 and referred to the government by the Landtag on 1 October 2025.",
    sources: [S("Government of Liechtenstein - Postulatsbeantwortung betreffend Massnahmen gegen Missbrauch von Deepfakes, Nr. 34/2026 (31 Mar 2026, PDF)", "https://www.llv.li/serviceportal2/amtsstellen/stabstelle-regierungskanzlei/bua_034_postulatsbeantwortung-massnahmen-gegen-missbrauch.pdf")],
  });

  // ---- Norway: new national AI strategy in preparation
  addFacts("no", {
    topic: "Strategy & readiness", date: "2026-12-07",
    text: "The government is preparing a new national AI strategy to follow the one of 2020 and asked for input in November 2026. Nkom, which coordinates AI supervision and is the national contact point, sent five priorities on 26 November and recommended close cooperation with Europe.",
    level: "single", note: "The government's own pages could not be read (access refused), so the planned publication date is not given here.",
    sources: [S("Nkom - Ny KI-strategi: Nkom anbefaler tett samarbeid med Europa (7 Dec 2026)", "https://nkom.no/aktuelt/ny-ki-strategi-nkom-anbefaler-tett-samarbeid-med-europa")],
  });

  // ---- Latvia: Ombudsman powers, finance supervision, labour law bill (older gaps)
  addFacts("lv",
    {
      topic: "Regulation", date: "2026-12-17",
      text: "On 17 December 2026 the Saeima voted to continue work on amendments to the Labour Law carried over from the previous parliament. They would set duties for employers that use high-risk AI systems at work.",
      level: "single", note: "The bill counts as passed in first reading and is with the Social and Labour Affairs Committee.",
      sources: [S("LV portāls - Saeima lemj turpināt darbu pie grozījumiem Darba likumā (17 Dec 2026)", "https://lvportals.lv/dienaskartiba/398523-saeima-lemj-turpinat-darbu-pie-grozijumiem-darba-likuma-2026")],
    },
    {
      topic: "Regulation", date: "2026-02-11",
      text: "Amendments to the Ombudsman Law took effect on 11 February 2026. The Ombudsman may ask for the documentation of an AI system and may ask the market-surveillance authority to test it. The Saeima adopted them on 15 January 2026.",
      level: "single", note: "The source is the official text of the law.",
      sources: [S("Likumi.lv (Latvijas Vēstnesis) - Grozījumi Tiesībsarga likumā (15 Jan 2026)", "https://likumi.lv/ta/id/366027")],
    },
    {
      topic: "Regulation", date: "2025-09-11",
      text: "On 11 September 2025 the Saeima adopted a law on digital operational resilience and the use of AI in the financial market. It defines which financial firms must follow the rules on AI use. Latvijas Banka, the central bank, supervises the digital resilience requirements and can issue warnings and fines.",
      level: "single",
      sources: [S("LV portāls - Saeima noteic regulējumu digitālās darbības noturībai un mākslīgā intelekta izmantošanai finanšu tirgū (11 Sep 2025)", "https://lvportals.lv/dienaskartiba/380341-saeima-noteic-regulejumu-digitalas-darbibas-noturibai-un-maksliga-intelekta-izmantosanai-finansu-tirgu-2025")],
    });

  // ---- Lithuania: deepfake bill (older gap)
  addFacts("lt", {
    topic: "Society & ethics", date: "2026-10-08",
    text: "On 8 October 2026 the Seimas backed for further consideration a bill by MP Birutė Vėsaitė to amend the Law on Public Information. It would ban spreading AI-made or substantially altered content that gives a false impression of what real people said or did, where it could unlawfully affect democratic processes, threaten national security or seriously infringe personal rights.",
    level: "single", note: "The bill was due back in the Seimas on 10 December 2026. Whether it passed was not confirmed when checked on 31 December 2026.",
    sources: [S("LRT (ELTA) - Seimas svarstys DI technologijomis piktnaudžiauti neleisiančias įstatymo pataisas (8 Oct 2026)", "https://www.lrt.lt/naujienos/mokslas-ir-it/11/3076365/seimas-svarstys-di-technologijomis-piktnaudziauti-neleisiancias-istatymo-pataisas")],
  });

  // ---- Hungary: AI education and training decision (older gap)
  addFacts("hu", {
    topic: "Skills & education", date: "2025-11-04",
    text: "Government Resolution 1405/2025 of 4 November 2025 ordered AI teaching to be built into schools, vocational training and higher education by 31 December 2026. It also ordered a compulsory AI e-learning course for civil servants by the same date.",
    level: "single", note: "The source is the official text. Whether the deadlines were met was not confirmed.",
    sources: [S("Nemzeti Jogszabálytár - 1405/2025. (XI. 4.) Korm. határozat (4 Nov 2025)", "https://njt.jog.gov.hu/jogszabaly/2025-1405-30-22")],
  });

  // ---- Ireland: Central Bank AI sandbox
  addFacts("ie", {
    topic: "Regulation", date: "2026-12",
    text: "The Central Bank of Ireland's Innovation Sandbox Programme 2027 has the theme 'Advancing AI for Consumer Good'. Applications open in January 2027.",
    level: "single", note: "The page carries no date. It was read in December 2026.",
    sources: [S("Central Bank of Ireland - Innovation Sandbox Programme (read Dec 2026)", "https://www.centralbank.ie/regulation/innovation-hub/innovation-sandbox-programme")],
  });
})();
