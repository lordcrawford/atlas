// Archipelago: news and status sweep for 21–29 November 2026 (europe2). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Russia: Putin at AI Journey 2026
  const ruAij = [
    S("Vedomosti - Что сказал Путин о стратегии развития ИИ, суверенных моделях и запретах (26 Nov 2026)", "https://www.vedomosti.ru/technology/articles/2026/11/26/1415753-o-strategii-suverennih-modelyah"),
    S("RIA Novosti - Путин призвал развивать ИИ в интересах России (26 Nov 2026)", "https://ria.ru/20261126/putin-2134198975.html"),
  ];
  addNews("ru", {
    date: "2026-11-26", title: "Putin proposes updating the national AI strategy",
    summary: "At Sber's AI Journey conference, Putin proposed updating the national AI strategy and adopting a national action plan, and backed sovereign foundation models. He called for public-private partnerships to build data centres faster and for limits on what AI agents may do without a human, while warning against excessive bans.",
    level: "corroborated",
    sources: ruAij,
    note: "Vedomosti reports the update as extending the strategy to 2036; RIA's wording on the 2036 horizon is less clear. Proposals in a speech, not yet formal instructions.",
  });
  addFacts("ru", {
    topic: "Strategy & readiness", date: "2026-11-26",
    text: "At AI Journey on 26 November 2026, Putin proposed updating the national AI strategy (to 2036, according to Vedomosti) and adopting a national action plan. He said Russia would rely on sovereign foundation models whose safety and behaviour it controls, proposed public-private partnerships to speed up data-centre construction, and called for limits on the powers of AI agents and for users to choose AI apps, including domestic ones, on Russian smartphones.",
    level: "corroborated",
    sources: ruAij,
  });

  // ---- Bulgaria: cabinet bill makes AI deepfake fraud a crime
  const bgDeepfake = [
    S("Dnes.bg - Криминализират дийпфейка с цел имотна измама, сурогатното майчинство ще се води трафик на хора (25 Nov 2026)", "https://dnes.dir.bg/obshtestvo/kriminalizirat-diypfeyka-s-tsel-imotna-izmama-surogatnoto-maychinstvo-shte-se-vodi-trafik-na-hora"),
    S("Novinite.bg - Вижте какво реши кабинетът \"Радев\" днес, 25 ноември 2026 г. (25 Nov 2026)", "https://www.novinite.bg/articles/293588/Vijte-kakvo-reshi-kabinetat-Radev-dnes-25-noemvri-202-g"),
  ];
  addNews("bg", {
    date: "2026-11-25", title: "Cabinet proposes making AI deepfake fraud a crime",
    summary: "The government approved Criminal Code amendments that would punish as computer fraud the use of AI-generated or AI-altered content imitating a person's appearance, behaviour or statements to cause property damage. The bill now goes to the National Assembly.",
    level: "single",
    sources: bgDeepfake,
    note: "Both outlets draw on the Council of Ministers press office, so they count as one source.",
  });
  addFacts("bg", {
    topic: "Regulation", date: "2026-11-25",
    text: "On 25 November 2026 the Council of Ministers approved a bill amending the Criminal Code so that using content generated or altered by AI that imitates another person's appearance, behaviour or statements, and causes property damage, is punished as computer fraud. The bill must still pass the National Assembly.",
    level: "single",
    sources: bgDeepfake,
  });

  // ---- Moldova: draft AI law goes to public consultation
  const mdLaw = [
    S("Ministry of Economic Development and Digitalization - Proiectul legii privind inteligența artificială intră în consultări publice (24 Nov 2026)", "https://mded.gov.md/proiectul-legii-privind-inteligenta-artificiala-intra-in-consultari-publice/"),
    S("NewsMaker - Guvernul pregătește o lege pentru reglementarea inteligenței artificiale: ce practici vor fi interzise (24 Nov 2026)", "https://newsmaker.md/ro/guvernul-pregateste-o-lege-pentru-reglementarea-inteligentei-artificiale-ce-practici-vor-fi-interzise"),
  ];
  addNews("md", {
    date: "2026-11-24", title: "Draft AI law goes to public consultation",
    summary: "The economy and digitalisation ministry published a draft AI law that partly transposes the EU AI Act, together with a National AI and Data Governance Programme for 2027–2030, for comment until 8 December 2026. The law would take effect on 1 January 2028, banning practices such as social scoring and intimate deepfakes, with other obligations phased in to 2031.",
    level: "corroborated",
    sources: mdLaw,
  });
  addFacts("md", {
    topic: "Regulation", date: "2026-11-24",
    text: "On 24 November 2026 the Ministry of Economic Development and Digitalization put a draft law on artificial intelligence out to public consultation until 8 December 2026. It partly transposes the EU AI Act as amended in 2026. From 1 January 2028 it would ban subliminal manipulation, social scoring, abusive biometric surveillance and intimate deepfakes; transparency duties such as deepfake labelling would follow from 2029, with obligations phased in to 2031. Decisions with legal effects would have to be taken by a human, a regulatory sandbox would open by 1 January 2029, and SMEs would get a three-year grace period. NewsMaker reports fines of up to 2 million lei or 1% of global turnover and supervision by the communications regulator.",
    level: "corroborated",
    sources: mdLaw,
  });
  addFacts("md", {
    topic: "Strategy & readiness", date: "2026-11-24",
    text: "The draft National Programme on AI and Data Governance, now set for 2027–2030, went to public consultation with the draft AI law on 24 November 2026. It has an initial budget of about 46.8 million lei for digital public services, AI skills and innovation.",
    level: "single",
    sources: [mdLaw[0]],
  });

  // Preview pictures: none confirmed as og:image in the source pages.
  Object.assign(A.images, {});
})();
