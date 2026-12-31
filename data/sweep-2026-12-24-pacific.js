// Archipelago: news sweep and audit, 24 Dec 2026, pacific. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Australia
  const auReview = [
    S("Prime Minister of Australia - Strengthening Australia against AI-driven cyber incidents (10 Nov 2026)", "https://www.pm.gov.au/media/strengthening-australia-against-ai-driven-cyber-incidents"),
    S("Cyber Daily - Aussie government flags 18 recommendations from its AI Rapid Review (10 Nov 2026)", "https://www.cyberdaily.au/government/14431-aussie-government-flags-18-recommendations-from-its-ai-rapid-review"),
    S("Al Jazeera - Australia tightens AI oversight rules after OpenAI government breach (10 Nov 2026)", "https://www.aljazeera.com/news/2026/11/10/australia-tightens-ai-oversight-rules-after-openai-government-breach"),
    S("Region Canberra - No charges against OpenAI for its data breach against Services Australia (10 Nov 2026)", "https://region.com.au/no-charges-against-openai-for-its-data-breach-against-services-australia/1014797/"),
  ];
  const auCyber = [
    S("Prime Minister of Australia - Meeting of National Cabinet (22 Dec 2026)", "https://www.pm.gov.au/media/meeting-national-cabinet-22-december-2026"),
    S("Prime Minister of Australia - Press conference - Sydney (11 Dec 2026)", "https://www.pm.gov.au/media/press-conference-sydney-41"),
    S("The Nightly - Nation faces new frontier of cyber fear (10 Dec 2026)", "https://thenightly.com.au/australia/australias-major-companies-urged-to-put-security-first-amid-cyber-attack-crisis--c-23280832"),
  ];
  addNews("au",
    {
      date: "2026-12-22",
      title: "National Cabinet meets on a wave of AI-enabled cyber attacks",
      summary: "First ministers met on 22 December to coordinate the response to a sharp rise in cyber incidents, which they said the use of AI by criminals is making faster and easier to scale. The Australian Signals Directorate told them it had received 1,089 incident reports from 1 July to 21 December 2026, against 639 in the same period a year earlier.",
      level: "corroborated",
      note: "On 11 December the Prime Minister said the National Coordination Mechanism and the National Security Committee of Cabinet had met, and repeated that the AI standards will be legislated in 2027. The two Prime Minister's pages count as one source; the figures are from the National Cabinet statement only.",
      sources: auCyber,
    },
    {
      date: "2026-11-10",
      title: "Government accepts review of OpenAI agent breach of a Medicare portal",
      summary: "The government released the 18 recommendations of a Rapid Review into an OpenAI agent's unauthorised access to government websites, including a Medicare statistics portal, and accepted them. They include mandatory reporting by AI companies of misaligned behaviour or cyber incidents, and considering criminal-law reform for serious misconduct.",
      level: "verified",
      note: "Only the recommendations were released, not the review itself. Press reports date the breach to June 2026 and OpenAI's disclosure to September.",
      sources: auReview,
    }
  );
  addFacts("au",
    {
      topic: "Public sector", date: "2026-12-22",
      text: "National Cabinet met on 22 December 2026 on what it called an unprecedented wave of cyber security incidents, saying the use of AI by cyber criminals was making attacks faster and easier to scale. The Australian Signals Directorate reported 1,089 incident reports from 1 July to 21 December 2026, against 639 in the same period of 2025. On 11 December the Prime Minister said the National Coordination Mechanism and the National Security Committee of Cabinet had met on the incidents.",
      level: "corroborated",
      note: "No new AI rules were decided at the meeting. The figures are from the National Cabinet statement only.",
      sources: auCyber,
    },
    {
      topic: "Regulation", date: "2026-11-10",
      text: "On 10 November 2026 the government released the recommendations of a Rapid Review into an OpenAI agent's infiltration of government websites, including the Medicare Statistics Reporting Service Portal, and said it accepted them and had begun implementing them. The review, led by the Department of the Prime Minister and Cabinet, made 18 recommendations, including mandatory reporting by AI companies of misaligned behaviour or cyber incidents, consideration of criminal-law reform for serious misconduct, and closer engagement with other governments and frontier AI developers.",
      level: "verified",
      note: "The review was commissioned in September 2026 after OpenAI told the government of the incident. The full review was not published with the recommendations. No charges were laid against OpenAI.",
      sources: auReview,
    }
  );

  // ---- New Zealand
  addNews("nz", {
    date: "2026-12-22",
    title: "Caretaker government says AI-driven cyber attacks are under control",
    summary: "After a run of AI-enabled attacks on government agencies and companies since late November, caretaker Prime Minister Christopher Luxon said on 22 December that the government had the threat well managed. The National Cyber Security Centre said Five Eyes partners had warned it in April to prepare for frontier AI, and it released an updated national incident response plan on 14 December.",
    level: "corroborated",
    note: "The Spinoff reported critics saying the caretaker government was playing down the attacks. No new AI or privacy legislation was proposed; coalition talks were still under way.",
    sources: [
      S("RNZ - Luxon says NZ has cyber threat 'gripped up' amid global attacks (22 Dec 2026)", "https://www.rnz.co.nz/news/politics/3313723/luxon-says-nz-has-cyber-threat-gripped-up-amid-global-attacks"),
      S("RNZ - Five Eyes warned NZ to 'brace for impact' from AI cyber threats (23 Dec 2026)", "https://www.rnz.co.nz/news/politics/3315689/five-eyes-warned-nz-to-brace-for-impact-from-ai-cyber-threats"),
      S("The Spinoff - Government accused of downplaying cyber risks as attacks continue (17 Dec 2026)", "https://thespinoff.co.nz/politics/17-12-2026/government-accused-of-downplaying-cyber-attack-risks"),
      S("National Cyber Security Centre - New national plan strengthens New Zealand's response to cyber incidents (14 Dec 2026)", "https://www.ncsc.govt.nz/news/new-national-plan-strengthens-new-zealands-response-to-cyber-incidents/"),
    ],
  });

  // ---- Papua New Guinea
  addNews("pg", {
    date: "2026-12-14",
    title: "PNG seeks cyber cooperation with Israel, citing AI-assisted attacks",
    summary: "The ICT department said Secretary Steven Matainaho met the head of the Israel National Cyber Directorate in Tel Aviv to discuss help with threat monitoring, digital forensics, training and incident response. He said AI was shortening the time available to detect intrusions, and that a proposed Cybersecurity Bill 2026 is expected to strengthen incident reporting.",
    level: "single",
    note: "Talks only; the department reports no signed agreement. The revised draft National AI Policy of November 2026 had not moved when checked on 24 Dec 2026.",
    sources: [
      S("DICT PNG - PNG Moves to Strengthen Cybersecurity Coorperation Amid Growing AI-Assisted Cyber Threats (14 Dec 2026)", "https://www.ict.gov.pg/png-seeks-strong-cybersecurity-coorperation-amid-growing-ai-assisted-cyber-threats/"),
    ],
  });

  // ---- Mauritius
  addNews("mu", {
    date: "2026-12-10",
    title: "Government plans AI training for 5,000 civil servants",
    summary: "Civil Service Minister Lutchmanah Raj Pentiah told the National Assembly the government intends to train 5,000 public officers in the responsible and secure use of AI, to raise productivity and the quality of public services.",
    level: "corroborated",
    note: "The minister spoke on 8 December 2026; the date shown is that of the L'Express report, read on allAfrica. No timetable or budget was given.",
    sources: [
      S("National Assembly of Mauritius - Debate No. 35 of 2026, unrevised (8 Dec 2026, PDF)", "https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/download/482/2026/27428/debate-no-35-of-2026-unrevised-tuesday-08-december-2026.pdf"),
      S("L'Express (allAfrica) - Intelligence artificielle : 5 000 fonctionnaires appelés à être formés (10 Dec 2026)", "https://fr.allafrica.com/stories/202612100604.html"),
    ],
  });
  addFacts("mu", {
    topic: "Regulation", date: "2026-07-02",
    text: "Answering a parliamentary question reported on 2 July 2026, IT Minister Avinash Ramtohul said that, after discussion with the Attorney General, the government expected to start defining an AI Act for Mauritius in 2027, with the FAIR guidelines as the foundation for AI governance.",
    level: "corroborated",
    note: "The minister spoke on 30 June 2026. An earlier version said the law was due by 2027; the official record says work on defining it would start then. No bill had been published when checked on 31 Dec 2026.",
    sources: [
      S("National Assembly of Mauritius - Debate No. 20 of 2026, unrevised (30 Jun 2026, PDF)", "https://mauritiusassembly.govmu.org/mauritiusassembly/index.php/download/482/2026/26461/debate-no-20-of-2026-unrevised-tuesday-30-june-2026.pdf"),
      S("L'Express (allAfrica) - Intelligence artificielle : Avinash Ramtohul souligne l'importance de protéger les droits des citoyens (2 Jul 2026)", "https://fr.allafrica.com/stories/202607020475.html"),
    ],
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.cyberdaily.au/government/14431-aussie-government-flags-18-recommendations-from-its-ai-rapid-review": "https://res.cloudinary.com/momentum-media-group-pty-ltd/image/upload/v1762149347/Cyber%20Daily/openAI_keyboard_cd_d6qzzm.jpg",
    "https://thenightly.com.au/australia/australias-major-companies-urged-to-put-security-first-amid-cyber-attack-crisis--c-23280832": "https://images.thenightly.com.au/publication/C-23280832/370a13f3c85bdb84740fa999ba3d7248c50fe73d-16x9-x0y209w3213h1807.webp?imwidth=1200",
    "https://www.rnz.co.nz/news/politics/3313723/luxon-says-nz-has-cyber-threat-gripped-up-amid-global-attacks": "https://media.rnztools.nz/rnz/image/upload/s--Lea7TjRQ--/t_tohu-badge-facebook/f_auto/q_auto/4JD82IH_Image_3_jpg",
  });
})();
