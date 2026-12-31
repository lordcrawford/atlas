// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for africa-es. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Kenya: Standing Cabinet Committee on AI (June 2026, missed earlier)
  const keCommittee = [
    S("The Star - Cabinet establishes AI committee to drive artificial intelligence agenda (30 Jun 2026)", "https://www.the-star.co.ke/news/2026-06-30-cabinet-establishes-committee-to-drive-ai-agenda"),
    S("Kahawatungu - Cabinet establishes committee on AI (30 Jun 2026)", "https://kahawatungu.com/cabinet-establishes-committee-on-ai/"),
  ];
  addNews("ke", {
    date: "2026-06-30", title: "Cabinet sets up a standing committee on AI",
    summary: "A Cabinet meeting chaired by President William Ruto created a Standing Cabinet Committee on Artificial Intelligence to steer the national AI strategy, coordinate AI policy across government and oversee governance frameworks and safeguards.",
    level: "corroborated",
    sources: keCommittee,
    note: "Both reports summarise the same Cabinet dispatch, which was not found online.",
  });
  addFacts("ke", {
    topic: "Institutions", date: "2026-06-30",
    text: "On 30 June 2026 a Cabinet meeting at State House, Nairobi, chaired by President William Ruto, established a Standing Cabinet Committee on Artificial Intelligence. It is to steer Kenya's national AI strategy, coordinate AI policy across government, and oversee governance frameworks and safeguards for the responsible use of AI.",
    level: "corroborated", sources: keCommittee,
    note: "The committee's members and chair were not given in the reports. Both outlets summarise the same Cabinet dispatch.",
  });

  // ---- Zimbabwe: Cabinet approval of the AI strategy (October 2025, missed earlier)
  addFacts("zw", {
    topic: "Strategy & readiness", date: "2025-10-14",
    text: "Cabinet considered and approved the Zimbabwe National Artificial Intelligence Strategy 2026–2030 at its meeting of 14 October 2025, as a component of the ICT architecture and the National ICT Policy. ICT Minister Tatenda Mavetera announced the approval and thanked UNESCO and other UN agencies, the regulator POTRAZ and others who took part in the consultations.",
    level: "corroborated",
    sources: [
      S("Veritas - Post-Cabinet Press Briefing: Meeting 2025-31, 14th October 2025", "https://www.veritaszim.net/node/7678"),
      S("ITWeb Africa - Zimbabwe cabinet greenlights AI strategy (16 Oct 2025)", "https://itweb.africa/article/zimbabwe-cabinet-greenlights-ai-strategy/RgeVDqPR9yZ7KJN3"),
    ],
    note: "Veritas, a legal information NGO, republishes the government's post-Cabinet briefing.",
  });

  // ---- Mozambique: National AI Commission (March 2026, missed earlier)
  const mzCnia = [
    S("Forbes África Lusófona - Moçambique cria Comissão Nacional de Inteligência Artificial para orientar economia digital (13 Mar 2026)", "https://forbesafricalusofona.com/?p=169868"),
    S("iAfrica - Mozambique creates National AI Commission and Digital Transformation Agency to drive modernization (20 Mar 2026)", "https://iafrica.com/?p=281945"),
    S("Plataforma Media (Lusa) - Comissão passa a aconselhar Governo no uso de IA em Moçambique (5 May 2026)", "https://www.plataformamedia.com/2026/05/05/comissao-passa-a-aconselhar-governo-no-uso-de-ia-em-mocambique/"),
  ];
  addNews("mz", {
    date: "2026-03", title: "Council of Ministers creates a National AI Commission",
    summary: "At its 7th ordinary session the Council of Ministers approved a National Artificial Intelligence Commission (CNIA) to advise the government on AI ethics, risks and compliance, alongside a new Agency for Digital Transformation and Innovation.",
    level: "verified",
    sources: mzCnia,
    note: "The exact date of the session and the decree number were not found. The news agency Lusa, which read the decree, says it entered into force in April 2026.",
  });
  addFacts("mz", {
    topic: "Institutions", date: "2026-03",
    text: "In March 2026, at its 7th ordinary session, the Council of Ministers approved the creation of a National Artificial Intelligence Commission (CNIA), a consultative and technical advisory body. Its tasks include setting ethical principles for developing and using AI, giving technical opinions and guidance to public and private institutions, assessing AI's social risks and impacts, and checking compliance with national law. The decree entered into force in April 2026. The commission is based in Maputo and answers to the Council of Ministers; the ICT minister chairs it, with the defence and education ministers as vice-chairs.",
    level: "verified", sources: mzCnia,
    note: "The exact date of the session and the decree number were not found; checked 31 Dec 2026. The in-force date and membership are from Lusa, which read the decree.",
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.the-star.co.ke/news/2026-06-30-cabinet-establishes-committee-to-drive-ai-agenda": "https://cdn.radioafrica.digital/image/2026/06/f9c5b738-47b3-496d-a6f5-0780cc305e47.jpg?1796548308249",
    "https://forbesafricalusofona.com/?p=169868": "https://forbesafricalusofona.com/wp-content/uploads/IA-MOCAMBIQUE.jpeg",
    "https://itweb.co.za/article/president-gives-govt-90-days-to-develop-ai-action-plan/KzQenMjy1667Zd2r": "https://www.itweb.co.za/static/pictures/2026/11/Cyril-Ramaphosa-Nov-2026.jpg",
    "https://www.standardmedia.co.ke/business/national/article/2001563284/ai-budget-gap-raises-election-preparedness-fears": "https://cdn.standardmedia.co.ke/images/articles/thumbnails/Wiz4ByqEgdUdPoUy1yzJGLb5knqKz7IWDiGR1NRv.jpg",
  });
})();
