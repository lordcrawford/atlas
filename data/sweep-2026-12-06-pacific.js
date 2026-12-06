// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for pacific. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Australia
  addNews("au", {
    date: "2026-12-03",
    title: "Signals directorate warns frontier AI is weakening old encryption",
    summary: "The Australian Signals Directorate urged government, critical infrastructure operators and large businesses to speed up the move to post-quantum cryptography, saying frontier AI systems can now find weaknesses in some traditional asymmetric cryptography. The Prime Minister said Australia is working with its Five Eyes partners on the threat.",
    level: "corroborated",
    note: "ABC dates the ASD alert 2 December; Cyber Daily dates ASD's statement backing the US advisory 3 December. ASD's own pages did not answer automated requests.",
    sources: [
      S("ABC News - Albanese says Australia working with Five Eyes on AI encryption threat (3 Dec 2026)", "https://www.abc.net.au/news/2026-12-03/tech-companies-ai-warning-about-encryption/107459512"),
      S("Cyber Daily - Cyber agencies and big tech agree: The time for post-quantum cryptography is now (4 Dec 2026)", "https://www.cyberdaily.au/security/14537-cyber-agencies-and-big-tech-agree-the-time-for-post-quantum-cryptography-is-now"),
    ],
  });

  // ---- New Zealand
  addFacts("nz", {
    topic: "Public sector", date: "2026-01-20",
    text: "In January 2026 the government set out a two-year Public Service AI Work Programme, running to 2027, to speed up AI use across the public service. Its focus areas are common AI tools, safe and responsible use, partnerships with suppliers, and training public servants.",
    level: "single",
    note: "The programme pages on digital.govt.nz sit behind a bot check and were not read.",
    sources: [
      S("Cyber Daily - New Zealand unveils AI efficiency program for public service industry (20 Jan 2026)", "https://www.cyberdaily.au/government/13109-new-zealand-unveils-ai-efficiency-program-for-public-service-industry"),
    ],
  });

  // ---- Papua New Guinea
  addFacts("pg", {
    topic: "Public sector", date: "2026-10-29",
    text: "At the Public Service ICT Steering Committee on 29 October 2026, Chief Secretary Ivan Pomaleu said the government intends to adopt AI progressively across the public service, and that the Prime Minister's department was piloting GovAoS, an AI productivity platform. DICT said it was preparing a National AI Policy for government agencies.",
    level: "single",
    sources: [
      S("DICT PNG - DICT to guide whole-of-government AI adoption, Pomaleu calls on agencies to prepare (29 Oct 2026)", "https://www.ict.gov.pg/dict-to-guide-whole-of-government-ai-adoption-pomaleu-calls-on-agencies-to-prepare/"),
    ],
  });

  // ---- Fiji
  addFacts("fj",
    {
      topic: "Strategy & readiness", date: "2025-10-30",
      text: "At the Datec Fiji Tech Summit in October 2025, Lands and Mineral Resources Minister Filimoni Vosarogo said the next phase of Fiji's digital programme would introduce a National Cloud Policy, a National AI Framework and a National ID system.",
      level: "single",
      sources: [
        S("FBC News - Cybersecurity and AI drive Fiji's digital leap (30 Oct 2025)", "https://www.fbcnews.com.fj/news/cybersecurity-and-ai-drive-fijis-digital-leap/"),
      ],
    },
    {
      topic: "Strategy & readiness", date: "2024-09",
      text: "Fiji's five-year National Development Plan, launched in September 2024, says research, development and innovation activity is minimal and gives AI special attention, with plans for policy, strategy and institutional frameworks for technology adoption.",
      level: "single",
      sources: [
        S("The Fiji Times - Artificial Intelligence to be a cornerstone of NDP (26 Sep 2024)", "https://www.fijitimes.com.fj/artificial-intelligence-to-be-a-cornerstone-of-ndp/"),
      ],
    }
  );

  // ---- Mauritius
  const muPortal = [
    S("TechAfrica News - Mauritius launches national AI learning portal to expand digital skills (2 Dec 2026)", "https://techafricanews.com/2026/12/02/mauritius-launches-national-ai-learning-portal-to-expand-digital-skills/"),
    S("OSIRIS (Digital Business Africa) - Îles Maurice : 529 500 dollars pour former 50 000 Mauriciens à l'usage pratique de l'IA (2 Dec 2026)", "https://www.osiris.sn/iles-maurice-529-500-dollars-pour-former-50-000-mauriciens-a-l-usage-pratique.html"),
  ];
  addNews("mu", {
    date: "2026-11-30",
    title: "National AI learning portal launched; minister plans an AI Act",
    summary: "The AI Unit of the IT ministry launched AI4AI, a free national AI learning portal. IT Minister Avinash Ramtohul said the government intends to introduce an AI Act.",
    level: "corroborated",
    sources: muPortal,
  });
  addFacts("mu", {
    topic: "Regulation", date: "2026-11-30",
    text: "On 30 November 2026 the AI Unit of the Ministry of Information Technology, Communication and Innovation launched AI4AI (Artificial Intelligence for All and Inclusion), a free national AI learning portal, with courses in Mauritian Creole. Minister Avinash Ramtohul said the government intends to introduce an AI Act. Rs 25 million is planned to train 50,000 people in practical AI use in 2027.",
    level: "corroborated",
    note: "No draft AI Act or timetable had been published. The Rs 25 million figure is from the OSIRIS/Digital Business Africa report only.",
    sources: muPortal,
  });

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.abc.net.au/news/2026-12-03/tech-companies-ai-warning-about-encryption/107459512": "https://live-production.wcms.abc-cdn.net.au/3df200151995de1ba6e6660f06d75c61?impolicy=wcms_watermark_news&cropH=1152&cropW=2048&xPos=0&yPos=0&width=862&height=485&imformat=generic",
    "https://techafricanews.com/2026/12/02/mauritius-launches-national-ai-learning-portal-to-expand-digital-skills/": "https://techafricanews.com/wp-content/uploads/2026/12/mauritius.png",
  });
})();
