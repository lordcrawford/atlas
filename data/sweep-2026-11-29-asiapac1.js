// Archipelago: news and status sweep for 21–29 November 2026 (asiapac1). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Papua New Guinea: revised draft National AI Policy
  const pgPolicy = [
    S("DICT PNG - DICT sets direction for safe, responsible use of artificial intelligence with revised National AI Policy (26 Nov 2026)", "https://www.ict.gov.pg/dict-sets-direction-for-safe-responsible-use-of-artificail-intelligence-with-revised-national-ai-policy/"),
  ];
  addNews("pg", {
    date: "2026-11-26", title: "ICT department publishes a revised draft National AI Policy",
    summary: "The Department of ICT published a revised draft National Artificial Intelligence Policy covering AI use and governance across government and other sectors. It replaces all earlier draft AI policies and strategies, and public consultations are to follow.",
    level: "single",
    sources: pgPolicy,
    note: "The policy is still a draft. The PDF on the DICT site is dated 9 November 2026 (https://www.ict.gov.pg/wp-content/uploads/2026/11/PNG_National_AI_Policy_Revised_09Nov2026-1.pdf).",
  });
  addFacts("pg", {
    topic: "Strategy & readiness", date: "2026-11-26",
    text: "On 26 November 2026 the Department of ICT published a revised draft National AI Policy, which supersedes all previous draft AI policies and strategies, including the March 2026 draft sovereign digital transformation and AI strategy. Consultation details were still to be announced.",
    level: "single",
    sources: pgPolicy,
  });

  // ---- Tajikistan: UN Security Council statement; Tajik-Chinese AI research centre
  addNews("tj",
    {
      date: "2026-11-24", title: "Tajikistan raises AI misuse at a UN Security Council debate",
      summary: "At a Security Council open debate on conflict settlement and technological change, Permanent Representative Jonibek Hikmat called for responsible use of AI under legal and ethical norms. He invited UN members to a meeting in New York in August 2027 to mark the first International Day of Safe, Secure and Trustworthy AI.",
      level: "single",
      sources: [
        S("Khovar - Tajikistan invites UN members to mark International Day of Safe and Trustworthy AI in 2027 (25 Nov 2026)", "https://eng.khovar.tj/2026/11/tajikistan-invites-un-members-to-mark-international-day-of-safe-and-trustworthy-ai-in-2027/"),
        S("Avesta.tj - Tajikistan calls on the UN Security Council to use AI responsibly (26 Nov 2026)", "https://avesta.tj/2026/11/26/tadzhikistan-prizval-sovet-bezopasnosti-oon-k-otvetstvennomu-ispolzovaniyu-iskusstvennogo-intellekta/"),
      ],
      note: "Both reports draw on the Foreign Ministry's account of the speech, so they count as one source.",
    },
    {
      date: "2026-11-23", title: "Tajik-Chinese AI research centre opens in Dushanbe",
      summary: "The National Academy of Sciences of Tajikistan and Chongqing University of Posts and Telecommunications opened a joint AI research centre in Dushanbe. It builds on a 2023 joint laboratory agreement and covers AI, big data, new materials and intelligent agriculture.",
      level: "single",
      sources: [
        S("Interfax - Tajik-Chinese AI research centre opens in Dushanbe (23 Nov 2026)", "https://www.interfax.ru/world/1130848"),
      ],
      note: "Interfax cites the Academy of Sciences as its source.",
    },
  );

  // ---- Kyrgyzstan: draft legal policy concept with AI review of bills
  addNews("kg", {
    date: "2026-11-24", title: "Draft legal policy concept plans AI checks on bills",
    summary: "A draft presidential decree on legal policy for 2027–2030, put out for public discussion, would let AI tools look for contradictions between laws, drafting errors, mismatches between the Kyrgyz and Russian texts and corruption risks, after testing. Specialists would confirm the results, and AI would not replace legal review.",
    level: "single",
    sources: [
      S("24.kg - AI will help find errors and corruption risks in Kyrgyzstan's laws (24 Nov 2026)", "https://24.kg/article/iskusstvennyj-intellekt-proverit-zakony-kyrgyzstana-na-korrupciyu"),
    ],
    note: "The concept is a draft under public discussion and would replace the 2023–2026 legal policy programme.",
  });

  // Preview pictures: only an og:image seen in the source page itself.
  Object.assign(A.images, {
    "https://eng.khovar.tj/2026/11/tajikistan-invites-un-members-to-mark-international-day-of-safe-and-trustworthy-ai-in-2027/": "https://eng.khovar.tj/wp-content/uploads/2026/11/IMG-2944-1.jpeg",
    "https://www.interfax.ru/world/1130848": "https://www.interfax.ru/aspimg/1130848.jpg",
    "https://24.kg/article/iskusstvennyj-intellekt-proverit-zakony-kyrgyzstana-na-korrupciyu": "https://24kgr2.bemint.pro/assets/1787907821612-a7698706-214e-4e3c-bb27-8cf395312b96-ii7jpg-optimized.webp",
  });
})();
