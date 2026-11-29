// Archipelago: news and status sweep for 21–29 November 2026 (europe1). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Malta: second national AI strategy launched
  const mtStrategy = [
    S("TVMnews - Malta launches second National Artificial Intelligence Strategy with 86 measures for 2030 (27 Nov 2026)", "https://tvmnews.mt/en/news/malta-launches-second-national-artificial-intelligence-strategy-with-86-measures-for-2030/"),
    S("TVMnews - Malta AI Strategy 2.0 launched at the opening of TechXPO 2026 (26 Nov 2026)", "https://tvmnews.mt/en/news/malta-ai-strategy-2-0-launched-at-the-opening-of-techxpo-2026/"),
    S("Lovin Malta - Minister Silvio Schembri opens TECHXPO and launches Malta's AI Strategy 2.0 (26 Nov 2026)", "https://lovinmalta.com/news/minister-silvio-schembri-opens-techxpo-and-launches-maltas-ai-strategy-2-0/"),
  ];
  addNews("mt", {
    date: "2026-11-26", title: "Malta launches its second national AI strategy",
    summary: "Economy Minister Silvio Schembri launched Malta AI Strategy 2.0 at the opening of TechXPO, with 86 measures for 2026 to 2030 under six dimensions. He said about 80% of the actions in the first strategy had been carried out.",
    level: "corroborated",
    sources: mtStrategy,
  });
  addFacts("mt", {
    topic: "Strategy & readiness", date: "2026-11-26",
    text: "On 26 November 2026 the government launched Malta AI Strategy 2.0, its second national AI strategy, after the consultation opened in November 2025. It sets 86 measures for 2026 to 2030 under six dimensions: societal wellbeing and sustainability; an informed public and skilled workforce; regulatory, policy and security frameworks; data and infrastructure; AI use in the economy and public services; and research, development and talent. A Chief AI Officer and an AI Council coordinate public-sector adoption, and the government says it will review the measures regularly.",
    level: "corroborated",
    sources: mtStrategy,
    note: "No budget figure for the strategy was given in the reports.",
  });

  // ---- Estonia: ministry rates DeepSeek, Qwen and Botastico red
  addNews("ee", {
    date: "2026-11-23", title: "Ministry tells public to avoid DeepSeek, Qwen and Botastico",
    summary: "The Ministry of Justice and Digital Affairs published 14 new traffic-light risk ratings of AI and cloud services, made with the State IT Centre, and rated DeepSeek, Qwen and Botastico red. Minister Liisa Pakosta said state agencies have been barred from DeepSeek from the start and urged families and companies to stop using it too.",
    level: "corroborated",
    sources: [
      S("Justiits- ja Digiministeerium - Justiits- ja digiministeerium taunib kolme tehisarurakenduse kasutamist (23 Nov 2026)", "https://www.justdigi.ee/uudised/justiits-ja-digiministeerium-taunib-kolme-tehisarurakenduse-kasutamist"),
      S("ERR News - Estonia warns public to avoid DeepSeek, Qwen and Botastico AI platforms (26 Nov 2026)", "https://news.err.ee/1610206915/estonia-warns-public-to-avoid-deepseek-qwen-and-botastico-ai-platforms"),
    ],
    note: "Gemini, Microsoft Copilot and Mistral Vibe were rated green. The ministry has assessed 25 AI applications in all.",
  });

  // ---- Denmark: national guidelines make AI-free teaching the default in schools
  const dkSchools = [
    S("DR - Nye retningslinjer for folkeskolen: Undervisningen bør som udgangspunkt foregå uden AI (25 Nov 2026)", "https://www.dr.dk/nyheder/indland/nye-retningslinjer-folkeskolen-undervisningen-boer-som-udgangspunkt-foregaa-uden-ai"),
    S("The Copenhagen Post (Ritzau) - Denmark's education minister says primary school teaching should be AI-free (25 Nov 2026)", "https://cphpost.dk/2026-11-25/news/round-up/denmarks-education-minister-says-primary-school-teaching-should-be-ai-free/"),
    S("Ministry of Children and Education - Nationale retningslinjer for brug af generativ AI i undervisningen i grundskolen (Nov 2026)", "https://uvm.dk/media/f2hpwhnd/261124-nationale-retningslinjer-for-brug-af-generativ-ai-i-undervisningen-i-grundskolen.pdf"),
  ];
  addNews("dk", {
    date: "2026-11-25", title: "Schools told to teach without generative AI by default",
    summary: "The National Agency for Education and Quality issued national guidelines saying teaching in grades 0 to 9 should as a rule happen without generative AI, and always without it in grades 0 to 3. Pupils learn about AI from grade 4 and may use it from grade 7 only where it helps learning in the subject.",
    level: "verified",
    sources: dkSchools,
    note: "The guidelines are advisory, not a ban. They do not cover aids for pupils with dyslexia or other disabilities.",
  });
  addFacts("dk", {
    topic: "Skills & education", date: "2026-11-25",
    text: "On 25 November 2026 Education Minister Magnus Heunicke announced national guidelines on generative AI in primary and lower secondary schools, issued by the National Agency for Education and Quality as part of the government's second package for schools. Teaching in grades 0 to 9 should by default be AI-free, and always so in grades 0 to 3. Pupils learn about generative AI from grade 4, and it may be used for schoolwork from grade 7 only where it supports learning in the subject. The guidelines are advisory.",
    level: "verified",
    sources: dkSchools,
  });

  // Preview pictures: og:image seen in the source page itself.
  Object.assign(A.images, {
    "https://news.err.ee/1610206915/estonia-warns-public-to-avoid-deepseek-qwen-and-botastico-ai-platforms": "https://s.err.ee/photo/crop/2026/05/13/3577027hda1ct24.jpg",
    "https://lovinmalta.com/news/minister-silvio-schembri-opens-techxpo-and-launches-maltas-ai-strategy-2-0/": "https://lovinmalta.com/wp-content/uploads/2026/11/1-24-1024x577.jpg",
    "https://www.dr.dk/nyheder/indland/nye-retningslinjer-folkeskolen-undervisningen-boer-som-udgangspunkt-foregaa-uden-ai": "https://asset.dr.dk/drdk/umbraco-images/wojbldqy/20260914-151955-4.jpg?im=SmartCrop%2Csize%3D%281200%2C675%29",
  });
})();
