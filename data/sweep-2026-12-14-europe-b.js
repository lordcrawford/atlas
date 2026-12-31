// Archipelago: news sweep and audit, 14 Dec 2026, europe-b. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Poland: KRiBSI's Social Council for AI
  const plCouncil = [
    S("KRiBSI (gov.pl) - Powołano Społeczną Radę do Spraw Sztucznej Inteligencji (read 14 Dec 2026)", "https://www.gov.pl/web/kribsi/powolano-spoleczna-rade-do-spraw-sztucznej-inteligencji"),
  ];
  addNews("pl",
    { date: "2026-12", title: "Poland's AI regulator gets a ten-member Social Council", summary: "KRiBSI published the membership of the Social Council for Artificial Intelligence, its advisory body under the AI systems act. Each of the ten members was recommended by a different organisation.", level: "single", sources: plCouncil },
  );
  addFacts("pl",
    { topic: "Institutions", date: "2026-12", text: "The Social Council for Artificial Intelligence, the advisory body to KRiBSI provided for in the AI systems act, has been appointed with ten members, each recommended by a different organisation, among them the Commissioner for Human Rights, the Polish Chamber of Information Technology and Telecommunications and the Polish Bank Association. It gives opinions at the commission's request or on its own initiative and can ask for proceedings to be opened over breaches of the EU AI Act or the Polish act.", note: "KRiBSI's notice carries no date. Applications closed on 16 November 2026, and the notice is listed after the commission's notice on the obligations that applied from 2 December 2026, so it is dated December 2026 here.", level: "single", sources: plCouncil },
  );

  // ---- Hungary: renewed strategy (2025) and the AI Council's first sitting, both missing from the site
  addFacts("hu",
    { topic: "Institutions", date: "2025-12-15", text: "The Hungarian AI Council held its founding session on 15 December 2025, chaired by László Palkovics, the government commissioner for AI. It adopted its rules of procedure and a closing statement backing the EU AI Act's aims and the national framework set by Act LXXV of 2025. Its members include regulators (among them the media authority NMHH, the central bank, the competition authority and the data protection authority), ministries, the Academy of Sciences and business chambers. It has no regulatory powers but can issue guidance to keep enforcement consistent.", level: "corroborated", sources: [
      S("Hungarian Intellectual Property Office - Zárónyilatkozat a Magyar Mesterséges Intelligencia Tanács alakuló üléséről (15 Dec 2025, PDF)", "https://sztnh.gov.hu/sw/static/file/Zaronyilatkozat_MMIT_20251215_C.pdf"),
      S("Economx - Bejelentette a kormány: megalakult a Magyar MI Tanács (15 Dec 2025)", "https://www.economx.hu/tech/mesterseges-intelligencia-tanacs-kormany-eu.820986.html"),
    ] },
    { topic: "Strategy & readiness", date: "2025-09-09", text: "In early September 2025 the government published Hungary's Artificial Intelligence Strategy 2025–2030, a renewal of the 2020 strategy that keeps its main objectives. Its targets for 2030 include 15% AI-driven GDP growth, a 26% average rise in corporate productivity and 1 million higher-value jobs supported by AI, with measures reviewed each year. Government Resolution 1406/2025 of 4 November 2025 followed with tasks to strengthen the strategy: AI commissioners in every ministry, an implementation framework and a strategy for AI in public administration, all due by 31 March 2026.", note: "The strategy document is dated 3 September 2025. Telex says it was published on 4 September and Trademagazin (from MTI) reported it on 9 September. The resolution is the official text of the follow-up tasks. Whether the March 2026 deadlines were met was not confirmed.", level: "verified", sources: [
      S("Government of Hungary - Magyarország Mesterséges Intelligencia Stratégiája (2025-2030) (3 Sep 2025, PDF)", "https://cdn.kormany.hu/uploads/document/a/a1/a1b/a1b0f79c68491c6b3201d017c2eec0b1231f7144.pdf"),
      S("Telex - Mesés GDP-növekedést, gigagyárakat, Nobel-díjat vár a kormány az MI-től, de jó kérdés, hogy hogyan (24 Sep 2025)", "https://telex.hu/techtud/2025/09/24/magyarorszag-mesterseges-intelligencia-strategia-kormany-modositas-mennyire-realis"),
      S("Trademagazin (MTI) - Hungary's Artificial Intelligence Strategy (2025-2030) published (9 Sep 2025)", "https://trademagazin.hu/en/megjelent-magyarorszag-mesterseges-intelligencia-strategiaja-2025-2030"),
      S("Nemzeti Jogszabálytár - 1406/2025. (XI. 4.) Korm. határozat (4 Nov 2025)", "https://njt.jog.gov.hu/jogszabaly/2025-1406-30-22"),
    ] },
  );

  // ---- Lithuania: AI Act implementing law adopted
  const ltLaw = [
    S("LRT (BNS) - Seimas patvirtino saugesnę ir aiškesnę aplinką DI sprendimams (5 Nov 2026)", "https://www.lrt.lt/naujienos/mokslas-ir-it/11/3105200/seimas-patvirtino-saugesne-ir-aiskesne-aplinka-di-sprendimams"),
  ];
  addNews("lt",
    { date: "2026-11-05", title: "Seimas adopts law implementing the EU AI Act", summary: "The law passed by 92 votes to none, with 3 abstentions. It puts the Ministry of the Economy and Innovation in charge of AI policy and sets out how complaints and suspected breaches are handled.", level: "single", sources: ltLaw },
  );
  addFacts("lt",
    { topic: "Regulation", date: "2026-11-05", text: "On 5 November 2026 the Seimas adopted a law implementing the EU AI Act, by 92 votes to none with 3 abstentions. It makes the Ministry of the Economy and Innovation responsible for shaping state policy on AI systems and coordinating its implementation, and sets the procedure for complaints, investigations of suspected breaches and liability for them.", note: "Rests on one news report. The text in the Register of Legal Acts could not be opened, so the division of supervisory roles and the date of entry into force (a legal publisher's summary gives 1 December 2026) are not stated here.", level: "single", sources: ltLaw },
  );

  // ---- Iceland: AI Action Plan 2025-2027 (a key document without a fact)
  addFacts("is",
    { topic: "Strategy & readiness", date: "2025-07-01", text: "In July 2025 the Ministry of Culture, Innovation and Higher Education published Iceland's AI Action Plan 2025–2027, the government's first. It lists 20 actions under five pillars: AI to benefit everyone, competitive business and industry, education, public services and healthcare. They include a legal framework for AI, a centre for AI and language technology, collaboration with a European AI Factory and standards for AI use by public bodies. The plan runs for two years with a review every six months, and the 2021 AI strategy is to be reviewed alongside it.", level: "single", sources: [
      S("Government of Iceland - Iceland's AI Action Plan 2025–2027 (July 2025, PDF)", "https://www.stjornarradid.is/library/?itemid=55ec2a72-a5b9-11f0-b896-005056bcde1f"),
      S("Government of Iceland - Iceland's AI Action Plan 2025-2027 (1 Jul 2025)", "https://www.stjornarradid.is/frettir/grein/2025-07-01-Icelands-AI-Action-Plan-2025-2027/"),
    ] },
    { topic: "Regulation", date: "2026-12", text: "The EU AI Act does not yet apply in Iceland. EFTA's register of EEA law still listed the regulation as under scrutiny for incorporation into the EEA Agreement by Iceland, Liechtenstein and Norway on 31 December 2026, with no Joint Committee decision.", level: "single", sources: [
      S("EFTA - EEA-Lex: Regulation (EU) 2024/1689 on artificial intelligence (read 31 Dec 2026)", "https://www.efta.int/eea-lex/32024R1689"),
    ] },
  );

  // ---- Holy See: Inter-Dicasterial Commission on AI (missing from the site)
  const vaCommission = [
    S("Holy See Press Office - Rescriptum ex Audientia Sanctissimi: Inter-Dicasterial Commission on Artificial Intelligence (16 May 2026)", "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/05/16/260516b.html"),
    S("Vatican News - Pope approves creation of Interdicasterial Commission on Artificial Intelligence (16 May 2026)", "https://www.vaticannews.va/en/pope/news/2026-05/pope-leo-interdicasterial-artificial-intelligence-commission.html"),
    S("National Catholic Register (CNA) - Vatican Sets Up Commission on Artificial Intelligence (17 May 2026)", "https://www.ncregister.com/cna/vatican-sets-up-commission-on-artificial-intelligence"),
  ];
  addNews("va",
    { date: "2026-05-16", title: "Pope approves a Holy See commission on AI", summary: "The Inter-Dicasterial Commission on Artificial Intelligence brings together four dicasteries and three pontifical academies to share work on AI, including policies for its use inside the Holy See.", level: "corroborated", sources: vaCommission },
  );
  addFacts("va",
    { topic: "Institutions", date: "2026-05-16", text: "On 16 May 2026 the Holy See published a rescript, dated 12 May and approved by Pope Leo XIV, setting up the Inter-Dicasterial Commission on Artificial Intelligence. It has seven members: the Dicasteries for Promoting Integral Human Development, the Doctrine of the Faith, Culture and Education, and Communication, and the Pontifical Academies for Life, of Sciences and of Social Sciences. The Dicastery for Promoting Integral Human Development coordinates it for the first year. Its task is to help the members work together and exchange information on AI, including policies on the use of AI within the Holy See.", note: "The Press Office and Vatican News are both Holy See outlets and count as one source. This commission is separate from the Vatican City State commission created by the January 2025 guidelines.", level: "corroborated", sources: vaCommission },
  );

  // ---- North Macedonia: draft AI strategy announced
  addFacts("mk",
    { topic: "Strategy & readiness", date: "2026-10-14", text: "On 14 October 2026 Digital Transformation Minister Stefan Andonovski said at the Business Arena 2026 conference that a first draft of the national AI strategy would be published the following week for comments, and that he expected it to be adopted by the end of 2026. He said it would cover resilience against the malicious use of AI.", note: "No publication of the draft and no adoption was found in the ministry's press releases up to 7 December 2026.", level: "single", sources: [
      S("Republika - Андоновски: Очекувам следната недела да биде објавена Нацрт верзијата на стратегијата за вештачка интелигенција (14 Oct 2026)", "https://republika.mk/vesti/makedonija/andonovski-ochekuvam-slednata-nedela-da-bide-objavena-naczrt-verzijata-na-strategijata-za-veshtachka-inteligenczija/"),
    ] },
  );
})();
