// Archipelago: news sweep and audit, 31 Dec 2026, asia. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Cambodia: Cabinet approves the national AI strategy
  const khStrategy = [
    S("Cambodianess (Xinhua) - Cambodia Approves 2026-2030 National AI Strategy to Boost Economy (26 Dec 2026)", "https://cambodianess.com/article/cambodia-approves-2026-2030-national-ai-strategy-to-boost-economy"),
    S("The Star (Xinhua) - Cambodia approves 2026-2030 national AI strategy to boost economy (26 Dec 2026)", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/26/cambodia-approves-2026-2030-national-ai-strategy-to-boost-economy"),
  ];
  addNews("kh", {
    date: "2026-12-25", title: "Cabinet approves Cambodia's first national AI strategy",
    summary: "The weekly Cabinet meeting approved the National Strategy on Artificial Intelligence 2026–2030. It aims to raise productivity, modernise public services, invest in a local AI ecosystem and manage risks through social, technical and regulatory measures.",
    level: "single", sources: khStrategy,
    note: "Both links carry the same Xinhua report, so they count as one source. The approved text was not found.",
  });
  addFacts("kh", {
    topic: "Strategy & readiness", date: "2026-12-25",
    text: "On 25 December 2026 the Cabinet approved the National Strategy on Artificial Intelligence 2026–2030 at its weekly meeting. The strategy promotes the use and development of AI to raise productivity and support sustainable, inclusive development. It also covers modern public services, investment in the main parts of an AI ecosystem, and managing risks through social, technical and regulatory guardrails.",
    level: "single", sources: khStrategy,
    note: "Both links carry the same Xinhua report, so they count as one source. The approved text was not found, and the Council of Ministers press unit's site was down when checked on 31 Dec 2026.",
  }, {
    topic: "Institutions", date: "2026-10-19",
    text: "On 19 October 2026 the Ministry of Post and Telecommunications announced the winners of a student design competition for a planned National AI and Data Science Research Center at the Cambodia Academy of Digital Technology. The ministry, the academy and the French Development Agency ran the competition. The centre is meant to support AI research and the use of AI and data science in Cambodia.",
    level: "single",
    sources: [S("Ministry of Post and Telecommunications (Cambodia) - H.E. Hak Sok Heng presides over the announcement of winners of the architectural design competition for the National AI and Data Science Research Center (19 Oct 2026)", "https://mptc.gov.kh/en/2026/10/h-e-hak-sok-heng-presides-over-the-announcement-of-winners-of-the-architectural-design-competition-for-the-national-ai-and-data-science-research-center/")],
    note: "The centre is planned; no opening date or budget was given.",
  });

  // ---- India: consultation paper on AI regulation
  const inPaper = [
    S("Ministry of Electronics and IT - Consultation Paper: Regulatory Framework for Artificial Intelligence in India (PDF, 24 Dec 2026)", "https://static.mygov.in/innovateindia/2026/12/24/mygov-10000000002087968705.pdf"),
    S("MyGov - Consultation Paper on AI (Dec 2026)", "https://innovateindia.mygov.in/ai-consultation/"),
    S("The Hans India (PTI) - MeitY starts consultation on AI regulation, seeks stakeholders' suggestions by Jan 31 (24 Dec 2026)", "https://www.thehansindia.com/business/meity-starts-consultation-on-ai-regulation-seeks-stakeholders-suggestions-by-jan-31-1155376"),
  ];
  addNews("in", {
    date: "2026-12-24", title: "India opens consultation on how to regulate AI",
    summary: "The IT ministry published a consultation paper with 15 principles and 26 questions, and is taking comments until 31 January 2027. It asks whether India should rely on existing laws, amend them, set sector rules or pass an AI law, and says it is not a final decision.",
    level: "corroborated", sources: inPaper,
  });
  addFacts("in", {
    topic: "Regulation", date: "2026-12-24",
    text: "On 24 December 2026 the Ministry of Electronics and IT published a consultation paper, 'Regulatory Framework for Artificial Intelligence in India', with 15 principles and 26 questions. Comments are open until 31 January 2027. The options range from enforcing existing laws and targeted amendments to sector rules, framework legislation or a dedicated AI law. The paper also asks whether the IndiaAI Safety Institute should have statutory functions, and covers incident reporting, AI agents and a possible AI Safety Fund.",
    level: "corroborated", sources: inPaper,
    note: "The paper says it does not represent a final decision of the government. An earlier draft seen by ThePrint had 34 questions.",
  });

  // ---- Japan: AI Strategic Headquarters decision; fiscal 2027 draft budget
  const jpHq = [
    S("Cabinet Office - 人工知能戦略本部（第6回） (25 Dec 2026)", "https://www8.cao.go.jp/cstp/ai/ai_hq/6kai/6kai.html"),
    S("Cabinet Office - ＡＩの安全性と信頼性の確保について（内閣総理大臣指示） (PDF, 25 Dec 2026)", "https://www8.cao.go.jp/cstp/ai/ai_hq/6kai/souri_shiji.pdf"),
    S("AI Strategic Headquarters - 信頼できるＡＩで社会全体を駆動するＡＸの具体像 (PDF, 25 Dec 2026)", "https://www8.cao.go.jp/cstp/ai/ai_hq/6kai/ax.pdf"),
  ];
  const jpBudget = [
    S("TBS NEWS DIG via Livedoor News - 2027年度予算案が閣議決定 過去最大151兆円超、防衛費13.4兆円やAI投資枠など (Dec 2026)", "https://news.livedoor.com/article/detail/33156985/"),
    S("Response.jp - EV補助1100億円、フィジカルAIに1兆2000億円…2027年度政府予算案 (28 Dec 2026)", "https://response.jp/article/2026/12/28/420767.html"),
    S("Ministry of Economy, Trade and Industry - 経済産業省関係 令和９年度当初予算案の概要 (PDF, Dec 2026)", "https://www.meti.go.jp/main/yosan/yosan_fy2027/pdf/01.pdf"),
  ];
  addNews("jp", {
    date: "2026-12-25", title: "Prime minister asks for AI Act bill in next ordinary Diet session",
    summary: "In an instruction to the AI Strategic Headquarters, the prime minister asked for faster work towards submitting a bill to amend the AI Act, with required safety measures and serious-incident reporting. The headquarters also adopted a plan for spreading AI across the economy by 2030.",
    level: "single", sources: jpHq,
    note: "All three sources are Cabinet Office documents. Public comment on the working group's draft report stays open until 17 January 2027.",
  }, {
    date: "2026-12-25", title: "Draft 2027 budget puts about ¥2 trillion into AI, chips and robots",
    summary: "The Cabinet approved a fiscal 2027 draft budget of about ¥151.7 trillion. Its ¥13.1 trillion investment frame includes about ¥2 trillion for AI, semiconductors and robots, according to TBS. The Diet still has to pass it.",
    level: "corroborated", sources: jpBudget,
  });
  addFacts("jp", {
    topic: "Regulation", date: "2026-12-25",
    text: "On 25 December 2026 the prime minister instructed the minister in charge of AI to speed up work towards submitting a bill to amend the AI Act to the next ordinary Diet session. The instruction asks for a system that would require safety measures and reports of serious incidents from businesses. A plan adopted by the AI Strategic Headquarters the same day says the law is expected to set safety and reporting duties for certain high-risk service providers, state recommendations and orders, penalties, and a larger role for the Japan AI Safety Institute.",
    level: "single", sources: jpHq,
    note: "All three sources are Cabinet Office documents. No bill had been submitted when checked on 31 Dec 2026.",
  }, {
    topic: "Strategy & readiness", date: "2026-12-25",
    text: "On 25 December 2026 the AI Strategic Headquarters adopted a plan for AI-driven change across society by 2030, with strategies and roadmaps for individual sectors. It aims to raise labour productivity by at least about 6% over the five years to around 2030.",
    level: "single", sources: jpHq,
    note: "All three sources are Cabinet Office documents. The meeting was held by circulating papers.",
  }, {
    topic: "Economy", date: "2026-12-25",
    text: "The fiscal 2027 draft budget, approved by the Cabinet on 25 December 2026, includes about ¥2 trillion for AI, semiconductors and robots within a ¥13.1 trillion investment frame, according to TBS. The economy ministry's part includes about ¥858 billion for multimodal foundation models for AI robots and physical AI.",
    level: "corroborated", sources: jpBudget,
    note: "A draft: the Diet must still pass it. Some items are multi-year sums. The ¥858 billion adds two lines in the ministry's outline (¥439.0 billion and ¥418.7 billion) and matches Response.jp.",
  });

  // ---- Maldives: digital laws ratified
  const mvLaws = [
    S("The President's Office (Maldives) - President ratifies Maldives 2.0 Digital Transformation Bill (23 Dec 2026)", "https://presidency.gov.mv/Press/Article/38018"),
    S("The President's Office (Maldives) - President ratifies Digital Identity Bill (23 Dec 2026)", "https://presidency.gov.mv/Press/Article/38020"),
    S("The President's Office (Maldives) - President ratifies seven key bills for national development, public services and the protection of rights (23 Dec 2026)", "https://presidency.gov.mv/Press/Article/38030"),
    S("Bernama (Xinhua) - Maldives Ratifies Laws To Advance Digital Transformation, Protect Personal Data (25 Dec 2026)", "https://bernama.com/en/news.php?id=2651957"),
  ];
  addNews("mv", {
    date: "2026-12-23", title: "Maldives gets data protection, digital ID and digital government laws",
    summary: "President Mohamed Muizzu ratified seven bills, including the country's first data protection law, a digital identity law and the Maldives 2.0 Digital Transformation law. The announcements do not mention AI, and the promised AI bill was not among them.",
    level: "corroborated", sources: mvLaws,
  });
  addFacts("mv", {
    topic: "Regulation", date: "2026-12-23",
    text: "On 23 December 2026 President Muizzu ratified the Data Protection, Digital Identity and Maldives 2.0 Digital Transformation bills. The digital transformation law sets up a Maldives Digital Service and a Digital Transformation Council and provides for sovereign cloud infrastructure; three of its chapters take effect within six months of publication. The digital identity law takes effect after 12 months. The announcements do not mention AI.",
    level: "corroborated", sources: mvLaws,
    note: "The promised AI bill was not among the seven. The texts of the laws were not read.",
  });

  // ---- Singapore: MAS guidelines on AI risk management (gap from October 2026)
  const sgMas = [
    S("Monetary Authority of Singapore - Guidelines on Artificial Intelligence Risk Management for Financial Institutions (7 Oct 2026)", "https://www.mas.gov.sg/regulation/guidelines/guidelines-on-artificial-intelligence-risk-management-for-financial-institutions"),
    S("Fintech News Singapore - MAS Sets New AI Risk Guidelines for Financial Institutions (7 Oct 2026)", "https://fintechnews.sg/138684/ai/mas-ai-guidelines-risk-management-singapore/"),
  ];
  addNews("sg", {
    date: "2026-10-07", title: "MAS issues AI risk guidelines for financial institutions",
    summary: "The Monetary Authority of Singapore issued guidelines covering all financial institutions and all forms of AI. They take effect in two stages, on 7 October 2027 and 7 October 2028.",
    level: "corroborated", sources: sgMas,
  });
  addFacts("sg", {
    topic: "Regulation", date: "2026-10-07",
    text: "On 7 October 2026 the Monetary Authority of Singapore issued Guidelines on AI Risk Management for all financial institutions, covering all forms of AI. They set expectations for board and senior management oversight, an inventory of AI uses, controls across the AI life cycle and AI from third parties. Sections 3 and 4 take effect on 7 October 2027 and sections 5 and 6 on 7 October 2028.",
    level: "corroborated", sources: sgMas,
    note: "Follows a consultation in November 2025.",
  });

  // ---- Brunei: Digital Brunei 2030 and its Data & AI Strategy (gap from June 2026)
  const bnPlan = [
    S("Digital Brunei Council - Digital Brunei 2030 (PDF, Jun 2026)", "https://digitalbrunei.bn/wp-content/uploads/2026/06/DB2030_Booklet_Final.pdf"),
    S("The Star - Digital Brunei 2030 roadmap launched (3 Jun 2026)", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/03/digital-brunei-2030-roadmap-launched"),
    S("Asia News Network - Digital Brunei 2030 roadmap launched (4 Jun 2026)", "https://asianews.network/digital-brunei-2030-roadmap-launched/"),
  ];
  addNews("bn", {
    date: "2026-06-03", title: "Digital Brunei 2030 includes a Data and AI Strategy",
    summary: "The Digital Brunei Council launched a five-year plan made up of four strategies, one of them on data and AI. Its projects include an AI-capable data centre, a sovereign cloud with AI computing and a Brunei language model.",
    level: "corroborated", sources: bnPlan,
    note: "Dated by The Star's report; the launch was a day or so earlier. The Star and Asia News Network reports are near-identical and count as one source.",
  });
  addFacts("bn", {
    topic: "Strategy & readiness", date: "2026-06",
    text: "In early June 2026 the Digital Brunei Council launched Digital Brunei 2030, a five-year plan that follows the Digital Economy Masterplan 2025. One of its four strategies is a Data and Artificial Intelligence Strategy with four outcomes: well-governed data, an AI-aware culture in organisations, trained people, and effective use of AI. Actions include updating the AI governance guidelines, adopting AI testing frameworks and piloting generative AI in government.",
    level: "corroborated", sources: bnPlan,
    note: "The plan calls itself a living document whose contents are provisional. It gives measures of success but no target figures for the AI strategy.",
  }, {
    topic: "Compute & infrastructure", date: "2026-06",
    text: "Digital Brunei 2030 plans an AI-capable data centre, a National Sovereign Cloud with AI computing, a national Brunei language model and more high-performance computing for universities. Its timeline places the data centre and the cloud around 2028 and the language model around 2029.",
    level: "corroborated", sources: bnPlan,
    note: "Plans only. The years are read from the position of each project on a timeline chart, which the plan says may change.",
  });

  // ---- Mongolia: AI rules in the public information law (gap from July 2026)
  addFacts("mn", {
    topic: "Regulation", date: "2026-07-03",
    text: "A law of 3 July 2026 added rules on AI to Mongolia's Law on Public Information Transparency. It defines an AI system and automated decisions. Bodies that hold public information may use AI if a person can verify the results, records are kept and the results do not discriminate. An authorised official must review and confirm any AI-assisted or automated decision that affects people's rights, and documents produced with AI must say so.",
    level: "single",
    sources: [S("Legalinfo.mn (Mongolia's official legal database) - Нийтийн мэдээллийн ил тод байдлын тухай хууль, articles 4.1.10, 4.1.11 and 29¹", "https://legalinfo.mn/mn/detail?lawId=16390263044601")],
    note: "Read in Mongolian from the consolidated text, which dates the added articles to a law of 3 July 2026. The date they take effect was not found.",
  });
  addNews("mn", {
    date: "2026-07-03", title: "Mongolia sets rules for public bodies' use of AI",
    summary: "An amendment to the Law on Public Information Transparency requires human review of AI-assisted decisions that affect people's rights, and labels on documents produced with AI.",
    level: "single",
    sources: [S("Legalinfo.mn (Mongolia's official legal database) - Нийтийн мэдээллийн ил тод байдлын тухай хууль, article 29¹", "https://legalinfo.mn/mn/detail?lawId=16390263044601")],
    note: "The date these articles take effect was not found.",
  });

  // ---- Nepal: judiciary policy on AI (gap from July 2026)
  const npCourts = [
    S("The Kathmandu Post - Nepal's courts embrace AI, keep judgment writing human (3 Jul 2026)", "https://kathmandupost.com/national/2026/07/03/nepal-s-courts-embrace-ai-keep-judgment-writing-human"),
    S("The Rising Nepal - Modernising Nepal's Justice Through AI (2026)", "https://risingnepaldaily.com/news/89835"),
  ];
  addNews("np", {
    date: "2026-07-02", title: "Supreme Court allows AI in courts but not in judgments",
    summary: "The full court endorsed a judiciary technology policy that permits AI for legal research, case management and administration, and bars it from writing judgments or influencing judicial decisions.",
    level: "corroborated", sources: npCourts,
    note: "The Rising Nepal piece is an opinion column in the state-owned daily. The policy text was not read.",
  });
  addFacts("np", {
    topic: "Public sector", date: "2026-07-02",
    text: "On 2 July 2026 the Supreme Court's full court endorsed the Judiciary Information and Communication Technology Policy 2026. AI may support legal research, document management and administrative work, but may not write judgments or writ petitions or influence judicial decisions. Any AI system must first be assessed for reliability, transparency and possible bias.",
    level: "corroborated", sources: npCourts,
    note: "The date is the Thursday named by The Kathmandu Post. The Rising Nepal piece is an opinion column in the state-owned daily. The policy text was not read.",
  });

  // ---- Bhutan: governance workshop, national language model, data centre plan
  addFacts("bt", {
    topic: "International", date: "2026-01",
    text: "In January 2026 a Canadian-led regional programme held consultations and training in Thimphu on AI policy and governance for officials, educators and civil society. Similar sessions were planned in other South Asian countries, and a white paper for the GovTech Agency was due by mid-March 2026.",
    level: "corroborated",
    sources: [
      S("Asia News Network (Kuensel) - Bhutan, Canada partner to strengthen AI policy and governance (13 Jan 2026)", "https://asianews.network/bhutan-canada-partner-to-strengthen-ai-policy-and-governance/"),
      S("BBS - Five South Asian countries collaborate on AI governance framework (Jan 2026)", "https://www.bbs.bt/237711/"),
    ],
    note: "The white paper deadline is from Kuensel only; the paper itself was not found.",
  }, {
    topic: "Research & models", date: "2026",
    text: "DHI InnoTech, part of the state holding company, is developing a national language model linked to a national data lake. The first phase is a prototype that runs on outside AI services. Moving to computing hosted in Bhutan depends on funding.",
    level: "single",
    sources: [
      S("DHI InnoTech - Bhutan LLM: National LLM + Data Lake", "https://innotech.dhi.bt/collaborate/projects/bhutan-llm-national-llm-data-lake"),
      S("GovInsider - South Asia's smallest states taught the biggest lessons in AI this year (Dec 2026)", "https://govinsider.asia/intl-en/article/2026-was-south-asias-ai-year-its-smallest-states-taught-the-biggest-lessons"),
    ],
    note: "The project page is undated. GovInsider relies on that page, so the two count as one source.",
  }, {
    topic: "Compute & infrastructure", date: "2025-06-28",
    text: "The implementation plan of Bhutan's 21st Century Economic Roadmap aims for a 40–50 MW data centre to serve AI and cloud demand, at a cost of about US$450 million, with construction starting in 2027 and lasting three years. The GovTech Agency and Druk Holding and Investments were first to complete a feasibility study.",
    level: "single",
    sources: [S("The Bhutanese - Bhutan aims to build USD 450 million data center (28 Jun 2025)", "https://thebhutanese.bt/?p=39560")],
    note: "A plan only. An official told the paper the figure does not include AI chips.",
  });

  // ---- Laos: content of the draft strategy, investment plan, language model prototype
  addFacts("la", {
    topic: "Economy", date: "2026-08-18",
    text: "Laos's investment plan for 2026–2030 names data centres and AI among the areas where the government wants investment, as it tries to rely less on natural-resource projects. Deputy Finance Minister Phonevanh Outhavong presented the plan at an investment conference reported on 18 August 2026.",
    level: "single",
    sources: [S("The Star - Laos eyes data centres, AI in investment push (18 Aug 2026)", "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/08/18/laos-eyes-data-centres-ai-in-investment-push")],
  }, {
    topic: "Strategy & readiness", date: "2026-03-30",
    text: "A report on an AI governance roundtable held in Vientiane on 30 March 2026 describes the draft National AI Strategy as built on seven pillars: legislation and governance, skills, digital and data infrastructure, research, AI entrepreneurship, use in nine priority sectors, and international cooperation. The draft includes a National AI Research Centre and aims to keep the Lao language and culture present in AI systems.",
    level: "single",
    sources: [S("National University of Singapore AI Institute - ASEAN AI Governance Roundtable Report, Vientiane, Lao PDR (PDF, 30 Mar 2026)", "https://ai.nus.edu.sg/wp-content/uploads/2026/03/ASEAN-AI-Governance-Roundtable-Report-Vientiane-Lao-PDR-30-March-2026-to-upload.pdf")],
    note: "Describes the draft before the government asked for revisions in September 2026. The draft itself has not been published.",
  }, {
    topic: "Research & models", date: "2025-10-14",
    text: "On 14 October 2025 a project to develop a Lao National Large Language Model was presented in Vientiane. ALO Technology Group leads it with the China-Lao Information Communication Centre, as part of the Digital Economy Strategy 2030. The deputy technology minister, Santisouk Simmalavong, spoke at the event.",
    level: "single",
    sources: [S("The Star - Laos launches pioneering national AI system to fuel digital economy (16 Oct 2025)", "https://www.thestar.com.my/aseanplus/aseanplus-news/2025/10/16/laos-launches-pioneering-national-ai-system-to-fuel-digital-economy")],
  });

  // ---- Philippines: House bill that would build on Executive Order 131
  addFacts("ph", {
    topic: "Regulation", date: "2026-11-23",
    text: "House Bill 12014, the 'AI Para sa Tao Act', introduced by Representative Javier Miguel Benitez and dated 23 November 2026, would create an AI Bill of Rights, ban practices such as social scoring and set duties for high-impact AI systems. It would keep the National AI Council created by Executive Order No. 131, set up an AI Governance Office in the ICT department and create a national pool of shared computing.",
    level: "single",
    sources: [S("House of Representatives of the Philippines - House Bill No. 12014 (PDF, 23 Nov 2026)", "https://docs.congress.hrep.online/legisdocs/basic_20/HB12014.pdf")],
    note: "A bill as introduced. The date is the one on its explanatory note; no committee action on it was found.",
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://cambodianess.com/article/cambodia-approves-2026-2030-national-ai-strategy-to-boost-economy": "https://img.cambodianess.com/uploads/article/12-2026/1798274618.jpg",
    "https://presidency.gov.mv/Press/Article/38018": "https://storage.googleapis.com/presidency.gov.mv/Photos/485352_2949b317-1_.jpg",
    "https://fintechnews.sg/138684/ai/mas-ai-guidelines-risk-management-singapore/": "https://fintechnewssg-22e90.kxcdn.com/wp-content/uploads/2026/10/AI-Risk-Management.webp",
    "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/06/03/digital-brunei-2030-roadmap-launched": "https://apicms.thestar.com.my/uploads/images/2026/06/03/3940280.jpg",
    "https://kathmandupost.com/national/2026/07/03/nepal-s-courts-embrace-ai-keep-judgment-writing-human": "https://assets-cdn.kathmandupost.com/uploads/source/news/2026/third-party/anchornew1783043539-1783051308.png",
    "https://news.livedoor.com/article/detail/33156985/": "https://image.news.livedoor.com/newsimage/stf/9/f/9f4cf_1796_7d366729_e69274c1.jpg",
  });
})();
