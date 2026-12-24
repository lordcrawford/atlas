// Archipelago: news sweep and audit, 14 Dec 2026, mena-ca. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- United Arab Emirates
  const aeDecreeLaw = [
    S("Khaleej Times - UAE issues law regulating use of AI systems in government entities (8 Dec 2026)", "https://www.khaleejtimes.com/uae-issues-law-regulating-use-of-ai-systems-in-government-entities"),
    S("Gulf News - UAE issues federal decree-law regulating use of AI in government entities (8 Dec 2026)", "https://gulfnews.com/uae/government/uae-issues-federal-decree-law-regulating-use-of-ai-in-government-entities-1.500775412"),
    S("The National - UAE issues new rules for AI use in federal government (8 Dec 2026)", "https://www.thenationalnews.com/news/uae/2026/12/08/uae-issues-new-rules-for-ai-use-in-federal-government/"),
  ];
  const aeCampus = [
    S("Khaleej Times - UAE-US AI Campus: Construction of first 200MW completed, commissioning phase begins (8 Dec 2026)", "https://www.khaleejtimes.com/uae-us-ai-campus-construction-of-first-200mw-completed-commissioning-phase-begins"),
    S("The National - UAE-US AI Campus completes two buildings for first 200 megawatts (8 Dec 2026)", "https://www.thenationalnews.com/future/technology/2026/12/08/uaeus-ai-campus-completes-two-buildings-for-first-200-megawatts/"),
  ];
  addNews("ae",
    {
      date: "2026-12-08", title: "Federal decree-law sets rules for AI in government",
      summary: "The UAE issued a federal decree-law on the use of AI systems by federal entities. AI may support analysis and recommendations but may not replace an entity or exercise its discretionary powers. Entities must assess risks, keep human oversight, and tell people when AI played a material part in a decision that affects them.",
      level: "verified",
      note: "None of the reports gives the decree-law's number or the date it takes effect. The Cabinet is to issue the detailed regulations.",
      sources: aeDecreeLaw,
    },
    {
      date: "2026-12-08", title: "First 200 MW of the UAE-US AI Campus enters commissioning",
      summary: "Khazna Data Centers, part of G42, said construction of the first two buildings at the UAE-US AI Campus in Abu Dhabi was complete and commissioning had begun. G42 said the capacity first planned for Stargate UAE remains part of phase one, but the campus is now meant to serve several large customers.",
      level: "corroborated",
      note: "A company announcement; no date for going live was given.",
      sources: aeCampus,
    },
  );
  addFacts("ae",
    {
      topic: "Regulation", date: "2026-12-08",
      text: "On 8 December 2026 the UAE issued a federal decree-law on the use of AI systems by federal entities. It lets entities use AI in their statutory functions without amending individual laws, but AI may not replace an entity or exercise discretionary powers. Entities must assess and classify risks before and during use, keep human oversight matched to the risk, protect data, and tell people when AI played a material part in a decision affecting them. Rights to object, appeal and seek review are kept. The Cabinet is to issue general and sector rules.",
      level: "verified",
      note: "None of the reports gives the decree-law's number or the date it takes effect. According to The National it covers federal entities, their committees and others entrusted with government functions, not private-sector or free-zone companies, and it does not cover tools that only generate content, analyse information or make suggestions without being able to act on their own.",
      sources: aeDecreeLaw,
    },
    {
      topic: "Compute & infrastructure", date: "2026-12-08",
      text: "On 8 December 2026 Khazna Data Centers, part of G42, said construction of the first two buildings at the UAE-US AI Campus in Abu Dhabi, designed for the campus's first 200 MW, was complete and that commissioning had begun. G42 said the capacity first planned for Stargate UAE remains part of phase one, but that the commercial model had changed: the campus is now designed to serve several large customers.",
      level: "corroborated",
      note: "A company announcement. Commissioning is the testing stage before use; no go-live date was given. The statement on the changed commercial model is from The National.",
      sources: aeCampus,
    },
  );

  // ---- Morocco
  const maBill = [
    S("Hespress - IA : Rahhou promet un cadre juridique pour protéger les données des citoyens (8 Dec 2026)", "https://fr.hespress.com/499536-ia-rahhou-promet-un-cadre-juridique-pour-proteger-les-donnees-des-citoyens.html"),
    S("Le360 - Administration : cinq mesures pour accélérer la transformation numérique et intégrer l'IA (8 Dec 2026)", "https://fr.le360.ma/economie/administration-cinq-mesures-pour-accelerer-la-transformation-numerique-et-integrer-lia_H3JY6GVSUNC7VKRJQJVR5IZKMI/"),
  ];
  addNews("ma", {
    date: "2026-12-07", title: "AI minister says an AI bill will come in 2027",
    summary: "Answering oral questions in the House of Representatives, Ahmed Rahhou said the government plans to submit a bill on AI uses next year. It would separate banned uses, uses needing stricter oversight such as health, education and justice, and uses to encourage, drawing on the EU AI Act and other models.",
    level: "corroborated",
    note: "The 2027 timing for a bill is from Hespress; Le360 reports the same session and the planned governance framework without naming a bill. No draft text has been published.",
    sources: maBill,
  });
  addFacts("ma", {
    topic: "Regulation", date: "2026-12-07",
    text: "On 7 December 2026 the AI minister, Ahmed Rahhou, told the House of Representatives that the government plans to submit a bill on the uses of AI during 2027. The framework would separate uses to ban, uses needing stricter oversight (health, education and justice were named) and uses to encourage, set out each actor's responsibilities, and draw on the EU AI Act and on the United Kingdom, Japan, Singapore and South Korea.",
    level: "corroborated",
    note: "The 2027 timing for a bill is from Hespress; Le360 reports the same session and the planned governance framework without naming a bill. No draft text had been published when checked on 14 Dec 2026.",
    sources: maBill,
  });

  // ---- Oman (record gap from April 2026)
  const omZone = [
    S("Times of Oman - Royal Decree establishes Artificial Intelligence Special Zone in Muscat (30 Apr 2026)", "https://timesofoman.com/article/171288-royal-decree-establishes-artificial-intelligence-special-zone-in-muscat"),
    S("Oman Observer - Royal Decree establishes AI economic zone in Muscat (30 Apr 2026)", "https://www.omanobserver.om/article/1188819/oman/his-majesty/royal-decree-establishes-ai-economic-zone-in-muscat"),
  ];
  addNews("om", {
    date: "2026-04-30", title: "Royal decree creates an AI special zone in Muscat",
    summary: "Sultan Haitham bin Tarik issued Royal Decree 50/2026 creating an Artificial Intelligence Special Zone in Muscat Governorate. The special economic zones authority will appoint its operator with the communications ministry, and projects there get the incentives of the 2025 special zones law.",
    level: "corroborated",
    sources: omZone,
  });
  addFacts("om", {
    topic: "Economy", date: "2026-04-30",
    text: "Royal Decree No. 50/2026, issued by Sultan Haitham bin Tarik on 30 April 2026, created an economic zone in Muscat Governorate named the Artificial Intelligence Special Zone. The board of the Public Authority for Special Economic Zones and Free Zones appoints the body that manages, operates and develops it, in coordination with the Ministry of Transport, Communications and Information Technology. Projects in the zone receive the incentives and exemptions of the Law of Special Economic Zones and Free Zones (Royal Decree 38/2025).",
    level: "corroborated",
    note: "Both reports carry the decree's text. The decree sets up an economic zone; it does not regulate AI.",
    sources: omZone,
  });

  // ---- Turkmenistan (record gap from January 2026)
  addFacts("tm", {
    topic: "Regulation", date: "2026-01-24",
    text: "At a Cabinet meeting on the digital system reported on 24 January 2026, President Serdar Berdimuhamedov approved proposals from Deputy Prime Minister M. Chakyyev to draw up a regulatory framework for AI: rules for using AI technologies and the responsibilities of those involved, the powers and duties of government agencies in dealing with AI, and national standards and technical regulations.",
    level: "single",
    note: "From the state news site. The report does not say whether the framework will be a law, or give a timetable. No adopted AI law or strategy was found when checked on 14 Dec 2026.",
    sources: [S("Turkmenistan: Golden Age (state news) - Turkmenistan will begin developing a national legal framework in the field of artificial intelligence (24 Jan 2026)", "https://turkmenistan.gov.tm/en/post/102671/turkmenistan-will-begin-developing-national-legal-framework-field-artificial-intelligence")],
  });

  // ---- Uzbekistan (record gaps from 2026)
  addFacts("uz",
    {
      topic: "Strategy & readiness", date: "2026-07-24",
      text: "Presidential Decree PF-141 of 24 July 2026 provides for the Digital Uzbekistan 2030 strategy and the AI development strategy to 2030 to be updated and aligned with the Uzbekistan 2030 strategy. It also provides for more than 15 AI laboratories across the country, a 10% share of AI-powered services on the single public services portal, and stronger state supervision of the digital technologies sector.",
      level: "single",
      note: "From the ministry's summary of the decree, not the decree text.",
      sources: [S("Ministry of Digital Technologies - Strategic planning and state oversight in the digital technologies sector to be enhanced under presidential decree (27 Jul 2026)", "https://gov.uz/en/digital/news/view/198089")],
    },
    {
      topic: "Regulation", date: "2026-03-16",
      text: "In March 2026 the Ministry of Justice registered ethics rules for creating, deploying and using AI-based solutions. Their principles include legality, explainability, accountability and oversight, fairness and non-discrimination, data protection, and reliability and security. Decisions with legal significance or affecting rights and freedoms, and healthcare decisions such as diagnosis and treatment, must not rest on AI output alone. The rules took effect on 17 June 2026.",
      level: "corroborated",
      note: "The effective date is from Kun.uz. In November 2026 the minister said the rules should be raised to the level of law (see the later fact).",
      sources: [
        S("Kun.uz - Uzbekistan introduces ethical guidelines for AI use (17 Mar 2026)", "https://kun.uz/en/news/2026/03/16/uzbekistan-introduces-ethical-guidelines-for-ai-use"),
        S("UzA - Ethical rules approved (16 Mar 2026)", "https://uza.uz/en/posts/ethical-rules-approved_832350"),
      ],
    },
  );

  // ---- Egypt (record gaps: the government bill and a members' bill)
  addFacts("eg", {
    topic: "Regulation", date: "2025-02-11",
    text: "On 11 February 2025 Mahmoud Fawzy, minister of parliamentary, legal and political communication affairs, said the government was preparing a bill to regulate AI on the President's directions. Separately, on 22 October 2024 the House of Representatives referred a members' bill on AI governance, submitted by MP Amira Saber and more than ten other members, to a joint committee led by the communications and information technology committee.",
    level: "single",
    note: "Each part rests on one outlet. No later step on either bill was found when checked on 14 Dec 2026.",
    sources: [
      S("Masrawy - Minister of parliamentary affairs: a bill to regulate AI is being prepared (11 Feb 2025)", "https://www.masrawy.com/news/news_egypt/details/2025/2/11/2725854/وزير-الشئون-النيابية-إعداد-مشروع-قانون-لتنظيم-الذكاء-الاصطناعي"),
      S("Maspero - The House refers amendments to the health insurance law and an AI bill to the committees concerned (22 Oct 2024)", "https://www.maspero.eg/egypt/2024/10/22/815800/النواب-يحيل-تعديلات-قانون-التأمين-الصحي-والذكاء-الاصطناعي-للجان-المختصة"),
    ],
  });

  // ---- Kazakhstan (record gap)
  addFacts("kz", {
    topic: "Public sector", date: "2024-11-27",
    text: "Guidelines on the Application of Artificial Intelligence Technologies by Government Bodies were approved by Order No. 725/NQ of the digital development ministry on 27 November 2024. They are advisory. Officials should check AI output themselves, AI output in legal opinions is advisory only, and foreign AI services should not be used to process classified or confidential official information.",
    level: "single",
    note: "From the English summary the Ministry of Artificial Intelligence and Digital Development posted on 14 October 2026.",
    sources: [S("Ministry of Artificial Intelligence and Digital Development - Kazakhstan has adopted guidelines on the use of artificial intelligence in government bodies (14 Oct 2026)", "https://www.gov.kz/memleket/entities/maidd/documents/details/1082252?lang=en")],
  });
})();
