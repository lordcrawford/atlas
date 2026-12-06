// Archipelago: agreements found in the 30 November to 6 December 2026 sweep and the agreements audit, each source read. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  A.places.ca = { name: "Canada", flag: "🇨🇦", geo: [-75.7, 45.42], isoN: "124" };

  const azUs = [
    S("Euronews - Trump and Aliyev sign strategic charter as US ends 34-year restrictions on Azerbaijan (1 Dec 2026)", "https://www.euronews.com/2026/12/01/trump-and-aliyev-sign-strategic-charter-as-us-ends-34-year-restrictions-on-azerbaijan"),
    S("Interfax - Azerbaijan and US sign memoranda on a strategic material hub and AI cooperation (1 Dec 2026)", "https://interfax.com/newsroom/top-stories/120108/"),
    S("The Jerusalem Post - US pact with Azerbaijan aided by friendship with Israel, sources say (1 Dec 2026)", "https://www.jpost.com/international/article-916774"),
  ];
  const aeGr = [
    S("Office of the UAE President - UAE President receives Greek Prime Minister (5 May 2026)", "https://www.mohamedbinzayed.ae/en/latest-news-listing/2026/05/UAE-President-receives-Greek-Prime-Minister"),
    S("Gulf Today - UAE President receives Greek Prime Minister, discusses comprehensive strategic partnership (6 May 2026)", "https://www.gulftoday.ae/news/2026/05/06/uae-president-receives-greek-prime-minister-discusses-comprehensive-strategic-partnership-and-regional-developments"),
  ];
  const saCa = [
    S("Innovation, Science and Economic Development Canada - Canada and Saudi Arabia signed memorandum of understanding to advance AI and digital innovation (15 Jul 2026)", "https://ised-isde.canada.ca/site/ised/en/canada-and-saudi-arabia-signed-memorandum-understanding-advance-ai-and-digital-innovation"),
  ];
  const aciti = [
    S("Prime Minister of Australia - Third Australia–India Annual Summit joint statement (9 Jul 2026)", "https://www.pm.gov.au/media/australia-india-joint-statement"),
    S("Analytics India Magazine - India joins Australia, Canada to advance AI infra, workforce skilling (10 Jul 2026)", "https://analyticsindiamag.com/ai-news/india-joins-australia-canada-to-advance-ai-infra-workforce-skilling"),
    S("Proactive Investors - Australia, Canada and India unite to accelerate AI and emerging technology cooperation (13 Jul 2026)", "https://www.proactiveinvestors.com.au/companies/news/1095304/australia-canada-and-india-unite-to-accelerate-ai-and-emerging-technology-cooperation-1095304.html"),
  ];
  const parisStatement = [
    S("Élysée - Statement on Inclusive and Sustainable Artificial Intelligence for People and the Planet (11 Feb 2025)", "https://www.elysee.fr/en/emmanuel-macron/2025/02/11/statement-on-inclusive-and-sustainable-artificial-intelligence-for-people-and-the-planet"),
    S("Down To Earth - AI Action Summit: India, China, over 50 other countries sign declaration on inclusive and sustainable AI (12 Feb 2025)", "https://www.downtoearth.org.in/science-technology/ai-action-summit-india-china-over-50-other-countries-sign-declaration-on-inclusive-sustainable-ai"),
  ];
  const hiroshima = [
    S("Ministry of Internal Affairs and Communications (Japan) - Hiroshima AI Process Friends Group: participating countries and region (as of Aug 2026)", "https://www.soumu.go.jp/hiroshimaaiprocess/en/supporters.html"),
    S("Ministry of Internal Affairs and Communications (Japan) - Results of the Meeting of the OECD Council at Ministerial Level (8 May 2024)", "https://www.soumu.go.jp/main_sosiki/joho_tsusin/eng/pressrelease/2024/5/8_1.html"),
    S("Ministry of Internal Affairs and Communications (Japan) - Outcome of the Second In-Person Meeting of the Hiroshima AI Process Friends Group (16 Mar 2026)", "https://www.soumu.go.jp/main_sosiki/joho_tsusin/eng/pressrelease/2026/3/16_2.html"),
  ];

  A.collaborations.push(
    {
      id: "az-us", kind: "bilateral", date: "2026-12-01",
      title: "Azerbaijan–US memorandum on AI cooperation",
      short: "AI memorandum and strategic charter",
      a: "az", b: "us",
      text: "During President Ilham Aliyev's visit to Washington on 1 December 2026, he and President Trump signed a Comprehensive Strategic Partnership Charter covering energy, critical minerals, cybersecurity, transit and AI. The two governments also signed a separate memorandum on AI cooperation, which Euronews and The Jerusalem Post describe as covering 'super intelligence'.",
      level: "verified",
      sources: azUs,
      note: "The memorandum's text was not published. Interfax, citing the Azerbaijani channel AnewZ, reports that Foreign Minister Jeyhun Bayramov and US Energy Secretary Chris Wright signed it; no other source names the signatories.",
    },
    {
      id: "ae-gr", kind: "bilateral", date: "2026-05-05",
      title: "UAE–Greece memorandum on AI and technology",
      short: "AI and technology memorandum",
      a: "ae", b: "gr",
      text: "On 5 May 2026 in Abu Dhabi, during Prime Minister Kyriakos Mitsotakis's visit, the UAE's Minister of Industry and Advanced Technology, Sultan Al Jaber, and Greece's Foreign Minister, George Gerapetritis, exchanged a memorandum of understanding between the two governments on cooperation in artificial intelligence and technology. President Mohamed bin Zayed and Mitsotakis witnessed the exchange.",
      level: "single",
      sources: aeGr,
      note: "Gulf Today carries the same Emirates News Agency text as the UAE President's office, so the two count as one source.",
    },
    {
      id: "sa-ca", kind: "bilateral", date: "2026-07-09",
      title: "Canada–Saudi Arabia memorandum on AI",
      short: "AI memorandum",
      a: "sa", b: "ca",
      text: "On 9 July 2026, during Prime Minister Mark Carney's visit to Saudi Arabia, Canada and Saudi Arabia signed a memorandum of understanding to work together on AI development, deployment, commercialisation, investment and skills.",
      level: "single",
      sources: saCa,
      note: "The Canadian release does not name the signatories.",
    },
    {
      id: "aciti", kind: "group", date: "2026-07",
      title: "Australia–Canada–India Technology and Innovation (ACITI) Partnership memorandum",
      short: "ACITI Partnership",
      hub: "au", members: ["in", "ca"],
      text: "Australia, Canada and India signed a memorandum of understanding for the Australia–Canada–India Technology and Innovation Partnership, which their prime ministers first agreed in November 2025. The Australian and Indian prime ministers welcomed the signing in their joint statement of 9 July 2026. It covers AI adoption in the economy and in government services, AI skills, links between AI start-ups and investors, and AI policy, regulation and risk management, along with semiconductors, data centres and high-performance computing.",
      level: "corroborated",
      sources: aciti,
      note: "The two news reports appear to rest on the same Australian government release, so the badge counts them once. Australia's industry department page on the memorandum did not respond when checked. No funding was announced.",
    },
    {
      id: "paris-ai-statement", kind: "group", date: "2025-02-11",
      title: "Paris AI Action Summit statement on inclusive and sustainable AI",
      short: "Paris AI Action Summit statement",
      hub: "fr", members: ["am", "au", "at", "be", "br", "bg", "kh", "cl", "co", "ci", "hr", "cy", "cz", "dk", "dj", "eg", "ee", "fi", "de", "gr", "hu", "is", "in", "id", "ie", "it", "jp", "kz", "ke", "lv", "li", "lt", "lu", "mt", "mx", "md", "mc", "ma", "nl", "nz", "ng", "no", "pe", "pl", "pt", "ro", "rw", "sn", "rs", "sg", "sk", "si", "es", "se", "ch", "th", "ua", "uy", "zw"],
      text: "Signed at the AI Action Summit in Paris, which ended on 11 February 2025. Signatories commit to making AI open, inclusive, safe and trustworthy, narrowing digital divides, helping developing countries build AI capacity, making AI sustainable, and strengthening international cooperation on AI governance. The Élysée's list names 63 countries, the European Union and the African Union Commission. The United States and the United Kingdom did not sign.",
      level: "corroborated",
      sources: parisStatement,
      note: "The members shown are those on the Élysée's list. Same-day reports gave lower counts, so some countries may have endorsed it after the summit.",
    },
    {
      id: "hiroshima-friends", kind: "group", date: "2024-05-02",
      title: "Hiroshima AI Process Friends Group",
      short: "Hiroshima AI Process Friends Group",
      hub: "jp", members: ["ar", "au", "at", "be", "bn", "bg", "kh", "cl", "co", "cr", "hr", "cy", "cz", "dk", "eg", "ee", "fi", "de", "gr", "hu", "is", "in", "id", "ie", "it", "kz", "ke", "kg", "la", "lv", "lt", "lu", "my", "mt", "mx", "md", "ma", "nl", "nz", "ng", "no", "pg", "pe", "ph", "pl", "pt", "ro", "rw", "sn", "rs", "sg", "sk", "si", "es", "se", "ch", "th", "tr", "ae", "ua", "uz", "vn"],
      text: "A voluntary group of countries supporting the G7's Hiroshima AI Process. Japan's prime minister, Fumio Kishida, announced it with 49 countries and regions at the OECD ministerial meeting in Paris on 2–3 May 2024. Japan's communications ministry lists 69 countries and the EU as of August 2026. At its second in-person meeting, in Tokyo on 15–16 March 2026, the group adopted an Action Plan 2026.",
      level: "single",
      sources: hiroshima,
      note: "All three pages are from Japan's communications ministry, so they count as one source. The members shown are the ministry's list of August 2026.",
    },
  );
})();
