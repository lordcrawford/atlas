// Archipelago: news and status sweep for 21–29 November 2026 (africa1). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Mauritania: employment agency AI platforms
  addNews("mr", {
    date: "2026-11-26", title: "Employment agency launches three AI job-matching platforms",
    summary: "The National Employment Agency (Techghil) launched three AI-based platforms for skills assessment, career guidance and matching job seekers with employers. The employment minister opened the launch in Nouakchott and said human oversight stays in assessment and selection.",
    level: "single",
    sources: [S("Madar - Techghil agency: 3 AI platforms and 4 job integration programmes (26 Nov 2026)", "https://madar.mr/mauritanie/mauritania-techghil-employment-agency-launches-ai-job-platforms-four-integration-programmes-20261126")],
  });

  // ---- Earlier gaps (before the window), read and added on request

  // ---- Tunisia: national AI strategy 2026–2030
  const tnStrategy = [
    S("Prime Ministry of Tunisia - Transformation numérique : 114 projets en cours et lancement imminent de l'application « Khadamet » (15 Aug 2026)", "https://www.pm.gov.tn/en/node/3139"),
    S("Tunisie Numérique - Conseil ministériel restreint consacré au suivi de l'avancement des projets de transformation numérique (15 Aug 2026)", "https://www.tunisienumerique.com/conseil-ministeriel-restreint-consacre-au-suivi-de-lavancement-des-projets-de-transformation-numerique/"),
    S("La Presse (via allAfrica) - IA : le pays entre dans le Top 30 mondial des publications scientifiques (15 Aug 2026)", "https://fr.allafrica.com/stories/202608150179.html"),
  ];
  const tnValidated = [
    S("Tunis Afrique Presse (via allAfrica) - Espace numérique : des outils de contrôle parental gratuits pour protéger les enfants (19 Nov 2026)", "https://fr.allafrica.com/stories/202611190283.html"),
  ];
  addNews("tn",
    {
      date: "2026-11-19", title: "Minister says the national AI strategy is validated",
      summary: "Communication Technologies Minister Sofiène Hemissi told a joint plenary of the two chambers, during the 2027 budget debate, that Tunisia has validated its national AI strategy and begun implementing it.",
      level: "single", sources: tnValidated,
      note: "No date or instrument of validation was given. La Presse's report of the same session could not be loaded.",
    },
    {
      date: "2026-08-15", title: "National AI strategy 2026–2030 presented to ministers",
      summary: "At a restricted ministerial council chaired by Head of Government Sarra Zaafrani Zenzri, Minister Sofiène Hemissi presented the main lines of the national AI strategy for 2026–2030. It frames AI use around privacy, constitutional rights and national digital sovereignty.",
      level: "verified", sources: tnStrategy,
    },
  );
  addFacts("tn",
    {
      topic: "Strategy & readiness", date: "2026-11-19",
      text: "On 19 November 2026 the communication technologies minister told parliament that Tunisia had validated its national AI strategy and begun implementing it.",
      level: "single", sources: tnValidated,
    },
    {
      topic: "Strategy & readiness", date: "2026-08-15",
      text: "A national AI strategy for 2026–2030 was presented at a restricted ministerial council on 15 August 2026. It sets AI development within respect for privacy, constitutional rights and national digital sovereignty. No formal adoption was reported at that meeting.",
      level: "verified", sources: tnStrategy,
    },
  );

  // ---- Seychelles: Digital and AI Strategy 2026–2031
  const scStrategy = [
    S("State House Seychelles - Cabinet Business, Wednesday 28 October 2026 (29 Oct 2026)", "https://statehouse.gov.sc/cabinet-decisions/7318/cabinet-business-wednesday-28-october-2026"),
    S("We Are Tech Africa - Seychelles plans sovereign cloud, two data centers under digital strategy (31 Oct 2026)", "https://www.wearetech.africa/en/fils-uk/news/public-management/seychelles-plans-sovereign-cloud-two-data-centers-under-digital-strategy"),
  ];
  addNews("sc", {
    date: "2026-10-28", title: "Cabinet approves Digital and AI Strategy 2026–2031",
    summary: "Cabinet approved the Digital and AI Strategy 2026–2031 as the national framework for digital and AI transformation, with an inter-ministerial coordination committee chaired by the ICT minister. It also approved a sovereign government cloud on two in-country data centres.",
    level: "corroborated", sources: scStrategy,
  });
  addFacts("sc",
    {
      topic: "Strategy & readiness", date: "2026-10-28",
      text: "Cabinet approved the Digital and AI Strategy 2026–2031 on 28 October 2026 as the national framework for digital and AI transformation through 2031. An Inter-Ministerial Digital and AI Coordination Committee, chaired by the minister responsible for ICT, oversees it.",
      level: "corroborated", sources: scStrategy,
    },
    {
      topic: "Compute & infrastructure", date: "2026-10-28",
      text: "Cabinet approved a Government Cloud and Datacenter Project: a sovereign, in-country government cloud on two geographically separate data centres, built in two phases. The second phase adds cloud and AI computing capacity.",
      level: "corroborated", sources: scStrategy,
    },
  );

  // ---- Rwanda: National AI Agency leadership
  const rwAgency = [
    S("The New Times - National AI Agency gets new leaders (28 Oct 2026)", "https://www.newtimes.co.rw/article/40027/news/technology/national-ai-agency-gets-new-leaders"),
  ];
  addNews("rw", {
    date: "2026-10-27", title: "President appoints National AI Agency leadership",
    summary: "President Paul Kagame appointed Olivier Twagirayezu as Chief Operations Officer, Jessica Ingabire as Chief Delivery Officer and Robert Kayinamura as Chief Strategy and Partnerships Officer of the National AI Agency.",
    level: "single", sources: rwAgency,
    note: "No director general was named. allAfrica carries the same New Times story.",
  });
  addFacts("rw", {
    topic: "Institutions", date: "2026-10-27",
    text: "On 27 October 2026 President Kagame appointed the National AI Agency's first senior officials: a chief operations officer, a chief delivery officer and a chief strategy and partnerships officer.",
    level: "single", sources: rwAgency,
  });

  // ---- Benin: AI advisers in ministries
  const bjAdvisers = [
    S("Secrétariat général du Gouvernement - Compte rendu du Conseil des ministres du 4 novembre 2026", "https://sgg.gouv.bj/cm/2026-11-04/"),
    S("Bénin Web TV - Pourquoi le gouvernement installe des spécialistes de l'intelligence artificielle dans les ministères (22 Nov 2026)", "https://beninwebtv.bj/benin-pourquoi-le-gouvernement-installe-des-specialistes-de-lintelligence-artificielle-dans-les-ministeres/"),
  ];
  addNews("bj", {
    date: "2026-11-04", title: "Cabinet names AI advisers in ten ministries",
    summary: "The Council of Ministers appointed technical advisers on artificial intelligence in ten ministries, from foreign affairs and the interior to finance and energy. The digital minister said sector ministries set their AI needs while his ministry provides technical support and infrastructure.",
    level: "corroborated", sources: bjAdvisers,
  });
  addFacts("bj", {
    topic: "Public sector", date: "2026-11-04",
    text: "On 4 November 2026 the Council of Ministers appointed a technical adviser on AI in each of ten ministries. The digital transformation ministry's adviser covers responsible and inclusive AI and the national AI strategy.",
    level: "corroborated", sources: bjAdvisers,
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://madar.mr/mauritanie/mauritania-techghil-employment-agency-launches-ai-job-platforms-four-integration-programmes-20261126": "https://madar.mr/api/karna/media?key=f4a0bb95-7c39-4c3a-9c40-e72e185cfdef.jpg",
    "https://www.tunisienumerique.com/conseil-ministeriel-restreint-consacre-au-suivi-de-lavancement-des-projets-de-transformation-numerique/": "https://www.tunisienumerique.com/wp-content/uploads/2025/11/kasbah-1000x600.jpg",
    "https://www.wearetech.africa/en/fils-uk/news/public-management/seychelles-plans-sovereign-cloud-two-data-centers-under-digital-strategy": "https://www.wearetech.africa/media/k2/items/cache/40b2af420c02cf3661fc9637b80534e5_XL.jpg",
    "https://www.newtimes.co.rw/article/40027/news/technology/national-ai-agency-gets-new-leaders": "https://www.newtimes.co.rw/thenewtimes/uploads/images/2026/10/28/117679.jpeg",
    "https://beninwebtv.bj/benin-pourquoi-le-gouvernement-installe-des-specialistes-de-lintelligence-artificielle-dans-les-ministeres/": "https://beninwebtv.bj/wp-content/uploads/wpwap-preview/og-625466-593438-1779886376.jpg",
  });
})();
