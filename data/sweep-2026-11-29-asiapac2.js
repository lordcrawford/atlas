// Archipelago: news and status sweep for 21–29 November 2026 (asiapac2). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Japan: AI Act amendment outline; Defense AI Vision
  const jpAiAct = [
    S("Jiji Press - Japan to revise AI law to introduce penalties (27 Nov 2026)", "https://jen.jiji.com/japan/politics/2026112701042/"),
    S("Dempa Shimbun - 政府の有識者会議、AI法改正へとりまとめ案 事業者に重大リスク報告を罰則付きで義務化 (29 Nov 2026)", "https://dempa-digital.com/article/732182"),
  ];
  const jpDefence = [
    S("Ministry of Defense of Japan - Defense AI Vision (概要) (Nov 2026, PDF)", "https://www.mod.go.jp/j/press/news/2026/11/27a.pdf"),
    S("Kumamoto Nichinichi Shimbun (Kyodo) - AI、軍事利用は「人間に責任」 防衛省が活用推進基本方針見直し (27 Nov 2026)", "https://kumanichi.com/articles/2062430"),
  ];
  addNews("jp",
    {
      date: "2026-11-27", title: "Panel outlines AI Act amendment with penalties for advanced AI",
      summary: "A government working group set out a draft outline to amend the 2025 AI Act. Providers of high-performance AI services would have to assess and prevent serious harms and report them to the state, with penalties for breaching reporting duties or orders.",
      level: "corroborated",
      sources: jpAiAct,
      note: "This is an outline, not a bill. The government aims to finalise a bill early and submit it to the Diet; no session was named.",
    },
    {
      date: "2026-11-27", title: "Defence ministry publishes its Defense AI Vision",
      summary: "Defence Minister Shinjiro Koizumi published the Defense AI Vision, replacing the ministry's July 2024 basic policy on AI. It says humans keep final judgement and responsibility, and it aims to avoid over-reliance on particular technologies or vendors.",
      level: "corroborated",
      sources: jpDefence,
      note: "The ministry's summary says Japan has no intention of developing fully autonomous lethal weapons beyond human control. The two Yahoo News copies first cited had expired; replaced on 6 Dec 2026 with the ministry's own summary and Kyodo's report.",
    },
  );
  addFacts("jp", {
    topic: "Regulation", date: "2026-11-27",
    text: "On 27 November 2026 a working group under the government's AI strategy panel presented an outline for amending the AI Act. Providers of high-performance AI services would have to assess and prevent serious harms and report them to the state; the state could recommend corrective action, and breaches of reporting duties or orders would carry penalties. The Japan AI Safety Institute would carry out technical investigations and get more staff and budget.",
    level: "corroborated",
    sources: jpAiAct,
    note: "Outline only; a bill had not been submitted to the Diet when checked on 29 Nov 2026.",
  });

  // ---- Malaysia: AI Governance Bill details in Parliament
  const myBill = [
    S("The Edge Malaysia - Gobind: Govt mulls mandatory response mechanisms for high-risk AI (24 Nov 2026)", "https://theedgemalaysia.com/node/827031"),
    S("Xinhua - Malaysia considering measures, response mechanism for high-risk AI, says official (24 Nov 2026)", "https://english.news.cn/20261124/2366b1418ddc4ac4919dc932530f341f/c.html"),
  ];
  addNews("my", {
    date: "2026-11-24", title: "AI Governance Bill to set up incident reporting, minister says",
    summary: "Digital Minister Gobind Singh Deo told the Dewan Rakyat the bill would create an AI incident reporting mechanism, and that the government is studying mandatory crisis protocols for high-risk AI. He said a Malaysia AI Safety Institute is being set up under AI Malaysia.",
    level: "corroborated",
    sources: myBill,
  });
  addFacts("my", {
    topic: "Regulation", date: "2026-11-24",
    text: "Answering a question in the Dewan Rakyat on 24 November 2026, Digital Minister Gobind Singh Deo said the AI Governance Bill would create an AI incident reporting mechanism linked to existing channels such as the Health Ministry's HEAL 1555 helpline. He said developers and platform providers could be jointly liable for harmful AI content, and that the Malaysia AI Safety Institute was being developed under AI Malaysia to research, test and set standards for AI safety.",
    level: "corroborated",
    sources: myBill,
    note: "The bill had not been tabled when checked on 29 Nov 2026.",
  });

  // ---- Philippines: Senate bill on deepfakes
  addNews("ph", {
    date: "2026-11-24", title: "Senate bill would require labels on AI content and fast takedowns",
    summary: "Senator Mark Villar filed Senate Bill 2620, the Kontra Malisyosong AI Act. It would require disclosure on AI-generated content, consent before making harmful deepfakes of real people, and removal of reported content by platforms within 24 hours.",
    level: "single",
    sources: [S("The Manila Times - Villar files bill to curb AI misuse, protect Filipinos from deepfakes (24 Nov 2026)", "https://www.manilatimes.net/2026/11/24/news/national/villar-files-bill-to-curb-ai-misuse-protect-filipinos-from-deepfakes/2476609")],
    note: "Dated by publication; the article does not give the filing date. A filed bill, not yet heard in committee.",
  });

  // Preview pictures: none confirmed from og:image tags in this sweep.
  Object.assign(A.images, {});
})();
