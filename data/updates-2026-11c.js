// Archipelago: status updates found in the ninth audit (29 November 2026) for bills and strategies that were
// pending. Same rules as the other data files (see METHODOLOGY.md). Items are pushed onto the nations they concern.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Czechia: the government approves its AI Act implementing bill
  const czBill = [
    S("Ministry of Industry and Trade - Vláda podpořila rozvoj umělé inteligence zřízením nové rady a schválením návrhu zákona (9 Nov 2026)", "https://mpo.gov.cz/cz/rozcestnik/pro-media/tiskove-zpravy/vlada-podporila-rozvoj-umele-inteligence-zrizenim-nove-rady-a-schvalenim-navrhu-zakona--295239/"),
    S("Česká justice - Český zákon o AI vázne. Úřad už ale prozradil, jak budou fungovat kontroly (24 Nov 2026)", "https://www.ceska-justice.cz/2026/11/cesky-zakon-ai-pravo-digitalizace/"),
  ];
  addFacts("cz", {
    topic: "Regulation", date: "2026-11-09",
    text: "On 9 November 2026 the government approved the bill implementing the EU AI Act and the AI omnibus, and set up a Government Council for AI. The bill makes the Czech Telecommunication Office (ČTÚ) the main market-surveillance authority and single point of contact, with the Czech National Bank and the data protection office supervising defined areas. By 19 November it had not yet been registered in the Chamber of Deputies, and the government's AI commissioner said it was unclear when the Chamber would take it up.",
    level: "corroborated",
    sources: czBill,
  });
  addNews("cz", {
    date: "2026-11-09", title: "Government approves the AI Act implementing bill",
    summary: "The cabinet approved the Ministry of Industry and Trade's bill applying the EU AI Act and the AI omnibus in Czech law, with the Czech Telecommunication Office as lead supervisor and the central bank and data protection office in their fields, and created a Government Council for AI to coordinate the national strategy. The bill still has to pass Parliament; two weeks later it had not been registered in the Chamber of Deputies.",
    level: "corroborated",
    sources: czBill,
  });

  // ---- Panama: the AI bill is returned with a partial objection
  const paVeto = [
    S("Panamá América - Presidente Mulino objeta ocho proyectos de ley en solo dos días (4 Oct 2026)", "https://www.panamaamerica.com.pa/sociedad/presidente-mulino-objeta-ocho-proyectos-de-ley-en-solo-dos-dias-1267051"),
  ];
  addFacts("pa", {
    topic: "Regulation", date: "2026-09-28",
    text: "On 28 September 2026 President José Raúl Mulino returned Bill 588, which sets up adaptive governance of AI and was proposed by deputy Jorge Bloise, to the National Assembly with a partial objection, so it did not become law. It was one of eight bills he sent back unsigned on 28 and 29 September.",
    level: "single",
    sources: paVeto,
    note: "The report does not give the reasons for the objection. No later vote by the Assembly was found.",
  });
  addNews("pa", {
    date: "2026-09-28", title: "President returns the AI governance bill with a partial veto",
    summary: "President Mulino sent Bill 588 on adaptive governance of AI back to the National Assembly with a partial objection instead of signing it, one of eight bills he returned in two days.",
    level: "single",
    sources: paVeto,
  });

  // ---- Nigeria: the digital-economy bill at third reading in the Senate
  addFacts("ng", {
    topic: "Regulation", date: "2026-10-27",
    text: "On 27 October 2026 Senator Afolabi Salisu, who chairs the Senate committee on ICT and cybersecurity, said the National Digital Economy and E-Government Bill had reached its third reading and that the Senate aimed to pass it before the end of 2026. The committee was still to present its consolidated report to the full Senate.",
    level: "single",
    sources: [
      S("National Assembly Library Trust Fund - Senate Targets Year-End Passage of Digital Economy Bill (27 Oct 2026)", "https://naltf.gov.ng/senate-targets-year-end-passage-of-digital-economy-bill/"),
    ],
  });

  // ---- Sweden: AI Act authorities designated by government decision
  addFacts("se", {
    topic: "Regulation", date: "2026-06-04",
    text: "On 4 June 2026 the government designated Sweden's AI Act authorities by government decision, not by law, until 31 December 2026. PTS is the main market-surveillance authority, single point of contact and host of an AI regulatory sandbox; the data protection authority, Finansinspektionen and the Medical Products Agency supervise their own fields, and Swedac is the notifying authority.",
    note: "On 10 December 2026 the government extended the assignment to 1 September 2027 (see the December 2026 entry).",
    level: "single",
    sources: [
      S("Government Offices of Sweden - Uppdrag att vara nationella behöriga myndigheter enligt AI-förordningen (decision Fi2026/01365, PDF, 4 Jun 2026)", "https://regeringen.se/contentassets/0377f932c1b74404895c0bbdaa5abb08/uppdrag-att-vara-nationella-behoriga-myndigheter-enligt-ai-forordningen.pdf"),
    ],
  });

  // ---- Norway: the AI Act law slips to 2027
  addFacts("no", {
    topic: "Regulation", date: "2026-08-11",
    text: "In August 2026 the government opened a new consultation on changes to its planned AI Act law after the EU simplified its digital rules. Digitalisation Minister Karianne Tung said she aimed to put the bill to the Storting in spring 2027, depending on when the AI Act is added to the EEA Agreement.",
    level: "single",
    sources: [
      S("Altinget - Ny forsinkelse for KI-loven (11 Aug 2026)", "https://www.altinget.no/digital/artikkel/ny-forsinkelse-for-ki-loven"),
    ],
  });

  // ---- Luxembourg: Council of State opinion on Bill 8476
  addFacts("lu", {
    topic: "Regulation", date: "2026-07-10",
    text: "On 10 July 2026 the Council of State gave its opinion on Bill 8476, the AI Act implementing bill. It raised a formal objection to one provision and said it could not waive the bill's second constitutional vote until the law creating a national medicines agency (Bill 8491) is in force.",
    level: "single",
    sources: [
      S("Chambre des Députés - Doc. 8476/12, Avis du Conseil d'État (PDF, 10 Jul 2026)", "https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8476/20260828_Avis.pdf"),
    ],
  });

  // ---- Brazil: the AI bill still in committee
  addFacts("br", {
    topic: "Regulation", date: "2026-11",
    text: "On 29 November 2026 the AI bill (PL 2338/2023) was still awaiting the rapporteur's report in the Chamber of Deputies' special committee on AI. In early November the government said it wanted the bill passed before the new Congress takes office, with no vote date set.",
    level: "single",
    sources: [
      S("Câmara dos Deputados - PL 2338/2023, ficha de tramitação (read 29 Nov 2026)", "https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262"),
      S("Times Brasil - Governo quer aprovar regras para IA e big techs em 2026 (1 Nov 2026)", "https://timesbrasil.com.br/economia/governo-quer-aprovar-regras-para-ia-e-big-techs-ainda-em-2026/"),
    ],
    note: "Each part rests on one source: the committee stage on the Chamber's own record, the government's aim on Times Brasil (citing O Globo).",
  });

  // ---- Jamaica: the AI policy still in drafting
  addFacts("jm", {
    topic: "Strategy & readiness", date: "2026-10-13",
    text: "On 13 October 2026 the chair of the National AI Task Force, Christopher Reckord, said the national AI policy was still being drafted and that public consultations on it would begin within a month.",
    level: "single",
    sources: [
      S("Jamaica Gleaner - AI creating workforce and 'businesses of one' (18 Oct 2026)", "https://jamaica-gleaner.com/article/business/20261018/ai-creating-workforce-and-businesses-one"),
    ],
  });

  // ---- Indonesia: two presidential regulations awaiting signature
  addFacts("id", {
    topic: "Strategy & readiness", date: "2026-09-03",
    text: "In September 2026 the digital ministry said two presidential regulations, one on the National AI Roadmap white paper and one on AI ethics, had been finalised and needed only President Prabowo Subianto's signature.",
    level: "single",
    sources: [
      S("Kontan - Dua Perpres AI Tinggal Tunggu Tanda Tangan Prabowo (4 Sep 2026)", "https://nasional.kontan.co.id/news/dua-perpres-ai-tinggal-tunggu-tanda-tangan-prabowo"),
    ],
  });
})();
