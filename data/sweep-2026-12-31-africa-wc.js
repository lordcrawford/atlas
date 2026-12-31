// Archipelago: news sweep and audit, 31 Dec 2026, africa-wc. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Chad: national AI strategy at final validation (28 Dec); tax incentives in the 2027 finance bill (Nov)
  const tdStrategy = [S("Alwihda Info - Chad prepares its first national AI strategy to strengthen digital transformation, in Arabic (28 Dec 2026)", "https://www.alwihdainfo.com/tshd-ttjh-nhw-ryd-ldhk-lstn-y-b-dd-wl-strtyjy-wtny-lt-zyz-lthwl-lrqmy/")];
  addNews("td", {
    date: "2026-12-28", title: "Chad opens the final validation of its first AI strategy",
    summary: "The digital minister opened a workshop in N'Djamena to discuss and validate the final version. It names security, education, health and public finance as priorities and aims for 30,000 direct jobs and one million beneficiaries by 2030.",
    level: "single", sources: tdStrategy,
  });
  addFacts("td",
    {
      topic: "Strategy & readiness", date: "2026-12-28",
      text: "On 28 December 2026 digital minister Haliki Choua Mahamat opened a workshop in N'Djamena to present, discuss and validate the final version of Chad's first national AI strategy, prepared over six months with the UN Economic Commission for Africa. It has four priority sectors: security, education, health and public finance. By 2030 it aims to help create 30,000 direct jobs and to reach one million people, at least 40 percent of them women.",
      note: "The report covers the opening. The workshop's outcome, a budget and adoption by the government were not reported.",
      level: "single", sources: tdStrategy,
    },
    {
      topic: "Economy", date: "2026-11",
      text: "The 2027 finance bill adopted by Chad's Council of Ministers in early November 2026 included tax measures to encourage investment in AI. The Senate adopted the bill by 62 votes to none in early December, after the National Assembly, which left only promulgation.",
      note: "The type of tax advantage, the eligible companies and the conditions were not given. The report on the Senate vote does not say whether the AI measure was kept, and promulgation was not found by 31 December 2026. Both reports are from one outlet.",
      level: "single",
      sources: [
        S("Tchadinfos - Tchad : le gouvernement prévoit des incitations fiscales pour encourager les investissements dans l'intelligence artificielle (7 Nov 2026)", "https://tchadinfos.com/2026/11/07/tchad-le-gouvernement-prevoit-des-incitations-fiscales-pour-encourager-les-investissements-dans-lintelligence-artificielle/"),
        S("Tchadinfos - Le Sénat adopte le projet de loi de finances 2027 (3 Dec 2026)", "https://tchadinfos.com/2026/12/03/le-senat-adopte-le-projet-de-loi-de-finances-2027/"),
      ],
    },
  );

  // ---- Benin: Pact for digital and AI (14 Dec, missed last round)
  const bjPact = [
    S("OSIRIS - Bénin : 654 millions $ pour faire du numérique un moteur de croissance (18 Dec 2026)", "https://www.osiris.sn/benin-654-millions-pour-faire-du-numerique-un-moteur-de-croissance.html"),
    S("Bénin Web TV - Bénin : les 400 milliards FCFA du pacte numérique restent à mobiliser (22 Dec 2026)", "https://beninwebtv.bj/benin-pacte-numerique-400-milliards-financement-2033/"),
  ];
  addNews("bj", {
    date: "2026-12-14", title: "Benin launches a digital and AI pact to 2033",
    summary: "The pact aims to mobilise 400 billion CFA francs (about US$654 million) in public and private investment for administration, infrastructure, innovation and skills. The sum is a target, not money already committed.",
    level: "corroborated", sources: bjPact,
  });
  addFacts("bj", {
    topic: "Strategy & readiness", date: "2026-12-14",
    text: "On 14 December 2026 in Cotonou, digital minister Mahuna Akplogan launched the Pact for Digital and Artificial Intelligence 2026–2033 with World Bank support. It aims to mobilise 400 billion CFA francs (about US$654 million) from public and private sources, with four priorities: modernising the administration, digital infrastructure, innovation and training.",
    note: "The amount is an investment target. The split between state, foreign and private money was not published, and the World Bank's support for the launch is not a commitment to pay the full sum.",
    level: "corroborated", sources: bjPact,
  });

  // ---- UEMOA: draft regional AI strategy (Sep), eight member states
  const uemoaFact = () => ({
    topic: "International", date: "2026-09",
    text: "In September 2026 the Commission of the West African Economic and Monetary Union (UEMOA), whose eight members are Benin, Burkina Faso, Côte d'Ivoire, Guinea-Bissau, Mali, Niger, Senegal and Togo, presented a draft regional AI strategy in Ouagadougou. Its four parts are governance, ethics and regulation; infrastructure and services; skills; and innovation and sovereignty. It plans a regional steering committee, a contact point in a ministry of each country, a regional AI academy and an innovation fund.",
    note: "A draft. The Commission expected the study to be validated at the end of 2026 and the strategy adopted in 2027; neither was found by 31 December 2026.",
    level: "corroborated",
    sources: [
      S("Senego - L'UEMOA s'apprête à adopter une stratégie IA pour 2027 (16 Sep 2026)", "https://senego.com/luemoa-sapprete-a-adopter-une-strategie-ia-pour-2027-avec-un-indice-regional-de-3150-100_2003302.html"),
      S("Seneweb (via OSIRIS) - Préparation à l'IA : le Sénégal leader dans l'UEMOA, mais la région reste en deçà de la moyenne mondiale (15 Sep 2026)", "https://www.osiris.sn/preparation-a-l-ia-le-senegal-leader-dans-l-uemoa-mais-la-region-reste-en-deca.html"),
    ],
  });
  for (const id of ["bj", "bf", "ci", "gw", "ml", "ne", "sn", "tg"]) addFacts(id, uemoaFact());

  // ---- Burkina Faso: money and targets of the AI roadmap (23 Oct)
  addFacts("bf", {
    topic: "Strategy & readiness", date: "2026-10-23",
    text: "On 23 October 2026 Yaya Traoré, the digital ministry's permanent secretary for innovation, presented the provisional budget of the national AI roadmap 2026–2030: 30 billion CFA francs (about US$51 million). Of this, 10.5 billion is for developing and testing solutions, 6 billion for sovereign infrastructure, 6 billion for data, 4.5 billion for training and 3 billion for governance. Targets include 5,000 specialised jobs, 500 trained experts and 23 pilot solutions.",
    note: "The roadmap had been validated but not officially published in late October 2026.",
    level: "corroborated",
    sources: [
      S("Bénin Web TV - Burkina Faso: 30 billion CFA francs allocated for AI roadmap (25 Oct 2026)", "https://beninwebtv.bj/en/burkina-faso-30-billion-cfa-francs-allocated-for-ai-roadmap/"),
      S("Agence Ecofin (via OSIRIS) - Burkina Faso : les ambitions IA en langues locales face au défi des données (27 Oct 2026)", "https://www.osiris.sn/burkina-faso-les-ambitions-ia-en-langues-locales-face-au-defi-des-donnees.html"),
    ],
  });

  // ---- Equatorial Guinea: secretary of state for AI systems (Jun); Malabo Declaration (May)
  const gqDeclaration = S("ITU - Declaración de Malabo sobre Transformación Digital Sostenible, Acción Climática y Economía Circular (22 May 2026, PDF)", "https://www.itu.int/en/ITU-T/climatechange/symposia/202602/Documents/Declaraci%c3%b3n%20de%20Malabo%20-Espanol.pdf");
  addFacts("gq",
    {
      topic: "Institutions", date: "2026-06-23",
      text: "Decree 61/2026 of 23 June 2026 named Óscar Ondo Ngomo, former head of the state telecom infrastructure company GITGE, as Secretary of State for Telecommunications and Artificial Intelligence Systems in the transport and telecommunications ministry. A month earlier the ministry was already named in an international declaration as the Ministry of Transport, Telecommunications and Artificial Intelligence Systems.",
      note: "The decree is known from a favourable profile in El Independiente; its text was not found. That article calls the ministry Transport, Telecommunications and Civil Aviation. The declaration supports the ministry's name only.",
      level: "single",
      sources: [
        S("El Independiente - La historia de GITGE y la huella del Dr. Óscar Ondo en Guinea Ecuatorial (6 Aug 2026)", "https://www.elindependiente.com/eli/2026/08/06/la-historia-de-gitge-y-la-huella-del-dr-oscar-ondo-en-guinea-ecuatorial/amp/"),
        gqDeclaration,
      ],
    },
    {
      topic: "International", date: "2026-05-22",
      text: "On 22 May 2026 participants in an International Telecommunication Union symposium, co-organised by Equatorial Guinea's transport and telecommunications ministry in Malabo, adopted the Malabo Declaration on sustainable digital transformation. One section supports safe, ethical and inclusive AI and multilingual AI systems suited to local needs.",
      note: "A statement by symposium participants, not a binding agreement between governments.",
      level: "single", sources: [gqDeclaration],
    },
  );

  // ---- Congo (Brazzaville): founding member of WAICO; data centre and cloud talks in China (Jul)
  const cgSika = S("Sika Finance - Le Congo et des industriels chinois explorent la création d'un nouveau datacenter et d'un cloud souverain (29 Jul 2026)", "https://www.sikafinance.com/marches/le-congo-et-des-industriels-chinois-explorent-la-creation-d-un-nouveau-datacenter-et-d-un-cloud-souverain_63294");
  addFacts("cg",
    {
      topic: "International", date: "2026-07-16",
      text: "The Republic of the Congo is a founding member of the World Artificial Intelligence Cooperation Organization (WAICO), the China-based intergovernmental body whose founding agreement was signed in Shanghai on 16 July 2026. China's foreign ministry confirmed this in its account of talks between foreign ministers Wang Yi and Constant-Serge Bounda in Beijing on 22 October 2026.",
      note: "Early lists of the founders said only 'Congo', and one report took this to be the Democratic Republic of the Congo. Ratification was not reported.",
      level: "corroborated",
      sources: [
        S("Ministry of Foreign Affairs of China - Wang Yi holds talks with Foreign Minister of the Republic of the Congo Constant-Serge Bounda (22 Oct 2026)", "https://www.mfa.gov.cn/eng/wjbzhd/202610/t20261027_12047565.html"),
        cgSika,
      ],
    },
    {
      topic: "Compute & infrastructure", date: "2026-07",
      text: "In July 2026 a delegation led by digital economy minister Frédéric Nzé held talks in China with telecom and technology companies on building a new data centre and a sovereign cloud for state data. The country already has a Tier III national data centre in Brazzaville and a data centre in Pointe-Noire.",
      note: "Talks only; no contract, cost or date was reported.",
      level: "single", sources: [cgSika],
    },
  );

  // ---- Togo: signature of the WAICO agreement (31 Jul); Smart Africa's AI council (Nov 2025); school lab managers (Aug)
  addFacts("tg",
    {
      topic: "International", date: "2026-07-31",
      text: "On 31 July 2026 in Beijing, Cina Lawson, Minister of Public Service Efficiency and Digital Transformation, took part in the signing by which Togo joined the World Artificial Intelligence Cooperation Organization (WAICO), the China-based intergovernmental body. Brunei, Iran, Sudan and Vietnam signed at the same meeting.",
      note: "From China's foreign ministry. Ratification was not reported.",
      level: "single",
      sources: [S("Ministry of Foreign Affairs of China - Assistant Foreign Minister Liu Bin meets foreign representatives signing the WAICO agreement (31 Jul 2026)", "https://www.mfa.gov.cn/eng/xw/wjbxw/202608/t20260804_11998300.html")],
    },
    {
      topic: "Skills & education", date: "2026-08-24",
      text: "On 24 August 2026 education minister Mama Omorou launched training for about 100 'fab managers' in digital tools, new technologies and AI. They are to pass these skills on to pupils and students in schools, engineering colleges and science faculties from the start of the next school year.",
      level: "single",
      sources: [S("Togonews (via allAfrica) - Les nouvelles technologies partie prenante du système éducatif (24 Aug 2026)", "https://fr.allafrica.com/stories/202608240745.html")],
    },
    {
      topic: "International", date: "2025-11",
      text: "In November 2025 digital minister Cina Lawson was named to the Africa AI Council of the Smart Africa alliance, a 15-member advisory body with one-year terms. Seven seats go to ministers, from Algeria, Chad, Kenya, Nigeria, Rwanda, Togo and Zimbabwe.",
      note: "The government's site reports this from Jeune Afrique.",
      level: "single",
      sources: [S("République Togolaise - Cina Lawson rejoint le Conseil africain de l'IA (20 Nov 2025)", "https://www.republicoftogo.com/toutes-les-rubriques/high-tech/cina-lawson-rejoint-le-conseil-africain-de-l-ia")],
    },
  );

  // ---- Senegal: signature of the WAICO agreement (16 Jul); AI in the 2027 budget report
  addFacts("sn",
    {
      topic: "Public sector", date: "2026-11",
      text: "The telecommunications and digital ministry's report on its 2027 draft budget says it will develop practical uses of AI in 2027. It says a first group of officials has been trained in AI, and that an AI Scaling Hub was launched with the Gates Foundation, with first uses in health, agriculture and education. It sets aside 475 million CFA francs for the Startup Act and 200 million for the Senegal Digital Factory.",
      note: "The report gives no separate amount for AI. The document carries no publication date; the date here is that of the budget debate.",
      level: "single",
      sources: [S("Ministry of Telecommunications and Digital Affairs (Senegal) - Rapport de présentation du projet de budget 2027 (PDF)", "https://www.vie-publique.sn/docs/20af2016-38f3-422b-b9a2-c95a8bc51add/rapport-presentation-projet-budget-2027-mtn-senegal.pdf")],
    },
    {
      topic: "International", date: "2026-07-16",
      text: "On 16 July 2026 in Shanghai, telecommunications and digital minister Samba Diouf signed the agreement creating the World Artificial Intelligence Cooperation Organization (WAICO), making Senegal one of its 29 founding states.",
      note: "Ratification was not reported.",
      level: "single",
      sources: [S("Social Net Link (via OSIRIS) - Gouvernance mondiale de l'IA : le Sénégal devient membre fondateur de la WAICO (18 Jul 2026)", "https://www.osiris.sn/gouvernance-mondiale-de-l-ia-le-senegal-devient-membre-fondateur-de-la-nouvelle.html")],
    },
  );

  // ---- Guinea: draft data governance strategy validated (30 Nov)
  addFacts("gn", {
    topic: "Strategy & readiness", date: "2026-11-30",
    text: "On 30 November 2026 in Conakry the Ministry of Communication, Digital Economy and Innovation had its draft National Data Governance Strategy validated at a workshop. It has seven pillars, including personal data protection, cybersecurity and links between state systems, and an indicative cost of US$72 million over four years. The national director for the digital economy said the growth of AI had made such a framework necessary.",
    note: "Still to go to the interministerial council and the Council of Ministers. The same report says the national data centre was not yet fully operational in September 2026, a year after its inauguration.",
    level: "single",
    sources: [S("Agence Ecofin (via OSIRIS) - Guinée : 72 millions $ pour mieux gérer les données publiques (3 Dec 2026)", "https://www.osiris.sn/guinee-72-millions-pour-mieux-gerer-les-donnees-publiques.html")],
  });

  // ---- Gabon: digitalisation strategy bill (15 Dec); social-media ordinance covering AI content (26 Feb)
  addFacts("ga",
    {
      topic: "Strategy & readiness", date: "2026-12-15",
      text: "On 15 December 2026 the Council of Ministers adopted a bill setting a national strategy for digitalisation and innovation. It creates admission rules for state digital projects and principles for digital cooperation, including sovereignty and the transfer of skills. The report on it does not mention AI.",
      note: "A bill, still to be passed by Parliament. The communiqué gave no details of its four pillars or its funding. It is separate from the draft framework law on AI presented on 18 December.",
      level: "single",
      sources: [S("Gabon Media Time - Gabon : vers l'adoption d'une stratégie nationale de digitalisation et d'innovation (16 Dec 2026)", "https://gabonmediatime.com/gabon-vers-ladoption-dune-strategie-nationale-de-digitalisation-et-dinnovation/")],
    },
    {
      topic: "Regulation", date: "2026-02-26",
      text: "On 26 February 2026 the Council of Ministers adopted a draft ordinance on the use of social networks that expressly covers content generated or amplified by AI systems. It sets out how administrative and judicial authorities can act against online content that poses a 'serious and immediate risk'. The media regulator had suspended social networks on 18 February.",
      note: "The ordinance's publication and final text were not found.",
      level: "single",
      sources: [S("Gabon Media Time - Réseaux sociaux : le gouvernement encadre l'usage des plateformes numériques et des contenus générés par l'IA (27 Feb 2026)", "https://gabonmediatime.com/reseaux-sociaux-le-gouvernement-encadre-lusage-des-plateformes-numeriques-et-des-contenus-generes-par-lia/")],
    },
  );

  // ---- Nigeria: central bank standards that cover AI (10 Mar); what the 2025 bill says on AI
  addFacts("ng",
    {
      topic: "Regulation", date: "2026-03-10",
      text: "On 10 March 2026 the Central Bank of Nigeria issued baseline standards for automated anti-money-laundering systems at banks, payment companies and other financial institutions. They encourage the use of AI and machine learning to spot suspicious transactions, and require oversight of such models, including yearly independent validation and alerts that investigators can explain. Banks have 18 months to comply and other institutions 24 months.",
      note: "The circular itself was not opened.",
      level: "corroborated",
      sources: [
        S("The Sun (Nigeria) - CBN unleashes AI surveillance on banks to track dirty money (11 Mar 2026)", "https://thesun.ng/cbn-unleashes-ai-surveillance-on-banks-to-track-dirty-money/"),
        S("allAfrica - La banque centrale du Nigeria impose des outils d'IA pour le contrôle de la lutte contre le blanchiment d'argent (17 Mar 2026)", "https://fr.allafrica.com/stories/202603170533.html"),
      ],
    },
    {
      topic: "Regulation", date: "2025",
      text: "The 2025 text of the National Digital Economy and E-Governance Bill has a part on the ethical governance of AI. The regulator could classify AI by level of risk with the minister's approval, accredit auditors, require audits and impact assessments, and suspend systems that pose imminent or serious risks. Penalties could reach ₦10 million or 2 percent of yearly gross revenue from Nigeria, whichever is higher. The minister would publish a yearly impact assessment report, and the regulator would set up sandboxes for testing AI.",
      note: "This is the text as introduced, not a law. The version at third reading in 2026 was not found and may differ.",
      level: "single",
      sources: [S("National Assembly of Nigeria - National Digital Economy and E-Governance Bill, 2025 (PDF)", "https://nass.gov.ng/documents/billdownload/11219.pdf")],
    },
  );

  // ---- Ghana: central bank rules on AI (Mar, Oct)
  addFacts("gh",
    {
      topic: "Regulation", date: "2026-10",
      text: "In October 2026 the Governor of the Bank of Ghana, Johnson Pandit Asiama, said the bank was developing a directive on the use of AI in the financial sector. It is meant to allow responsible testing while requiring governance over the whole life of an AI system. The Governor named data quality, model risk, cybersecurity and consumer protection as the main risks.",
      note: "No draft or date for the directive was given.",
      level: "single",
      sources: [S("Ghana News Agency - BoG develops AI rules for financial sector (10 Oct 2026)", "https://gna.org.gh/2026/10/bog-develops-ai-rules-for-financial-sector/")],
    },
    {
      topic: "Regulation", date: "2026-03",
      text: "In March 2026 the Bank of Ghana launched a revised Cyber and Information Security Directive for financial institutions, replacing a 2018 framework. The Governor said it introduces governance frameworks for AI, stronger security rules for cloud computing and requirements that vary with an institution's size and risk.",
      note: "The directive itself was not opened.",
      level: "single",
      sources: [S("allAfrica - Ghana: BoG launches new cyber security directive to safeguard financial sector (31 Mar 2026)", "https://allafrica.com/stories/202603310611.html")],
    },
  );

  // ---- Gambia: what the master plan recommends, from the plan itself
  addFacts("gm", {
    topic: "Strategy & readiness", date: "2024",
    text: "The published National Digital Economy Master Plan says The Gambia has never had an AI policy or strategy and recommends drawing one up in the plan's second year. It would cover research, start-ups, talent and guidelines for ethical and responsible use. The plan also recommends a National AI Research Centre and a government chatbot.",
    note: "The file on the ministry's site is titled 2024–2034; other sources give the plan's period as 2023–2033. No AI policy was found by 31 December 2026.",
    level: "single",
    sources: [S("Ministry of Communications and Digital Economy (The Gambia) - National Digital Economy Master Plan 2024–2034 (PDF)", "https://mocde.gov.gm/wp-content/uploads/2024/05/National-Digital-Economy-Masterplan.pdf")],
  });

  // ---- Liberia: presidential technology office (22 Apr)
  addFacts("lr", {
    topic: "Institutions", date: "2026-04-22",
    text: "Executive Order No. 163, signed by President Joseph Boakai on 22 April 2026, created an Office of Technology, Digitalization and Innovation in the Office of the President. It is to coordinate digital government, set technical standards and clear major state technology purchases. The order runs for one year, during which the government is to seek a permanent law, and gives the office 180 days to submit a roadmap.",
    note: "The Executive Mansion's account does not mention AI. No report of the roadmap was found.",
    level: "corroborated",
    sources: [
      S("Executive Mansion of Liberia - President Boakai issues landmark Executive Order No. 163 to launch national digitalization drive (28 Apr 2026)", "https://emansion.gov.lr/node/9180"),
      S("Liberian Observer (via allAfrica) - Boakai declares July 21 'Liberia Technology Summit Day' to drive digital transformation (22 Jul 2026)", "https://allafrica.com/stories/202607220299.html"),
    ],
  });

  // ---- Côte d'Ivoire: AI session at the National Assembly (12 Oct)
  addFacts("ci", {
    topic: "Public sector", date: "2026-10-12",
    text: "On 12 October 2026 the National Assembly held an AI training session for its members. Its president, Patrick Achi, said AI could help members analyse files, examine budgets and prepare hearings, but could not replace their judgement or mandate. Digital minister Djibril Ouattara said more than 2,000 public officials were to be trained in AI by the end of 2027.",
    level: "single",
    sources: [S("Koaci - Côte d'Ivoire : Assemblée nationale, Patrick Achi ouvre la voie à l'intelligence artificielle dans le travail parlementaire (12 Oct 2026)", "https://www.koaci.com/index.php/article/2026/10/12/cote-divoire/politique/cote-divoire-assemblee-nationale-patrick-achi-ouvre-la-voie-a-lintelligence-artificielle-dans-le-travail-parlementaire_201534.html")],
  });

  // ---- Central African Republic: World Bank digital programme with AI services (Sep)
  addFacts("cf", {
    topic: "Public sector", date: "2026-09",
    text: "In September 2026 a World Bank mission in Bangui prepared the Central African Republic's part of the Central Africa regional digital integration programme (CARDIP), due to start in April 2027. The programme covers connectivity, data centres, cloud services and digital identity, and envisages public services that use AI, such as multilingual assistants and decision-support tools.",
    note: "The AI services are described for the programme as a whole; what the country will receive was not set out.",
    level: "single",
    sources: [S("Agence Ecofin (via OSIRIS) - Centrafrique : connectivité, services publics, données – les chantiers du CARDIP de la Banque mondiale (15 Sep 2026)", "https://osiris.sn/centrafrique-connectivite-services-publics-donnees-les-chantiers-du-cardip-de.html")],
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.alwihdainfo.com/tshd-ttjh-nhw-ryd-ldhk-lstn-y-b-dd-wl-strtyjy-wtny-lt-zyz-lthwl-lrqmy/": "https://storage.ghost.io/c/c3/f0/c3f09db4-2ccd-4dca-90bb-45836ef771ee/content/images/size/w1200/2026/12/1000099698.jpg",
    "https://beninwebtv.bj/benin-pacte-numerique-400-milliards-financement-2033/": "https://beninwebtv.bj/wp-content/uploads/wpwap-preview/og-632407-626841-1795904043.jpg",
  });
})();
