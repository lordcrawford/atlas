// Archipelago: news sweep (30 Nov to 6 Dec 2026) and audit for asia. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Vietnam: implementing decree and high-risk list under the AI Law
  const vnHighRisk = [
    S("Viet Nam News - Government releases list of 'high-risk' AI systems (6 Jul 2026)", "https://vietnamnews.vn/politics-laws/1784800/government-releases-list-of-high-risk-ai-systems.html"),
    S("Ministry of Science and Technology - Promulgating the List of high-risk artificial intelligence systems (14 Jul 2026)", "https://english.mst.gov.vn/promulgating-the-list-of-high-risk-artificial-intelligence-systems-197260713224338043.htm"),
  ];
  addNews("vn", {
    date: "2026-06-30", title: "Government lists 46 high-risk AI systems",
    summary: "A Prime Minister's decision under the AI Law names 46 high-risk AI systems in six sectors, most of them in transport. It took effect on 15 August 2026.",
    level: "corroborated",
    sources: vnHighRisk,
  });
  addFacts("vn",
    {
      topic: "Regulation", date: "2026-06-30",
      text: "Decision No. 33/2026/QĐ-TTg, signed for the Prime Minister by Deputy Prime Minister Hồ Quốc Dũng on 30 June 2026 and in force from 15 August 2026, lists 46 high-risk AI systems under the AI Law: 31 in transport, 7 in ethnic and religious affairs, 3 in education, 2 in health care, 2 in banking and 1 in litigation.",
      level: "corroborated",
      sources: vnHighRisk,
      note: "Viet Nam News calls it 'Decree 33'; the ministry calls it Decision No. 33. The sector counts and the signer are from Viet Nam News.",
    },
    {
      topic: "Regulation", date: "2026-05",
      text: "Government Decree No. 142/2026/NĐ-CP sets out detailed rules for the AI Law. It sorts AI systems into three risk levels, with high-risk systems listed by the Prime Minister; providers must classify a system before putting it into use. The Ministry of Science and Technology runs a one-stop electronic portal on AI and a national database of AI systems.",
      level: "single",
      sources: [S("VietnamPlus (VNA) - Quy định chi tiết một số điều và biện pháp thi hành Luật Trí tuệ nhân tạo (9 May 2026)", "https://www.vietnamplus.vn/quy-dinh-chi-tiet-mot-so-dieu-va-bien-phap-thi-hanh-luat-tri-tue-nhan-tao-post1109436.html")],
      note: "Dated by the report; the article does not give the decree's signing date. Law-firm reports date it 30 April 2026, in force 1 May 2026; these were not used as sources.",
    },
  );

  // ---- Thailand: draft AI Act published
  const thAiAct = [
    S("Thansettakij - รัฐบาลดัน พ.ร.บ. AI ฉบับแรกประเทศไทย คลอดกฎเหล็กคุมทุกเม็ด พ่วงการพัฒนา (17 Jul 2026)", "https://www.thansettakij.com/economy/664191"),
    S("Thai PBS Policy Watch - เปิดร่างกฎหมาย AI ฉบับแรก มุ่งคุมใช้งานมีความเสี่ยงสูง (1 Aug 2026)", "https://policywatch.thaipbs.or.th/article/government-364"),
  ];
  addNews("th", {
    date: "2026-07-17", title: "Draft Act on Artificial Intelligence put to public hearing",
    summary: "The digital economy ministry and ETDA published a draft AI Act that would regulate high-risk AI, ban some uses and require labels on AI-generated content. The government aimed to send it into the legislative process by September 2026.",
    level: "corroborated",
    sources: thAiAct,
    note: "No Cabinet approval of the draft had been found when checked on 6 Dec 2026.",
  });
  addFacts("th", {
    topic: "Regulation", date: "2026-07-17",
    text: "In July 2026 the Ministry of Digital Economy and Society and ETDA published a draft Act on Artificial Intelligence for public hearing, Thailand's first proposed central AI law. It takes a risk-based approach: some uses are banned (such as large-scale unfair discrimination or covert manipulation), high-risk uses are set by a national committee and overseen by sector regulators, and AI-generated content must be labelled. Foreign providers without a Thai office would need a local coordinator, and the draft adds sandboxes, civil liability and administrative penalties. After the hearing it is to go to the Council of State, the Cabinet and the House; the government aimed to start the legislative process by September 2026.",
    level: "corroborated",
    sources: thAiAct,
    note: "No Cabinet approval or tabling in the House was found when checked on 6 Dec 2026. The exact hearing dates were not given in the sources read. The public hearing, the next steps and the September 2026 target are from Thai PBS only. No Cabinet approval was found when checked again on 14 Dec 2026.",
  });

  // ---- Malaysia: AI Governance Bill complete
  const myBill = [
    S("Bernama - Artificial Intelligence Governance Bill To Be Tabled In Parliament Early Next Year - Gobind Singh (29 Oct 2026)", "https://bernama.com/en/news.php?id=2627235"),
    S("The Edge Malaysia - Gobind: Artificial Intelligence Governance Bill to be tabled in Parliament early next year (29 Oct 2026)", "https://theedgemalaysia.com/node/823773"),
  ];
  addNews("my", {
    date: "2026-10-29", title: "AI Governance Bill drafted, to be tabled in early 2027",
    summary: "Digital Minister Gobind Singh Deo said the bill was complete and would go to the Cabinet soon, for tabling in the Dewan Rakyat by early 2027. It would require those who develop, provide or use AI to identify, assess and manage risks.",
    level: "single",
    sources: myBill,
    note: "The Edge carries the same report as Bernama, so the two count as one source.",
  });
  addFacts("my", {
    topic: "Regulation", date: "2026-10-29",
    text: "On 29 October 2026 Digital Minister Gobind Singh Deo said drafting of the AI Governance Bill was complete, that it would go to the Cabinet soon and be tabled in the Dewan Rakyat by early 2027. The bill would require those who develop, provide or use AI systems to identify, assess and manage risks, and would cover accountability and incident reporting. Until it passes, harms such as deepfakes and fraud are handled under existing laws, including the Online Safety Act 2025.",
    level: "single",
    sources: myBill,
    note: "The Edge carries the same report as Bernama. The bill had not been tabled when checked on 6 Dec 2026.",
  });

  // ---- Pakistan: stalled policy rollout; draft data governance policy
  addNews("pk", {
    date: "2026-06-26", title: "Draft data governance policy sets rules for government AI",
    summary: "The IT ministry's draft National Data Governance Policy takes a risk-based approach to AI and would let citizens ask for human review of significant automated decisions. It needs Cabinet approval after consultation.",
    level: "single",
    sources: [S("Arab News - Pakistan proposes first national framework governing AI, government data, citizens' digital rights (30 Jun 2026)", "https://www.arabnews.pk/node/2649083")],
  });
  addFacts("pk",
    {
      topic: "Regulation", date: "2026-06-26",
      text: "On 26 June 2026 the Ministry of Information Technology and Telecommunication released a draft National Data Governance Policy for public consultation. It applies risk-based oversight to AI, with stricter scrutiny of systems that could significantly affect citizens' legal rights, and would let citizens ask for human review of significant automated decisions. It needs federal Cabinet approval before taking effect.",
      level: "single",
      sources: [S("Arab News - Pakistan proposes first national framework governing AI, government data, citizens' digital rights (30 Jun 2026)", "https://www.arabnews.pk/node/2649083")],
      note: "Whether the Cabinet has approved it was not checked.",
    },
    {
      topic: "Strategy & readiness", date: "2026-02-07",
      text: "Dawn reported in February 2026 that implementation of the National AI Policy had stalled more than six months after approval: no province had formally responded to the federal request for input, and the government was delaying the AI Council to change its membership, which officials called too bureaucratic.",
      level: "corroborated",
      sources: [
        S("Dawn - Implementation of AI policy falters months after approval (7 Feb 2026)", "https://www.dawn.com/news/1971560"),
        S("The Express Tribune - Foreign experts to join AI council (7 Feb 2026)", "https://tribune.com.pk/story/2591173/foreign-experts-to-join-ai-council"),
      ],
      note: "The Express Tribune, citing unnamed sources, says the council had not been notified and that local and international AI experts were to be added. No report of the council being notified was found when checked on 14 Dec 2026.",
    },
  );

  // ---- Sri Lanka: university AI framework; planned National AI Institute
  addFacts("lk",
    {
      topic: "Institutions", date: "2026-07-20",
      text: "At a forum alongside the 2026 World AI Conference in Shanghai, Deputy Minister of Digital Economy Eranga Weeraratne said developing countries must help write global AI rules. News 1st reported that the government plans to set up a National AI Institute for AI research, ethics and policymaking.",
      level: "single",
      sources: [S("News 1st - Global AI Rules Must Include Developing Nations, Says Sri Lanka (20 Jul 2026)", "https://english.newsfirst.lk/2026/07/20/global-ai-rules-must-include-developing-nations-says-sri-lanka")],
      note: "A plan only; no date for the institute was given.",
    },
    {
      topic: "Skills & education", date: "2026-05-08",
      text: "On 8 May 2026 Prime Minister Harini Amarasuriya launched an AI Policy Framework for State Universities, led by the University Grants Commission with the US Embassy, setting principles for the ethical and inclusive use of AI in the state university system.",
      level: "single",
      sources: [S("Ada Derana - Sri Lanka must shape AI future through ethics, policy and inclusive governance - PM (9 May 2026)", "https://www.adaderana.lk/news.php?nid=122298")],
    },
  );
})();
