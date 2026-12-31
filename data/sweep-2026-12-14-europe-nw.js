// Archipelago: news sweep and audit, 14 Dec 2026, europe-nw. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Slovakia: AI Act implementing law passed
  const skLaw = [
    S("MIRRI - Parlament schválil národný rámec pre AI a dáta: jasné pravidlá, druhá šanca pre firmy a priestor pre inovácie (8 Dec 2026)", "https://mirri.gov.sk/aktuality/splnomocnenec-vlady-pre-ai/parlament-schvalil-narodny-ramec-pre-ai-a-data-jasne-pravidla-druha-sanca-pre-firmy-a-priestor-pre-inovacie/"),
    S("TASR (Teraz.sk) - Dohľad nad umelou inteligenciou má koordinovať ministerstvo investícií (8 Dec 2026)", "https://www.teraz.sk/ekonomika/dohlad-nad-umelou-inteligenciou-ma-koo/1013743-clanok.html"),
  ];
  addNews("sk", {
    date: "2026-12-08", title: "Parliament passes Slovakia's AI Act implementing law",
    summary: "The National Council gave final approval to the law on state administration of AI and EU data rules. The investment and informatisation ministry (MIRRI) becomes the general AI market supervisor and single point of contact, with a National Centre for AI and Data inside the ministry. The law is due to take effect on 1 January 2027.",
    level: "corroborated",
    note: "Neither source gives the vote count. The law was signed and published on 19 December 2026 as Act No. 343/2026 (see the later entry).",
    sources: skLaw,
  });
  addFacts("sk", {
    topic: "Regulation", date: "2026-12-08",
    text: "On 8 December 2026 the National Council passed the law on state administration in artificial intelligence and European data regulation, due to take effect on 1 January 2027. MIRRI becomes the general AI Act market-surveillance authority and single point of contact, and a National Centre for AI and Data is to be built up inside the ministry. The National Security Authority, the data protection office, the Inspection Service Office and the justice ministry supervise selected areas. The law provides for an AI regulatory sandbox and a 'second chance' that lets firms fix breaches under set conditions without automatically waiving penalties. It is expected to cost €8.24 million and 68 public-sector posts in 2027.",
    level: "corroborated",
    note: "The President signed the law, and it was published on 19 December 2026 as Act No. 343/2026 (see the later entry).",
    sources: skLaw,
  });

  // ---- Belgium: AI Act authority still not designated
  addFacts("be", {
    topic: "Regulation", date: "2026-12-02",
    text: "When the EU ban on AI 'nudification' tools took effect on 2 December 2026, Belgium had still not formally designated its AI Act supervisor. Digitalisation Minister Vanessa Matz's office said Belgium had chosen a sector-by-sector approach with BIPT in the central role, had told the European Commission of the structure and had set aside budget for BIPT. A bill still has to be voted in the Chamber, with no date set.",
    level: "single",
    sources: [S("DH Les Sports+ (Belga) - L'interdiction des \"outils de nudification\" entre en vigueur (2 Dec 2026)", "https://www.dhnet.be/dernieres-depeches/2026/12/02/linterdiction-des-outils-de-nudification-entre-en-vigueur-4QHNG65JOZGONIENLORRTYV34I/")],
  });

  // ---- Austria: no AI Act authority bill (older gap)
  addFacts("at", {
    topic: "Regulation", date: "2026-07-30",
    text: "On 30 July 2026 the Greens criticised the government for having no AI supervisory authority a year after the AI Act's August 2025 deadline, and no government bill to create one. The Federal Chancellery said it could not yet give a date for a consultation draft because talks were continuing, and that firms and public bodies had to follow the AI Act whether or not an Austrian authority was named.",
    level: "single",
    sources: [S("ORF - Grüne kritisieren fehlende KI-Aufsicht (30 Jul 2026)", "https://orf.at/stories/3437724/")],
  });

  // ---- Ireland: Digital Ireland strategy and the October 2026 enterprise AI measures (older gaps)
  addFacts("ie", {
    topic: "Economy", date: "2026-10-14",
    text: "On 14 October 2026, around the International AI Summit in Dublin, the enterprise department set out its 'Intelligence: Applied' agenda: 10 AI Sectoral Champions, €21 million for an AI Startup Accelerator Programme, an expanded Enterprise Ireland 'Make AI Work' programme and digital and AI grants for small firms. The AI Office of Ireland is to set up a National AI Literacy Taskforce and run the AI regulatory sandbox.",
    level: "single",
    sources: [S("DETE - Ireland secures international backing for Dublin Declaration on Trusted AI (14 Oct 2026)", "https://enterprise.gov.ie/en/news-and-events/department-news/2026/october/10152026.html")],
  });
  addFacts("ie", {
    topic: "Strategy & readiness", date: "2026-02",
    text: "In February 2026 the government published Digital Ireland, a national digital and AI strategy that sets the goal of making Ireland a digital leader and a global AI hub. On 13 October 2026 the Taoiseach was due to ask the Cabinet to set up a Cabinet committee on AI, chaired by him, to look at AI's effects on society, the economy and jobs and at how it is regulated and used in the public service.",
    level: "single",
    note: "The report does not say whether the Cabinet approved the committee. The government's own strategy pages could not be read (access refused) when checked on 14 December 2026.",
    sources: [S("The Irish Times - Taoiseach to chair new Cabinet AI committee on regulation and impact of technology (13 Oct 2026)", "https://www.irishtimes.com/politics/2026/10/13/taoiseach-to-chair-new-cabinet-ai-committee-on-regulation-and-impact-of-technology/")],
  });
})();
