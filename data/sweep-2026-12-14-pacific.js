// Archipelago: news sweep and audit, 14 Dec 2026, pacific. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  const pacificProject = S("Standards Australia - Responsible adoption of AI in the Pacific", "https://www.standards.org.au/engagement-events/international/responsible-adoption-of-ai-in-the-pacific");

  // ---- Australia
  addNews("au", {
    date: "2026-12-14",
    title: "Prime Minister meets Anthropic, OpenAI and Google chiefs on AI law",
    summary: "In Miami, Anthony Albanese said he had held one-on-one meetings with Dario Amodei, Sam Altman and Sundar Pichai, and that Australia will legislate its AI standards next year. He said OpenAI had accepted that the way it notified an earlier incident was not acceptable and had agreed to new protocols.",
    level: "single",
    note: "From the Prime Minister's own press conference transcript. No bill had been introduced when checked on 14 Dec 2026.",
    sources: [
      S("Prime Minister of Australia - Press conference - Miami, USA (14 Dec 2026)", "https://www.pm.gov.au/media/press-conference-miami-usa"),
    ],
  });

  // ---- Solomon Islands
  addFacts("sb",
    {
      topic: "International", date: "2026-06-01",
      text: "Solomon Islands is one of six Pacific countries in Responsible Adoption of AI in the Pacific, a project funded by Australia's foreign affairs department and led by Standards Australia with CSIRO, running from 1 June 2026 to 31 March 2027. It is to produce an AI guidance paper for each country and a baseline assessment of AI maturity.",
      level: "single",
      sources: [pacificProject],
    },
    {
      topic: "Skills & education", date: "2025-09-15",
      text: "In September 2025 Education Minister Tozen Leokana said the ministry was developing a policy on students' use of AI in school exams. Earlier in 2025 the government had committed to an AI education policy covering training, digital infrastructure and data privacy rules.",
      level: "single",
      note: "The policy was described as in development; no adopted text was found.",
      sources: [
        S("PMN - Solomon Islands introduces policy to balance AI benefits and exam integrity (15 Sep 2025)", "https://pmn.co.nz/read/education/solomon-islands-introduces-policy-to-balance-ai-benefits-and-exam-integrity"),
      ],
    },
    {
      topic: "Regulation", date: "2025-01",
      text: "In his New Year's message for 2025, Governor-General David Tiva Kapu called on those responsible to begin work on policies to regulate AI, citing student plagiarism among its drawbacks.",
      level: "single",
      note: "A call for policy work; the report records no government commitment.",
      sources: [
        S("Island Sun - GG calls for action on developing AI policies (6 Jan 2025)", "https://theislandsun.com.sb/gg-calls-for-action-on-developing-ai-policies/"),
      ],
    }
  );

  // ---- Tonga
  addFacts("to", {
    topic: "International", date: "2026-06-01",
    text: "Tonga is one of six Pacific countries in Responsible Adoption of AI in the Pacific, a project funded by Australia's foreign affairs department and led by Standards Australia with CSIRO, running from 1 June 2026 to 31 March 2027. It is to produce an AI guidance paper for each country and a baseline assessment of AI maturity.",
    level: "single",
    sources: [pacificProject],
  });

  // ---- Comoros
  addFacts("km", {
    topic: "Compute & infrastructure", date: "2025-05",
    text: "A Tier 3 data centre for the public administration, co-managed by the national digital agency ANADEN and Comores Câble, was due to be inaugurated on 19 May 2025. It is meant to host government and private digital platforms and centralise public data, under the Comores Numérique 2028 strategy.",
    level: "single",
    note: "The report was published before the planned inauguration and does not mention AI. A later report says the data centre was inaugurated in May 2025.",
    sources: [
      S("OSIRIS (Agence Ecofin) - Comores : inauguration du centre de données de l'administration publique le 19 mai (14 May 2025)", "https://www.osiris.sn/comores-inauguration-du-centre-de-donnees-de-l-administration-publique-le-19.html"),
    ],
  });
})();
