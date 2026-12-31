// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for europe-se. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Greece
  const grAiAct = [
    S("Ta Nea - Η Βουλή υπερψήφισε τα μέτρα για την εφαρμογή του AI Act – Τι προβλέπεται (16 Jul 2026)", "https://www.tanea.gr/2026/07/16/politics/i-vouli-yperpsifise-ta-metra-gia-tin-efarmogi-tou-ai-act-ti-provlepetai/"),
    S("iefimerida - Greek Parliament passes AI regulation law, among first in EU to implement AI Act nationally (17 Jul 2026)", "https://www.iefimerida.gr/english/greek-parliament-passes-ai-regulation-law-among-first-eu-implement-ai-act-nationally"),
    S("Government Gazette (Εφημερίδα της Κυβερνήσεως) - Law 5321/2026, issue A 114 (20 Jul 2026, PDF)", "https://api.et.gr/apiFEK/1/2026/114/pdf"),
  ];
  const grLabour = [
    S("Ministry of Labour and Social Security - Ν. Κεραμέως στην Ολομέλεια της Βουλής: Οι αλγόριθμοι πλέον ελέγχονται για την προστασία των εργαζομένων (1 Dec 2026)", "https://ypergasias.gov.gr/ypeka-n-kerameos-stin-olomeleia-tis-voulis-oi-algorithmoi-pleon-elegchontai-gia-tin-prostasia-ton-ergazomenon/"),
  ];
  const grPharos = [
    S("SKAI - Βουλή: Υπερψηφίστηκε το νομοσχέδιο για την ίδρυση ελληνικού εργοστασίου τεχνητής νοημοσύνης (17 Dec 2025)", "https://www.skai.gr/news/politics/vouli-nai-stin-idrysi-ellinikou-ergostasiou-texnitis-noimosynis"),
  ];
  addNews("gr",
    { date: "2026-12-01", title: "Labour minister defends AI-at-work bill in plenary", summary: "Niki Kerameus told Parliament's plenary that the bill puts algorithmic management on digital platforms under human oversight and sets limits on AI use at work, and asked all parties to vote for it. The bill also transposes the EU Platform Work Directive.", level: "single", sources: grLabour, note: "The ministry's release reports the plenary debate, not the vote. The bill's passage was reported on 2 December 2026 (see the item above)." },
    { date: "2026-07-16", title: "Parliament passes law applying the EU AI Act", summary: "The Digital Governance ministry's law names the data protection authority as the main market-surveillance body and the telecoms regulator EETT as notifying authority, sets sanctions that can apply to public bodies, provides for regulatory sandboxes and makes removing deepfake labels a criminal offence.", level: "verified", sources: grAiAct, note: "Found in the 6 Dec 2026 audit; it was missing from the site. It is Law 5321/2026, published in Government Gazette A 114 on 20 July 2026 and in force from that day. The vote count was not found." },
  );
  addFacts("gr",
    { topic: "Regulation", date: "2026-07-16", text: "In July 2026 Parliament passed the Digital Governance ministry's law setting the national framework for applying the EU AI Act. It names the Hellenic Data Protection Authority as the central market-surveillance authority and the telecoms regulator EETT as notifying authority, with a new AI coordination and expertise centre at EETT. It provides for sanctions that can also apply to public bodies, criminal penalties for removing transparency labels from deepfakes, a single complaints system and regulatory sandboxes. It is Law 5321/2026, published in the Government Gazette on 20 July 2026 and in force from that day; it also makes the data protection authority the single point of contact.", level: "verified", sources: grAiAct, note: "The law's number, publication, entry into force (Article 58) and single point of contact (Article 4) were read in Government Gazette A 114 on 31 Dec 2026." },
    { topic: "Compute & infrastructure", date: "2025-12-17", text: "On 17 December 2025 Parliament passed, by majority, a Digital Governance ministry bill establishing the Greek AI Factory 'Pharos' in law.", level: "single", sources: grPharos },
  );

  // ---- Croatia
  const hrPlan = [
    S("Novi informator (HINA) - Predstavljen Nacionalni plan za razvoj umjetne inteligencije do 2032. godine (19 Oct 2026)", "https://informator.hr/vijesti/predstavljen-nacionalni-plan-za-razvoj-umjetne-inteligencije-do-2032-godine"),
    S("Croatia Week - Croatia sets out €932 million plan for artificial intelligence development (17 Oct 2026)", "https://www.croatiaweek.com/croatia-artificial-intelligence-plan-2032/"),
  ];
  addNews("hr",
    { date: "2026-10-16", title: "Draft AI plan to 2032 put to public consultation", summary: "Minister Damir Habijan presented the draft National Plan for the Development of AI to 2032, with €932.1 million of planned investment, and a first action plan of 33 measures worth €382.1 million to 2028. They went to a 30-day public consultation.", level: "corroborated", sources: hrPlan, note: "Found in the 6 Dec 2026 audit; it was missing from the site. No government decision adopting the plan was found when checked on 14 Dec 2026; the ministry's releases of 10 December still present it without reporting adoption." },
  );
  addFacts("hr",
    { topic: "Strategy & readiness", date: "2026-10-16", text: "On 16 October 2026 Justice, Public Administration and Digital Transformation Minister Damir Habijan presented the draft National Plan for the Development of AI to 2032 and its first action plan to 2028, and opened a 30-day public consultation. The plan has four goals (skills, infrastructure and data, ethical and lawful AI, and research and business use) and €932.1 million of planned investment to 2032. The first action plan has 33 measures worth €382.1 million, including €139 million for computing and data infrastructure, a large language model for Croatian and AI literacy training for 7,000 citizens, 10,000 teachers and 5,000 public servants.", level: "corroborated", sources: hrPlan, note: "The breakdown of the first action plan is from Novi informator only." },
  );

  // ---- Türkiye
  const trPlan = [
    S("Resmî Gazete - Türkiye Yapay Zekâ Eylem Planı (2026-2030) ile ilgili 2026/9 sayılı Cumhurbaşkanlığı Genelgesi (18 Aug 2026, PDF)", "https://www.resmigazete.gov.tr/eskiler/2026/08/20260818-8.pdf"),
    S("Sabah - Yapay zekada yol haritası belli oldu! Bakan Kacır: Türkiye öncü ülkelerden olacak (18 Aug 2026)", "https://www.sabah.com.tr/ekonomi/yapay-zekada-yol-haritasi-belli-oldu-bakan-kacir-turkiye-oncu-ulkelerden-olacak-7643735"),
    S("Milliyet - Yapay zekâda trilyonluk plan (19 Aug 2026)", "https://www.milliyet.com.tr/ekonomi/yapay-zekada-trilyonluk-plan-7643899"),
  ];
  addNews("tr",
    { date: "2026-08-18", title: "Presidential circular puts AI Action Plan 2026–2030 in place", summary: "Presidential Circular 2026/9, published in the Official Gazette, puts in place the Türkiye AI Action Plan for 2026–2030, prepared under the Ministry of Industry and Technology. It succeeds the 2021–2025 national AI strategy.", level: "verified", sources: trPlan, note: "Found in the 6 Dec 2026 audit; it was missing from the site." },
  );
  addFacts("tr",
    { topic: "Strategy & readiness", date: "2026-08-18", text: "Presidential Circular 2026/9 of 17 August 2026, published in the Official Gazette on 18 August, put in place the Türkiye AI Action Plan (2026–2030), the successor to the 2021–2025 national AI strategy. The Ministry of Industry and Technology coordinates it, and all public bodies must carry out the duties it assigns them. According to Milliyet, it has 16 priority actions and targets 10,000 advanced AI experts, 100,000 AI application professionals, 1 GW of installed data-centre capacity, 500 billion lira of private investment and more than 1 trillion lira of economic value.", level: "verified", sources: trPlan, note: "The Official Gazette file holds only the circular's header as text, so the plan's content was read in Sabah and Milliyet. The targets are from Milliyet alone. The plan is to be published on the ministry's website (sanayi.gov.tr), which was not checked." },
  );

  // Preview pictures: only an og:image you saw in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://ypergasias.gov.gr/ypeka-n-kerameos-stin-olomeleia-tis-voulis-oi-algorithmoi-pleon-elegchontai-gia-tin-prostasia-ton-ergazomenon/": "https://ypergasias.gov.gr/wp-content/uploads/2026/12/NK_OLOMELIA_AI_011226-scaled.jpeg",
    "https://www.croatiaweek.com/croatia-artificial-intelligence-plan-2032/": "https://www.croatiaweek.com/wp-content/uploads/2026/10/ai-croatia-715x429.jpg",
    "https://www.sabah.com.tr/ekonomi/yapay-zekada-yol-haritasi-belli-oldu-bakan-kacir-turkiye-oncu-ulkelerden-olacak-7643735": "https://iasbh.tmgrup.com.tr/6d42f5/1200/675/0/0/864/486?u=https://isbh.tmgrup.com.tr/sbh/2026/08/18/yapay-zekada-yol-haritasi-belli-oldu-bakan-kacir-turkiye-oncu-ulkelerden-olacak-1787040894776.png",
  });
})();
