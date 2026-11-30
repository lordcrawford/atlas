// Archipelago: news and status sweep for 21–29 November 2026 (europe1-b). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Estonia: AI agent code bill approved and sent to the Riigikogu (record gap, 12 Nov)
  const eeAgentCode = [
    S("Valitsus.ee - Valitsuse 12.11.26 istungi kommenteeritud päevakord (12 Nov 2026)", "https://valitsus.ee/uudised/valitsuse-121126-istungi-kommenteeritud-paevakord"),
    S("e-Residency - How Estonia's AI strategy is shaping the future (20 Nov 2026)", "https://www.e-resident.gov.ee/blog/posts/estonia-ai-strategy/"),
    S("Riigikogu - Riigikogu eelinfo 23.–29. novembrini (Nov 2026)", "https://www.riigikogu.ee/pressiteated/riigikogu-eelinfo-23-29-novembrini-2/"),
  ];
  addNews("ee", {
    date: "2026-11-12", title: "Government sends the AI agent code bill to the Riigikogu",
    summary: "The government approved a bill amending the Public Information Act to create an 'agent code', a unique code linked to a person that shows when an AI agent is acting on their behalf. The bill (1092 SE) is before the Riigikogu, where the constitutional committee discussed it with the economy minister on 23 November.",
    level: "corroborated",
    sources: eeAgentCode,
    note: "The government agenda lists the bill for the 12 November session; the approval itself is stated by the e-Residency programme. The Riigikogu listing confirms it is in parliament as 1092 SE.",
  });
  addFacts("ee", {
    topic: "Regulation", date: "2026-11-12",
    text: "On 12 November 2026 the government approved a bill amending the Public Information Act (the 'agent code' bill, 1092 SE), presented by Economy and Industry Minister Liina Vahtras, and sent it to the Riigikogu. It creates a legal basis for an agent code: a unique code linked to a person that AI agents can use for limited tasks with public and private services, so that it is clear when an agent is acting for that person. Acts done under the code count as the person's own, the person sets limits per service and can withdraw access, and use is voluntary. The Riigikogu constitutional committee discussed the bill on 23 November 2026. Earlier drafts were criticised by Cybernetica, the Data Protection Inspectorate and the Competition Authority.",
    level: "corroborated",
    sources: eeAgentCode,
  });

  // ---- Slovenia: Strategic Council for AI and Digitalisation set up and holds first session
  const siCouncil = [
    S("Government of Slovenia - Government established Strategic Council for AI and began preparing measures to address the general government deficit (12 Nov 2026)", "https://www.gov.si/en/news/2026-11-12-government-established-strategic-council-for-ai-and-began-preparing-measures-to-address-the-general-government-deficit/"),
    S("RTV SLO (STA) - Strateški svet za umetno inteligenco naj bi prve ukrepe pripravil do marca (20 Nov 2026)", "https://www.rtvslo.si/slovenija/strateski-svet-za-umetno-inteligenco-naj-bi-prve-ukrepe-pripravil-do-marca/800771"),
  ];
  addNews("si", {
    date: "2026-11-20", title: "New strategic council on AI holds its first session",
    summary: "The government's Strategic Council for Artificial Intelligence and Digitalisation, set up on 12 November with 48 members, met for the first time at Brdo pri Kranju with Prime Minister Janez Janša. Its chair, Mark Boris Andrijanič, said a first package of measures is due by early March.",
    level: "corroborated",
    sources: siCouncil,
  });
  addFacts("si", {
    topic: "Institutions", date: "2026-11-12",
    text: "On 12 November 2026 the government set up the Strategic Council for Artificial Intelligence and Digitalisation, a 48-member body advising the Prime Minister, with the aim of placing Slovenia among the five most digitally advanced European countries by 2031. Chaired by Mark Boris Andrijanič, it held its founding session on 20 November 2026. Six working groups (digital state, digital health, school reform, cybersecurity, AI adoption in the economy and the business environment) start in December, a first package of measures is due by early March 2027, and the council will prepare the basis for updating the national digital transformation strategy.",
    level: "corroborated",
    sources: siCouncil,
  });

  // Preview pictures: og:image seen in the source page itself.
  Object.assign(A.images, {
    "https://valitsus.ee/uudised/valitsuse-121126-istungi-kommenteeritud-paevakord": "https://valitsus.ee/sites/default/files/styles/opengraph/public/2021-10/Stenbocki%20maja_autor%20R.%20Pajula.jpg",
  });
})();
