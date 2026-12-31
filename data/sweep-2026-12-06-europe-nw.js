// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for europe-nw. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  const EC_SPOC = S("European Commission - Market Surveillance Authorities under the AI Act (updated 25 Nov 2026)", "https://digital-strategy.ec.europa.eu/en/policies/market-surveillance-authorities-under-ai-act");

  // ---- Estonia: AI Act single point of contact still pending
  addFacts("ee", {
    topic: "Regulation", date: "2026-11-25",
    text: "The European Commission's list of single points of contact for AI Act market surveillance names Estonia's Consumer Protection and Technical Regulatory Authority (TTJA), with the national designation still pending final adoption.",
    level: "single",
    sources: [EC_SPOC],
  });

  // ---- Latvia: AI Act single point of contact
  addFacts("lv", {
    topic: "Regulation", date: "2026-11-25",
    text: "The European Commission's list of single points of contact for AI Act market surveillance names Latvia's Consumer Rights Protection Centre (PTAC), with no designation pending.",
    level: "single",
    sources: [EC_SPOC],
  });

  // ---- Finland: government bill on an AI sandbox and further AI Act rules
  addFacts("fi", {
    topic: "Regulation", date: "2026-10-22",
    text: "On 22 October 2026 the government sent Parliament a bill (HE 270/2026) amending the Act on the Supervision of Certain AI Systems to complete national rules under the AI Act and its 2026 amendment. Traficom would set up and run an AI regulatory sandbox, market-surveillance authorities would license real-world testing of some high-risk systems, operators of high-risk AI in critical infrastructure would have to notify the authorities, and more breaches could be fined. The changes are meant to take effect mainly on 1 February 2027.",
    level: "single",
    sources: [S("Eduskunta - HE 270/2026 vp, Hallituksen esitys eräiden tekoälyjärjestelmien valvonnasta annetun lain muuttamisesta (22 Oct 2026, PDF)", "https://www.eduskunta.fi/pdf/HE+270/2026")],
  });

  // ---- Sweden: police real-time facial recognition law
  const seFace = [
    S("Sveriges riksdag - Police may use AI for real-time facial recognition (26 May 2026)", "https://www.riksdagen.se/en/news/articles/2026/may/26/police-may-use-ai-for-real-time-facial-recognition_cmsa0978678-2e7a-420e-9b39-5f36158aae2aen/"),
    S("Government Offices of Sweden - AI-ansiktsigenkänning i realtid ökar trycket mot gängen (4 Mar 2026)", "https://arkiv.regeringen.se/pressmeddelanden/2026/03/ai-ansiktsigenkanning-i-realtid-okar-trycket-mot-gangen/"),
    S("Sveriges riksdag - Lag (2026:806) om användning av AI-system för ansiktsigenkänning i realtid för brottsbekämpande ändamål (28 May 2026)", "https://data.riksdagen.se/dokument/sfs-2026-806.text"),
  ];
  addNews("se", {
    date: "2026-05-26", title: "Riksdag lets police use real-time AI facial recognition",
    summary: "Parliament approved the government's bill letting the police, and in some cases the Security Service, use AI for real-time facial recognition in public places when absolutely necessary to find or identify a specific person, such as a crime victim or a suspect in a serious crime. Use needs a prosecutor's or court's permit, except in urgent cases, when a permit must be sought within 24 hours.",
    level: "corroborated",
    note: "The law (SFS 2026:806) took effect on 1 July 2026. The Privacy Protection Authority supervises it.",
    sources: seFace,
  });
  addFacts("se", {
    topic: "Society & ethics", date: "2026-05-26",
    text: "On 26 May 2026 the Riksdag passed a law (SFS 2026:806, in force 1 July 2026) letting the police use AI for real-time facial recognition in public places, as the AI Act allows, when absolutely necessary to locate or identify a specific person: a suspected victim of kidnapping or trafficking, someone about to commit a serious crime against life or safety, or a suspect in a crime carrying four years or more in prison. Each use needs a prosecutor's or court's permit, which in urgent cases can be sought within 24 hours.",
    level: "corroborated",
    sources: seFace,
  });

  // ---- Switzerland: consultation draft moved to spring 2027
  addFacts("ch", {
    topic: "Regulation", date: "2026-09-23",
    text: "The consultation draft for implementing the Council of Europe AI Convention, which the Federal Council had asked for by the end of 2026, is now to be prepared in spring 2027 by the justice, environment and communications, and foreign affairs departments. It is to cover transparency, data protection, non-discrimination and oversight.",
    level: "single",
    sources: [S("KMU-Portal (SECO) - Bis Anfang 2027 soll ein Vorentwurf zur KI-Regulierung ausgearbeitet werden (23 Sep 2026)", "https://www.kmu.admin.ch/de/bis-anfang-2027-soll-ein-vorentwurf-zur-ki-regulierung-ausgearbeitet-werden")],
    note: "The headline says early 2027 and the text says spring 2027. The Federal Office of Justice's own page still gives the original end-2026 deadline. The Federal Council's release of 28 October 2026 says the consultation is planned to open in spring 2027 (see the October 2026 entry).",
  });

  // ---- Slovakia: MPs' deepfake bill
  addFacts("sk", {
    topic: "Society & ethics", date: "2026-05-05",
    text: "On 5 May 2026 the National Council moved to second reading a bill by MPs of the coalition SNS party against misuse of AI to imitate people. It would amend the Civil Code, the misdemeanours law and the Criminal Code: AI-made videos would have to be labelled as not genuine, sharing such recordings of a person without consent could be a misdemeanour, and making one to harm someone could be a crime. It would take effect on 1 January 2027 if passed.",
    level: "single",
    sources: [S("TASR (Teraz.sk) - NRSR posunula do 2. čítania zákon ochrany pred zneužívaním AI (5 May 2026)", "https://www.teraz.sk/slovensko/nrsr-posunula-do-2citania-zakon-ochr/960511-clanok.html")],
    note: "Whether the bill passed its later readings was not confirmed when checked on 6 December 2026 or again on 31 December 2026.",
  });
})();
