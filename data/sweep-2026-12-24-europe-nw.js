// Archipelago: news sweep and audit, 24 Dec 2026, europe-nw. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Austria: AI Act implementing law sent to consultation
  const atLaw = [
    S("Federal Chancellery of Austria - Neue KI-Aufsicht bei der RTR – klare Regeln für Deepfakes und Chatbots (16 Dec 2026)", "https://www.bundeskanzleramt.gv.at/bundeskanzleramt/nachrichten-der-bundesregierung/2026/12/neue-ki-aufsicht-bei-der-rtr.html"),
    S("Austrian Parliament - Künstliche Intelligenz Durchführungsgesetz, Ministerialentwurf 174/ME (17 Dec 2026)", "https://www.parlament.gv.at/gegenstand/XXVIII/ME/174"),
    S("ORF - Künstliche Intelligenz künftig von RTR beaufsichtigt (16 Dec 2026)", "https://orf.at/stories/3451202/"),
  ];
  addNews("at", {
    date: "2026-12-16", title: "Austria sends its AI Act implementing law out for consultation",
    summary: "The draft law would set up an AI market-surveillance authority at the regulator RTR, which becomes the single point of contact, while existing sector regulators keep their fields. Comments are due by 27 January 2027 and the law is meant to take effect on 1 April 2027.",
    level: "verified",
    note: "This is a ministry draft in consultation. It has not yet been adopted by the government as a bill or put to Parliament for a vote.",
    sources: atLaw,
  });
  addFacts("at", {
    topic: "Regulation", date: "2026-12-16",
    text: "On 16 December 2026 the government sent a draft AI implementing law (KI-Durchführungsgesetz) out for consultation, with comments due by 27 January 2027. It would set up an AI market-surveillance authority at the regulator RTR, built on the existing AI Service Desk, as single point of contact and coordinator, with its own remit for AI in critical infrastructure, emergency-call handling and radio equipment. Existing regulators keep their fields: BASG for medical devices, the Financial Market Authority, the data protection authority and KommAustria for media. The draft also covers real-world testing of high-risk AI and the preparation of at least one regulatory sandbox. The government plans about €4.3 million for the new structure in 2027, rising to about €9.8 million a year from 2031, and about 54 full-time posts. The law is meant to take effect on 1 April 2027, with some provisions on 1 July 2027.",
    level: "verified",
    note: "A consultation draft, not yet a government bill before Parliament.",
    sources: atLaw,
  });

  // ---- Sweden: AI Act authorities' assignment extended
  const seExt = [
    S("Government Offices of Sweden - Förlängd tid för uppdraget att vara nationella behöriga myndigheter enligt AI-förordningen (decision Fi2026/02276, PDF, 10 Dec 2026)", "https://www.regeringen.se/contentassets/95f1274db99646b99d344079166d6a6d/forlangd-tid-for-uppdraget-att-vara-nationella-behoriga-myndigheter-enligt-al-forordningen.pdf"),
    S("Government Offices of Sweden - Förlängd tid för uppdraget att vara nationella behöriga myndigheter enligt AI-förordningen (17 Dec 2026)", "https://www.regeringen.se/regeringsuppdrag/2026/12/forlangd-tid-for-uppdraget-att-vara-nationella-behoriga-myndigheter-enligt-al-forordningen/"),
  ];
  addNews("se", {
    date: "2026-12-10", title: "Sweden extends its interim AI Act authorities to September 2027",
    summary: "The government extended the assignment of PTS and four other agencies as national AI Act authorities, which was due to end on 31 December 2026, to 1 September 2027. The roles still rest on a government decision, not a law.",
    level: "single",
    note: "The decision is dated 10 December 2026 and was published on 17 December.",
    sources: seExt,
  });
  addFacts("se", {
    topic: "Regulation", date: "2026-12-10",
    text: "On 10 December 2026 the government extended, to 1 September 2027, the assignment under which the Post and Telecom Authority (PTS), the data protection authority, Finansinspektionen, the Medical Products Agency and Swedac act as Sweden's national competent authorities under the AI Act. The assignment of 4 June 2026 was due to end on 31 December 2026. PTS remains single point of contact and is to set up the AI regulatory sandbox.",
    level: "single",
    note: "The decision gives no reason for the extension. No government bill for the AI Act law proposed by the 2025 inquiry was found when checked on 24 December 2026.",
    sources: seExt,
  });

  // ---- Germany: AI roadmap to 2030 (November 2026, missing from the site)
  const deRoadmap = [
    S("Börsen-Zeitung - Bundesregierung verspricht rasche Umsetzung der KI-Roadmap (3 Nov 2026)", "https://www.boersen-zeitung.de/konjunktur-politik/bundesregierung-verspricht-rasche-umsetzung-der-ki-roadmap"),
    S("Computerwoche - Digital-Gipfel 2026: Kanzler Merz bläst zur KI-Offensive (3 Nov 2026)", "https://www.computerwoche.de/article/4243847/digital-gipfel-2026-kanzler-merz-blast-zur-ki-offensive.html"),
  ];
  addNews("de", {
    date: "2026-11-03", title: "Germany presents an AI roadmap with 18 measures to 2030",
    summary: "At the Digital Summit in Berlin the government presented 'Germany's path to an AI nation 2030', drawn up by a cross-ministry AI task force led by the digital minister. It sets targets for AI use by firms and federal authorities and for AI computing capacity, with progress to be reviewed at least every quarter.",
    level: "corroborated",
    note: "Dated by the two reports of 3 November 2026; the package was presented on the summit's first day. The government's own document was not read.",
    sources: deRoadmap,
  });
  addFacts("de", {
    topic: "Strategy & readiness", date: "2026-11-03",
    text: "At the Digital Summit in Berlin in early November 2026 the federal government presented a roadmap, 'Deutschlands Weg zur KI-Nation 2030', drawn up by a cross-ministry AI task force set up on the Chancellor's initiative and led by Digital Minister Karsten Wildberger. It has 18 measures in six fields of action. Its targets for 2030 include AI use by at least 55% of small and medium-sized firms and 80% of large firms, at least 90% of federal authorities using at least one AI application, and four times the AI data-centre capacity of 2025. The government also wants one of the planned European AI gigafactories in Germany, and plans free online AI courses from early 2027. Wildberger said progress would be checked at least every quarter.",
    level: "corroborated",
    note: "Rests on two news reports of 3 November 2026; the roadmap document itself was not read.",
    sources: deRoadmap,
  });

  // ---- Luxembourg: AI charter for civil servants and a public-sector AI register
  const luCharter = [
    S("Government of Luxembourg - Haut Comité à la transformation numérique: cap sur la souveraineté des données, l'IA et l'identité numérique (7 Dec 2026)", "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/12-decembre/07-obertin-haut-comite-transformation-numerique.html"),
  ];
  addNews("lu", {
    date: "2026-12-07", title: "Luxembourg presents an AI charter for civil servants",
    summary: "At a meeting of the High Committee for Digital Transformation, the digitalisation ministry presented an AI Charter with guidelines for responsible AI use by central government staff. A register of AI used in the public sector is now online.",
    level: "single",
    sources: luCharter,
  });
  addFacts("lu", {
    topic: "Public sector", date: "2026-12-07",
    text: "On 7 December 2026, at a meeting of the High Committee for Digital Transformation chaired by Digitalisation Minister Stéphanie Obertin, the ministry presented an AI Charter for staff of the central administration, which sets guidelines for responsible use of AI there. A register of AI in the public sector, meant to make public bodies' use of AI transparent, is now online.",
    level: "single",
    sources: luCharter,
  });

  // ---- Switzerland: Federal Council's October 2026 stocktake, and the planned Geneva AI summit (older gaps)
  addFacts("ch", {
    topic: "Regulation", date: "2026-10-28",
    text: "On 28 October 2026 the Federal Council took note of progress on implementing the Council of Europe AI Convention. The Federal Office of Justice is drafting the binding rules, which are to cover transparency, data protection, non-discrimination, oversight and risk assessment, and the consultation is planned to open in spring 2027. On the non-binding side, the communications office (BAKOM) published a report on AI measures across federal sectors and a toolkit for an 'AI code' that associations and companies can use for voluntary commitments. The Federal Council asked the environment, transport, energy and communications department to set up an exchange inside the administration on industry self-regulation by the end of March 2028.",
    level: "single",
    sources: [S("Federal Office of Justice - Bundesrat nimmt Zwischenstand der KI-Regulierung zur Kenntnis (28 Oct 2026)", "https://www.bj.admin.ch/de/newnsb/s2TQiUUjrA5D")],
  });
  addFacts("ch", {
    topic: "International", date: "2025-06-25",
    text: "On 25 June 2025 the Federal Council said it wants Switzerland to host a global AI summit in Geneva in 2027, in the series that began at Bletchley Park in 2023. It asked the environment, transport, energy and communications department and the foreign affairs department to prepare it, working with India as host of the 2026 summit, and to present a detailed budget by early 2026.",
    level: "single",
    note: "The summit has since been confirmed for 21 and 22 June 2027 (see the August 2026 entry).",
    sources: [S("Federal Office of Justice (Federal Council release) - Die Schweiz möchte einen Gipfel zur künstlichen Intelligenz im Jahr 2027 durchführen (25 Jun 2025)", "https://www.bj.admin.ch/de/newnsb/qewY8BHWPhcMQEYV12fkr")],
  });

  // ---- Denmark: AI chapter in the June 2026 government platform (older gap)
  addFacts("dk", {
    topic: "Strategy & readiness", date: "2026-06-02",
    text: "The platform of the four-party government formed in June 2026 (Social Democrats, SF, Social Liberals and Moderates) has its own chapter on AI, 'a strategic and balanced approach to artificial intelligence'. It plans an AI acceleration fund to pay for and support the roll-out of chosen public-sector AI solutions, more supercomputer capacity financed together with foundations, an 'AI driving licence' offered with civil-society groups, a national strategy for AI in schools and education, a general legal basis for public authorities' use of AI and a bill on 'AI protection of personal characteristics'. It keeps the aim that AI should free at least 30,000 full-time posts across the public sector.",
    level: "corroborated",
    note: "The platform is dated June 2026; Altinget reports it was presented on Tuesday 2 June. These are stated plans, not adopted measures.",
    sources: [
      S("Prime Minister's Office of Denmark - Det politiske grundlag for firkløverregeringen (June 2026, PDF)", "https://stm.dk/media/rc1ktdmg/det-politiske-grundlag-for-firkloeverregeringen.pdf"),
      S("Altinget - Sådan vil regeringen bruge AI og digitalisering til at gøre Danmark smartere og rigere (3 Jun 2026)", "https://www.altinget.dk/digital/artikel/saadan-vil-regeringen-bruge-ai-og-digitalisering-til-at-goere-danmark-smartere-og-rigere"),
    ],
  });

  // ---- Poland: government resolution on the EU AI gigafactory programme (older gap)
  addFacts("pl", {
    topic: "Compute & infrastructure", date: "2026-07-14",
    text: "In July 2026 the Council of Ministers adopted a resolution guaranteeing a contribution of more than PLN 400 million so that Poland can take part in the EU's AI gigafactory programme, run by the EuroHPC Joint Undertaking. Poland's declared commitment is to buy AI services worth €100 million in 2028–2033, matched by the EU. The gigafactories are to be designed, financed, built and run by private consortia chosen in a European procedure, and the project's value is put at possibly more than PLN 10 billion. The resolution does not mean a gigafactory will be built in Poland.",
    level: "corroborated",
    note: "Dated by the PAP report of 14 July 2026. Deputy Digital Minister Dariusz Standerski put the total investment at up to PLN 12 billion. The government's own page could not be opened.",
    sources: [
      S("Bank.pl (PAP Biznes) - Rząd zagwarantował wkład 400 mln zł w największą gigafabrykę AI w Polsce (14 Jul 2026)", "https://bank.pl/rzad-zagwarantowal-wklad-400-mln-zl-w-najwieksza-gigafabryke-ai-w-polsce/"),
      S("Antyweb - Polska w grze o inwestycję wartą miliardy. Rząd właśnie dał zielone światło (15 Jul 2026)", "https://antyweb.pl/polska-w-grze-o-inwestycje-warta-miliardy-rzad-wlasnie-dal-zielone-swiatlo"),
    ],
  });

  // ---- Latvia: defence funding for the National AI Centre (older gap)
  addFacts("lv", {
    topic: "Institutions", date: "2026-02-03",
    text: "On 3 February 2026 the Cabinet backed funding of up to €230,000 from the defence budget for the AI Centre foundation in 2026, to begin bringing AI into national defence. It is the first step in a partnership with the Ministry of Defence worth up to €1 million by 2028. The centre is to advise the ministry and the armed forces, draw up a strategy for introducing AI in the defence sector, and set a procedure for assessing the use of AI and deepfakes during election campaigns, on election day and when officials are confirmed.",
    level: "single",
    sources: [S("LV portāls - Valdība piešķir finansējumu Mākslīgā intelekta centram valsts aizsardzības un drošības stiprināšanai (3 Feb 2026)", "https://lvportals.lv/dienaskartiba/385655-valdiba-pieskir-finansejumu-maksliga-intelekta-centram-valsts-aizsardzibas-un-drosibas-stiprinasanai-2026")],
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.computerwoche.de/article/4243847/digital-gipfel-2026-kanzler-merz-blast-zur-ki-offensive.html": "https://www.computerwoche.de/wp-content/uploads/2026/11/4243847-0-34160600-1793708889-DG_Merz_Wild.jpg?quality=50&strip=all&w=1024",
    "https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/12-decembre/07-obertin-haut-comite-transformation-numerique.html": "https://gouvernement.lu/dam-assets/images-documents/actualites/2026/12-decembre/07-obertin-haut-comite-transformation-numerique/thumbnail/thumbnail.jpg",
  });
})();
