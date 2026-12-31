// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for europe-2. Same rules as METHODOLOGY.md.
// No new government AI actions were found for these countries in the window; these items fill status gaps from earlier in 2026.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Italy: the two AI Act decrees under Law 132/2025 published in the Gazzetta Ufficiale
  addFacts("it",
    {
      topic: "Regulation", date: "2026-10-08",
      text: "Legislative Decree No. 179 of 7 October 2026, published in the Gazzetta Ufficiale on 8 October, adapts national law to the EU AI Act on the powers of national authorities and the use of AI in training. The National Cybersecurity Agency (ACN) is the general market surveillance authority and single point of contact and AgID the notifying authority, with the Bank of Italy, CONSOB and IVASS for high-risk systems in finance. Decisions on changes to employment, dismissal, discipline and performance reviews cannot rest only on automated processing.",
      level: "verified",
      sources: [
        S("Gazzetta Ufficiale - Serie Generale n. 234: Decreto legislativo 7 ottobre 2026, n. 179 (8 Oct 2026)", "https://www.gazzettaufficiale.it/gazzetta/serie_generale/caricaDettaglio/home?dataPubblicazioneGazzetta=2026-10-08&numeroGazzetta=234"),
        S("Diritto.it - AI Act, arriva il decreto attuativo italiano: nuove sanzioni, controlli e obblighi per i professionisti (13 Oct 2026)", "https://www.diritto.it/?p=252346"),
        S("NT+ Lavoro (Il Sole 24 Ore) - Decreto 179/2026, ancora sull'uso della intelligenza artificiale nei rapporti di lavoro (9 Nov 2026)", "https://ntpluslavoro.ilsole24ore.com/art/decreto-1792026-ancora-uso-intelligenza-artificiale-rapporti-lavoro-AJnfbOAC"),
      ],
      note: "This is the second of the two decrees the Council of Ministers approved on 4 August 2026. Diritto.it reports maximum fines of €35 million or 7% of turnover for prohibited practices, while the government's August communiqué described the fines as below the EU maximums; the decree text was not read.",
    },
    {
      topic: "Regulation", date: "2026-09-15",
      text: "Legislative Decree No. 160 of 9 September 2026, on the use of AI systems in police work and on civil and criminal liability, was published in the Gazzetta Ufficiale on 15 September 2026 and applies from 30 September. Real-time remote biometric identification by police needs judicial authorisation, biometric databases built by untargeted scraping of the web are banned, and a new crime (Article 437-bis of the Criminal Code) covers omitting or tampering with safety and human-oversight measures in high-risk AI systems. In civil claims, a causal link between a breach of the AI Act and the harm is presumed unless disproved.",
      level: "corroborated",
      sources: [
        S("Gazzetta Ufficiale - Serie Generale n. 214: Decreto legislativo 9 settembre 2026, n. 160 (15 Sep 2026)", "https://www.gazzettaufficiale.it/gazzetta/serie_generale/caricaDettaglio/home?dataPubblicazioneGazzetta=2026-09-15&numeroGazzetta=214"),
        S("NT+ Diritto (Il Sole 24 Ore) - Intelligenza artificiale, dal 30 settembre nuove regole su responsabilità e riconoscimento facciale (16 Sep 2026)", "https://ntplusdiritto.ilsole24ore.com/art/intelligenza-artificiale-30-settembre-nuove-regole-responsabilita-e-riconoscimento-facciale-AJJ8KmEB"),
      ],
      note: "The 30 September start date comes from NT+ Diritto's headline.",
    }
  );

  // ---- Cyprus: draft law to apply the EU AI Act put to consultation
  addFacts("cy", {
    topic: "Regulation", date: "2026-08-18",
    text: "In August 2026 a draft Artificial Intelligence Law of 2026 went to public consultation on the government's e-Consultation platform until 16 September 2026. It adds no separate Cypriot AI rules: it names the competent authorities, sets up market surveillance and provides for administrative sanctions under the EU AI Act. A separate proposed bill would create an Artificial Intelligence Directorate in the Office of the Commissioner of Communications.",
    level: "corroborated",
    sources: [
      S("Politis - Cyprus moves to implement EU AI rulebook (18 Aug 2026)", "https://en.politis.com.cy/life/tech/1026739/cyprus-moves-to-implement-eu-ai-rulebook"),
      S("Cyprus Mail - Violators of proposed AI laws could face fines of €35 million (18 Aug 2026)", "https://cyprus-mail.com/2026/08/18/violators-of-proposed-ai-laws-could-face-fines-of-e35-million"),
    ],
    note: "No report of the bill reaching or passing the House of Representatives was found when checked on 31 December 2026.",
  });

  // ---- Albania: draft AI law aligned with the EU AI Act put to consultation
  addFacts("al", {
    topic: "Regulation", date: "2026-05-29",
    text: "On 29 May 2026 the National Agency for Information Society (AKSHI) put a draft law 'On Artificial Intelligence' out for public consultation until 26 June 2026. Modelled on the EU AI Act, it has 106 articles and 13 annexes covering banned practices, high-risk systems, transparency, market surveillance and regulatory sandboxes. AKSHI would be the coordinating authority, alongside a market-surveillance authority, a notifying authority and the Commissioner for the Right to Information and Protection of Personal Data.",
    level: "single",
    sources: [
      S("Albanian Government e-consultation register - Dokumenti konsultativ: projektligji 'Për Inteligjencën Artificiale' (May 2026, Word document)", "https://konsultimipublik.gov.al/documents/RENJK_982_Formati_Modeli-per-Dokumentin-Konsultativ.docx"),
      S("Albanian Government e-consultation register - Relacion për projektligjin 'Për Inteligjencën Artificiale' (May 2026, Word document)", "https://konsultimipublik.gov.al/documents/RENJK_982_Relacion-Projektligji-Inteligjenca-Artificiale-Final.docx"),
    ],
    note: "Both documents come from AKSHI, so they count as one source. Whether the bill has gone to the Council of Ministers or parliament was not found when checked on 6 December 2026.",
  });
})();
