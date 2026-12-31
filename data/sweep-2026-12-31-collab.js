// Archipelago: agreements, key documents and model codes from the 31 December 2026 audit. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const find = (id) => A.collaborations.find((c) => c.id === id);
  const addMembers = (c, ids) => { for (const id of ids) if (!c.members.includes(id)) c.members.push(id); };
  const addSources = (c, ...src) => { for (const s of src) if (!c.sources.some((x) => x.u === s.u)) c.sources.push(s); };

  // ---- WAICO: the states that signed after the founding ceremony, and which Congo is a founder
  const w = find("waico");
  if (w) {
    w.title = "World AI Cooperation Organization (WAICO)"; // the name used by China's foreign ministry
    addMembers(w, ["cg", "bn", "dm", "ir", "tz", "tg", "vn"]);
    w.text = "29 countries signed the agreement establishing the China-based World Artificial Intelligence Cooperation Organization in Shanghai on 16 July 2026. The founders on this site are Algeria, Belarus, Brazil, Cambodia, Cameroon, Congo (Brazzaville), Cuba, Ethiopia, Indonesia, Kazakhstan, Kenya, Kyrgyzstan, Laos, Lesotho, Malaysia, Mozambique, Nicaragua, Oman, Pakistan, Russia, Senegal, Serbia, South Africa, Tajikistan, Uzbekistan, Venezuela and Zambia; China and Myanmar complete the list. Eight more signed in Beijing at the end of July: Dominica on 30 July, and Brunei, Georgia, Iran, Sudan, Tanzania, Togo and Vietnam on 31 July, making 37 signatories. Bangladesh decided to join only as an observer. China was reported in November as the first to ratify; Nicaragua ratified in September, Oman by royal decree on 16 December, and Georgia's parliament was reported on 10 December to have ratified by 83 votes to 10. Iran's government said in late December that it would ask parliament to approve membership. The organisation's council held its first plenary session in Shanghai on 19 December 2026, adopted rules of procedure and secretariat and financial regulations, and appointed a first secretary-general.";
    w.note = "The founders are from the list Bernama published on 17 July 2026 from Indonesia's government statement. It says only 'Congo'; China's foreign ministry calls the Republic of the Congo a founding member in its readout of talks on 22 October 2026. China's foreign ministry names the eight later signatories. A think-tank timeline of 23 November 2026 gives the same 37 states. Cambodia's telecoms ministry spoke in December of 38; no 38th signatory was found.";
    addSources(w,
      S("Ministry of Foreign Affairs of China - Assistant Foreign Minister Liu Bin meets foreign representatives signing the WAICO agreement (31 Jul 2026)", "https://www.mfa.gov.cn/eng/xw/wjbxw/202608/t20260804_11998300.html"),
      S("Ministry of Foreign Affairs of China - Wang Yi holds talks with Foreign Minister of the Republic of the Congo (22 Oct 2026)", "https://www.mfa.gov.cn/eng/wjbzhd/202610/t20261027_12047565.html"),
      S("Ministry of Economy and Sustainable Development of Georgia - news on the WAICO council session in Shanghai (19 Dec 2026)", "https://www.economy.ge/?nw=3335&page=news"),
      S("Sika Finance - Le Congo et des industriels chinois explorent la création d'un nouveau datacenter et d'un cloud souverain (Jul 2026)", "https://www.sikafinance.com/marches/le-congo-et-des-industriels-chinois-explorent-la-creation-d-un-nouveau-datacenter-et-d-un-cloud-souverain_63294"),
      S("ITIF - Tracking the World AI Cooperation Organization's evolution: a timeline (23 Nov 2026)", "https://itif.org/publications/2026/11/23/waico-timeline/"),
      S("Tehran Times - Iran to seek parliamentary approval for WAICO membership (28 Dec 2026)", "https://www.tehrantimes.com/news/533571/"));
  }

  // ---- Council of Europe convention: whether it is in force
  const c = find("coe");
  if (c) {
    c.text += " It was not in force on 31 December 2026: it needs five ratifications, at least three of them by Council of Europe member states, and had three (the EU, Bosnia and Herzegovina, and Albania).";
  }

  // ---- AI Opportunity Statement: Cambodia signed after the State Department list was read
  const o = find("ai-opportunity");
  if (o) {
    addMembers(o, ["kh"]);
    o.text = o.text.replace("The State Department counts 54 countries, 35 of them on this site.", "The State Department's list, read on 22 November, had 54 countries, 35 of them on this site. Cambodia's telecoms ministry says Cambodia signed on 16 November 2026.");
    o.note = "It is separate from the Pax Silica Declaration, which has 26 signatories. The members are from the State Department's list, plus Cambodia, which was not on it when it was read; the page refused automated access on 31 December 2026.";
    addSources(o, S("Ministry of Post and Telecommunications (Cambodia) - Minister and US Ambassador sign a Joint Statement on AI Opportunity Partnership (16 Nov 2026)", "https://mptc.gov.kh/en/2026/11/h-e-minister-chea-vandeth-and-h-e-christopher-anderson-u-s-ambassador-to-cambodia-hold-bilateral-meeting-and-sign-a-joint-statement-on-artificial-intelligence-opportunity-partnership/"));
  }

  // ---- EAC strategy: adopted by the full Council of Ministers in November
  const e = find("eac-ai-strategy");
  if (e) {
    e.text = e.text.replace("The strategies were launched", "The Community's full Council of Ministers adopted both strategies in November, for 2026–2031. They were launched");
    addSources(e, S("East African Community - EAC Council of Ministers gives policy direction to expand opportunities across East Africa (Nov 2026)", "https://www.eac.int/press-releases/3639-eac-council-of-ministers-gives-policy-direction-to-expand-opportunities-across-east-africa"));
  }

  // ---- Pacific principles: what happens next, from the Forum Secretariat's slides
  const pf = find("pif-ai");
  if (pf) {
    pf.text += " The Forum Secretariat said in December 2026 that the principles are voluntary, that a working group starts on the framework in early 2027, and that it goes to ICT ministers in July 2027 before the leaders.";
    addSources(pf, S("Pacific Islands Forum Secretariat - AI governance panel slides, UN ESCAP (PDF, 16 Dec 2026)", "https://www.unescap.org/sites/default/d8files/event-documents/Melenia%20Nawadra_PIFS_AI%20Governance%20Panel_20261216.pdf"));
  }

  // ---- Key documents. Each file was opened on 31 December 2026. National documents go before the EU AI Act; nothing listed before is removed.
  const EU = /^EU AI Act|^Council of Europe Framework/;
  const addDocs = (id, ...docs) => {
    const l = A.docs[id] || (A.docs[id] = []);
    for (const d of docs) {
      if (l.some((x) => x.u === d.u)) continue;
      const at = l.findIndex((x) => EU.test(x.t));
      if (at < 0) l.push(d); else l.splice(at, 0, d);
    }
  };
  const D = (t, kind, year, by, u, note) => (note ? { t, kind, year, by, u, note } : { t, kind, year, by, u });
  addDocs("sk", D("Act No. 343/2026 on state administration in AI and European data regulation", "Law", "2026", "National Council of the Slovak Republic", "https://static.slov-lex.sk/pdf/SK/ZZ/2026/343/ZZ_2026_343.pdf", "In Slovak. Applies the EU AI Act; the main provisions apply from 1 January 2027."));
  addDocs("li", D("KI-Strategie der Liechtensteinischen Landesverwaltung", "Strategy", "2026", "Liechtenstein National Administration", "https://www.regierung.li/files/attachments/ki-strategie.pdf", "In German. Covers the public administration only."));
  addDocs("at", D("AI strategy: 2024 implementation plan (Umsetzungsplan 2024)", "Plan", "2024", "Federal Government of Austria", "https://www.bmimi.gv.at/dam/jcr:0581519a-ec7f-4271-9c52-6aa19b3323ee/KI-Umsetzungsplan%202024.pdf", "In German."));
  addDocs("hu",
    D("Hungary's Artificial Intelligence Strategy 2025–2030", "Strategy", "2025", "Government of Hungary", "https://cdn.kormany.hu/uploads/document/a/a1/a1b/a1b0f79c68491c6b3201d017c2eec0b1231f7144.pdf", "In Hungarian. Dated 3 September 2025; it renews the 2020 strategy."),
    D("Act LXXV of 2025", "Law", "2025", "National Assembly of Hungary", "https://njt.jog.gov.hu/eli/TV/2025/75", "In Hungarian. Applies the EU AI Act; published as a web page."));
  addDocs("is", D("Gervigreind til góðs (AI for good)", "Report", "2026", "Government working group on AI", "https://www.stjornarradid.is/library?itemid=ccb3cdc0-5eb4-4054-ba1c-37dce279dded&type=pdf", "In Icelandic. 69 proposals; not government policy."));
  addDocs("lv", D("Artificial Intelligence Centre Law", "Law", "2025", "Saeima", "https://likumi.lv/ta/id/359339", "In Latvian; published as a web page."));
  addDocs("si", D("National AI strategy to 2030 (NSAI 2030)", "Strategy", "2026", "Government of Slovenia", "https://www.gov.si/assets/ministrstva/MDP/Dokumenti/Umetna-inteligenca/NsUI2030_ang.pdf", "English translation. It replaces the programme that ran to 2025."));
  addDocs("ie", D("Regulation of Artificial Intelligence Act 2026", "Law", "2026", "Oireachtas", "https://data.oireachtas.ie/ie/oireachtas/act/2026/31/eng/enacted/a3126.pdf"));
  addDocs("hr", D("National plan for the development of AI to 2032", "Plan", "2026", "Government of Croatia", "https://vlada.gov.hr/UserDocsImages/2016/Sjednice/2026/Prosinac/235_sjednica_VRH/235%20-%202%20Nacionalni_plan.docx", "In Croatian, Word file. The text put to the government session of 17 December 2026; it is headed 'proposal'."));
  addDocs("gr",
    D("Law 5321/2026 applying the EU AI Act", "Law", "2026", "Hellenic Parliament", "https://api.et.gr/apiFEK/1/2026/114/pdf", "In Greek. Government Gazette A 114, 20 July 2026."),
    D("Law 5364/2026 on AI in the labour market", "Law", "2026", "Hellenic Parliament", "https://api.et.gr/apiFEK/1/2026/208/pdf", "In Greek. Government Gazette A 208, 4 December 2026."));
  addDocs("ua", D("Strategy for the development of AI in Ukraine to 2030 (draft)", "Draft strategy", "2026", "Ministry of Digital Transformation", "https://storage.thedigital.gov.ua/files/7/b7/75857d83c873b507961901a10ef20b71.pdf", "In Ukrainian. The approval date and number are blank in this text."));
  addDocs("al", D("Draft law on artificial intelligence", "Bill", "2026", "National Agency for Information Society (AKSHI)", "https://konsultimipublik.gov.al/documents/RENJK_982_Projektligj_AI_FINAL_Konsultim_docx.docx", "In Albanian, Word file. The consultation text."));
  addDocs("md", D("Draft law on the regulation and governance of AI", "Bill", "2026", "Ministry of Economic Development and Digitalization", "https://particip.gov.md/ro/download_attachment/45448", "In Romanian, Word file. The consultation text."));
  addDocs("ng", D("National Digital Economy and E-Governance Bill, 2025", "Bill", "2025", "National Assembly", "https://nass.gov.ng/documents/billdownload/11219.pdf", "Part XI covers AI. The text as introduced; later changes were not found."));
  addDocs("gm", D("National Digital Economy Master Plan 2024–2034", "Plan", "2024", "Ministry of Communications and Digital Economy", "https://mocde.gov.gm/wp-content/uploads/2024/05/National-Digital-Economy-Masterplan.pdf", "A digital plan that recommends an AI policy."));
  addDocs("bn", D("Digital Brunei 2030", "Strategy", "2026", "Digital Brunei Council", "https://digitalbrunei.bn/wp-content/uploads/2026/06/DB2030_Booklet_Final.pdf", "The Data and AI Strategy is on pages 31 and 32."));
  addDocs("in", D("Consultation paper: Regulatory Framework for AI in India", "Consultation", "2026", "Ministry of Electronics and IT", "https://static.mygov.in/innovateindia/2026/12/24/mygov-10000000002087968705.pdf", "Open for comments until 31 January 2027; not a final decision."));
  addDocs("sg", D("Guidelines on Artificial Intelligence Risk Management", "Guidance", "2026", "Monetary Authority of Singapore", "https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/bd/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions/guidelines-on-artificial-intelligence-risk-management.pdf", "For financial institutions."));
  addDocs("mn", D("Law on Transparency of Public Information, as amended", "Law", "2026", "State Great Khural", "https://legalinfo.mn/mn/detail?lawId=16390263044601", "In Mongolian; published as a web page. Article 29¹, added in July 2026, covers AI."));
  addDocs("br",
    D("Bill No. 6.237 of 2025", "Bill", "2025", "Presidency of the Republic", "https://planalto.gov.br/ccivil_03/projetos/ato_2023_2026/2025/pl/pl-6237.htm", "In Portuguese; published as a web page. Would set up a national AI governance system."),
    D("CNJ Resolution No. 615", "Rules", "2025", "National Council of Justice", "https://atos.cnj.jus.br/files/original1555302025031467d4517244566.pdf", "In Portuguese. Rules on AI in the courts."));
  addDocs("sv",
    D("Law to Promote AI and Technologies (Decree 234)", "Law", "2025", "Legislative Assembly", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2025/03/108ABE.PDF", "In Spanish."),
    D("ANIA Resolution No. 0001/2025", "Rules", "2025", "National AI Agency (ANIA)", "https://www.jurisprudencia.gob.sv/DocumentosBoveda/D/2/2020-2029/2025/08/10D107.PDF", "In Spanish. The rules that put the law into effect."));
  addDocs("co", D("Circular Externa No. 002 of 2024", "Guidance", "2024", "Superintendence of Industry and Commerce", "https://sedeelectronica.sic.gov.co/sites/default/files/normativa/Circular%20Externa%20No.%20002%20del%2021%20de%20agosto%20de%202024.pdf", "In Spanish. Personal data in AI systems."));
  addDocs("pe", D("Law No. 32314 amending the Penal Code on AI", "Law", "2025", "Congress of the Republic", "https://busquedas.elperuano.pe/dispositivo/NL/2394851-2", "In Spanish; published as a web page. Adds the use of AI in crimes to the Penal Code."));
  addDocs("uz", D("Presidential Decree UP-189 on further measures to develop AI", "Law", "2025", "President of Uzbekistan", "https://lex.uz/en/acts/7790236", "In Russian; published as a web page."));
  addDocs("pg", D("National AI Policy (consultation draft of 9 November 2026)", "Draft policy", "2026", "Department of Information and Communications Technology", "https://www.ict.gov.pg/wp-content/uploads/2026/11/PNG_National_AI_Policy_Revised_09Nov2026-1.pdf", "Replaces the draft of March 2026."));
  addDocs("vu", D("Digital Transformation Act No. 42 of 2025", "Law", "2025", "Parliament of Vanuatu", "https://digital.gov.vu/images/dossier%20legislation/EN%20-%20DT%20Act%20No%2042%20of%202025.pdf", "A digital law that requires a permit to offer AI services."));
  addDocs("sb", D("Digital: Data, People, Technology and Cyber Strategy 2026–2030", "Strategy", "2025", "Solomon Islands Government ICT Services", "https://solomons.gov.sb/wp-content/uploads/2025/09/SIG-ICTS-Digital_final.pdf", "A digital strategy; AI is one of its initiatives."));
  addDocs("fj", D("National Digital Strategy 2025–2030", "Strategy", "2025", "Government of Fiji", "https://taf.org.fj/wp-content/uploads/2025/04/Fiji-National-Digital-Strategy-2025-2030.pdf", "A digital strategy that plans an AI framework by 2027."));
  addDocs("nz", D("Responsible AI in Action", "Guidance", "2026", "Ministry for Regulation", "https://www.regulation.govt.nz/assets/Resource-Documents/Responsible-AI-in-action-Guidance.pdf", "For regulators that use AI."));
  addDocs("za",
    D("Draft South Africa National AI Policy", "Draft policy", "2026", "Department of Communications and Digital Technologies", "https://www.gov.za/sites/default/files/gcis_document/202604/54477gen3880.pdf", "Withdrawn on 26 April 2026; a new draft has not been published."),
    D("AI in the South African financial sector: discussion paper", "Consultation", "2026", "Financial Sector Conduct Authority, Prudential Authority and South African Reserve Bank", "https://www.resbank.co.za/content/dam/sarb/publications/prudential-authority/pa-public-awareness/financial-sector-awareness/2026/discussion-paper-ai-sa-finance.pdf", "Open for comment; it sets no requirements."));
  addDocs("kw", D("Guide to adopting AI in the State of Kuwait, V1.0", "Guidance", "2026", "Communication and Information Technology Regulatory Authority", "https://www.citra.gov.kw/sites/ar/GeneralConsultations/%D8%AF%D9%84%D9%8A%D9%84%20%D8%AA%D8%A8%D9%86%D9%8A%20%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1%20%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A%20%D9%81%D9%8A%20%D8%AF%D9%88%D9%84%D8%A9%20%D8%A7%D9%84%D9%83%D9%88%D9%8A%D8%AA%20v1.pdf", "In Arabic. Published in the regulator's consultations section."));

  // ---- Model codes
  const C = A.model.codes;
  const W = "@waico";
  // WAICO members now named. The rule (METHODOLOGY.md, coded governance model): membership of WAICO counts as the China bloc.
  for (const id of ["bn", "cg", "ir", "tg", "tz", "vn"]) {
    const was = C[id].bloc;
    C[id].bloc = was[0] === "none" ? ["cn", W] : was[0] === "cn" || was[0] === "multi" ? [...was, W] : ["multi", ...was.slice(1), W];
  }
  C.dm.bloc = [...C.dm.bloc, W];
  C.kh.posture = ["adopt", "On 25 December 2026 the Cabinet approved", ...C.kh.posture.slice(1)];
  C.bn.posture = ["adopt", "In early June 2026 the Digital Brunei Council", ...C.bn.posture.slice(1)];
  C.sk.posture = [C.sk.posture[0], "Act No. 343/2026 on state administration", ...C.sk.posture.slice(1)];
  C.rs.compute = ["shared", "On 14 May 2026 the Serbian Ar"];
  C.sb.posture = [...C.sb.posture, "The government's Digital - Da"];
  C.vu.posture = ["regulate", "Vanuatu's Digital Transformation Act"];
  C.vu.route = ["own", "Vanuatu's Digital Transformation Act"];
  // Signatories of the Council of Europe convention with no law of their own: the rule (route "regional", Europe tie) now applied to all of them.
  for (const id of ["al", "am", "ba", "me", "mk"]) {
    if (C[id].route[0] === "none") C[id].route = ["regional", "@coe"];
    const was = C[id].bloc;
    C[id].bloc = was[0] === "none" ? ["eu", "@coe"] : was[0] === "eu" ? [...was, "@coe"] : ["multi", ...was.slice(1), "@coe"];
  }
})();
