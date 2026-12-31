// Archipelago: news and status sweep for 21–29 November 2026 (africa2). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- South Africa: AI action plan, revised AI policy timetable
  const zaCabinet = [
    S("SAnews - Cabinet backs AI drive to boost economic growth and service delivery (27 Nov 2026)", "https://www.sanews.gov.za/south-africa/cabinet-backs-ai-drive-boost-economic-growth-and-service-delivery"),
    S("SAnews - Statement on the Cabinet meeting of Wednesday, 25 November 2026 (27 Nov 2026)", "https://www.sanews.gov.za/south-africa/statement-cabinet-meeting-wednesday-25-november-2026"),
    S("ITWeb - President gives govt 90 days to develop AI action plan (23 Nov 2026)", "https://itweb.co.za/article/president-gives-govt-90-days-to-develop-ai-action-plan/KzQenMjy1667Zd2r"),
  ];
  const zaPolicy = [
    S("TechCentral - AI will cost 'ridiculous numbers of jobs', says AI policy panel chair (26 Nov 2026)", "https://techcentral.co.za/ai-jobs-south-africa-rosman-ai-policy/288746/"),
    S("Daily Maverick - Hallucination-free (hopefully): new draft AI policy will be ready by March, says Malatsi (21 Sep 2026)", "https://www.dailymaverick.co.za/article/2026-09-21-hallucination-free-hopefully-new-draft-ai-policy-will-be-ready-by-march-says-malatsi/"),
  ];
  addNews("za", {
    date: "2026-11-27", title: "Cabinet backs a 90-day national AI action plan",
    summary: "After President Ramaphosa's working visit to Silicon Valley, Cabinet endorsed his instruction to finalise a multi-sectoral AI action plan within 90 days. The plan is to set institutional responsibilities, start-up funding, infrastructure partnerships and AI uses in public services.",
    level: "corroborated",
    sources: zaCabinet,
    note: "The two SAnews pages count as one source. ITWeb reports that a small team led by the Presidency will coordinate the plan and that Ramaphosa intends to outline it in the State of the Nation Address in February 2027. Ramaphosa also announced a venture capital fund seeded by a South African entrepreneur; no amount was given.",
  }, {
    date: "2026-11-26", title: "Revised AI policy now aimed at Cabinet by March 2027",
    summary: "The redraft of the national AI policy, withdrawn in April, is due to the communications minister on 30 November. Internal consultations are planned for December to February, with Cabinet by March 2027, later than the November target given to Parliament in May.",
    level: "corroborated",
    sources: zaPolicy,
    note: "Daily Maverick (21 Sep 2026) reported the minister's aim of a new draft ready to put before Cabinet by March 2027; the 30 November hand-over and the consultation months rest on TechCentral alone.",
  });
  addFacts("za", {
    topic: "Strategy & readiness", date: "2026-11-27",
    text: "Cabinet's statement on its 25 November 2026 meeting backed President Ramaphosa's instruction, given during a working visit to Silicon Valley with about 300 delegates, to finalise a multi-sectoral AI action plan within 90 days of the delegation's return. The plan is to set out institutional responsibilities, funding for start-ups, investment partnerships for infrastructure, and AI uses in healthcare, education and administration, with the aim of positioning South Africa as an AI hub. ITWeb reports that a small Presidency-led team will coordinate the work.",
    level: "corroborated", sources: zaCabinet,
  }, {
    topic: "Strategy & readiness", date: "2026-11-26",
    text: "In November 2026 a seven-member advisory panel chaired by Benjamin Rosman of Wits University, appointed in May, was reviewing the redraft of the national AI policy withdrawn in April. The redraft, led by the communications department with the presidency and the State Security Agency, was due to the minister on 30 November, with internal consultations from December to February and Cabinet by March 2027. In May the department had told Parliament it was aiming for Cabinet by November 2026; in September the minister said the new draft should be ready for Cabinet by March 2027.",
    level: "corroborated", sources: zaPolicy,
  });

  // ---- Egypt: controls on AI use in government bodies
  const egControls = [
    S("Sky News Arabia - Egypt regulates the use of AI in government bodies (مصر تضبط استخدام الذكاء الاصطناعي في الجهات الحكومية) (26 Nov 2026)", "https://www.skynewsarabia.com/technology/1907199-%D9%85%D8%B5%D8%B1-%D8%AA%D8%B6%D8%A8%D8%B7-%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D8%A7%D9%84%D8%AC%D9%87%D8%A7%D8%AA-%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D9%8A%D8%A9"),
    S("Banker News - Responsible AI use policy for government entities, in Arabic (23 Dec 2026)", "https://www.banker.news/170189"),
  ];
  addNews("eg", {
    date: "2026-11-26", title: "Egypt sets rules for AI use in government bodies",
    summary: "The communications ministry approved controls on AI in government bodies: prior approval for chatbots, human review of AI outputs used in official procedures, and risk assessments before buying AI tools. Sensitive national-security data may not be hosted in AI tools' clouds.",
    level: "corroborated",
    sources: egControls,
    note: "Banker News names the text the Responsible AI Use Policy for government entities; no decree number was reported. A four-level risk classification is attributed to an outside expert, not to the ministry text.",
  });
  addFacts("eg", {
    topic: "Public sector", date: "2026-11-26",
    text: "In November 2026 the Ministry of Communications and Information Technology approved controls on the use of AI applications in government bodies. They require prior approval for AI chatbots, sign-off by the head of a body before AI tools are linked to government databases, human review of AI outputs before they are used in official procedures, and risk assessments before AI tools are bought, run or renewed. Sensitive data tied to national security may not be hosted in AI tools' cloud environments. Bodies must keep records of medium- and high-risk uses for at least five years.",
    level: "corroborated", sources: egControls,
    note: "Banker News names the text the Responsible AI Use Policy for government entities and is the source for the record-keeping rule; the chatbot approval, database sign-off and purchasing rules are from Sky News Arabia.",
  });

  // ---- Algeria: two new state agencies with AI missions
  const dzAgencies = [
    S("Journal officiel de la République algérienne - N° 81, decrees 26-359, 26-362 and 26-363 (22 Nov 2026)", "https://www.joradp.dz/FTP/jo-francais/2026/F2026081.pdf"),
    S("Algerie360 - Numérisation : l'Algérie se dote de trois nouveaux organismes publics créés par décrets présidentiels (27 Nov 2026)", "https://www.algerie360.com/numerisation-algerie-organismes-decrets-presidentiels/"),
  ];
  addNews("dz", {
    date: "2026-11-22", title: "Presidential decrees create data-centre and digital-solutions agencies",
    summary: "Decrees of 15 November, published in the Official Journal on 22 November, create a national agency for data centres, including centres dedicated to AI, and a national agency for information systems and digital solutions, including AI solutions. Both sit under the High Commissariat for Digitalisation.",
    level: "corroborated",
    sources: dzAgencies,
    note: "A third decree in the same issue (26-359 of 10 November) organises the national electronic certification authority; it has no AI mission.",
  });
  addFacts("dz", {
    topic: "Institutions", date: "2026-11-22",
    text: "Presidential decrees 26-362 and 26-363 of 15 November 2026, published in Official Journal No. 81 of 22 November 2026, created a National Agency for the Development of Data Centres, which builds and runs state data centres 'notably those dedicated to artificial intelligence', and a National Agency for the Development of Information Systems and Digital Solutions, which develops base software, operating systems and solutions for AI and emerging technologies. Both are under the High Commissioner for Digitalisation.",
    level: "corroborated", sources: dzAgencies,
  });

  // ---- Kenya: no AI budget; AI policy to Cabinet, AI bill work from 2027
  const keBudget = [
    S("Kahawatungu - Kenya plans AI law in 2027 as MPs raise concerns over misinformation, job losses (28 Nov 2026)", "https://kahawatungu.com/kenya-plans-ai-law-in-2027-as-mps-raise-concerns-over-misinformation-job-losses/"),
    S("The Standard - AI budget gap raises election preparedness fears (29 Nov 2026)", "https://www.standardmedia.co.ke/business/national/article/2001563284/ai-budget-gap-raises-election-preparedness-fears"),
  ];
  addNews("ke", {
    date: "2026-11-27", title: "Ministry tells MPs there is no dedicated AI budget",
    summary: "The ICT ministry told a National Assembly committee that the 2026/27 budget has no specific funding for AI. It plans to take the draft AI policy to Cabinet by December 2026 and start an AI bill with the Attorney-General in January 2027.",
    level: "corroborated",
    sources: keBudget,
  });
  addFacts("ke", {
    topic: "Regulation", date: "2026-11-27",
    text: "In a statement to the National Assembly Committee on Communication, Information and Innovation on 27 November 2026, the ICT ministry said the 2026/27 budget has no dedicated allocation for AI development or regulation. Principal Secretary John Tanui said the draft AI and Other Emerging Technologies Policy would go to Cabinet by December 2026, and that work on a government AI bill with the Office of the Attorney-General would begin in January 2027.",
    level: "corroborated", sources: keBudget,
  });

  // ---- Ghana: AI and coding proposed for basic schools
  addNews("gh", {
    date: "2026-11-24", title: "AI, robotics and coding proposed for basic schools",
    summary: "Education Minister Haruna Iddrisu said the government plans to add robotics, coding, AI and electronics to the curriculum from kindergarten to Primary Six. The revised curriculum still needs Cabinet approval.",
    level: "single",
    sources: [S("Adom Online - Ghana to introduce AI, robotics and coding in basic school curriculum (24 Nov 2026)", "https://www.adomonline.com/ghana-to-introduce-ai-robotics-and-coding-in-basic-school-curriculum/")],
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL.
  Object.assign(A.images, {
    "https://www.sanews.gov.za/south-africa/cabinet-backs-ai-drive-boost-economic-growth-and-service-delivery": "https://www.sanews.gov.za/sites/default/files/images/news_story_template/202611/ai-ambitions.jpg",
    "https://techcentral.co.za/ai-jobs-south-africa-rosman-ai-policy/288746/": "https://techcentral.co.za/wp-content/uploads/2026/11/benjamin-rosman-1500-800.jpg",
    "https://www.skynewsarabia.com/technology/1907199-%D9%85%D8%B5%D8%B1-%D8%AA%D8%B6%D8%A8%D8%B7-%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D8%A7%D9%84%D8%AC%D9%87%D8%A7%D8%AA-%D8%A7%D9%84%D8%AD%D9%83%D9%88%D9%85%D9%8A%D8%A9": "https://www.skynewsarabia.com/images/v1/2026/11/26/1907198/1200/630/1-1907198.png",
  });
})();
