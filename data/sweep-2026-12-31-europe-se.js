// Archipelago: news sweep and audit, 31 Dec 2026, europe-se. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };
  // European Commission 2026 enlargement reports, one per country, published through the Council's document register.
  const EC = (name, swd, add) => S(`European Commission - ${name} 2026 Report, SWD(2026) ${swd} (4 Nov 2026, PDF)`, `https://data.consilium.europa.eu/doc/document/ST-15404-2026-ADD-${add}/en/pdf`);
  const coeTreaty = S("Dutch Government Treaty Database - Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law (signatures and ratifications)", "https://treatydatabase.overheid.nl/en/Treaty/Details/013947_p");

  // ---- Italy: the deepfake offence, and AI money in the 2027 budget
  addNews("it",
    { date: "2026-12-29", title: "Parliament passes 2027 budget with AI money for small firms", summary: "The Senate gave final approval on 29 December. The text adds €60 million in 2027 to help micro, small and medium firms adopt AI and cybersecurity, and a tax credit of up to 30% on cloud subscriptions for 2027 to 2029.", level: "corroborated", sources: [
      S("Dire - Via libera dal Senato, la manovra è legge (29 Dec 2026)", "https://www.dire.it/29-12-2026/1303703-via-libera-dal-senato-la-manovra-e-legge/"),
      S("Il Sole 24 Ore - 2027 Budget Bill, final approval by the Senate: it is now law (29 Dec 2026)", "https://en.ilsole24ore.com/art/manovra-ok-definitivo-senato-e-legge-AJtkHnzC"),
      S("Money.it - Contributi PMI per intelligenza artificiale e cybersicurezza 2027: 60 milioni in manovra (21 Dec 2026)", "https://www.money.it/contributi-pmi-intelligenza-artificiale-cybersecurity-2027-60-milioni"),
      S("ItaliaOggi - Manovra 2027, 13 euro a testa per l'IA: i fondi per le PMI bastano? (11 Dec 2026)", "https://www.italiaoggi.it/economia-e-politica/manovra-2027-13-euro-a-testa-per-lia-i-fondi-per-le-pmi-bastano-cwtwo850"),
    ], note: "Dire and Il Sole 24 Ore report the vote. The AI measures are from Money.it and ItaliaOggi, written before it; the Senate passed the Chamber's text unchanged. The published law was not read." },
  );
  addFacts("it",
    { topic: "Economy", date: "2026-12-29", text: "On 29 December 2026 the Senate gave final approval to the 2027 budget law, by 107 votes to 60, without changing the Chamber's text. It adds €60 million for 2027 to the Sustainable Growth Fund to spread AI and cybersecurity systems among micro, small and medium-sized firms, and creates a tax credit of up to 30% on cloud subscription fees, capped at €30 million a year for 2027 to 2029. Firms cannot apply for the €60 million until the Ministry of Enterprises issues implementing decrees.", level: "corroborated", sources: [
      S("Dire - Via libera dal Senato, la manovra è legge (29 Dec 2026)", "https://www.dire.it/29-12-2026/1303703-via-libera-dal-senato-la-manovra-e-legge/"),
      S("Il Sole 24 Ore - 2027 Budget Bill, final approval by the Senate: it is now law (29 Dec 2026)", "https://en.ilsole24ore.com/art/manovra-ok-definitivo-senato-e-legge-AJtkHnzC"),
      S("Money.it - Contributi PMI per intelligenza artificiale e cybersicurezza 2027: 60 milioni in manovra (21 Dec 2026)", "https://www.money.it/contributi-pmi-intelligenza-artificiale-cybersecurity-2027-60-milioni"),
      S("ItaliaOggi - Manovra 2027, 13 euro a testa per l'IA: i fondi per le PMI bastano? (11 Dec 2026)", "https://www.italiaoggi.it/economia-e-politica/manovra-2027-13-euro-a-testa-per-lia-i-fondi-per-le-pmi-bastano-cwtwo850"),
    ], note: "The AI measures are from reports on the bill before the final vote. The text in the Official Gazette was not found when checked on 31 Dec 2026." },
    { topic: "Regulation", date: "2025-10-10", text: "Article 26 of Law 132/2025 added Article 612-quater to the Penal Code, the offence of unlawful spreading of content generated or altered with AI (deepfakes). Anyone who causes unjust harm to a person by giving, publishing or otherwise spreading, without their consent, images, videos or voices falsified or altered with AI and likely to deceive about whether they are genuine faces one to five years in prison. The victim must file a complaint, except in listed cases, such as a victim who cannot act because of age or infirmity, or a public authority targeted because of its functions. The same article raises penalties for some existing offences when AI is used, including market rigging (two to seven years) and deceiving voters or others in the exercise of political rights (two to six years).", level: "single", sources: [
      S("Gazzetta Ufficiale - Legge 23 settembre 2025, n. 132, Serie Generale n. 223 (25 Sep 2025, PDF)", "https://www.gazzettaufficiale.it/eli/gu/2025/09/25/223/sg/pdf"),
    ], note: "Read in the Official Gazette. The law was published on 25 September 2025 and took effect on 10 October 2025." },
  );

  // ---- Ukraine: AI drafts for judges, and the state of the strategy
  const uaCourt = [S("Ministry of Digital Transformation of Ukraine - Справи про порушення ПДР без походів до суду: Уряд підтримав запуск ШІ-помічника для суддів (25 Dec 2026)", "https://thedigital.gov.ua/news/postanovy-uriadu/spravy-pro-porushennia-pdr-bez-pokhodiv-do-sudu-uriad-pidtrymav-zapusk-shi-pomichnyka-dlia-suddiv")];
  addNews("ua",
    { date: "2026-12-25", title: "Government backs AI assistant for judges in traffic cases", summary: "The Cabinet supported a pilot in which AI drafts rulings in typical traffic violation cases and drivers confirm the facts in the Diia app. The judge can sign, change or reject the draft.", level: "single", sources: uaCourt, note: "Dated by the ministry's announcement. It gives neither the resolution number nor a start date." },
  );
  addFacts("ua",
    { topic: "Public sector", date: "2026-12-25", text: "On 25 December 2026 the Ministry of Digital Transformation said the Cabinet of Ministers had backed a pilot of an AI assistant for judges in traffic violation cases. The AI picks out typical cases, checks documents and deadlines, finds the relevant law and court practice and drafts a ruling. A driver who confirms the facts in the Diia app asks for the case to be heard without them. The judge can sign the draft, edit it, or reject it and use the ordinary procedure. The ministry says courts handle more than 900,000 administrative cases a year.", level: "single", sources: uaCourt, note: "The announcement gives neither the resolution number nor a start date." },
    { topic: "Strategy & readiness", date: "2026-06-30", text: "A revised draft Strategy for the development of AI to 2030, with an operational plan for 2026 to 2028, was in public consultation from 15 to 30 June 2026. In July 2026 the outlet dev.ua reported that the Cabinet was preparing to approve it. The European Commission's November 2026 report on Ukraine says the country 'has adopted the National AI Strategy 2030', but no Cabinet order was found. The published text aims for 30,000 AI specialists (from 6,100), 1 million people with confirmed AI skills and 50 petaflops of AI computing by 2030.", level: "corroborated", sources: [
      S("Ministry of Digital Transformation of Ukraine - Звіт про результати публічного громадського обговорення проекту розпорядження про Стратегію розвитку ШІ (2026, PDF)", "https://storage.thedigital.gov.ua/files/d/fd/de554aec53edacb8f8143015ea6f8fd2.pdf"),
      S("Ministry of Digital Transformation of Ukraine - Стратегія розвитку штучного інтелекту в Україні на період до 2030 року, draft (2026, PDF)", "https://storage.thedigital.gov.ua/files/7/b7/75857d83c873b507961901a10ef20b71.pdf"),
      S("dev.ua - 'AI Factory', 30,000 specialists and 500 times more powerful computing: Ukraine's AI goals for 2030 (7 Jul 2026)", "https://dev.ua/en/news/fabryka-shi-1783428555"),
      EC("Ukraine", 699, 6),
    ], note: "The sources disagree on adoption. Three searches on 31 Dec 2026 found only drafts with the order's date and number left blank, so the strategy is still treated as a draft here." },
  );

  // ---- Serbia: AI Factory Antenna (missing from the site) and the state of the AI law
  const rsSaifa = [
    S("School of Electrical Engineering, University of Belgrade - Project SAIFA, Serbian Artificial Intelligence Factory Antenna, launched (May 2026)", "https://www.etf.bg.ac.rs/en/news/2026/05/project-saifa-serbian-artificial-intelligence-factory-antenna-launched"),
    S("Institute of Physics Belgrade - SAIFA project officially launched (May 2026)", "https://hpc.ipb.ac.rs/news/saifa-project-officially-launched"),
    EC("Serbia", 695, 7),
  ];
  addNews("rs",
    { date: "2026-05-14", title: "Serbia launches its EuroHPC AI Factory Antenna", summary: "SAIFA, led by the University of Belgrade's School of Electrical Engineering and funded by the EuroHPC Joint Undertaking, links Serbian researchers, firms and public bodies to the AI Factories in Greece and Italy.", level: "corroborated", sources: rsSaifa, note: "Found in the 31 Dec 2026 audit; it was missing from the site. The two Belgrade institutes are project partners, so they count as one source." },
  );
  addFacts("rs",
    { topic: "Regulation", date: "2026-10-06", text: "In mid-August 2026 Marija Gnjatović, state secretary at the Ministry of Science, set December 2026 as the deadline for adopting Serbia's AI law. On 6 October 2026 the weekly Vreme reported that there was still no official draft, only a working version, and that access to EU Growth Plan money depends in part on the law. The working version would require AI-made audio and video to be labelled and would exclude defence and security systems.", level: "corroborated", sources: [
      S("Biznis.rs - Rok za usvajanje Zakona o veštačkoj inteligenciji decembar ove godine (15 Aug 2026)", "https://biznis.rs/vesti/rok-za-usvajanje-zakona-o-vestackoj-inteligenciji-decembar-ove-godine/"),
      S("Vreme - Veštačka inteligencija po srpskoj meri: Manje nadzora, više izuzetaka (6 Oct 2026)", "https://vreme.com/?p=5021746"),
    ], note: "No report of the government or the National Assembly adopting the law was found on 31 Dec 2026." },
    { topic: "Compute & infrastructure", date: "2026-05-14", text: "On 14 May 2026 the Serbian Artificial Intelligence Factory Antenna (SAIFA) held its launch meeting in Belgrade. Funded by the EuroHPC Joint Undertaking and led by the University of Belgrade's School of Electrical Engineering, it is meant to give researchers, public bodies, start-ups and industry better access to AI computing. It is linked to the Pharos AI Factory in Greece and IT4LIA in Italy. The government's Office for Information Technologies and eGovernment is a partner.", level: "corroborated", sources: rsSaifa, note: "Found in the 31 Dec 2026 audit. The two Belgrade institutes are project partners, so they count as one source." },
  );

  // ---- North Macedonia
  addNews("mk",
    { date: "2026-05-08", title: "North Macedonia signs the Council of Europe AI convention", summary: "Justice Minister Igor Filkov signed in Skopje during a visit by Secretary General Alain Berset. An analysis and changes to national law are to come before ratification.", level: "corroborated", sources: [
      S("Ministry of Justice of North Macedonia - Македонија ја потпиша Рамковната конвенција на Советот на Европа за вештачка интелигенција (8 May 2026)", "https://www.pravda.gov.mk/en-GB/odnosi-so-javnost/novosti/makedonija-ja-potpisa-ramkovnata-konvencija-na-sovetot-na-evropa-za-vestacka-inteligencija"),
      S("MIA - North Macedonia signs CoE Framework Convention on Artificial Intelligence (8 May 2026)", "https://mia.mk/story/north-macedonia-signs-coe-framework-convention-on-artificial-intelligence"),
    ] },
  );
  addFacts("mk",
    { topic: "Regulation", date: "2026-11-04", text: "In its 2026 report the European Commission said North Macedonia should develop AI regulation and the governance and enforcement structures to go with it, in line with the EU AI Act, and that first steps to align had started. It also noted that rules on digital abuses, including AI-generated content, had not yet been added to the criminal code.", level: "single", sources: [EC("North Macedonia", 693, 8)] },
    { topic: "International", date: "2026-05-08", text: "On 8 May 2026 Justice Minister Igor Filkov signed the Council of Europe Framework Convention on AI in Skopje. He said an analysis before ratification and the alignment of national law would follow. No ratification was on record on 31 December 2026.", level: "verified", sources: [
      S("Ministry of Justice of North Macedonia - Македонија ја потпиша Рамковната конвенција на Советот на Европа за вештачка интелигенција (8 May 2026)", "https://www.pravda.gov.mk/en-GB/odnosi-so-javnost/novosti/makedonija-ja-potpisa-ramkovnata-konvencija-na-sovetot-na-evropa-za-vestacka-inteligencija"),
      S("MIA - North Macedonia signs CoE Framework Convention on Artificial Intelligence (8 May 2026)", "https://mia.mk/story/north-macedonia-signs-coe-framework-convention-on-artificial-intelligence"),
      coeTreaty,
    ] },
    { topic: "Compute & infrastructure", date: "2026-04", text: "The grant agreement for rolling out Vezilka, the national AI Factory Antenna, was signed in April 2026. It is coordinated by the Faculty of Information Sciences and Computer Engineering at Ss. Cyril and Methodius University in Skopje, in partnership with the Pharos AI Factory in Greece.", level: "single", sources: [EC("North Macedonia", 693, 8)] },
    { topic: "Skills & education", date: "2026", text: "The European Commission's 2026 report says 5,771 teachers in North Macedonia were trained in using generative AI during the reporting period.", level: "single", sources: [EC("North Macedonia", 693, 8)] },
  );

  // ---- Bosnia and Herzegovina
  addFacts("ba",
    { topic: "International", date: "2026-10-28", text: "Bosnia and Herzegovina ratified the Council of Europe Framework Convention on AI on 28 October 2026, according to the Dutch government's treaty database. Human Rights Minister Sevlid Hurtić had signed it in Strasbourg on 9 December 2025, and the state Presidency's approval of the ratification was reported in September 2026.", level: "verified", sources: [
      coeTreaty,
      S("N1 - Bosnia Presidency approves new consulate in Split and broad international accords (4 Sep 2026)", "https://n1info.ba/english/news/bosnia-presidency-approves-new-consulate-in-split-and-broad-international-accords/"),
      S("FENA - BiH joins Council of Europe's Framework Convention on AI, Human Rights and Democracy (9 Dec 2025)", "https://fena.ba/article/1656052/bih-joins-council-of-europes-framework-convention-on-ai-human-rights-and-democracy"),
    ] },
    { topic: "Regulation", date: "2026-11-04", text: "In its 2026 report the European Commission said Bosnia and Herzegovina should start developing the governance and enforcement structures needed for AI in line with the EU AI Act.", level: "single", sources: [EC("Bosnia and Herzegovina", 691, 9)] },
  );

  // ---- Albania
  addFacts("al",
    { topic: "International", date: "2026-12-11", text: "Albania ratified the Council of Europe Framework Convention on AI on 11 December 2026, after signing it on 15 June 2026.", level: "single", sources: [coeTreaty], note: "The dates are from the Dutch government's treaty database, which carries the Council of Europe's record." },
    { topic: "Strategy & readiness", date: "2026-11-04", text: "The European Commission's 2026 report says Albania's draft National AI Strategy, now for 2026-2030, has been finalised and sent to line ministries for consultation. It says Albania should focus on developing AI regulation and enforcement structures in line with the EU AI Act.", level: "single", sources: [EC("Albania", 690, 4)] },
  );

  // ---- Kosovo, Montenegro: what the Commission found in 2026
  addFacts("xk",
    { topic: "Regulation", date: "2026-11-04", text: "In its 2026 report the European Commission said Kosovo should strengthen its institutions' readiness and develop AI regulation, with governance and enforcement structures, in line with the EU AI Act. It called the ICT sector relatively strong but said AI development is held back by its high energy demand and problems with electricity supply. Kosovo Customs is working on a plan to use AI in risk management.", level: "single", sources: [EC("Kosovo", 692, 10)] },
  );
  addFacts("me",
    { topic: "Regulation", date: "2026-11-04", text: "In its 2026 report the European Commission said Montenegro should develop AI regulation, governance and enforcement structures in line with the EU AI Act, and that its working group on AI should speed up its work. It also noted that the national Innovation Fund has introduced two strategic initiatives on AI.", level: "single", sources: [EC("Montenegro", 694, 3)] },
  );

  // ---- San Marino: the regulatory sandbox law (thin record)
  const smLaw = S("Consiglio Grande e Generale - Legge 4 febbraio 2026 n. 17, Disposizioni in materia di sandbox normative (4 Feb 2026, PDF)", "https://www.consigliograndeegenerale.sm/on-line/home/organismi-istituzionali-e-commissioni-consiliari/commissioni-consiliari-permanenti/documento17156738.html");
  const smDebate = S("Consiglio Grande e Generale (Askanews) - Report of the afternoon sitting of 26 January 2026 (PDF)", "https://www.consigliograndeegenerale.sm/on-line/documento17156587.html");
  addNews("sm",
    { date: "2026-02-04", title: "San Marino passes a regulatory sandbox law", summary: "Law No. 17 lets the government authorise innovation pilots for up to 36 months and set special rules for them. It is not an AI law, but the industry minister presented it as a way to attract digital and AI projects.", level: "single", sources: [smLaw, smDebate], note: "Parliament approved it on 26 January 2026. Both documents are on parliament's site, so they count as one source." },
  );
  addFacts("sm",
    { topic: "Regulation", date: "2026-07-30", text: "In a parliamentary committee debate on the economic programme on 30 July 2026, opposition councillor Gaetano Troina (Domani Motus Liberi) said San Marino had no rules at all on the use of AI, and that no concrete trial under the new sandbox law was yet in sight.", level: "single", sources: [
      S("Consiglio Grande e Generale (Askanews) - Report of the Finance Committee sitting of 30 July 2026, afternoon (PDF)", "https://www.consigliograndeegenerale.sm/on-line/documento17159876.html"),
    ], note: "A politician's statement, not an official finding. No San Marino AI law was found on 31 Dec 2026." },
    { topic: "Regulation", date: "2026-02-04", text: "Law No. 17 of 4 February 2026 on regulatory sandboxes, approved by parliament on 26 January 2026, lets the Congress of State authorise innovative and technological pilot projects for up to 36 months. For each it can issue delegated decrees that depart from existing rules, except criminal law, the protection of cultural and landscape heritage and international obligations. Health and financial rules can be waived only through separate decrees due by 31 December 2027. The law is general and does not mention AI as its subject; Industry Secretary Rossano Fabbri told parliament it was needed to attract 'innovative projects linked to digital technology and artificial intelligence'.", level: "single", sources: [smLaw, smDebate], note: "Read in the official text. Both documents are on parliament's site, so they count as one source." },
  );

  // ---- Monaco: Mistral partnership (thin record)
  const mcMistral = [S("Univers Freebox (citing Nice-Matin) - Monaco prépare l'IA et ses futurs centres de données (16 Dec 2026)", "https://www.universfreebox.com/article/602969/monaco-prepare-lia-et-ses-futurs-centres-de-donnees")];
  addNews("mc",
    { date: "2026-12-16", title: "Monaco to give public staff AI through Mistral partnership", summary: "During the budget debates the government said public employees would get access to AI within two years through a partnership with the French company Mistral AI. A consultancy is assessing data storage and data centre needs.", level: "single", sources: mcMistral, note: "The report relays Nice-Matin, whose own article could not be opened. No statement from the government or Mistral was found. Dated by the report." },
  );
  addFacts("mc",
    { topic: "Public sector", date: "2026-12-16", text: "During Monaco's budget debates in December 2026 the government said public employees would get access to AI within two years through a partnership with Mistral AI. Minister of State Christophe Mirmand said the choice reflected a wish to rely on a European maker of large language models. The government has also hired a consultancy to assess storage needs, including space for data centres.", level: "single", sources: mcMistral, note: "The report relays Nice-Matin, whose own article could not be opened. The date is that of the report; the terms of the partnership were not given." },
    { topic: "Skills & education", date: "2025-12-09", text: "In December 2025 the government said AI would be the main focus of its 2026 Digital FlashUp training sessions for businesses, with a questionnaire to help firms find uses for AI and an online course, FlashLearn AI. The sessions are part of the Extended Monaco Enterprises programme.", level: "single", sources: [
      S("Monaco Life - Monaco's Digital FlashUp programme to focus on AI training in 2026 (9 Dec 2025)", "https://www.monacolife.net/monacos-digital-flashup-programme-to-focus-on-ai-training-in-2026/"),
    ] },
  );

  // ---- Andorra (thin record)
  const adStrategy = S("Government of Andorra - Estratègia de Transformació Digital 2030, presentation to the General Council (5 Mar 2025, PDF)", "https://govern.ad/documents/d/guest/estrategia_de_transformacio_digital_2030-pdf");
  addFacts("ad",
    { topic: "Public sector", date: "2026-07-01", text: "On 1 July 2026 the parliamentary group Andorra Endavant tabled a motion asking the government to bring AI into public administration step by step, to cut processing times and detect errors and possible fraud, under human supervision and with transparency and data protection. In March 2026 the leader of the Concòrdia group had asked the government what strategy it planned for AI in the administration.", level: "single", sources: [
      S("General Council of Andorra - Proposta de resolució: Modernitzar l'Administració amb intel·ligència artificial (1 Jul 2026, PDF)", "https://seu.consellgeneral.ad/documentPublic/download/3029"),
      S("General Council of Andorra - Pregunta relativa a l'ús de la intel·ligència artificial a l'administració pública (3 Mar 2026, PDF)", "https://seu.consellgeneral.ad/documentPublic/download/2640"),
    ], note: "Both are parliament's own documents, so they count as one source. The outcome of the motion and the government's reply were not found." },
    { topic: "Compute & infrastructure", date: "2025-04-01", text: "In April 2025 the government, through Andorra Digital, announced an agreement with Google Cloud on using cloud services in the public and private sectors, including AI, and on studying a sovereign cloud for Andorra.", level: "single", sources: [
      S("VilaWeb - Andorra signa un acord amb Google per a crear un núvol sobirà (1 Apr 2025)", "https://www.vilaweb.cat/noticies/andorra-signa-un-acord-amb-google-per-a-crear-un-nuvol-sobira/"),
    ] },
    { topic: "Strategy & readiness", date: "2025-03-05", text: "Presenting the Digital Transformation Strategy 2030 to parliament on 5 March 2025, the government listed the approval of an AI ethics code among its main results for 2024. Its work for 2025 included defining a plan to deploy AI across the country, a sovereign cloud, and grants for firms adopting AI.", level: "single", sources: [adStrategy], note: "The text of the ethics code was not found." },
  );

  // ---- Cyprus: deepfake law (missing from the site)
  const cyDeep = [
    S("SigmaLive - Cyprus passes deepfake legislation to protect citizens (13 Mar 2026)", "https://en.sigmalive.com/?p=54535"),
    S("Cyprus Mail - Deep fake videos: legislation submitted to House (27 Jan 2026)", "https://cyprus-mail.com/2026/01/27/deep-fake-videos-legislation-submitted-to-house"),
  ];
  addNews("cy",
    { date: "2026-03-13", title: "House passes a law against deepfakes made without consent", summary: "The amendment to the copyright law bars the public sharing of deepfakes that imitate a person's features, or an artist's performance, without explicit consent. Victims can seek damages and court orders.", level: "single", sources: cyDeep, note: "Found in the 31 Dec 2026 audit. Dated by the report, which says the vote was 'on Thursday'. The Cyprus Mail article covers the bill's submission, not its passage." },
  );
  addFacts("cy",
    { topic: "Regulation", date: "2026-03-13", text: "In March 2026 the House of Representatives passed a bill by AKEL MP Christos Christofides amending the copyright law to bar the public distribution of deepfakes that imitate a person's physical features, or a performer's work, without explicit consent. Protection lasts up to 50 years after death. Breaches are a criminal offence, and those affected can sue for damages or seek injunctions. The bill, submitted in January 2026, was based on Danish legislation.", level: "single", sources: cyDeep, note: "Found in the 31 Dec 2026 audit. SigmaLive reports the vote; the Cyprus Mail covers only the bill's submission. The penalties and the published text were not found." },
  );

  // ---- Holy See
  addFacts("va",
    { topic: "Institutions", date: "2026-06-27", text: "The Holy See's Interdicasterial Commission on AI held its first meeting in June 2026 in Rome. The Dicastery for Promoting Integral Human Development, led by Cardinal Michael Czerny, coordinates it for the first year. First tasks are to map existing work and draft guidelines on the use of AI within the Holy See.", level: "single", sources: [
      S("Vatican News - Interdicasterial Commission on Artificial Intelligence meets for first time (27 Jun 2026)", "https://www.vaticannews.va/en/vatican-city/news/2026-06/interdicasterial-commission-artificial-intelligence-meets-first.print.html"),
    ], note: "Dated by the report, which does not give the day of the meeting. No guidelines from the commission were found on 31 Dec 2026." },
  );

  // ---- Spain: no government yet to bring the AI bill back
  addFacts("es",
    { topic: "Regulation", date: "2026-12-29", text: "The AI governance bill has not been brought back since it lapsed in October 2026. The new Cortes were constituted on 23 December 2026 after the general election of 29 November, and the investiture debate for the People's Party candidate, Alberto Núñez Feijóo, was set for 12 and 13 January 2027. A new government would have to approve and submit a new bill.", level: "single", sources: [
      S("Enter.co - Feijóo irá a la investidura el 12 y 13 de enero, aún sin ley de IA (dated 26 Dec 2026, later updated)", "https://www.enter.co/especiales/dev/inteligencia-artificial/espana-se-quedo-sin-ley-de-ia-pero-no-sin-reglas/"),
    ] },
  );
})();
