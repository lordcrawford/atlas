// Archipelago: news sweep and audit, 14 Dec 2026, africa-wc. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Ghana: older gaps (Cabinet approval, bills in development, review of public-sector AI purchases)
  addFacts("gh",
    {
      topic: "Public sector", date: "2026-10-02",
      text: "In October 2026 communications minister Samuel Nartey George announced a centralised technical review of AI systems bought by public institutions. Proposed deployments are to be assessed for interoperability, data protection, cybersecurity, sustainability and local skills transfer, with the ministry setting the requirements and the National Information Technology Agency leading the technical scoping. The review adds to public procurement law and does not replace it.",
      level: "single",
      sources: [
        S("MyJoyOnline - Ghana to review all public sector AI acquisitions under new directive (2 Oct 2026)", "https://myjoyonline.com/ghana-to-review-all-public-sector-ai-acquisitions-under-new-directive"),
      ],
      note: "Announced at an AI forum hosted by the US Embassy in Accra; the report does not give the date of the forum or a start date for the review.",
    },
    {
      topic: "Regulation", date: "2026-02-26",
      text: "At the 2026 Data Protection Conference in Accra, communications minister Samuel Nartey George said the government was developing a new Data Protection Bill to cover AI systems, automated decision-making and cross-border data transfers, and an Emerging Technologies Bill for oversight of AI systems, advanced analytics, digital assets and new digital platforms. Neither had been reported as laid before Parliament when this was checked on 14 December 2026.",
      level: "single",
      sources: [
        S("Ghana News Agency - Govt to introduce new Data Protection Bill to regulate AI, cross-border data flows (2 Mar 2026)", "https://gna.org.gh/2026/03/govt-to-introduce-new-data-protection-bill-to-regulate-ai-cross-border-data-flows/"),
      ],
      note: "The conference was on Thursday 26 February 2026; the Ghana News Agency report is dated 2 March. Citi Newsroom's report of the same speech (26 Feb) calls the second text an Emerging Technologies Framework.",
    },
    {
      topic: "Strategy & readiness", date: "2026-02",
      text: "In February 2026 communications minister Samuel Nartey George said Cabinet had approved the National AI Strategy the week before, and that the President would launch it within weeks. The launch followed on 24 April 2026.",
      level: "single",
      sources: [
        S("Citi Newsroom - Ghana's National AI Strategy secures Cabinet approval – Sam George (26 Feb 2026)", "https://citinewsroom.com/2026/02/ghanas-national-ai-strategy-secures-cabinet-approval-sam-george/"),
      ],
      note: "The report does not give the exact date of the Cabinet decision.",
    },
  );

  // ---- Nigeria: first National AI Centre of Excellence (January 2026, missed earlier)
  addFacts("ng", {
    topic: "Research & models", date: "2026-01",
    text: "In January 2026 BusinessDay reported that communications minister Bosun Tijani had unveiled Nigeria's first National Artificial Intelligence Centre of Excellence at the University of Jos, during the university's 50th convocation. The centre is to be a national hub for AI research, skills, policy engagement and innovation, supported by the federal government through the Ministry of Communications, Innovation and Digital Economy.",
    level: "single",
    sources: [
      S("BusinessDay - Nigeria launches first National AI Centre of excellence at University of Jos (7 Jan 2026)", "https://businessday.ng/?p=1069379"),
    ],
    note: "The report does not give the date of the convocation, a budget or computing capacity.",
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {});
})();
