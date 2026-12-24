// Archipelago: news sweep and audit, 24 Dec 2026, asia. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Japan: public comment on the working group's draft report on the AI Act
  const jpComment = [
    S("Cabinet Office - 人工知能戦略専門調査会 制度の在り方検討ワーキンググループとりまとめ（案）に関する御意見の募集について (18 Dec 2026)", "https://www8.cao.go.jp/cstp/stmain/20261218ai.html"),
    S("Cabinet Office - 制度の在り方検討ワーキンググループ とりまとめ（案） (27 Nov 2026)", "https://www8.cao.go.jp/cstp/stmain/20261218ai/seido_wg_2612_draft.pdf"),
  ];
  addNews("jp", {
    date: "2026-12-18", title: "Public comment opens on draft report to revise the AI Act",
    summary: "The Cabinet Office is taking comments from 18 December 2026 to 17 January 2027 on the working group's draft report, which proposes legal duties, state orders and penalties for providers of high-performance AI. The comments will feed the group's final report.",
    level: "single", sources: jpComment,
    note: "Both sources are Cabinet Office documents. The notice gives no date for a bill.",
  });
  addFacts("jp", {
    topic: "Regulation", date: "2026-12-18",
    text: "On 18 December 2026 the Cabinet Office opened a public comment period, running to 17 January 2027, on the draft report of the working group on the legal framework for AI, dated 27 November 2026. The notice says the comments will be used in the working group's deliberations towards its final report. It cites the second AI Basic Plan's commitment to keep the AI Act and related rules under active review.",
    level: "single", sources: jpComment,
    note: "Both sources are Cabinet Office documents. The report is still a draft and the notice gives no date for a bill.",
  });

  // ---- Indonesia: founding member of WAICO; first Council plenary in Shanghai
  const idWaico = [
    S("VIVA - Bertemu Menteri Wang Yi, Wamen Nezar Patria tegaskan Indonesia siap ambil peran soal masa depan AI di WAICO (20 Dec 2026)", "https://www.viva.co.id/berita/nasional/1951807-bertemu-menteri-wang-yi-wamen-nezar-patria-tegaskan-indonesia-siap-ambil-peran-soal-masa-depan-ai-di-waico"),
    S("Ministry of Foreign Affairs of China - Wang Yi attends the plenary session of the Council of the World Artificial Intelligence Cooperation Organization (19 Dec 2026)", "https://www.mfa.gov.cn/mfa_eng/wjbzhd/202612/t20261221_12083408.html"),
    S("Ministry of Foreign Affairs of China - Wang Yi se reúne con ministro coordinador de Asuntos Económicos de Indonesia Airlangga Hartarto (18 Jul 2026)", "https://www.mfa.gov.cn/esp/gjhdq/yz/2716/2718/202607/t20260720_11986006.html"),
  ];
  addNews("id", {
    date: "2026-12-19", title: "Indonesia backs China-led WAICO at its first Council plenary",
    summary: "Deputy Minister Nezar Patria met Foreign Minister Wang Yi at the first plenary of the World AI Cooperation Organization's Council in Shanghai and said Indonesia supports it as a human-centred, open-source platform. Indonesia signed the founding agreement on 16 July 2026.",
    level: "corroborated", sources: idWaico,
    note: "VIVA cites the digital ministry. The ratification by Presidential Regulation No. 113 of 2026 is reported by VIVA only; the regulation itself was not read.",
  });
  addFacts("id", {
    topic: "International", date: "2026-12-19",
    text: "Indonesia is a founding member of the World Artificial Intelligence Cooperation Organization (WAICO), the China-based intergovernmental body. It signed the founding agreement on 16 July 2026 and, according to the digital ministry as quoted by VIVA, ratified it by Presidential Regulation No. 113 of 2026. On 19 December 2026 Deputy Minister of Communication and Digital Affairs Nezar Patria attended the first plenary session of WAICO's Council in Shanghai, which adopted rules of procedure, secretariat and financial regulations and appointed a first Secretary-General.",
    level: "corroborated", sources: idWaico,
    note: "China's foreign ministry called Indonesia a founding member on 18 July 2026. The signing date and the ratifying regulation are from VIVA, citing the ministry; the regulation itself was not read. No report that the two AI presidential regulations (roadmap and ethics) had been signed was found when checked on 24 Dec 2026.",
  });

  // ---- Vietnam: national AI workforce programme and follow-up orders
  const vnWorkforce = [
    S("Government Office of Vietnam - Thông báo số 615/TB-VPCP: Kết luận của Phó Thủ tướng Lê Tiến Châu tại cuộc họp triển khai chương trình đào tạo nhân lực trí tuệ nhân tạo (8 Dec 2026)", "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/615_tb-vpcp_08122026_1-signed.signed.pdf"),
    S("Đại biểu Nhân dân - Đến năm 2030 có ít nhất 1.500 chuyên gia đủ năng lực làm chủ công nghệ lõi về AI (21 Dec 2026)", "https://daibieunhandan.vn/den-nam-2030-co-it-nhat-1-500-chuyen-gia-du-nang-luc-lam-chu-cong-nghe-loi-ve-ai-10448629.html"),
  ];
  addNews("vn", {
    date: "2026-12-08", title: "Deputy PM sets deadlines for the national AI workforce programme",
    summary: "A Government Office notice records Deputy Prime Minister Lê Tiến Châu's orders after a 3 December meeting: the education ministry is to finish a state, university and business cooperation model in December 2026, AI curriculum standards by March 2027 and a national AI competency framework by June 2027.",
    level: "corroborated", sources: vnWorkforce,
  });
  addFacts("vn", {
    topic: "Skills & education", date: "2026-08-11",
    text: "Decision No. 1528/QĐ-TTg of 11 August 2026 approved a national programme to develop the AI workforce to 2030, with a vision to 2035. By 2030 it aims to train or retrain at least 50,000 people with university-level qualifications who can apply AI in key sectors, and at least 10,000 highly qualified specialists, including at least 1,500 experts able to master core AI technology. Decision No. 2146/QĐ-TTg of 8 November 2026 names 10 institutions to become advanced AI training centres in 2026-2030. Government Office Notice No. 615/TB-VPCP of 8 December 2026 tells the education ministry to complete a cooperation model between the state, training institutions and businesses in December 2026, curriculum standards and open learning materials by March 2027 and a national competency framework by June 2027.",
    level: "corroborated", sources: vnWorkforce,
    note: "The deadlines and both decision numbers are in the Government Office notice. The targets are from Đại biểu Nhân dân, the National Assembly's newspaper; the text of Decision 1528 itself was not read.",
  });

  // ---- Singapore: minister on US chip licences; AI governance mapping with China
  addNews("sg", {
    date: "2026-12-21", title: "Minister says Singapore is seeking clarity on US AI chip licences",
    summary: "In a CNA interview published by her ministry, Josephine Teo said Singapore is engaging US authorities on how the new licence process for advanced chips will work for non-US companies, and is reviewing its own safeguards so that firms do not use Singapore to breach other countries' laws. She said AWS and Sea had since confirmed data-centre projects of 100 MW and 40 MW.",
    level: "single",
    sources: [S("MDDI - Transcript of Minister Josephine Teo's interview with CNA (21 Dec 2026)", "https://www.mddi.gov.sg/newsroom/transcript-of-minister-josephine-teo-s-interview-with-cna/")],
    note: "The date is the ministry's publication date for the transcript.",
  });
  addNews("sg", {
    date: "2026-11-22", title: "Singapore and China map their AI testing frameworks",
    summary: "At the third Singapore-China Digital Policy Dialogue, the two sides said IMDA and the China Academy of Information and Communications Technology had completed a joint mapping of Singapore's AI Verify testing framework against a CAICT standard on AI system risk management. IMDA and China's cyberspace regulator agreed to explore further cooperation on AI governance and safety.",
    level: "single",
    sources: [S("MDDI - Singapore and China advance digital cooperation at 3rd Singapore-China Digital Policy Dialogue (22 Nov 2026)", "https://www.mddi.gov.sg/newsroom/singapore-and-china-advance-digital-cooperation-at-3rd-singapore-china-digital-policy-dialogue/")],
    note: "The release says the mapping was announced when Prime Minister Lawrence Wong met Premier Li Qiang on 21 November 2026. No new agreement was signed.",
  });

  // ---- Maldives: AI regulation bill announced, not yet seen in parliament
  const mvBill = [
    S("Atoll Times - Govt to introduce bill on AI regulation (20 Apr 2026)", "https://atolltimes.mv/post/news/15637"),
    S("Corporate Maldives - Gov't to introduce AI regulation bill alongside digital reform package (20 Apr 2026)", "https://corporatemaldives.com/?p=77376"),
    S("GovInsider - South Asia's smallest states taught the biggest lessons in AI this year (Dec 2026)", "https://govinsider.asia/intl-en/article/2026-was-south-asias-ai-year-its-smallest-states-taught-the-biggest-lessons"),
  ];
  addNews("mv", {
    date: "2026-04-20", title: "President says an AI regulation bill will go to parliament",
    summary: "President Mohamed Muizzu told a press conference that a bill setting a legal framework for AI would be submitted to the People's Majlis, alongside bills on digital transformation, digital identity and cybersecurity.",
    level: "corroborated", sources: mvBill,
    note: "A December 2026 GovInsider column by a former Maldivian minister of state says the AI bill was not on the Majlis's public list of bills as of 6 December. The Majlis site could not be read to confirm this.",
  });
  addFacts("mv", {
    topic: "Regulation", date: "2026-04-20",
    text: "On 20 April 2026 President Mohamed Muizzu said a bill to set a legal framework for regulating AI would be submitted to the People's Majlis in the near future, alongside the Digital Transformation, Digital Identity and Cyber Security bills of the 'Maldives 2.0' programme. He said AI use must be governed by defined principles within the legal system.",
    level: "corroborated", sources: mvBill,
    note: "A December 2026 GovInsider column by Mohamed Shareef, a former minister of state, says the AI bill did not appear on the Majlis's public list of bills as of 6 December 2026. The Majlis site could not be read to confirm this.",
  });

  // ---- Cambodia: national workshop on the draft AI strategy (older gap)
  addFacts("kh", {
    topic: "Strategy & readiness", date: "2025-07-02",
    text: "On 2 July 2025 the Ministry of Post and Telecommunications closed a two-day national workshop on its draft National Artificial Intelligence Strategy, where more than 300 participants in 15 groups reviewed the draft under three themes: AI for economic development, social development and digital government. At the same event the ministry launched Cambodia's AI Readiness Assessment Report.",
    level: "single",
    sources: [S("Ministry of Post and Telecommunications (Cambodia) - Secretary of State Keo Sothie presided over the closing ceremony of the national workshop on the draft National Artificial Intelligence Strategy (2 Jul 2025)", "https://mptc.gov.kh/en/2025/07/secretary-of-state-keo-sothie-presided-over-the-closing-ceremony-of-the-national-workshop-on-the-draft-national-artificial-intelligence-strategy-and-the-official-launch-of-the/")],
    note: "No report that the strategy has been adopted was found when checked on 24 Dec 2026.",
  });

  // Preview pictures: only an og:image seen in the source page itself, keyed by that source URL. No logos.
  Object.assign(A.images, {
    "https://www.viva.co.id/berita/nasional/1951807-bertemu-menteri-wang-yi-wamen-nezar-patria-tegaskan-indonesia-siap-ambil-peran-soal-masa-depan-ai-di-waico": "https://thumb.viva.co.id/media/frontend/thumbs3/2026/12/20/6b27b6b3b75cf-wamenkomdigi-nezar-patria-berbincang-dengan-menteri-luar-negeri-republik-rakyat-tiongkok-wang-yi_gemini_1265_711.jpg",
  });
})();
