// Archipelago: news sweep and audit, 24 Dec 2026, africa-wc. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Gabon: strategy and draft framework law presented (18 Dec); emerging-technologies directorate (May, older gap)
  const gaStrategy = [
    S("Digital Business Africa - Gabon IA 2030 : le pays présente sa stratégie nationale d'intelligence artificielle et prépare une loi-cadre pour réguler l'IA (21 Dec 2026)", "https://www.digitalbusiness.africa/gabon-ia-2030-le-pays-presente-sa-strategie-nationale-dintelligence-artificielle-et-prepare-une-loi-cadre-pour-reguler-lia/"),
    S("Gabon Media Time - Gabon : les assises nationales de l'IA prévues en mars 2027 (21 Dec 2026)", "https://gabonmediatime.com/gabon-les-assises-nationales-de-lia-prevues-en-mars-2027/"),
  ];
  addNews("ga", {
    date: "2026-12-18", title: "Gabon presents its AI strategy work and a draft AI framework law",
    summary: "The digital economy minister chaired the presentation of the design work for the National AI Strategy 2026–2030, its implementation roadmap and a draft framework law on AI regulation. Nothing was adopted; national AI assises are planned for March 2027.",
    level: "corroborated", sources: gaStrategy,
  });
  addFacts("ga",
    {
      topic: "Strategy & readiness", date: "2026-12-18",
      text: "On 18 December 2026 in Libreville, Digital Economy Minister Mark-Alexandre Doumba chaired the presentation of the design work for the National AI Strategy 2026–2030, called 'Gabon IA 2030' and prepared with UNDP's technical support. Three texts were presented: the national strategic orientations, an implementation roadmap and a draft framework law on the regulation of AI. The next step announced is a national AI conference (Assises nationales de l'intelligence artificielle) in March 2027.",
      note: "Not adopted. As of 21 December the ministry had not published the draft law's provisions or timetable, or the strategy's budget, targets and indicators.",
      level: "corroborated", sources: gaStrategy,
    },
    {
      topic: "Institutions", date: "2026-05-22",
      text: "The Council of Ministers of 22 May 2026 adopted a decree creating a Directorate-General for Emerging Technologies (DGTE) under the digital economy ministry. It is to draw up and oversee public policy on digitalisation, technological innovation and the responsible use of AI, with central directorates and offices in the provinces. A second decree set rules and a label for start-ups.",
      note: "Reported from the Council's communiqué; the decree's number and publication in the official journal were not found.",
      level: "corroborated",
      sources: [
        S("Digital Business Africa - Numérique et IA : le Gabon renforce son écosystème (25 May 2026)", "https://www.digitalbusiness.africa/numerique-et-ia-le-gabon-cree-une-direction-generale-des-technologies-emergentes-pour-structurer-son-ambition-digitale/"),
        S("Gabonreview - IA, startups, Gabon Fiber : le gouvernement pose enfin l'architecture de sa politique numérique (29 May 2026)", "https://www.gabonreview.com/ia-startups-gabon-fiber-le-gouvernement-pose-enfin-larchitecture-de-sa-politique-numerique/"),
      ],
    },
  );

  // ---- Sahel states: draft framework convention on digital and postal cooperation, which covers AI (27 Nov)
  const aesConvention = [S("APA News - AES : validation d'une convention-cadre sur le numérique et les postes (29 Nov 2026)", "https://fr.apanews.net/technologies/aes-validation-dune-convention-cadre-sur-le-numerique-et-les-postes/")];
  const aesFact = (own) => ({
    topic: "International", date: "2026-11-27",
    text: "On 27 November 2026 in Ouagadougou the ministers for digital affairs and posts of Burkina Faso, Mali and Niger validated a draft framework convention on cooperation in the two sectors within the Confederation of Sahel States. " + own + " It covers interconnected infrastructure and platforms, connectivity, cybersecurity, e-government, AI, innovation and training, and sets up a technical committee to prepare projects and follow them up.",
    note: "A draft validated by ministers; its signature or entry into force was not reported.",
    level: "single", sources: aesConvention,
  });

  // ---- Burkina Faso: task force for a sovereign language model (14 Dec)
  const bfTaskForce = [S("APA News - Burkina : 40 experts pour développer une IA souveraine (15 Dec 2026)", "https://fr.apanews.net/technologies/burkina-40-experts-pour-developper-une-ia-souveraine/"),
    S("Sika Finance - Burkina Faso : 40 experts locaux et de la diaspora mobilisés pour concevoir un modèle d'IA indépendant (Dec 2026)", "https://www.sikafinance.com/marches/burkina-faso-40-experts-locaux-et-de-la-diaspora-mobilises-pour-concevoir-un-modele-dia-independant_66411"),
  ];
  addNews("bf", {
    date: "2026-12-14", title: "Burkina Faso names 40 experts to build a sovereign AI model",
    summary: "The digital ministry said it had picked 40 specialists living in nine countries, out of 152 applicants, for a task force that is to build a language model for the administration and citizens.",
    level: "corroborated", sources: bfTaskForce,
  });
  addFacts("bf",
    {
      topic: "Research & models", date: "2026-12-14",
      text: "On 14 December 2026 the Ministry of Digital Transition, Posts and Electronic Communications announced that 40 specialists living in nine countries, some of them Burkinabè abroad, had been chosen from 152 applicants for a task force to develop a sovereign language model for the administration and citizens. They work in five teams: one sets needs and direction, one coordinates the work with the national AI roadmap, one proposes uses, one builds the data corpora and trains, evaluates and deploys the model, and one tests it.",
      note: "No budget, computing resources or delivery date were given. Sika Finance reports that the team will adapt an existing language model rather than build one from nothing, starting with Mooré and Fulfuldé, and dates the announcement 15 December.",
      level: "corroborated", sources: bfTaskForce,
    },
    aesFact("Burkina Faso's digital minister, Aminata Zerbo-Sabané, said an action plan would follow."),
  );

  // ---- Mali, Niger: the same draft convention
  addFacts("ml", aesFact("Mali was represented by Alhamdou Ag Ilyene, Minister of Communication, Digital Economy and Modernisation of the Administration."));
  addFacts("ne", aesFact("It was validated on the sidelines of Burkina Faso's 21st Digital Week."));

  // ---- Sierra Leone: World Bank AI readiness diagnostic published (Nov); Nigeria memoranda (Nov 2025, older gap)
  const slDiagnostic = [S("World Bank - Sierra Leone AI Readiness Diagnostic (17 Nov 2026)", "https://www.worldbank.org/en/country/sierraleone/publication/sierra-leone-ai-readiness-diagnostic")];
  const ngSl = [
    S("Ministry of Communication, Technology and Innovation (Sierra Leone) - Joint communiqué: Nigeria–Sierra Leone Digital Economy Bilateral Mission (23 Nov 2025)", "https://mocti.gov.sl/joint-communique-nigeria-sierra-leone-digital-economy-bilateral-mission/"),
    S("Federal Ministry of Communications, Innovation and Digital Economy (Nigeria) - Joint communiqué: Nigeria–Sierra Leone Digital Economy & Trade Mission (23 Nov 2025)", "https://fmcide.gov.ng/joint-communique-nigeria-sierra-leone-digital-economy-trade-mission/"),
  ];
  const ngSlFact = {
    topic: "International", date: "2025-11-22",
    text: "At a bilateral digital economy mission in Freetown on 21–22 November 2025, led by ministers Bosun Tijani of Nigeria and Salima Bah of Sierra Leone, the two governments signed memoranda on cooperation in digital public infrastructure, AI and emerging technologies, and talent development, and agreed to set up a joint technical working group. One memorandum is a partnership on AI research, talent and model localisation between Sierra Leone's communications ministry, Nigeria's National Information Technology Development Agency, the Nigerian firm Awarri and Sierra Leone's Christex Foundation.",
    note: "Both links carry versions of the two governments' joint communiqué, so they count as one source. No report on the working group's later work was found when checked on 24 Dec 2026.",
    level: "single", sources: ngSl,
  };
  addNews("sl", {
    date: "2026-11-17", title: "World Bank publishes Sierra Leone's AI readiness diagnostic",
    summary: "The diagnostic, prepared with the communications ministry after consultations with more than 60 institutions, sets out a sequenced roadmap to inform the national AI strategy. The Bank calls it its first country-level AI readiness diagnostic.",
    level: "single", sources: slDiagnostic,
  });
  addFacts("sl",
    {
      topic: "Strategy & readiness", date: "2026-11-17",
      text: "In November 2026 the World Bank published the Sierra Leone AI Readiness Diagnostic, which it calls its first country-level AI readiness diagnostic. It was prepared with the Ministry of Communication, Technology and Innovation after consultations with more than 60 institutions, to inform the national AI strategy. It finds AI adoption at an early stage: 4G covered about 82 percent of the population in 2024 but only 25 percent used the internet. Its roadmap covers the legal and institutional setting for responsible AI, data systems including a local-language data library, connectivity, devices, electricity and computing access, and AI skills.",
      note: "The page is dated 17 November 2026. The national AI strategy itself had not been issued when checked on 24 Dec 2026.",
      level: "single", sources: slDiagnostic,
    },
    ngSlFact,
  );

  // ---- Nigeria: older gaps (bill hearing, language model, public-services assistant, sovereign cloud rules, Sierra Leone memoranda)
  addFacts("ng",
    {
      topic: "Compute & infrastructure", date: "2026-08",
      text: "In August 2026 the National Information Technology Development Agency signed three instruments under the National Sovereign Cloud Initiative: a National Cloud Computing Guideline, a National Cloud Technical Guideline and a National Digital Infrastructure Assurance Framework. It also presented a National Cloud Investment Strategy. The agency said the framework is meant to make Nigeria a regional hub for cloud services, data centres and AI infrastructure, and that it would set up a Sovereign Cloud Governance Committee and, by October 2026, a platform to certify and regulate cloud and digital infrastructure providers.",
      note: "The report does not give the date of the signing. Whether the platform opened in October 2026 was not checked.",
      level: "single",
      sources: [S("Arise News - NITDA unveils sovereign cloud framework to strengthen Nigeria's AI, data centre infrastructure (5 Aug 2026)", "https://www.arise.tv/nitda-unveils-sovereign-cloud-framework-to-strengthen-nigerias-ai-data-centre-infrastructure/")],
    },
    {
      topic: "Public sector", date: "2026-05",
      text: "In May 2026 the government launched GovGuideNigeria, an AI assistant that answers questions about public services by WhatsApp and on the web in English, Hausa, Igbo and Yoruba. It draws on information from more than 35 federal ministries and over 60 agencies and was built with the National Centre for Artificial Intelligence and Robotics, Meta and the Nigerian firm Publica AI.",
      level: "single",
      sources: [S("ITWeb Africa - Nigeria unveils AI public services platform (22 May 2026)", "https://itweb.africa/article/nigeria-unveils-ai-public-services-platform/wbrpO7g2Q9YvDLZn")],
    },
    ngSlFact,
    {
      topic: "Regulation", date: "2025-11-10",
      text: "On 10 November 2025 the Senate and House committees held a one-day public hearing in Abuja on the National Digital Economy and E-Governance Bill 2025, which they had drafted jointly. The committee chairs said both chambers would pass it at third reading that week, and communications minister Bosun Tijani said the President was waiting to sign it.",
      note: "That timetable was missed: the bill was still at third reading in the Senate in late October 2026, and no passage or assent had been reported when this was checked on 31 December 2026.",
      level: "single",
      sources: [S("National Assembly Library Trust Fund - Digital Economy Bill Poised for Presidential Assent (11 Nov 2025)", "https://naltf.gov.ng/digital-economy-bill-poised-for-presidential-assent/")],
    },
    {
      topic: "Research & models", date: "2025-09-20",
      text: "On 20 September 2025, on the sidelines of the UN General Assembly in New York, the communications ministry announced N-ATLAS (Nigerian Atlas for Languages and AI at Scale), an open-source multilingual large language model built with the Nigerian firm Awarri to understand and generate Nigerian languages.",
      note: "The ministry's release does not list the languages covered or the model's size.",
      level: "single",
      sources: [S("Federal Ministry of Communications, Innovation and Digital Economy - Nigeria launches landmark AI model powered by Awarri to advance languages and AI at scale (21 Sep 2025)", "https://fmcide.gov.ng/nigeria-launches-landmark-ai-model-powered-by-awarri-to-advance-languages-and-ai-at-scale/")],
    },
  );

  // ---- Benin: mid-term review of the AI strategy scheduled; university-sector memorandum in China
  addFacts("bj",
    {
      topic: "Strategy & readiness", date: "2026-12-09",
      text: "A mid-term evaluation of the National AI and Big Data Strategy 2023–2027 is under way. The procurement plan of the World Bank-funded West Africa regional digital integration programme (WARDIP2), updated on 9 December 2026, puts its expected completion at 27 February 2027 and its cost at about US$100,000. The same plan lists a US$100,000 study on regulating emerging networks and technologies such as AI as in progress, and two studies for a national data strategy as cancelled.",
      note: "Bénin Web TV reports from the procurement plan, which was not opened. The dates are planning dates, not confirmation that the report has been delivered.",
      level: "single",
      sources: [S("Bénin Web TV - Intelligence artificielle au Bénin : l'évaluation de la stratégie 2023-2027 programmée pour février 2027 (12 Dec 2026)", "https://beninwebtv.bj/benin-intelligence-artificielle-evaluation-strategie-2027/")],
    },
    {
      topic: "Skills & education", date: "2026-11-11",
      text: "On 11 November 2026 in Wuhan, at the China-Africa Education Innovation and Development Forum, higher education minister Sèdami Medegan Fagla signed a memorandum with the Sino-North Africa Education Innovation Association, a grouping of Chinese universities, training institutes and companies, on academic exchanges with an emphasis on AI. Benin was also named the first pilot country of an AI training initiative of that network, described as having UNESCO's technical support.",
      note: "The partner is an association, not the Chinese government. No funding or start date was given.",
      level: "single",
      sources: [S("Bénin Web TV - Le Bénin signe un accord stratégique en Chine et devient premier pays pilote d'une initiative sur l'intelligence artificielle (13 Nov 2026)", "https://beninwebtv.bj/le-benin-signe-un-accord-strategique-en-chine-et-devient-premier-pays-pilote-dune-initiative-sur-lintelligence-artificielle/")],
    },
  );

  // ---- Senegal: partnership with the Gates Foundation on AI and digital public infrastructure (29 Oct, missed earlier)
  const snGates = [S("Agence de Presse Sénégalaise (via allAfrica) - Le pays et la Fondation Gates en partenariat pour accélérer le déploiement de l'IA dans des secteurs prioritaires (30 Oct 2026)", "https://fr.allafrica.com/stories/202610300388.html")];
  addNews("sn", {
    date: "2026-10-29", title: "Senegal and the Gates Foundation launch an AI and digital infrastructure partnership",
    summary: "The partnership covers large-scale deployment of AI applications, digital public infrastructure including digital identity, and a delivery unit to follow priority digital projects. Pilots are planned in agriculture, health and education.",
    level: "single", sources: snGates,
  });
  addFacts("sn", {
    topic: "Public sector", date: "2026-10-29",
    text: "On 29 October 2026 in Dakar the government and the Gates Foundation launched a partnership under the New Deal Technologique with three parts: deploying AI applications at scale, digital public infrastructure including a digital identity base, and a 'Delivery Unit' to carry out, follow and measure priority digital projects with the ministries concerned. Telecommunications and Digital Minister Samba Diouf said pilot applications would cover agriculture, health and education.",
    note: "No amount was reported. At the launch an interior ministry cyber official warned against depending on imported AI that the country does not control.",
    level: "single", sources: snGates,
  });

  // ---- Cameroon: signature of the WAICO founding act (16 Jul, missed earlier)
  addFacts("cm", {
    topic: "International", date: "2026-07-16",
    text: "On 16 July 2026 in Shanghai, Posts and Telecommunications Minister Minette Libom Li Likeng signed for the government the founding act of the World Organization for Cooperation in AI (WAICO), the China-based intergovernmental body. Cameroon's telecoms regulator describes the country as one of 29 founding member states, ten of them African.",
    note: "Ratification was not reported.",
    level: "corroborated",
    sources: [
      S("Agence de Régulation des Télécommunications (Cameroon) - Cameroon joins the founding states of WAICO: a strategic step toward global AI governance (17 Jul 2026)", "https://art.cm/fr/node/247015"),
      S("Journal du Cameroun - IA : le Cameroun parmi les 29 membres fondateurs de l'organisation internationale WAICO (17 Jul 2026)", "https://fr.journalducameroun.com/ia-le-cameroun-parmi-les-29-membres-fondateurs-de-lorganisation-internationale-waico/"),
      S("Digital Business Africa - Gouvernance mondiale de l'IA : le Cameroun devient membre fondateur de la WAICO (17 Jul 2026)", "https://www.digitalbusiness.africa/gouvernance-mondiale-de-lia-le-cameroun-devient-membre-fondateur-de-la-waico/"),
    ],
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.digitalbusiness.africa/gabon-ia-2030-le-pays-presente-sa-strategie-nationale-dintelligence-artificielle-et-prepare-une-loi-cadre-pour-reguler-lia/": "https://www.digitalbusiness.africa/wp-content/uploads/2026/12/Strategie-IA-Gabon-2.jpg",
    "https://fr.apanews.net/technologies/burkina-40-experts-pour-developper-une-ia-souveraine/": "https://fr.apanews.net/wp-content/uploads/sites/2/2026/12/image-1-1-2.png",
    "https://www.worldbank.org/en/country/sierraleone/publication/sierra-leone-ai-readiness-diagnostic": "https://www.worldbank.org/content/dam/photos/780x439/2026/nov-1/sierra-leone-ai-readiness-diagnostic-1.jpg",
  });
})();
