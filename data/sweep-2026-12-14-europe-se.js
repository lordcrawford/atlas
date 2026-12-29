// Archipelago: news sweep and audit, 14 Dec 2026, europe-se. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Greece: the AI-at-work bill passed
  const grLabourVote = [
    S("Alfavita - Κανόνες στη χρήση τεχνητής νοημοσύνης από τις ψηφιακές πλατφόρμες εργασίας: Ψηφίστηκε το νομοσχέδιο του υπουργείου Εργασίας (2 Dec 2026)", "https://www.alfavita.gr/politiki/570303_kanones-sti-hrisi-tehnitis-noimosynis-apo-tis-psifiakes-platformes-ergasias"),
    S("Vouliwatch - Κανόνες στη χρήση της τεχνητής νοημοσύνης στην αγορά εργασίας: Ψηφοφορίες (Dec 2026)", "https://vouliwatch.gr/votewatch/voting/edf301ba-2957-40a1-af5f-fd42da98ef54"),
    S("Government Gazette (Εφημερίδα της Κυβερνήσεως) - Law 5364/2026, issue A 208 (4 Dec 2026, PDF)", "https://api.et.gr/apiFEK/1/2026/208/pdf"),
  ];
  addNews("gr",
    { date: "2026-12-02", title: "Parliament passes the AI-at-work and platform work bill", summary: "The plenary approved the Labour Ministry's bill with the votes of the governing majority; opposition parties voted against it in principle. It requires a human decision before a platform restricts, suspends or closes a worker's account, makes platforms disclose how automated systems monitor and decide, presumes employment where a platform directs and controls the work, and sets up a digital register of platform workers.", level: "verified", sources: grLabourVote, note: "Alfavita reported the vote on 2 December 2026 and does not give the day of the vote; the plenary debate was on 1 December. The bill became Law 5364/2026, signed by the President on 3 December and published in Government Gazette A 208 on 4 December 2026 (the gazette was read on 24 Dec 2026). The vote count was not found. Vouliwatch is a civil-society parliamentary monitor." },
  );
  addFacts("gr",
    { topic: "Regulation", date: "2026-12-02", text: "In early December 2026 Parliament's plenary passed the Labour Ministry's bill 'Rules on the use of artificial intelligence in the labour market - Protection of platform workers', which also brings EU Directive 2024/2831 on platform work into Greek law. The governing majority voted for it and opposition parties voted against it in principle. It sets transparency duties for automated monitoring and decision systems, requires a human to decide on restricting, suspending or ending a worker's account or contract, creates a rebuttable presumption of employment where a platform directs and controls the work, and sets up a digital register of people working through platforms. It is Law 5364/2026, published in Government Gazette A 208 on 4 December 2026 and in force from that day, except Article 9 on data protection impact assessments, which applies from 1 January 2027.", level: "verified", sources: grLabourVote, note: "The vote was reported on 2 December 2026; the exact day of the vote and the vote count were not found. The law's number, the President's signature (3 December 2026), the publication date and the entry into force are from the Government Gazette itself, read on 24 Dec 2026." },
  );

  // ---- Portugal: National AI Agenda (missing from the site)
  const ptAnia = [
    S("Government of Portugal - Inteligência artificial: Governo lança Agenda Nacional com mais de 400 milhões de euros (8 Jan 2026)", "https://portugal.gov.pt/gc25/comunicacao/noticias/inteligencia-artificial-governo-lanca-agenda-nacional-com-mais-de-400-milhoes-de-euros"),
    S("digital.gov.pt - Resolution of the Council of Ministers No. 2/2026 (8 Jan 2026)", "https://digital.gov.pt/en/documentos/resolucao-do-conselho-de-ministros-2-2026"),
    S("RTP - Agenda Nacional de IA tem investimento acima de 400 milhões de euros até 2030 (Jan 2026)", "https://www.rtp.pt/noticias/economia/agenda-nacional-de-ia-tem-investimento-acima-de-400-milhoes-de-euros-ate-2030_n1708609"),
  ];
  addNews("pt",
    { date: "2026-01-08", title: "Government launches the National AI Agenda", summary: "Council of Ministers Resolution 2/2026 approved the National AI Agenda (ANIA) and its action plan for 2026 to 2030, with more than €400 million of investment, mostly from EU funds. It includes €25 million for AI in the public administration and an AI centre of excellence for the state.", level: "corroborated", sources: ptAnia, note: "Found in the 14 Dec 2026 audit; it was missing from the site. The two government pages count as one source." },
  );
  addFacts("pt",
    { topic: "Strategy & readiness", date: "2026-01-08", text: "On 8 January 2026 the government presented the National AI Agenda (ANIA), approved with its 2026-2030 action plan by Council of Ministers Resolution No. 2/2026. It has four pillars (infrastructure and data, innovation and adoption, talent and skills, responsibility and ethics) and 32 initiatives, with more than €400 million of investment to 2030, mostly from EU funds. It sets aside €25 million for AI in the public administration and provides for an AI centre of excellence in the administration, training for state workers and support for AI adoption by small firms. According to RTP it also plans sector AI centres, starting with health and with industry and robotics, and Portugal is bidding for a European AI gigafactory through Banco Português de Fomento.", level: "corroborated", sources: ptAnia, note: "The two government pages count as one source. The pillars and the number of initiatives are from the government's digital portal; the sector centres and the gigafactory bid are from RTP only. RTP's page shows no date; it says the resolution was published in the Diário da República that day." },
  );

  // ---- Türkiye: parliament's AI commission and the new AI directorates (missing from the site)
  addFacts("tr",
    { topic: "Regulation", date: "2026-01-28", text: "Türkiye has no AI law. On 2 October 2024 the Grand National Assembly voted, with all parties in favour, to set up a 22-member research commission on artificial intelligence, with a three-month term, to propose a legal framework and measures against the risks of AI. Its draft report of about 860 pages, reported in January 2026, calls for an AI law written for Türkiye, a national AI authority and a permanent parliamentary commission on advanced technology. In October 2024 Industry and Technology Minister Mehmet Fatih Kacır told an MP in a written answer that a legal regulation on AI was planned.", level: "single", sources: [
      S("Hürriyet Daily News - Türkiye's parliamentary commission calls for new AI laws to lead globally (28 Jan 2026)", "https://www.hurriyetdailynews.com/turkiyes-parliamentary-commission-calls-for-new-ai-laws-to-lead-globally-218334"),
      S("Sözcü - TBMM'den yapay zeka adımı (2 Oct 2024)", "https://www.sozcu.com.tr/tbmm-den-yapay-zeka-adimi-p88976"),
      S("Türkiye Gazetesi - Yapay zekâya hukuki altyapı geliyor (9 Oct 2024)", "https://www.turkiyegazetesi.com.tr/teknoloji/yapay-zekaya-hukuki-altyapi-geliyor-14-bilim-insani-turkiyeye-geldi-1067282"),
    ], note: "Each sentence rests on one of the three reports, so this is badged as one source. Whether the commission's final report was adopted, and whether a government AI bill has been tabled, was not found when checked on 14 Dec 2026. Bills on AI-generated content put forward by individual MPs were not checked." },
    { topic: "Institutions", date: "2025-12-26", text: "Decrees published in the Official Gazette on 26 December 2025 renamed the Industry and Technology Ministry's technology directorate the Directorate General of National Technology and Artificial Intelligence, with duties covering data-centre and cloud policy, trustworthy AI and the coordination of national AI governance. They also created a Public Artificial Intelligence Directorate General under the Presidency's Cybersecurity Directorate to set rules and data standards for AI use in government bodies.", level: "single", sources: [
      S("Daily Sabah (AA) - Türkiye broadens tech governance with new AI directorates (26 Dec 2025)", "https://www.dailysabah.com/business/tech/turkiye-broadens-tech-governance-with-new-ai-directorates"),
    ], note: "Found in the 14 Dec 2026 audit. The report does not give the decree numbers; the Official Gazette text was not read." },
  );

  // ---- Italy: AI and work strategy
  const itLavoro = [
    S("Ministry of Labour and Social Policies - Intelligenza artificiale e lavoro: approvate la Strategia 2027-2029 e le Linee guida (4 Dec 2026)", "https://lavoro.gov.it/notizie/pagine/intelligenza-artificiale-e-lavoro-approvate-la-strategia-2027-2029-e-le-linee-guida"),
  ];
  addNews("it",
    { date: "2026-11-27", title: "Labour ministry's AI observatory approves a 2027-2029 strategy", summary: "The steering committee of the Observatory on AI in the world of work approved its Strategy for 2027-2029, its first annual report and updated guidelines for using AI at work. The ministry announced it on 4 December.", level: "single", sources: itLavoro },
  );
  addFacts("it",
    { topic: "Skills & education", date: "2026-11-27", text: "On 27 November 2026 the steering committee of the Labour Ministry's Observatory on the adoption of AI systems in the world of work, which began work on 3 June 2026, approved a Strategy for 2027-2029 with its first annual report and an updated version of the guidelines for AI in the workplace. The strategy has four directions: anticipating changes in jobs and skills, supporting workers and firms in adopting AI, investing in continuing training, and ensuring protections and clear responsibilities. An operational plan is due in the first half of 2027, and numerical targets are left to the first update.", level: "single", sources: itLavoro, note: "The ministry's release cites Ministerial Decrees 173 and 180 of December 2025 as the basis for the Observatory and the guidelines." },
  );

  // ---- Romania
  addNews("ro",
    { date: "2026-12-07", title: "President urges public bodies to name an AI lead", summary: "At an event on AI in public administration at Cotroceni Palace, President Nicușor Dan suggested that the head of each institution appoint a person responsible for AI, and said about 15% of institutions have one. It is a recommendation, not a binding act.", level: "single", sources: [
      S("Economica.net (Agerpres) - Preşedintele Nicuşor Dan anunţă revoluţia AI în România: Trăim o nouă eră tehnologică (7 Dec 2026)", "https://www.economica.net/presedintele-nicusor-dan-anunta-revolutia-ai-in-romania-traim-o-noua-era-tehnologica-vrea-un-sef-pentru-inteligenta-artificiala-la-bugetari_1002496.html"),
    ] },
  );

  // ---- Albania: draft national AI strategy (missing from the site)
  addFacts("al",
    { topic: "Strategy & readiness", date: "2025-08-14", text: "From 14 August to 11 September 2025 the National Agency for Information Society (AKSHI) held a public consultation on a draft government decision approving a National Artificial Intelligence Strategy of Albania 2025-2030 and its action plan. The draft covers a legal and regulatory framework aligned with the EU AI Act, AI skills in the public sector and among students, digital infrastructure, AI use in the public and private sectors and international cooperation.", level: "single", sources: [
      S("Albanian Government e-consultation register - Dokumenti konsultativ: Strategjia Kombëtare e Inteligjencës Artificiale 2025-2030 (Aug 2025, Word document)", "https://konsultimipublik.gov.al/documents/RENJK_864_RENJK-Dokumenti-Konsultativ.docx"),
    ], note: "Found in the 14 Dec 2026 audit. No Council of Ministers decision adopting the strategy was found when checked on 14 Dec 2026." },
  );
})();
