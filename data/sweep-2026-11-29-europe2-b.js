// Archipelago: news and status sweep for 21–29 November 2026 (europe2-b). Same rules as METHODOLOGY.md.
// Round 2: no new items in the window for this set; these fill gaps in the record (earlier dates).
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Spain: AI governance bill sent to Congress, then lapsed when the Cortes were dissolved
  const esBillMay = [
    S("La Moncloa - Referencia del Consejo de Ministros: rueda de prensa (26 May 2026)", "https://www.lamoncloa.gob.es/consejodeministros/resumenes/Paginas/2026/260526-rueda-prensa-ministros.aspx"),
    S("Legal Today - El Consejo de Ministros envía al Congreso la ley de buen uso de la IA con sanciones de hasta 35 millones (27 May 2026)", "https://www.legaltoday.com/actualidad-juridica/noticias-de-derecho/el-consejo-de-ministros-envia-al-congreso-la-ley-de-buen-uso-de-la-ia-con-sanciones-de-hasta-35-millones-es-el-paso-definitivo-2026-05-27/"),
    S("Boletín Oficial de las Cortes Generales - Proyecto de Ley Orgánica para el buen uso y la gobernanza de la inteligencia artificial, 121/000096 (12 Jun 2026, PDF)", "https://www.congreso.es/public_oficiales/L15/CONG/BOCG/A/BOCG-15-A-97-1.PDF"),
  ];
  const esBillLapsed = [
    S("Congreso de los Diputados - Iniciativa 121/000096: Proyecto de Ley Orgánica para el buen uso y la gobernanza de la inteligencia artificial (read 29 Nov 2026)", "https://www.congreso.es/es/busqueda-de-iniciativas?p_p_id=iniciativas&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view&_iniciativas_mode=mostrarDetalle&_iniciativas_legislatura=XV&_iniciativas_id=121%2F000096"),
    S("Mobile World Live - Las elecciones españolas del 29-N dejan en el cajón las leyes de IA, menores y deepfakes (6 Oct 2026)", "https://www.mobileworldlive.com/spanish/las-elecciones-espanolas-del-29-n-dejan-en-el-cajon-las-leyes-de-ia-menores-y-deepfakes/"),
    S("Boletín Oficial del Estado - Real Decreto 806/2026, de disolución del Congreso de los Diputados y del Senado y de convocatoria de elecciones (6 Oct 2026)", "https://www.boe.es/eli/es/rd/2026/10/05/806"),
  ];
  addNews("es",
    {
      date: "2026-10-06", title: "AI governance bill lapses as parliament is dissolved",
      summary: "The organic law to apply the EU AI Act lapsed when Royal Decree 806/2026 dissolved the Cortes and called a general election for 29 November 2026. The next government must approve it again and send it back to Congress.",
      level: "corroborated",
      sources: esBillLapsed,
      note: "The BOE decree confirms the dissolution and election date; the lapse itself is recorded by Congress and reported by Mobile World Live.",
    },
    {
      date: "2026-05-26", title: "Government sends the AI governance bill to Congress",
      summary: "The Council of Ministers approved the organic law for the good use and governance of AI and sent it to the Cortes. It names AESIA as the main supervisor and sets fines of up to €35 million or 7% of turnover.",
      level: "verified",
      sources: esBillMay,
    }
  );
  addFacts("es",
    {
      topic: "Regulation", date: "2026-10-06",
      text: "The AI governance bill (121/000096) lapsed without a vote when Royal Decree 806/2026 of 5 October 2026, published on 6 October, dissolved the Congress and Senate and called a general election for 29 November 2026. It was still in the amendment stage. A new government must approve it again in the Council of Ministers and resubmit it, so Spain still has no national law naming its AI Act supervisors or setting sanctions.",
      level: "corroborated",
      sources: esBillLapsed,
    },
    {
      topic: "Regulation", date: "2026-05-26",
      text: "On 26 May 2026 the Council of Ministers approved the Organic Law bill for the good use and governance of artificial intelligence, presented by Minister Óscar López, and sent it to the Cortes. It makes AESIA the main market surveillance authority and single point of contact, with roles for the data protection agency, the judiciary's council, the Bank of Spain and sector regulators. Fines reach €35 million or 7% of turnover for the most serious breaches. It requires human oversight of AI systems that affect rights, creates an inventory of AI systems and an AI delegate in the state public sector, and bans AI systems built to make non-consensual sexual deepfakes. Congress published it on 12 June 2026 and sent it to the Economy, Trade and Digital Transformation Committee, with an amendment deadline of 30 June.",
      level: "verified",
      sources: esBillMay,
      note: "As an organic law it needs an absolute majority in Congress. It lapsed on 6 October 2026 (see above).",
    }
  );

  // ---- Italy: legislative decrees under Law 132/2025, and a committee to update the strategy
  const itDecrees = [
    S("Governo Italiano - Comunicato stampa del Consiglio dei Ministri n. 185 (5 Aug 2026)", "https://www.governo.it/it/articolo/comunicato-stampa-del-consiglio-dei-ministri-n-185/32468"),
    S("Governo Italiano - Comunicato stampa del Consiglio dei Ministri n. 177 (10 Jun 2026)", "https://www.governo.it/it/articolo/comunicato-stampa-del-consiglio-dei-ministri-n-177/32050"),
  ];
  addNews("it", {
    date: "2026-08-04", title: "Government adopts two decrees applying the EU AI Act",
    summary: "The Council of Ministers gave final approval to two legislative decrees under Law 132/2025. One sets rules for police use of AI and for civil and criminal liability; the other names the national authorities and sets sanctions below the EU maximums.",
    level: "single",
    sources: itDecrees,
    note: "Both sources are Council of Ministers communiqués. Publication in the Gazzetta Ufficiale was not checked.",
  });
  addFacts("it",
    {
      topic: "Regulation", date: "2026-08-04",
      text: "On 4 August 2026 the Council of Ministers gave final approval to two legislative decrees implementing the EU AI Act under the delegation in Article 24 of Law 132/2025, after preliminary approval on 10 June. The first covers police use of AI: decisions with negative legal effects cannot rest on automated processing alone, real-time biometric identification needs prior judicial authorisation, and biometric databases built by untargeted web scraping are banned. It adds a crime of omitting or tampering with safety measures in high-risk AI systems (Article 437-bis of the Criminal Code) and eases civil claims for people harmed by AI. The second makes AgID the notifying authority and ACN the market surveillance authority, with the Bank of Italy, CONSOB and IVASS for finance and the data protection authority for law enforcement, justice and elections. It sets fines below the EU maximums, bars hiring and dismissal decisions based only on automated processing, makes AI training part of doctors' continuing education and earmarks €100 million against risks to minors from social platforms.",
      level: "single",
      sources: itDecrees,
    },
    {
      topic: "Strategy & readiness", date: "2026-05-06",
      text: "A prime ministerial decree of 6 May 2026, signed by Undersecretary Alessio Butti, set up a Coordination Committee in the Department for Digital Transformation to update the national AI strategy for 2026–2028, as Law 132/2025 requires at least every two years. Coordinated by Gianluigi Greco, it has 13 members, including nominees of the industry, university and defence ministries. Its work is confidential and members are unpaid.",
      level: "corroborated",
      sources: [
        S("Presidenza del Consiglio dei Ministri - DPCM 6 maggio 2026, Comitato di coordinamento per l'aggiornamento della Strategia nazionale per l'IA (PDF)", "https://presidenza.governo.it/AmministrazioneTrasparente/DisposizioniGenerali/AttiGenerali/DpcmOrganismiCollegiali/DPCM_20260506.pdf"),
        S("Milano Finanza - L'AI entra nella stanza dei bottoni: così Palazzo Chigi riscrive la strategia nazionale con la Difesa (9 Jun 2026)", "https://www.milanofinanza.it/news/l-ai-entra-nella-stanza-dei-bottoni-cosi-palazzo-chigi-riscrive-la-strategia-nazionale-con-la-difesa-202606091418228724"),
      ],
      note: "Milano Finanza says the committee runs until 31 January 2027; the date was not seen in the part of the decree that was read.",
    }
  );

  // ---- Slovakia: AI Act implementing bill passes first reading
  const skBill = [
    S("TASR (Teraz.sk) - Dohľad nad umelou inteligenciou má koordinovať ministerstvo investícií (17 Sep 2026)", "https://www.teraz.sk/spravy/dohlad-nad-umelou-inteligenciou-ma-koo/992905-clanok.html"),
    S("TASR (Teraz.sk) - Vláda: Dohľad nad AI má koordinovať ministerstvo investícií (26 Aug 2026)", "https://www.teraz.sk/spravy/vlada-dohlad-nad-ai-ma-koordinovat/987606-clanok.html"),
  ];
  addNews("sk", {
    date: "2026-09-17", title: "AI Act implementing bill passes first reading",
    summary: "Parliament moved the government's bill on state administration of AI and EU data rules to second reading. It makes the investment and informatisation ministry the main AI market supervisor and is meant to take effect on 1 January 2027.",
    level: "single",
    sources: skBill,
    note: "Both reports are by TASR. The bill's later progress was not confirmed when checked on 29 Nov 2026.",
  });
  addFacts("sk", {
    topic: "Regulation", date: "2026-09-17",
    text: "On 26 August 2026 the government approved a bill on state administration in artificial intelligence and European data regulation, which sets national powers, controls and sanctions under the EU AI Act, the Data Governance Act and the Data Act. On 17 September 2026 the National Council passed it to second reading. The Ministry of Investments, Regional Development and Informatization (MIRRI) would be the general AI market supervisor and single point of contact, with the National Security Authority, the data protection office, the Inspection Service Office and the justice ministry supervising selected areas, and would run an AI regulatory sandbox. A planned Digital Integrity Office was dropped for budget reasons. Data-rule fines reach €10 million or 4% of turnover, and the law is meant to apply from 1 January 2027.",
    level: "single",
    sources: skBill,
    note: "Real-time biometric identification for law enforcement is left to the Interior Ministry. The parliament's bill pages could not be read (access refused), so the print number and later readings are unconfirmed.",
  });

  // ---- Bulgaria: opposition AI bill rejected in committee
  const bgBill = [
    S("National Assembly - Законопроект за използването и развитието на изкуствения интелект, 52-654-01-151 (24 Sep 2026; read via the parliament's bill data)", "https://www.parliament.bg/bg/bills/ID/167569"),
    S("BTA - Парламентарната комисия по иновации не прие на първо четене Законопроект за използването и развитието на изкуствения интелект (4 Nov 2026)", "https://www.bta.bg/bg/news/economy/1240041-parlamentarnata-komisiya-po-inovatsii-ne-prie-na-parvo-chetene-zakonoproekt-za-i"),
  ];
  addNews("bg", {
    date: "2026-11-04", title: "Committee rejects opposition AI bill at first reading",
    summary: "Parliament's innovation committee did not back a Democratic Bulgaria bill to apply the EU AI Act, with 5 votes for and 9 abstentions. The ministry said it is drafting its own AI law.",
    level: "corroborated",
    sources: bgBill,
  });
  addFacts("bg", {
    topic: "Regulation", date: "2026-11-04",
    text: "On 24 September 2026 Bozhidar Bozhanov and other Democratic Bulgaria MPs submitted a Law on the Use and Development of Artificial Intelligence (No. 52-654-01-151) to apply the EU AI Act. It would make the innovation and digital transformation minister responsible for AI policy and create a national AI coordinator under the Council of Ministers. On 4 November 2026 the Committee on Innovation and Digital Transformation did not adopt it at first reading (5 for, 9 abstentions, none against). The Ministry of Innovation and Digital Transformation told the committee it is preparing its own AI law and an institutional framework, to go to public consultation.",
    level: "corroborated",
    sources: bgBill,
  });

  // Preview pictures: none confirmed as og:image in the source pages.
  Object.assign(A.images, {});
})();
