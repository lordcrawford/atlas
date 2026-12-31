// Archipelago: news sweep and audit, 24 Dec 2026, europe-se. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Croatia: the National AI Plan to 2032 adopted
  const hrPlan = [
    S("tportal (Hina) - Vlada ima plan za AI do 2032: Ovo su detalji (17 Dec 2026)", "https://tportal.hr/tehno/clanak/vlada-ima-plan-za-ai-do-2032-ovo-su-detalji-20261217"),
    S("HRT - Matijević na Vladi umjesto Vlajčića, Plenković pohvalio Šipićev projekt (17 Dec 2026)", "https://vijesti.hrt.hr/hrvatska/sjednica-vlade-plenkovic-0-13065640"),
    S("Government of the Republic of Croatia - 235. sjednica Vlade Republike Hrvatske, agenda item 2 with the plan and action plan (17 Dec 2026)", "https://vlada.gov.hr/235-sjednica-vlade-republike-hrvatske-47769/47769"),
  ];
  addNews("hr",
    { date: "2026-12-17", title: "Government adopts the National AI Plan to 2032", summary: "The government adopted the National Plan for the Development of AI to 2032 and its action plan to 2028 at its session on 17 December. The plan has €936.1 million of planned funding, of which €386.1 million is for 34 measures in 2026 to 2028.", level: "verified", sources: hrPlan, note: "The figures are in the government's session papers and the Hina report carried by tportal. The plan calls its budget indicative: an estimate, not money already secured." },
  );
  addFacts("hr",
    { topic: "Strategy & readiness", date: "2026-12-17", text: "On 17 December 2026 the government adopted the National Plan for the Development of Artificial Intelligence to 2032, Croatia's first national AI strategy document, with an action plan to 2028. Drafted by the Ministry of Justice, Public Administration and Digital Transformation, it has four goals: digital knowledge and skills; sovereign, secure and resilient computing infrastructure and data; ethical and lawful use of AI; and research, innovation and use of AI in the economy. It names ten areas of use, among them public administration, the judiciary, health and industry. The plan foresees €936.1 million, 53% of it for research, development and the economy, and €386.1 million for the action plan's 34 measures in 2026 to 2028. The plan describes these sums as indicative, an estimate and not money already secured.", level: "verified", sources: hrPlan, note: "The draft put to consultation in October 2026 had €932.1 million, €382.1 million and 33 measures; the adopted figures are slightly higher. The figures were checked on 31 Dec 2026 against the plan and draft decision in the government's session papers. Minister Damir Habijan said more than 150 experts and 90 institutions worked on the plan." },
  );

  // ---- Ukraine
  const uaTool = [
    S("Ministry of Digital Transformation of Ukraine - Запускаємо в Дія.Офіс перший ШІ-сервіс для держслужбовців: EU AI Tool (21 Dec 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/zapuskayemo-v-diiaofisi-pershyy-shi-servis-dlia-derzsluzbovtsiv-eu-ai-tool"),
  ];
  const uaCoe = [
    S("Ministry of Digital Transformation of Ukraine - ШІ вперше став офіційним пріоритетом Плану дій Ради Європи для України на 2027-2030 роки (3 Dec 2026)", "https://thedigital.gov.ua/news/shtuchnyy-intelekt/shi-vpershe-stav-ofitsiynym-priorytetom-planu-diy-rady-yevropy-dlia-ukrayiny-na-2027-2030-roky"),
  ];
  addNews("ua",
    { date: "2026-12-21", title: "First AI service for civil servants launched in Diia.Office", summary: "The digital ministry launched EU AI Tool, which helps officials compare EU legal acts with Ukrainian law and draft tables of concordance for the EU accession process. The ministry says the AI only makes suggestions and a person takes the final decision.", level: "single", sources: uaTool },
    { date: "2026-12-03", title: "Council of Europe action plan for Ukraine names AI as a priority", summary: "The digital ministry said the Council of Europe's Committee of Ministers approved an Action Plan for Ukraine for 2027 to 2030 that for the first time has a strand on AI. It covers support for Ukraine's AI sandbox, for ratifying the Council of Europe AI convention and for the HUDERIA impact assessment method.", level: "single", sources: uaCoe, note: "The ministry's account; the Council of Europe's own text of the action plan was not read." },
  );
  addFacts("ua",
    { topic: "Public sector", date: "2026-12-21", text: "On 21 December 2026 the Ministry of Digital Transformation launched EU AI Tool, which it calls the first AI service for civil servants in the Diia.Office workspace. Officials in connected ministries enter an EU act's CELEX number; the tool prepares a working Ukrainian translation, finds Ukrainian provisions close in meaning, shows the texts side by side and builds a draft table of concordance. The ministry says the AI only recommends and the official decides. It was built by the ministry and the WINWIN AI Center of Excellence on the initiative of the Deputy Prime Minister for European and Euro-Atlantic Integration.", level: "single", sources: uaTool },
    { topic: "International", date: "2026-12-03", text: "According to the Ministry of Digital Transformation, the Council of Europe's Committee of Ministers approved an Action Plan for Ukraine for 2027-2030 that for the first time sets out AI as a separate strand, beside cybersecurity and data security. Under it the Council of Europe is to support Ukraine's sandbox for AI and blockchain products, give technical and legal help to ratify and apply the Framework Convention on AI, and help introduce the HUDERIA method for assessing the effect of AI systems on human rights. The ministry says Ukraine signed the convention in May 2025.", level: "single", sources: uaCoe, note: "Published by the ministry on 3 December 2026; it does not give the date of the Committee of Ministers' decision. The convention has been signed but not ratified, by the ministry's own account." },
  );

  // ---- Holy See: World Day of Peace message on AI and weapons
  const vaPeace = [
    S("Holy See - Message of Pope Leo XIV for the 60th World Day of Peace 2027: Disarming Technology, Serving Peace (dated 8 Dec 2026)", "https://www.vatican.va/content/leo-xiv/en/messages/peace/documents/20261208-messaggio-pace.html"),
    S("Philadelphia Inquirer (AP) - Pope calls for ban on lethal autonomous weapons and binding global rules on AI (15 Dec 2026)", "https://www.inquirer.com/news/nation-world/pope-leo-vatican-ban-lethal-autonomous-weapons-global-rules-ai-20261215.html"),
    S("Catholic World Report (EWTN News) - Pope Leo XIV calls for binding rules on military use of AI (15 Dec 2026)", "https://www.catholicworldreport.com/2026/12/15/pope-leo-xiv-calls-for-binding-rules-on-military-use-of-ai/"),
  ];
  addNews("va",
    { date: "2026-12-15", title: "Pope's peace message backs a ban on lethal autonomous weapons", summary: "Pope Leo XIV's message for the World Day of Peace on 1 January 2027, 'Disarming Technology, Serving Peace', says the Holy See supports efforts to ban lethal autonomous weapons and calls for binding, agreed limits on military AI with verification and oversight.", level: "verified", sources: vaPeace, note: "The message is dated 8 December 2026 and was released by the Holy See Press Office on 15 December." },
  );
  addFacts("va",
    { topic: "International", date: "2026-12-15", text: "On 15 December 2026 the Holy See released Pope Leo XIV's message for the 60th World Day of Peace (1 January 2027), 'Disarming Technology, Serving Peace: Politics as Preventive Responsibility'. It warns that deploying AI models early without adequate controls or verification can put human life and peace at risk, says the Holy See supports efforts to ban lethal autonomous weapons, and calls for binding and mutually agreed limits, with mechanisms of verification and oversight. It also notes that major private technology companies, not only states, shape military AI and are not always under effective institutional oversight.", level: "verified", sources: vaPeace, note: "The message is dated 8 December 2026. It is a statement of the Holy See's position, not a legal act." },
  );

  // ---- Romania: AI Act authorities named by memorandum (missing from the site)
  addFacts("ro",
    { topic: "Regulation", date: "2026-03-12", text: "At its meeting of 12 March 2026 the government adopted a memorandum designating the national competent authorities and the single national point of contact for the EU AI Act. According to the communications regulator ANCOM, the memorandum proposes ANCOM as national market surveillance authority and single point of contact, with the Financial Supervisory Authority and the National Bank of Romania covering high-risk AI in financial services and the data protection authority covering high-risk biometric systems used in law enforcement, border management, justice and democratic processes. In July 2026 ANCOM said these authorities were drafting the national law that will fix their powers, cooperation and sanctions.", level: "corroborated", sources: [
      S("Agerpres - Comunicat de presă, Guvern: actele normative adoptate în ședința Guvernului din 12 martie 2026 (12 Mar 2026)", "https://agerpres.ro/comunicate/2026/03/12/comunicat-de-presa---guvern--1536609"),
      S("Agerpres - ANCOM: Regulamentul european privind AI trebuie pus în aplicare în România din 2 august 2026 (24 Jul 2026)", "https://agerpres.ro/economic/2026/07/24/ancom-regulamentul-european-privind-ai-trebuie-pus-in-aplicare-in-romania-din-2-august-2026--1579130"),
    ], note: "Found in the 24 Dec 2026 audit; it was missing from the site. The first source is the government's own communiqué, carried by Agerpres; it does not name the authorities. A memorandum is a government policy decision, not a law; no implementing law was found when checked on 24 Dec 2026." },
  );

  // ---- Serbia: state of the draft AI law in mid-2026
  addFacts("rs",
    { topic: "Regulation", date: "2026-06-30", text: "On 30 June 2026 the secretary general of the Independent Journalists' Association of Serbia (NUNS), Tamara Filipović Stevanović, said the AI law had been due for adoption by the end of that month under the original plan and had not been adopted. She said the draft closely follows the EU AI Act but does not apply to the security services and sets a single fine of €17,000 for all offences. At a presentation on 11 June 2026 the business association NALED said the draft would be sent to the European Union for comment, with a special agency and a register for high-risk AI systems, and that the law could be adopted by the end of 2026.", level: "corroborated", sources: [
      S("N1 (Beta) - Filipović Stevanović o Zakonu o AI: Problematični delovi za bezbednosne strukture i kazne (30 Jun 2026)", "https://n1info.rs/vesti/filipovic-stevanovic-zakon-o-ai-problematicni-delovi/"),
      S("021.rs - Srbija bi do kraja godine mogla da dobije prvi zakon o veštačkoj inteligenciji (11 Jun 2026)", "https://www.021.rs/info/srbija/445907/srbija-bi-do-kraja-godine-mogla-da-dobije-prvi-zakon-o-vestackoj-inteligenciji"),
      S("Politika - Први закон о вештачкој интелигенцији до краја године (Jun 2026)", "https://www.politika.rs/scc/clanak/762412/prvi-zakon-o-vestackoj-inteligenciji-do-kraja-godine"),
    ], note: "The criticism of the draft is NUNS's view, reported by one outlet; NALED's account is in the other two. No report of the bill reaching the government or the National Assembly was found in searches on 24 Dec 2026; the draft text itself was not read." },
  );

  // ---- Belarus: work on an AI law and on AI infrastructure (thin record)
  addFacts("by",
    { topic: "Compute & infrastructure", date: "2026-10-13", text: "At a forum on AI in Belarus reported on 13 October 2026, Communications and Informatisation Minister Kirill Zalessky said Belarus is building infrastructure for AI and forming a 'national AI contour'. He said building a large language model from scratch is too costly and slow, so Belarus will use open-source models on its own infrastructure. On regulation he said rules will be needed but should not come before the technology is in wide use.", level: "single", sources: [
      S("Pravo.by - В Беларуси создают инфраструктуру для развития технологий искусственного интеллекта, глава Минсвязи (13 Oct 2026)", "https://pravo.by/novosti/obshchestvenno-politicheskie-i-v-oblasti-prava/2026/october/95391/"),
    ], note: "Pravo.by is the state legal portal; the report is a news agency dispatch it carries." },
    { topic: "Regulation", date: "2025-09-19", text: "A working group on a draft law on artificial intelligence, in which the National Academy of Sciences takes part, has met since at least March 2025. In November 2024 the President's Council on Legal and Judicial Activity found it advisable to draft and adopt a law on AI technologies. In September 2025 the group was preparing a proposal that the concept of the bill go into the legislative drafting plan for 2026, with the National Centre of Legislation and Legal Information as lead drafter. The head of the Academy's informatics institute, Sergei Kruglikov, also said in August 2025 that a short-term concept for AI development in Belarus should follow the CIS model law on AI technologies, which the CIS Interparliamentary Assembly adopted on 18 April 2025.", level: "single", sources: [
      S("Pravo.by - В Беларуси разрабатывается законодательная основа для активного внедрения систем искусственного интеллекта (19 Sep 2025)", "https://pravo.by/novosti/obshchestvenno-politicheskie-i-v-oblasti-prava/2025/september/90188/"),
      S("Pravo.by (BelTA) - В Беларуси планируют разработать концепцию развития искусственного интеллекта (11 Aug 2025)", "https://pravo.by/novosti/obshchestvenno-politicheskie-i-v-oblasti-prava/2025/august/89758/"),
      S("Pravo.by - Владимир Гусаков: мы стоим перед необходимостью глобального перехода к искусственному интеллекту (26 Mar 2025)", "https://pravo.by/novosti/obshchestvenno-politicheskie-i-v-oblasti-prava/2025/mart/88156/"),
    ], note: "All three pages are on the state legal portal, so they count as one source. Whether the bill's concept entered the 2026 drafting plan was not found." },
  );

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://tportal.hr/tehno/clanak/vlada-ima-plan-za-ai-do-2032-ovo-su-detalji-20261217": "https://www.tportal.hr/media/thumbnail/1200x720/2840269.jpeg?cropId=0",
    "https://thedigital.gov.ua/news/shtuchnyy-intelekt/zapuskayemo-v-diiaofisi-pershyy-shi-servis-dlia-derzsluzbovtsiv-eu-ai-tool": "https://storage.thedigital.gov.ua/thumbs/1200x630/7/37/454dd16a7da8dde9e856c96fce3f837c.jpg?v=1495",
    "https://thedigital.gov.ua/news/shtuchnyy-intelekt/shi-vpershe-stav-ofitsiynym-priorytetom-planu-diy-rady-yevropy-dlia-ukrayiny-na-2027-2030-roky": "https://storage.thedigital.gov.ua/thumbs/1200x630/1/d1/6af332c582cd88ccfd4359c105ac0d1d.jpg?v=0492",
    "https://www.catholicworldreport.com/2026/12/15/pope-leo-xiv-calls-for-binding-rules-on-military-use-of-ai/": "https://cdn.ewtn.com/v1/be4cbc2a-e621-4924-8aee-78dcf0e83e5c?w=3840&h=2160&fit=cover&g=face&f=auto&q=80",
  });
})();
