// Archipelago: news sweep and audit, 14 Dec 2026, islands-gulf-b. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Samoa
  addFacts("ws", {
    topic: "International", date: "2026-06-01",
    text: "Samoa is one of six Pacific countries in Responsible Adoption of AI in the Pacific, a project funded by Australia's foreign affairs department and led by Standards Australia with CSIRO, running from 1 June 2026 to 31 March 2027. It is to produce an AI guidance paper for each country and a baseline assessment of AI maturity.",
    level: "single",
    sources: [S("Standards Australia - Responsible adoption of AI in the Pacific", "https://www.standards.org.au/engagement-events/international/responsible-adoption-of-ai-in-the-pacific")],
  });

  // ---- Tuvalu
  addFacts("tv", {
    topic: "Strategy & readiness", date: "2023-10-05",
    text: "Tuvalu's National ICT Policy was approved by Cabinet on 5 October 2023 and runs for ten years. One of its objectives is to create frameworks to support emerging technologies such as big data, the Internet of Things, blockchain, 5G and AI. It sets no AI-specific rules or targets.",
    level: "single",
    note: "Read from the policy file on the government's ICT site, 14 Dec 2026. AI appears in the objectives (section 3), the list of emerging technologies (4.3.3) and 'innovative approaches' (5.4.4).",
    sources: [S("Government of Tuvalu - Tuvalu National ICT Policy (approved 5 Oct 2023, PDF)", "https://ict.gov.tv/wp-content/uploads/2024/11/Tuvalu-National-ICT-Policy_final-y.pdf")],
  });

  // ---- Nauru
  addFacts("nr", {
    topic: "Strategy & readiness", date: "2025",
    text: "The Nauru National Digital Transformation Strategy 2025–2030, with forewords by President David Adeang and the ICT minister, sets 11 strategic outcomes and 16 initiatives covering connectivity, digital government services, digital skills, small-business support and environmental monitoring. It plans a review of legislation on digital governance. It does not mention artificial intelligence.",
    level: "single",
    note: "Read from the government's file on 14 Dec 2026; the text was searched for 'artificial intelligence', 'AI' and 'machine learning' with no result.",
    sources: [S("Republic of Nauru - Nauru National Digital Transformation Strategy 2025-2030 (PDF)", "https://www.nauru.gov.nr/media/204028/nndts_final_version_2025.pdf")],
  });

  // ---- Marshall Islands
  addFacts("mh", {
    topic: "Institutions", date: "2025-04-21",
    text: "The Digital Transformation and Identity Verification Act 2025 (P.L. 2025-26) was passed by the Nitijela on 7 April 2025 and certified on 21 April 2025. It sets up a Digital Transformation Unit within the Office of the Chief Secretary, headed by the government's Chief Information Officer, to draw up a Government Digital Plan and issue ICT policies and standards, and it creates a framework for electronic identity verification. It contains no AI provisions.",
    level: "single",
    note: "Read from the scanned act on the Nitijela's site, 14 Dec 2026 (index, sections 104 and 105 and the certificate).",
    sources: [S("Nitijela of the Marshall Islands - P.L. 2025-26, Digital Transformation and Identity Verification Act 2025 (PDF)", "https://rmiparliament.org/cms/library/public-laws-by-years/60-2025.html?download=875:pl-2025-26-digital-transformation-and-identity-verification-act-2025")],
  });

  // ---- Micronesia
  addFacts("fm", {
    topic: "Strategy & readiness", date: "2024-03-04",
    text: "On 4 March 2024 the FSM Digital Transformation Committee, chaired by the Secretary of Transportation, Communications and Infrastructure, met UN agencies in Pohnpei to discuss a draft Digital Transformation Strategy prepared with the ITU and a digital readiness assessment. The UN said it hoped the government would speed up approval. The UN's account does not mention AI.",
    level: "single",
    note: "The UN release is datelined 5 March 2024 and says the meeting took place the day before. Whether the strategy has since been approved was not confirmed.",
    sources: [S("United Nations in Micronesia - United Nations and Federated States of Micronesia continue building common ground on digital transformation (12 Mar 2024)", "https://micronesia.un.org/en/263110-united-nations-and-federated-states-micronesia-continue-building-common-ground-digital")],
  });

  // ---- Tajikistan
  addNews("tj", {
    date: "2026-09-30",
    title: "Tajikistan says it is revising its national AI strategy",
    summary: "At a C5+1 conference on digital innovation in Astana, the first deputy head of the Agency for Innovation and Digital Technologies, Hakim Ismoilzoda, said the strategy is being revised to raise AI's target share of GDP from 5% to 8% and to cover 17 sectors. He again proposed a regional AI centre.",
    level: "single",
    note: "UzA cites The Astana Times; no revised text has been published.",
    sources: [S("UzA - Tajikistan proposes a regional AI development centre (30 Sep 2026)", "https://uza.uz/ar/posts/tadzhikistan-predlozhil-sozdat-regionalnyy-centr-razvitiya-ii_915725")],
  });
  addFacts("tj",
    {
      topic: "Strategy & readiness", date: "2026-09-30",
      text: "Tajikistan is revising its national AI strategy, the first deputy director of the Agency for Innovation and Digital Technologies, Hakim Ismoilzoda, said at a C5+1 conference in Astana on 30 September 2026. The revision would raise the target for AI's contribution to GDP from 5% to 8% and extend AI use to 17 sectors of the economy.",
      level: "single",
      note: "UzA cites The Astana Times; no revised text has been published.",
      sources: [S("UzA - Tajikistan proposes a regional AI development centre (30 Sep 2026)", "https://uza.uz/ar/posts/tadzhikistan-predlozhil-sozdat-regionalnyy-centr-razvitiya-ii_915725")],
    },
    {
      topic: "Strategy & readiness", date: "2026-08-19",
      text: "At the first meeting of the Council for the Development of the Digital Economy, chaired by President Emomali Rahmon on 19 August 2026, the Agency for Innovation and Digital Technologies was instructed to prepare proposals on the responsible use of AI in the national economy. AI falls under the Medium-Term Digital Economy Development Programme for 2026–2030.",
      level: "single",
      sources: [S("Trend - Tajikistan restructures its digital system, focusing on data and public services (20 Aug 2026)", "https://www.trend.az/casia/tajikistan/4216372.html")],
    },
    {
      topic: "Skills & education", date: "2025-10-25",
      text: "On 25 October 2025 the AI Council of Tajikistan, UNICEF and the company zypl.ai signed a letter of intent for Project Soro, which is to bring a Tajik-language model, SoroLLM, into the school platforms maktabmobile.tj and eDonish. The plan makes 'Introduction to Artificial Intelligence' a compulsory school subject nationwide by 2027 and aims to reach 4,000 schools and 2 million students; it runs to 2028.",
      level: "single",
      sources: [S("UNICEF Tajikistan - Tajikistan launches 'Project Soro' (27 Oct 2025)", "https://www.unicef.org/tajikistan/press-releases/tajikistan-launches-project-soro")],
    },
    {
      topic: "Institutions", date: "2024",
      text: "An AI Council under the Ministry of Industry and New Technologies, chaired by Azizjon Azimi, coordinates projects under the national AI strategy, such as the school programme Project Soro, and develops standards for them.",
      level: "corroborated",
      note: "Neither source gives the date the council was set up; the earlier one is from August 2024.",
      sources: [
        S("The Times of Central Asia - Tajikistan aims to employ AI to achieve 5% of GDP by 2040 (5 Aug 2024)", "https://timesca.com/tajikistan-aims-to-employ-ai-to-achieve-5-of-gdp-by-2040/"),
        S("UNICEF Tajikistan - Tajikistan launches 'Project Soro' (27 Oct 2025)", "https://www.unicef.org/tajikistan/press-releases/tajikistan-launches-project-soro"),
      ],
    },
  );

  // ---- Kuwait
  const kwHuawei = [S("CITRA - CITRA signs memorandum of understanding with Huawei to support Kuwait's digital transformation (13 Jul 2026)", "https://www.citra.gov.kw/sites/en/Pages/NewsDetails.aspx?NewsID=122")];
  addNews("kw", {
    date: "2026-07-13",
    title: "Telecoms regulator signs Huawei memorandum covering AI",
    summary: "CITRA and Huawei signed a memorandum on knowledge exchange, AI applications, cloud computing and 5G-Advanced. At the same event CITRA launched a white paper, 'Kuwait in the Era of 5G-Advanced and Artificial Intelligence'.",
    level: "single",
    sources: kwHuawei,
  });
  addFacts("kw",
    {
      topic: "Compute & infrastructure", date: "2026-07-13",
      text: "In July 2026 the telecoms regulator CITRA signed a memorandum of understanding with Huawei covering knowledge exchange, exploration of AI applications, cloud computing and 5G-Advanced, and launched a white paper, 'Kuwait in the Era of 5G-Advanced and Artificial Intelligence'. CITRA's announcement names no specific AI project.",
      level: "single",
      sources: kwHuawei,
    },
    {
      topic: "International", date: "2026-07-06",
      text: "Kuwait sent a delegation from the foreign ministry, the Central Agency for Information Technology and CITRA to the first Global Dialogue on AI Governance, held in Geneva from 6 to 10 July 2026.",
      level: "single",
      note: "CITRA's page carries a KUNA report of a statement by Kuwait's mission in Geneva.",
      sources: [S("CITRA - State of Kuwait participates in the first Global Dialogue on Artificial Intelligence Governance in Geneva (8 Jul 2026)", "https://www.citra.gov.kw/sites/en/Pages/NewsDetails.aspx?NewsID=121")],
    },
  );

  // ---- Bahrain
  const bhMps = [S("Gulf Daily News - Bill proposes harsh penalty for misuse of artificial intelligence (7 Oct 2026)", "https://www.gdnonline.com/Details/1408819/Bill-proposes-harsh-penalty-for-misuse-of-artificial-intelligence-")];
  addNews("bh", {
    date: "2026-10-07",
    title: "Five MPs propose jail and BD50,000 fines for AI deepfakes",
    summary: "A bill led by MP Hisham Al Asheeri would add an offence to the Information Technology Crimes Law for creating deepfake images, audio or video of another person, with up to five years in prison and a fine of BD50,000.",
    level: "single",
    note: "This is a separate proposal from the Shura Council members' deepfake amendment rejected in November 2026. No committee or plenary vote on it was found.",
    sources: bhMps,
  });
  addFacts("bh",
    {
      topic: "Regulation", date: "2026-10-07",
      text: "In October 2026 five members of the elected Council of Representatives, led by Hisham Al Asheeri with Mohsin Al Asbool, Jalila Al Sayed, Hanan Fardan and Bassema Mubarak, proposed adding an offence to the Information Technology Crimes Law for using AI to create deepfake images, audio or video of another person, with penalties of up to five years in prison and a BD50,000 fine.",
      level: "single",
      note: "Separate from the Shura Council members' proposal rejected in November 2026. No vote on the MPs' bill was found by 14 Dec 2026.",
      sources: bhMps,
    },
    {
      topic: "Regulation", date: "2026-06-19",
      text: "In June 2026 the chair of the Shura Council's legislative and legal affairs committee, Dalal Al Zayed, said Bahrain was planning a law to regulate AI that would draw on a European framework and an Arab model law. In October Shura member Ali Al Shehabi, one of the authors of the AI bill, said it had to be broad enough to keep pace with the technology. Neither report gives a timetable or a vote.",
      level: "single",
      note: "Both reports are from Gulf Daily News, so they count as one source.",
      sources: [
        S("Gulf Daily News - Law to regulate AI (19 Jun 2026)", "https://www.gdnonline.com/Details/1398122"),
        S("Gulf Daily News - AI legislation 'must keep pace with technological changes' (11 Oct 2026)", "https://www.gdnonline.com/Details/1409241"),
      ],
    },
  );

  // ---- Palestine
  addFacts("ps", {
    topic: "Strategy & readiness", date: "2023",
    text: "In 2021 the Council of Ministers formed a national AI team, led by the telecommunications ministry with members from ministries, universities and the private sector, to draw up and manage a National AI Strategy. According to the US Commerce Department the strategy was launched in 2023, with five action areas: AI for government, AI for development, capacity building, a legal framework and international activities.",
    level: "single",
    note: "No official text of the strategy or Cabinet decision adopting it was found online, so the date and status rest on the US government's account.",
    sources: [S("US International Trade Administration - West Bank: Palestinian National Strategy for Artificial Intelligence", "https://www.trade.gov/market-intelligence/west-bank-palestinian-national-strategy-artificial-intelligence")],
  });

  // ---- Singapore
  addNews("sg", {
    date: "2026-12-11",
    title: "Cyber agency pilots AI in security operations as incidents triple",
    summary: "Minister Josephine Teo said reported cyber incidents since September have averaged three times the monthly figure for January to August, with attackers using AI. The Cyber Security Agency is piloting AI in security operations through a sandbox across critical sectors, and MAS has brought major banks and insurers together on AI-enabled threats.",
    level: "single",
    sources: [S("MDDI - Opening address by Minister Josephine Teo at AiSP's The Cybersecurity Awards and Gala Dinner (11 Dec 2026)", "https://www.mddi.gov.sg/newsroom/opening-address-by-minister-josephine-teo-at-aisp-s-the-cybersecurity-awards-and-gala-dinner/")],
  });
})();
