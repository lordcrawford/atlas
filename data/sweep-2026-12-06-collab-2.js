// Archipelago: agreements found in the 30 November to 6 December 2026 sweep (second pass), each source read. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };

  // ---- Paris Call for European technological and industrial leadership (2 Dec 2026)
  const techCall = [
    S("Élysée - Paris Call for European technological and industrial leadership and competitiveness (2 Dec 2026)", "https://www.elysee.fr/en/emmanuel-macron/2026/12/02/paris-call-for-european-technological-and-industrial-leadership-and-competitiveness"),
    S("President of the Republic of Finland - Paris call for European technological and industrial leadership and competitiveness on 2 December 2026 (2 Dec 2026)", "https://www.presidentti.fi/en/paris-call-for-european-technological-and-industrial-leadership-and-competitiveness-on-2-december-2026/"),
    S("Tech Xplore (AFP) - 8 firms back joint projects to help Europe compete in AI race (3 Dec 2026)", "https://techxplore.com/news/2026-12-firms-joint-europe-ai.html"),
  ];

  A.collaborations.push({
    id: "paris-tech-call", kind: "group", date: "2026-12-02",
    title: "Paris Call for European technological and industrial leadership",
    short: "Paris call on European tech",
    hub: "fr", members: ["nl", "de", "se", "fi", "hr", "si", "lu", "lv"],
    text: "A declaration issued at the Tech Creators summit in Paris and dated 2 December 2026, signed by the leaders of France, the Netherlands, Germany, Sweden, Finland, Croatia, Slovenia, Luxembourg and Latvia, and by the heads of eight companies (Airbus, ASML, BMW, Ericsson, Mistral AI, Nokia, SAP and Siemens). It says Europe must keep the capacity to develop its own frontier AI models and backs a European hyperscaler for AI compute. It welcomes the European Future AI Initiative, launched by France and Germany with Commission support to pool national and European computing capacity for research on new AI paradigms, with Finland, Italy, the Netherlands and Poland taking part and a target of being operational by the end of 2026. Signatories also commit to step up international cooperation on AI safety and to strengthen the evaluation of frontier models.",
    level: "verified",
    sources: techCall,
    note: "Members are the signatories on the Élysée's list as read on 6 December 2026. The Finnish presidency's copy lists only the first five leaders (France, the Netherlands, Germany, Finland and Sweden). AFP dates the summit to Thursday 3 December; the declaration itself is dated 2 December. Italy and Poland take part in the European Future AI Initiative but did not sign the call.",
  });

  const techNews = (who) => ({
    date: "2026-12-02", title: `${who} signs the Paris call on European tech leadership`,
    summary: "Nine European leaders and eight companies signed a declaration in Paris backing European frontier AI models, a European hyperscaler for AI compute, the Franco-German European Future AI Initiative, and closer international cooperation on AI safety and frontier-model evaluation. It is non-binding.",
    level: "verified", sources: techCall,
  });
  for (const [id, who] of [["nl", "The Netherlands"], ["de", "Germany"], ["se", "Sweden"], ["fi", "Finland"], ["hr", "Croatia"], ["si", "Slovenia"], ["lu", "Luxembourg"], ["lv", "Latvia"]]) addNews(id, techNews(who));

  // ---- Australia–Singapore joint statement on AI (24 Nov 2026), added to the existing sg-au agreement in collaborations.js
  const auSg = [
    S("Prime Minister of Australia - Australia-Singapore cooperation on artificial intelligence (24 Nov 2026)", "https://www.pm.gov.au/media/australia-singapore-cooperation-artificial-intelligence"),
    S("MediaNama - Australia and Singapore to cooperate on AI testing, explore cross-border data flows (5 Dec 2026)", "https://world.medianama.com/australia-and-singapore-to-cooperate-on-ai-testing-explore-cross-border-data-flows/"),
  ];
  const auSgNews = {
    date: "2026-11-24", title: "Australia and Singapore issue a joint statement on AI cooperation",
    summary: "At their annual leaders' meeting, Prime Ministers Albanese and Wong agreed to share experience on AI testing and assurance, explore cross-border data flows, cooperate on AI security and international standards, and explore Pacific-led AI capabilities. No new memorandum was signed.",
    level: "corroborated", sources: auSg,
  };
  addNews("sg", auSgNews);
  addNews("au", { ...auSgNews });
})();
