// Archipelago: news and status sweep for 21–29 November 2026 (asiapac-b). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Australia: Joint Select Committee on AI final report
  const auJsc = [
    S("IF Magazine - AI committee recommends strengthening of copyright protections as industry awaits further detail (24 Nov 2026)", "https://if.com.au/ai-committee-recommends-strengthening-of-copyright-protections-as-industry-awaits-further-detail/"),
    S("HRD Australia - AI monitoring and job security flagged in landmark parliamentary report (25 Nov 2026)", "https://www.hcamag.com/au/specialisation/employment-law/ai-monitoring-and-job-security-flagged-in-landmark-parliamentary-report/598695"),
  ];
  addNews("au", {
    date: "2026-11-24", title: "Parliament's AI committee tables its report with 46 recommendations",
    summary: "The Joint Select Committee on Artificial Intelligence tabled its report, Artificial Intelligence – the Australian way. It calls for a mechanism so creators are paid when AI companies train models in Australia, and for legal frameworks that hold people or companies accountable when AI agents act for them.",
    level: "corroborated",
    sources: auJsc,
    note: "The report pages on aph.gov.au refused automated requests, so the report was not read directly. The government had not responded when checked on 29 Nov 2026.",
  });
  addFacts("au", {
    topic: "Regulation", date: "2026-11-24",
    text: "On 24 November 2026 the Joint Select Committee on Artificial Intelligence tabled its report Artificial Intelligence – the Australian way, with 46 recommendations. They include a mechanism to make it easier for rightsholders to be paid when AI companies train large language models in Australia, transparency duties on training data, early consultation with workers on AI adoption, a review of AI monitoring and automated decision-making at work, and legal frameworks that keep humans or companies accountable for AI agents acting on their behalf.",
    level: "corroborated",
    sources: auJsc,
    note: "Read from press reports; aph.gov.au refused automated requests. Government response not yet given as of 29 Nov 2026.",
  });

  // ---- Tajikistan: UN International Day of Safe, Secure and Trustworthy AI (gap in the record)
  const tjDay = [
    S("United Nations - General Assembly marks International Day against Nuclear Tests, adopts texts establishing observances for 'Greening the Planet', safe AI (GA/12775, 31 Aug 2026)", "https://press.un.org/en/2026/ga12775.doc.htm"),
    S("Kazinform - UN approves Tajikistan's landmark initiative to secure AI future (1 Sep 2026)", "https://qazinform.com/news/un-approves-tajikistans-landmark-initiative-to-secure-ai-future-794faa"),
  ];
  addNews("tj", {
    date: "2026-08-31", title: "UN adopts Tajikistan's resolution on an international AI day",
    summary: "The General Assembly adopted a Tajikistan-led resolution (A/80/L.106) designating 31 August as the International Day of Safe, Secure and Trustworthy Artificial Intelligence, from 2027. The vote was 144 to 2, with 3 abstentions.",
    level: "corroborated",
    sources: tjDay,
  });
  addFacts("tj", {
    topic: "International", date: "2026-08-31",
    text: "On 31 August 2026 the UN General Assembly adopted resolution A/80/L.106, introduced by Tajikistan, designating 31 August as the International Day of Safe, Secure and Trustworthy Artificial Intelligence, to be observed every year from 2027. It passed by 144 votes to 2 (Israel and the United States), with Argentina, Canada and Samoa abstaining. The date recalls the 1955 Dartmouth proposal that introduced the term artificial intelligence.",
    level: "corroborated",
    sources: tjDay,
    note: "The Dartmouth link is from Kazinform; the vote is from the UN press release.",
  });

  // ---- India: CERT-In AI Security Auditing Guidelines (gap in the record)
  const inCert = [
    S("CERT-In - Artificial Intelligence (AI) Security Auditing Guidelines, version 1.0 (PDF, 4 Nov 2026)", "https://www.cert-in.org.in/PDF/AI_Security_Auditing_Guidelines.pdf"),
  ];
  addNews("in", {
    date: "2026-11-04", title: "CERT-In issues AI security auditing guidelines",
    summary: "The national cyber agency published a risk-based framework for auditing AI systems, with four risk tiers that set how deep and how independent audits must be. AI incidents that meet CERT-In's reporting criteria are to be reported within 6 hours.",
    level: "single",
    sources: inCert,
  });
  addFacts("in", {
    topic: "Regulation", date: "2026-11-04",
    text: "On 4 November 2026 CERT-In published version 1.0 of its AI Security Auditing Guidelines, drafted by a sub-group of its working group on Indian standards for cybersecurity auditing. They cover AI systems developed, procured, deployed or operated in India, or that process Indian data or serve Indian users. Systems are sorted into four risk tiers: low-tier systems need only self-assessment, while moderate-tier and higher systems need independent audits by CERT-In empanelled auditors, at least annually for the moderate tier. AI incidents that meet CERT-In's reporting criteria must be reported within 6 hours. The guidelines have nine audit domains, extra requirements for generative, agentic and multi-agent AI, and are aligned with MeitY's India AI Governance Guidelines.",
    level: "single",
    sources: inCert,
    note: "The guidelines do not say under which legal power they apply; academic research systems that are not deployed are outside their mandatory scope.",
  });

  // Preview pictures: none confirmed from og:image tags in this sweep.
  Object.assign(A.images, {});
})();
