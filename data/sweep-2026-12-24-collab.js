// Archipelago: agreements, key documents and model codes from the 24 December 2026 audit. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const find = (id) => A.collaborations.find((c) => c.id === id);
  const addMembers = (c, ids) => { for (const id of ids) if (!c.members.includes(id)) c.members.push(id); };
  const addSources = (c, ...src) => { for (const s of src) if (!c.sources.some((x) => x.u === s.u)) c.sources.push(s); };

  // The East African Community's secretariat, the hub of the EAC AI Strategy.
  A.places.eac = { name: "East African Community (Arusha)", flag: "🌍", geo: [36.68, -3.37] };

  // ---- WAICO: the full list of the 29 founders (Bernama, 17 Jul 2026), ratifications and the first council session
  const w = find("waico");
  if (w) {
    addMembers(w, ["id", "my", "la", "dz", "cm", "et", "kz", "ke", "mz", "om", "sn", "za", "tj", "uz", "zm"]);
    w.text = "29 countries signed the agreement establishing the China-based World Organization for Cooperation in AI in Shanghai on 16 July 2026. The founders on this site are Algeria, Belarus, Brazil, Cambodia, Cameroon, Cuba, Ethiopia, Indonesia, Kazakhstan, Kenya, Kyrgyzstan, Laos, Lesotho, Malaysia, Mozambique, Nicaragua, Oman, Pakistan, Russia, Senegal, Serbia, South Africa, Tajikistan, Uzbekistan, Venezuela and Zambia; China, Myanmar and 'Congo' complete the list. Sudan's and Georgia's ambassadors signed in Beijing on 31 July 2026. Bangladesh decided to join only as an observer. China was reported in November as the first to ratify; Nicaragua ratified in September, Oman by royal decree on 16 December, and Georgia's parliament was reported on 10 December to have ratified by 83 votes to 10. The organisation's council held its first plenary session in Shanghai on 19 December 2026, adopted rules of procedure and secretariat and financial regulations, and appointed a first secretary-general.";
    w.level = "verified";
    w.note = "The list of founders is the one Bernama published on 17 July 2026 from Indonesia's government statement. It names 'Congo' without saying which of the two states, so neither is shown. Countries that joined after July, other than Sudan and Georgia, could not be named: reports of the December council give 37 or 38 members without a list.";
    addSources(w,
      S("Bernama - Five ASEAN countries among 29 founding members of new global AI organisation (17 Jul 2026)", "https://www.bernama.com/en/news.php?id=2582074"),
      S("Foreign Ministry of Oman - Oman joins Global AI Cooperation Organisation (17 Jul 2026)", "https://www.fm.gov.om/en/?p=51064"),
      S("Oman Observer - Oman expands role in global AI governance (19 Dec 2026)", "https://www.omanobserver.om/article/1201375/business/oman-expands-role-in-global-ai-governance"),
      S("Ministry of Foreign Affairs of China - Wang Yi meets Lesotho's foreign minister Limpho Tau (18 Jul 2026)", "https://www.mfa.gov.cn/eng/wjbzhd/202607/t20260720_11985985.html"),
      S("Ministry of Foreign Affairs of China - Wang Yi announces practical measures to support the development of WAICO (21 Dec 2026)", "https://www.mfa.gov.cn/mfa_eng/wjbzhd/202612/t20261221_12083424.html"),
      S("China Daily - World AI cooperation body starts operations in Shanghai (21 Dec 2026)", "https://www.chinadaily.com.cn/a/202612/21/WS6b2892bce4b03ebf851a3846.html"),
      S("Brasil de Fato - China é o primeiro país a ratificar criação de organização mundial de cooperação em IA (9 Nov 2026)", "https://www.brasildefato.com.br/2026/11/09/china-e-o-primeiro-pais-a-ratificar-criacao-de-organizacao-mundial-de-cooperacao-em-inteligencia-artificial/"),
    );
  }

  // ---- Council of Europe convention: Albania ratified (the Dutch treaty database, already cited)
  const coe = find("coe");
  if (coe) coe.text += " Albania ratified it on 11 December 2026.";

  // ---- Paris call on European tech: Belgium added to the Élysée's list after 2 December
  const ptc = find("paris-tech-call");
  if (ptc) {
    addMembers(ptc, ["be"]);
    ptc.text += " Belgium's prime minister, Bart De Wever, was later added to the Élysée's list of signatories, and its list of company signatories has grown to more than 40.";
    ptc.note = "Members are the signatories on the Élysée's list as read on 24 December 2026; Belgium was not on it on 6 December. The Finnish presidency's copy lists only the first five leaders (France, the Netherlands, Germany, Finland and Sweden). AFP dates the summit to Thursday 3 December; the declaration itself is dated 2 December. Italy and Poland take part in the European Future AI Initiative but did not sign the call.";
  }

  // ---- Second sources for agreements that rested on one
  const sa = find("sa-ca");
  if (sa) {
    sa.text += " It was signed in Jeddah between Saudi Arabia's communications ministry and Canada's industry ministry, one of three memoranda exchanged during the visit.";
    sa.level = "corroborated";
    sa.note = "The Canadian department's release does not name the signatories; the Saudi Gazette's report does.";
    addSources(sa,
      S("Prime Minister of Canada - Prime Minister Carney deepens partnership with Saudi Arabia across trade (9 Jul 2026)", "https://www.pm.gc.ca/en/news/news-releases/2026/07/09/prime-minister-carney-deepens-partnership-saudi-arabia-across-trade"),
      S("Saudi Gazette - Saudi Arabia, Canada establish coordination council to guide next phase of bilateral relations (9 Jul 2026)", "https://saudigazette.com.sa/article/662873/saudi-arabia/saudi-arabia-and-canada-sign-three-mous-during-crown-prince-mark-carney-talks"));
  }
  const ac = find("au-cn");
  if (ac) {
    ac.text += " The joint outcomes statement says the two sides agreed to set up an AI dialogue to exchange views on AI safety, governance and application.";
    ac.level = "corroborated";
    ac.note = "An agreement to hold a dialogue, recorded in the leaders' joint outcomes statement; no separate document was reported.";
    addSources(ac, S("Prime Minister of Australia - Statement on joint outcomes of the Australia-China Annual Leaders' Meeting (20 Nov 2026)", "https://www.pm.gov.au/media/statement-joint-outcomes-australia-china-annual-leaders-meeting-0"));
  }
  const gc = find("ge-cn");
  if (gc) {
    gc.level = "corroborated";
    addSources(gc, S("Polskie Radio - Georgia, China establish joint AI working group (Jul 2026)", "https://polskieradio.pl/395/11718/Artykul/3710714,georgia-china-establish-joint-ai-working-group"));
  }
  const ag = find("ae-gr");
  if (ag) {
    ag.level = "corroborated";
    addSources(ag, S("To Vima - Greece, UAE deepen strategic ties in Abu Dhabi talks (5 May 2026)", "https://www.tovima.com/world/greece-uae-deepen-strategic-ties-in-abu-dhabi-talks/"));
  }
  const gcc = find("gcc-ai-strategy");
  if (gcc) {
    gcc.text = "The Gulf Cooperation Council's Ministerial Committee for Digital Government took up a GCC Artificial Intelligence Strategy for 2026–2030 at its 10th meeting, held in Manama on 28 October 2026 and chaired by Bahrain. The Emirates News Agency's report says the committee approved the strategy; Kuwait's news agency says it reviewed it. The committee, which also includes Saudi Arabia, linked it to shared government services, cybersecurity and continuity of services.";
    gcc.level = "corroborated";
    gcc.note = "The strategy's text had not been published when checked on 24 December 2026, and the two state news agencies differ on whether it was approved or reviewed.";
    addSources(gcc, S("Kuwait Times (KUNA) - Kuwait minister stresses GCC cooperation on digital government, AI strategy (29 Oct 2026)", "https://kuwaittimes.com/article/52602/kuwait/kuwait-minister-stresses-gcc-cooperation-on-digital-government-ai-strategy/"));
  }
  const aci = find("aciti");
  if (aci) {
    aci.text += " Meeting on the margins of the G20 summit in Florida on 15 December 2026, the three leaders reaffirmed the AI cooperation, welcomed a joint working group and told officials to finish a joint action plan for 2027 on AI and semiconductors.";
    addSources(aci,
      S("Prime Minister of Australia - ACITI trilateral meeting: leaders-level joint statement (15 Dec 2026)", "https://www.pm.gov.au/media/aciti-trilateral-meeting-leaders-level-joint-statement"),
      S("Akashvani News - India, Australia and Canada agree on action plan to boost cooperation in AI and semiconductor innovation (16 Dec 2026)", "https://newsonair.gov.in/india-australia-and-canada-agree-on-action-plan-to-boost-cooperation-in-ai-and-semiconductor-innovation/"));
  }
  const ij = find("in-jp");
  if (ij) {
    ij.note = "The statement's text is on the Indian Prime Minister's site. Memoranda signed alongside it, such as the one between IIT Bombay's BharatGen and Japan's National Institute of Informatics, are between institutions, not governments.";
    addSources(ij, S("Prime Minister of India - India-Japan joint statement on cooperation in the field of artificial intelligence (2 Jul 2026)", "https://www.pmindia.gov.in/en/news_updates/india-japan-joint-statement-on-cooperation-in-the-field-of-artificial-intelligence-ai/"));
  }
  // CARICOM: the endorsement was on 18 June 2026, per a statement of Caribbean parliamentarians who met on 21–24 June.
  const car = find("caricom");
  if (car) {
    car.date = "2026-06-18";
    car.text = "On 18 June 2026 CARICOM's Council for Trade and Economic Development (COTED) endorsed the UNESCO Caribbean Artificial Intelligence Policy Roadmap, developed after regional consultations, as a basis for a coordinated Caribbean response to AI.";
    car.level = "corroborated";
    car.note = "The date is from the outcome statement of a Caribbean parliamentarians' workshop held in Anguilla on 21–24 June 2026, which welcomes the endorsement 'on 18 June 2026'. A later newspaper column by Nevis Premier Mark Brantley put it in July. No CARICOM or UNESCO release was found.";
    addSources(car, S("Commonwealth Parliamentary Association UK - Caribbean AI workshop outcome statements (Jun 2026, PDF)", "https://www.uk-cpa.org/media/g1tpd2m1/caribbean-ai-workshop-outcome-statements.pdf"));
  }
  const amr = find("ae-my-rw");
  if (amr) amr.note = "The memorandum is between the three countries' Centres for the Fourth Industrial Revolution, witnessed by ministers Omar Al Olama and Gobind Singh Deo and Rwanda's ambassador; it is not a ministry-to-ministry agreement. Both pages carry the same Emirates News Agency (WAM) release, so they count as one source.";

  // ---- New agreements
  A.collaborations.push(
    {
      id: "ar-us", kind: "bilateral", date: "2026-12-14",
      title: "Argentina–US Technology Prosperity Deal memorandum",
      short: "Technology Prosperity Deal",
      a: "ar", b: "us",
      text: "Signed in Doral, Florida, on 14 December 2026, on the sidelines of the G20 summit, by Argentina's foreign minister Pablo Quirno and White House science adviser Michael Kratsios. The memorandum covers AI, civil nuclear energy, critical minerals, space and telecommunications. It creates no legally binding obligations and commits neither side to spending.",
      level: "verified",
      note: "The text speaks of 'super intelligence' and says in a footnote that in Argentina this means artificial intelligence. US officials called it the sixth such deal and the first in the Americas.",
      sources: [
        S("The White House - Memorandum of Understanding between the United States and the Argentine Republic regarding the Technology Prosperity Deal (14 Dec 2026)", "https://www.whitehouse.gov/releases/2026/12/memorandum-of-understanding-between-the-government-of-the-united-states-of-america-and-the-government-of-the-argentine-republic-regarding-the-technology-prosperity-deal/"),
        S("Buenos Aires Times - Argentina and US sign technology cooperation deal at G20 summit (14 Dec 2026)", "https://batimes.com.ar/news/economy/argentina-and-us-sign-technology-cooperation-deal-at-g20-summit.phtml"),
        S("Buenos Aires Herald - Argentina signs technology cooperation agreement with US (15 Dec 2026)", "https://buenosairesherald.com/world/argentina-signs-technology-cooperation-agreement-with-us"),
      ],
    },
    {
      id: "fi-us", kind: "bilateral", date: "2026-10-29",
      title: "Finland–US Technology Prosperity Deal memorandum",
      short: "Technology Prosperity Deal",
      a: "fi", b: "us",
      text: "Signed at the US State Department on 29 October 2026 by Secretary of State Marco Rubio and Finland's foreign minister Elina Valtonen, together with a critical minerals framework. The non-binding memorandum covers AI, quantum technologies, telecommunications, semiconductors, space and Arctic technology.",
      level: "corroborated",
      sources: [
        S("The White House - Memorandum of Understanding between the United States and Finland regarding the Technology Prosperity Deal (29 Oct 2026)", "https://www.whitehouse.gov/releases/2026/10/memorandum-of-understanding-between-the-government-of-the-united-states-of-america-and-the-government-of-finland-regarding-the-technology-prosperity-deal/"),
        S("Nextgov - US signs emerging technology deal with Finland (Oct 2026)", "https://www.nextgov.com/emerging-tech/2026/10/us-signs-emerging-technology-deal-finland/416927/"),
      ],
    },
    {
      id: "se-us", kind: "bilateral", date: "2026-05-22",
      title: "Sweden–US Technology Prosperity Deal memorandum",
      short: "Technology Prosperity Deal",
      a: "se", b: "us",
      text: "Signed in Helsingborg on 22 May 2026 by foreign ministers Maria Malmer Stenergard and Marco Rubio, at the NATO foreign ministers' meeting. It covers AI, connectivity, biomedicine, energy, space and quantum technology. Sweden's government calls it a political declaration of intent with no legal or financial commitments.",
      level: "verified",
      sources: [
        S("Government of Sweden - Sverige och USA ingår ett bilateralt tekniksamarbete (22 May 2026)", "https://regeringen.se/pressmeddelanden/2026/05/sverige-och-usa-ingar-ett-bilateralt-tekniksamarbete/"),
        S("The White House - Technology Prosperity Deal between the United States and Sweden (22 May 2026)", "https://www.whitehouse.gov/releases/2026/05/technology-prosperity-deal-between-the-united-states-and-sweden/"),
        S("TV4 (TT) - Sverige skriver teknikavtal med USA (22 May 2026)", "https://www.tv4.se/artikel/tt-260522-sverigeusaavtal1-ac73880e/sverige-skriver-teknikavtal-med-usa"),
      ],
    },
    {
      id: "new-delhi-declaration", kind: "group", date: "2026-02-21",
      title: "New Delhi Declaration on AI Impact",
      short: "New Delhi Declaration",
      hub: "in",
      members: ["al", "am", "au", "at", "bd", "be", "bt", "bo", "bw", "br", "bg", "kh", "cl", "hr", "co", "cr", "cu", "cy", "cz", "dk", "eg", "ee", "et", "fj", "fi", "gm", "de", "gr", "gt", "gy", "hu", "is", "id", "ir", "ie", "it", "jp", "kz", "ke", "kg", "lv", "li", "lt", "lu", "mv", "mt", "mu", "mx", "ma", "mz", "np", "nl", "nz", "no", "om", "py", "pe", "ph", "pl", "pt", "ro", "ru", "rw", "sa", "sn", "rs", "sc", "sg", "sk", "si", "es", "lk", "sr", "se", "ch", "tj", "tz", "tt", "ae", "ua", "uz"],
      text: "Adopted at the AI Impact Summit in New Delhi on 18–19 February 2026 and published on 21 February. The declaration is voluntary and sets out seven pillars, among them wider access to AI resources, trusted AI and skills. India's government lists 92 endorsing countries and organisations as of 5 March 2026; reports on the day counted 86 countries and two organisations.",
      level: "corroborated",
      note: "Members are the countries on this site that appear in the list annexed to the Indian government's release (as of 5 March 2026). Canada, China, France, Israel, Myanmar, South Korea, the United Kingdom, the United States, the EU and IFAD are also on it.",
      sources: [
        S("Press Information Bureau, Government of India - AI Impact Summit 2026 concludes with adoption of New Delhi Declaration (21 Feb 2026)", "https://pib.gov.in/PressReleasePage.aspx?PRID=2231208"),
        S("The National - New global AI declaration: 86 countries, including UAE, back framework in India (22 Feb 2026)", "https://www.thenationalnews.com/business/2026/02/22/new-global-ai-declaration-86-countries-including-uae-back-framework-in-india"),
      ],
    },
    {
      id: "eac-ai-strategy", kind: "group", date: "2026-10-31",
      title: "East African Community AI Strategy",
      short: "EAC AI Strategy",
      hub: "eac", members: ["bi", "cd", "ke", "rw", "so", "ss", "tz", "ug"],
      text: "Ministers of the East African Community's partner states adopted an EAC Artificial Intelligence Strategy at the 21st Sectoral Council on education, science and technology, held in Kampala from 27 to 31 October 2026. They also adopted a digital transformation strategy and approved a foundational AI module for university students. The strategies were launched in Dar es Salaam on 7–8 December 2026.",
      level: "corroborated",
      note: "Members are the Community's eight partner states; the release does not list which ministers attended. The strategy's text had not been published when checked.",
      sources: [
        S("East African Community - EAC ministers adopt regional AI and digital transformation strategies (31 Oct 2026)", "https://www.eac.int/press-releases/138-education,-science-technology-news/3612-eac-ministers-adopt%20-regional-artificial-intelligence-and-digital-transformation-strategies,-approve-establishment-of-regional-ai-foundational-module-for-universities"),
        S("TechTrendsKE - EAC adopts regional AI strategy for universities (6 Nov 2026)", "https://techtrendske.co.ke/2026/11/06/eac-regional-ai-strategy-universities/"),
      ],
    },
    {
      id: "ng-sl", kind: "bilateral", date: "2025-11-22",
      title: "Nigeria–Sierra Leone memoranda on digital economy and AI",
      short: "Digital and AI memoranda",
      a: "ng", b: "sl",
      text: "Signed in Freetown during a Nigerian digital economy mission on 21–22 November 2025, led by ministers Bosun Tijani and Salima Bah. The two governments signed memoranda on digital public infrastructure, on AI and emerging technologies, and on talent, and agreed a joint technical working group. Sierra Leone's ministry says the AI research partnership also includes Nigeria's NITDA and two private groups, Awarri and the Christex Foundation.",
      level: "corroborated",
      note: "Both sources are the same joint communiqué, published by each government.",
      sources: [
        S("Federal Ministry of Communications, Innovation and Digital Economy of Nigeria - Joint communiqué: Nigeria–Sierra Leone digital economy trade mission (23 Nov 2025)", "https://fmcide.gov.ng/joint-communique-nigeria-sierra-leone-digital-economy-trade-mission/"),
        S("Ministry of Communication, Technology and Innovation of Sierra Leone - Joint communiqué: Nigeria–Sierra Leone digital economy bilateral mission (23 Nov 2025)", "https://mocti.gov.sl/joint-communique-nigeria-sierra-leone-digital-economy-bilateral-mission/"),
      ],
    },
    {
      id: "de-ca", kind: "bilateral", date: "2026-02-14",
      title: "Canada–Germany joint declaration of intent on AI",
      short: "AI declaration of intent",
      a: "de", b: "ca",
      text: "Signed on 14 February 2026 on the margins of the Munich Security Conference by ministers Evan Solomon and Karsten Wildberger. It covers computing infrastructure, AI research and commercialisation, and talent, under the Canada–Germany Digital Alliance.",
      level: "corroborated",
      sources: [
        S("Global News - Canada-Germany AI declaration signals further drift away from U.S. (Feb 2026)", "https://globalnews.ca/news/11668118/canada-signs-ai-declaration-germany"),
        S("heise online - Bridging the Atlantic: Germany and Canada forge AI alliance (14 Feb 2026)", "https://heise.de/-11176766"),
      ],
    },
    {
      id: "no-ca", kind: "bilateral", date: "2026-03-13",
      title: "Canada–Norway joint statement on sovereign technology and AI",
      short: "Sovereign tech and AI",
      a: "no", b: "ca",
      text: "Issued in March 2026 by ministers Evan Solomon and Karianne Tung. The two governments agreed to explore work on sovereign digital capacity, affordable AI computing, safe frontier models and AI adoption, and Norway's possible entry to the Sovereign Technology Alliance.",
      level: "corroborated",
      note: "The Norwegian government's file is dated 13 March 2026; the two prime ministers referred to the statement the next day.",
      sources: [
        S("Government of Norway - Canada-Norway Joint Statement on Sovereign Technology and AI Cooperation (13 Mar 2026, PDF)", "https://www.regjeringen.no/contentassets/82af820302f94bdcb1de18a699e6257f/canada-norway-joint-statement-on-ai-2026-03-13-.pdf"),
        S("Prime Minister of Canada - Joint statement on strategic cooperation between Canada and the Kingdom of Norway (14 Mar 2026)", "https://www.pm.gc.ca/en/news/statements/2026/03/14/joint-statement-strategic-cooperation-between-canada-and-kingdom-norway"),
      ],
    },
    {
      id: "es-ca", kind: "bilateral", date: "2026-05-20",
      title: "Spain–Canada memorandum on AI",
      short: "AI memorandum",
      a: "es", b: "ca",
      text: "Signed in Toronto on 20 May 2026 by Spain's first deputy prime minister Carlos Cuerpo and Canada's AI minister Evan Solomon, during King Felipe VI's visit. It covers bilateral cooperation on AI.",
      level: "corroborated",
      sources: [
        S("La Moncloa - España y Canadá impulsan una alianza tecnológica en inteligencia artificial (20 May 2026)", "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/economia-comercio-empresa/paginas/2026/200526-cuerpo-canada-alianza-tecnologica.aspx"),
        S("Ara (EFE) - Spain and Canada sign an alliance in defense and AI (20 May 2026)", "https://en.ara.cat/economy/spain-and-canada-sign-an-alliance-in-defense-and-ai_25_5743613.html"),
      ],
    },
    {
      id: "es-uy", kind: "bilateral", date: "2026-11-04",
      title: "Spain–Uruguay memorandum on digitalisation, AI and connectivity",
      short: "Digital and AI memorandum",
      a: "uy", b: "es",
      text: "Signed in Madrid on 4 November 2026 by Spain's minister Óscar López and Uruguay's industry minister Fernanda Cardona. It runs for four years and covers AI regulation and oversight, Spanish-language AI models, data centres and connectivity.",
      level: "corroborated",
      note: "DPL News and Demócrata both draw on the Spanish ministry's release, so the badge counts the news reports once.",
      sources: [
        S("Ministry for Digital Transformation of Spain - España y Uruguay acuerdan intensificar la cooperación en digital (4 Nov 2026)", "https://digital.gob.es/comunicacion/notas-prensa/mtdfp/2026/11/espana-y-uruguay-acuerdan-intensificar-la-cooperacion-en-digital"),
        S("DPL News - España y Uruguay acuerdan reforzar la cooperación digital (4 Nov 2026)", "https://dplnews.com/espana-uruguay-cooperacion-digital/"),
        S("Demócrata - España y Uruguay refuerzan su alianza digital y en IA (4 Nov 2026)", "https://www.democrata.es/economia/espana-y-uruguay-sellan-un-acuerdo-para-impulsar-la-ia-la-digitalizacion-y-la-conectividad/"),
      ],
    },
    {
      id: "br-eu", kind: "bilateral", date: "2026-06-12",
      title: "EU–Brazil Digital Partnership",
      short: "Digital Partnership",
      a: "br", b: "eu",
      text: "Signed in Brasília on 12 June 2026 by Commission Executive Vice-President Henna Virkkunen and Brazil's secretary Alex Giacomelli da Silva. It covers AI, data governance, digital infrastructure and online platforms.",
      level: "corroborated",
      sources: [
        S("European Commission - EU and Brazil deepen ties through Digital Partnership (12 Jun 2026)", "https://digital-strategy.ec.europa.eu/en/news/eu-and-brazil-deepen-ties-through-digital-partnership"),
        S("Eunews - The EU and Brazil have signed a Digital Partnership (12 Jun 2026)", "https://www.eunews.it/en/2026/06/12/the-eu-and-brazil-have-signed-a-digital-partnership/"),
      ],
    },
    {
      id: "ph-jp", kind: "bilateral", date: "2026-05-28",
      title: "Japan–Philippines joint declaration of intent on AI cooperation",
      short: "AI declaration of intent",
      a: "ph", b: "jp",
      text: "Signed in Tokyo on 28 May 2026 by Japan's parliamentary vice-minister for internal affairs and communications, Mukoyama Jun, and Philippine ICT secretary Henry Aguda, during President Marcos's state visit.",
      level: "single",
      note: "Only the Japanese ministry's release was read; no Philippine government source was found.",
      sources: [S("Ministry of Internal Affairs and Communications of Japan - Signing of Joint Declaration of Intent on the Establishment of Cooperation in Artificial Intelligence (28 May 2026)", "https://www.soumu.go.jp/main_sosiki/joho_tsusin/eng/pressrelease/2026/5/28_1.html")],
    },
    {
      id: "es-pt", kind: "bilateral", date: "2026-03-06",
      title: "Spain–Portugal memorandum on a joint AI gigafactory bid",
      short: "AI gigafactory memorandum",
      a: "es", b: "pt",
      text: "Signed at the Spanish-Portuguese summit in La Rábida on 6 March 2026 by ministers Óscar López and Gonçalo Matias. The two governments agreed to study a joint bid to host one of the EU's AI gigafactories.",
      level: "single",
      note: "Only the Spanish government's release was read; no Portuguese government source was found.",
      sources: [S("La Moncloa - Spain and Portugal explore a joint bid to host one of the European Union's AI gigafactories (6 Mar 2026)", "https://www.lamoncloa.gob.es/lang/en/gobierno/news/paginas/2026/20260306-spain-portugal-ai-cooperation.aspx")],
    },
    {
      id: "de-gb", kind: "bilateral", date: "2026-06-30",
      title: "UK–Germany joint statement on the safety and security of advanced AI",
      short: "AI safety statement",
      a: "de", b: "gb",
      text: "Published by the UK government on 30 June 2026. The two governments set out shared work on the safety and security of advanced AI.",
      level: "single",
      note: "Only the UK government's publication was read; no German government source was found.",
      sources: [S("GOV.UK - United Kingdom-Germany joint statement on the safety and security of advanced artificial intelligence (30 Jun 2026)", "https://www.gov.uk/government/publications/uk-germany-joint-statement-on-advanced-ai-safety-and-security/united-kingdom-germany-joint-statement-on-the-safety-and-security-of-advanced-artificial-intelligence")],
    },
    {
      id: "fi-ca", kind: "bilateral", date: "2026-04-14",
      title: "Canada–Finland joint statement on sovereign technology and AI",
      short: "Sovereign tech and AI",
      a: "fi", b: "ca",
      text: "Welcomed by Prime Minister Mark Carney and President Alexander Stubb in their joint statement of 14 April 2026, during Stubb's visit to Ottawa.",
      level: "single",
      note: "The leaders' statement refers to the Canada-Finland Joint Statement on Sovereign Technology and AI Cooperation; that statement's own text was not read, and no Finnish government source was found.",
      sources: [S("Prime Minister of Canada - Joint statement by Prime Minister Carney and the President of the Republic of Finland (14 Apr 2026)", "https://www.pm.gc.ca/en/news/statements/2026/04/14/joint-statement-prime-minister-canada-mark-carney-and-president-republic")],
    },
  );

  // ---- Key documents
  const D = A.docs;
  D.ke = [...(D.ke || []), { t: "Guidance Note on Artificial Intelligence", kind: "Guidance", year: "2026", by: "Office of the Data Protection Commissioner", u: "https://odpc.go.ke/wp-content/uploads/2026/11/GUIDANCE-NOTE-ON-ARTIFICIAL-INTELLIGENCE-.pdf", note: "60 pages, November 2026. Applies the Data Protection Act to AI systems." }];

  // ---- Dead links found by the link check (24 Dec 2026): Internet Archive copies
  const swap = (id, from, to, title) => {
    const n = A.nations.find((x) => x.id === id); if (!n) return;
    for (const x of [...n.facts, ...n.news]) for (const s of x.sources || []) if (s.u === from) { s.u = to; if (title) s.t = title; }
  };
  swap("bz", "https://www.unodc.org/dohadeclaration/en/news/2025/safeguarding-judicial-integrity-in-the-age-of-social-media-and-artificial-intelligence_a-perspective-from-belize.html",
    "https://web.archive.org/web/20251028070519/https://www.unodc.org/dohadeclaration/en/news/2025/safeguarding-judicial-integrity-in-the-age-of-social-media-and-artificial-intelligence_a-perspective-from-belize.html",
    "UNODC - Safeguarding judicial integrity in the age of AI: a perspective from Belize (Internet Archive copy)");
  swap("fi", "https://knowledge4policy.ec.europa.eu/sites/default/files/finland-ai-strategy-report.pdf",
    "https://web.archive.org/web/20230403155240/https://knowledge4policy.ec.europa.eu/sites/default/files/finland-ai-strategy-report.pdf",
    "European Commission (AI Watch, 2019) - Finland AI strategy country report (PDF, Internet Archive copy)");

  // ---- Model codes
  const C = A.model.codes;
  const W = "@waico";
  // WAICO founders now on the member list. The rule (METHODOLOGY.md, coded governance model): membership of WAICO counts as the China bloc.
  for (const id of ["id", "my", "dz", "cm", "et", "mz", "om", "sn", "za", "zm"]) C[id].bloc = ["cn", W];
  C.kz.bloc = ["cn", W, "@sco-ai"];
  C.uz.bloc = ["cn", W, "@sco-ai"];
  C.by.bloc = ["cn", W, "@sco-ai"];
  for (const id of ["la", "tj"]) C[id].bloc = [...C[id].bloc, W];
  // Kenya and Brazil also have an EU digital instrument, so more than one bloc.
  C.ke.bloc = ["multi", W, "@ke-eu"];
  C.br.bloc = ["multi", W, "@br-eu"];
  // Finland and Sweden: EU members with a government-to-government AI memorandum with the United States.
  C.fi.bloc = ["multi", "#eu", "@fi-us"];
  C.se.bloc = ["multi", "#eu", "@se-us"];
  C.ar.bloc = [...C.ar.bloc, "@ar-us"];
  // Croatia: its first national AI plan is adopted.
  C.hr.posture = ["adopt", "On 17 December 2026 the government adopted the National Plan", "#eu"];
  // Gabon and the Maldives: a draft or promised AI law of their own, as the Bahamas is coded.
  C.ga.route = ["own", "On 18 December 2026 in Libreville"];
  C.mv.route = ["own", "On 20 April 2026 President Mohamed Muizzu said a bill"];
  // Newer facts added to the basis.
  C.at.posture = [...C.at.posture, "On 16 December 2026 the government sent a draft AI implementing law"];
  C.ls.bloc = [...C.ls.bloc, "Lesotho is one of the 29 founding"];
})();
