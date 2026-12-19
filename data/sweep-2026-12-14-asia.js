// Archipelago: news sweep and audit, 14 Dec 2026, asia. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Japan: working group's draft report on the AI Act goes to the expert panel
  const jpPanel = [
    S("Cabinet Office - 人工知能戦略専門調査会（第９回）(7 Dec 2026)", "https://www8.cao.go.jp/cstp/ai/ai_expert_panel/9kai/9kai.html"),
    S("Cabinet Office - 制度の在り方検討ワーキンググループとりまとめ（案）の概要 (7 Dec 2026)", "https://www8.cao.go.jp/cstp/ai/ai_expert_panel/9kai/shiryo2_1.pdf"),
    S("Cabinet Office - 信頼できるＡＩで社会全体を駆動するＡＸの具体像（案）の概要 (7 Dec 2026)", "https://www8.cao.go.jp/cstp/ai/ai_expert_panel/9kai/shiryo1_1.pdf"),
  ];
  addNews("jp", {
    date: "2026-12-07", title: "Expert panel takes up AI Act revision report and a 2030 AI vision",
    summary: "The government's AI strategy expert panel received its working group's draft report, which proposes legal duties, state orders and penalties for providers of high-performance AI. It also discussed a draft vision for an AI-driven society by 2030.",
    level: "single", sources: jpPanel,
    note: "All three sources are Cabinet Office documents. Both papers are drafts; no bill had been submitted to the Diet when checked on 14 Dec 2026.",
  });
  addFacts("jp", {
    topic: "Regulation", date: "2026-12-07",
    text: "On 7 December 2026 the AI strategy expert panel received the draft report of its working group on the legal framework, set up in October 2026. The draft proposes a new legal regime: providers of high-performance AI services that meet set criteria would have a duty to prevent serious harms (cyberattacks, chemical, biological, radiological, nuclear and explosive misuse, and serious accidents from unexpected AI behaviour) and to report them to the state; the state could issue recommendations and orders, with penalties for breaching orders, and the AI Safety Institute would carry out technical investigations. The same meeting discussed a draft vision for 2030 that sets a benchmark of raising labour productivity by at least about 6% over five years and lists amending the AI Act among its measures.",
    level: "single", sources: jpPanel,
    note: "All three sources are Cabinet Office documents. The draft report does not give penalty amounts or a date for a bill. No bill had been submitted to the Diet when checked on 14 Dec 2026.",
  });

  // ---- India: draft consultation paper on an AI regulatory framework; amended IT Rules (Feb 2026)
  const inDraft = [
    S("ThePrint - Draft paper on AI regulation: Govt body may gather intel, firms can't blame AI's probabilistic nature (11 Dec 2026)", "https://theprint.in/india/governance/draft-paper-on-ai-regulation-govt-body-may-gather-intel-firms-cant-blame-ais-probabilistic-nature/3124298/"),
  ];
  addNews("in", {
    date: "2026-12-11", title: "IT ministry drafts consultation paper on an AI regulatory framework",
    summary: "ThePrint reported on a 26-page draft from the IT ministry that sets out 15 principles for a possible AI law and 34 questions for consultation. It would give the IndiaAI Safety Institute a monitoring role. The paper had not yet been published.",
    level: "single", sources: inDraft,
    note: "Based on a draft seen by ThePrint, not a published document. The ministry's secretary said it was being reworked and would be released within days.",
  });
  const inItRules = [
    S("Business Today - Govt tightens rules on AI-generated content, mandates labels and faster takedowns (10 Feb 2026)", "https://www.businesstoday.in/technology/story/govt-tightens-rules-on-ai-generated-content-mandates-labels-and-faster-takedowns-515505-2026-02-10"),
    S("Outlook Business - MeitY notifies IT Rules to curb deepfakes and AI-generated content (10 Feb 2026)", "https://www.outlookbusiness.com/news/meity-notifies-it-rules-to-curb-deepfakes-and-ai-generated-content"),
  ];
  addNews("in", {
    date: "2026-02-10", title: "Amended IT Rules require labels on AI-generated content",
    summary: "The IT ministry notified amendments to the 2021 intermediary rules that define synthetically generated information, require platforms to label it prominently and cut the deadline for acting on lawful takedown orders from 36 hours to three. They took effect on 20 February 2026.",
    level: "corroborated", sources: inItRules,
  });
  addFacts("in",
    {
      topic: "Regulation", date: "2026-12-11",
      text: "In December 2026 ThePrint reported on a draft consultation paper from the Ministry of Electronics and IT, 'Regulatory Framework for Artificial Intelligence in India', which sets out 15 principles for a possible AI law and 34 questions for stakeholders. The draft says it does not presume that a new horizontal AI law is needed. It proposes housing the IndiaAI Safety Institute within or attached to the ministry to monitor AI risks, documentation and possible independent testing for systems above risk or capability thresholds, graded obligations, and a rule that the probabilistic nature of AI outputs should not by itself establish liability. The ministry's secretary, S. Krishnan, said the paper was being reworked and would be released within days.",
      level: "single", sources: inDraft,
      note: "Based on a draft seen by ThePrint. The paper had not been published when checked on 14 Dec 2026, and its contents may change.",
    },
    {
      topic: "Regulation", date: "2026-02-10",
      text: "On 10 February 2026 the Ministry of Electronics and IT notified the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026, in force from 20 February 2026. They define synthetically generated information, require intermediaries to label such content prominently, and cut the time to act on certain lawful takedown orders from 36 hours to three.",
      level: "corroborated", sources: inItRules,
      note: "Business Today adds that platforms must embed provenance metadata and ask users to declare AI-generated content. The Gazette text itself was not read.",
    },
  );

  // ---- Pakistan: Prime Minister's AI pledges at Indus AI Week
  const pkPledge = [
    S("Dawn via Asia News Network - Pakistan to invest US$1bil in artificial intelligence by 2030, announces PM Shehbaz (11 Feb 2026)", "https://asianews.network/pakistan-to-invest-us1bil-in-artificial-intelligence-by-2030-announces-pm-shehbaz/"),
    S("The Express Tribune - PM launches ambitious AI roadmap (10 Feb 2026)", "https://tribune.com.pk/story/2591737/pm-launches-ambitious-ai-roadmap"),
  ];
  addNews("pk", {
    date: "2026-02-09", title: "Prime Minister pledges US$1 billion for AI by 2030",
    summary: "Opening Indus AI Week in Islamabad, Shehbaz Sharif also promised 1,000 funded AI PhD scholarships, AI lessons in federally run schools and AI training for one million non-IT professionals.",
    level: "corroborated", sources: pkPledge,
    note: "Pledges in a speech; neither report gives a budget line or timetable.",
  });
  addFacts("pk", {
    topic: "Strategy & readiness", date: "2026-02-09",
    text: "Opening Indus AI Week in Islamabad on 9 February 2026, Prime Minister Shehbaz Sharif said the government would invest US$1 billion in AI by 2030, fund 1,000 PhD scholarships in AI by 2030, introduce AI lessons in federally run schools and in Azad Jammu and Kashmir and Gilgit-Baltistan, and train one million non-IT professionals in AI skills.",
    level: "corroborated", sources: pkPledge,
    note: "Pledges in a speech; neither report gives a budget line or timetable. Dawn's report adds that the National AI Policy's rollout had stalled.",
  });

  // ---- Malaysia: consultation on the AI Governance Bill and the September timetable
  addFacts("my", {
    topic: "Regulation", date: "2026-09-10",
    text: "The proposed AI Governance Bill went to public consultation in July 2026 through the government's Unified Public Consultation portal, with comments due by 31 July; the proposals included central coordination, sector regulators in the lead, risk-based obligations, incident reporting and sandboxes. On 10 September 2026 Digital Minister Gobind Singh Deo said the draft was complete and was being submitted to the Cabinet, and that he hoped to table it that quarter or in the first quarter of 2027.",
    level: "single",
    sources: [
      S("The Star (Bernama) - AI Governance Bill expected to be tabled in Parliament by Q1 2027 at the latest, says Gobind (10 Sep 2026)", "https://www.thestar.com.my/news/nation/2026/09/10/ai-governance-bill-expected-to-be-tabled-in-parliament-by-q1-2027-at-the-latest-says-gobind"),
      S("The Edge Malaysia - Commentary on the proposed AI Governance Bill and its public consultation (23 Jul 2026)", "https://theedgemalaysia.com/node/811756"),
    ],
    note: "The consultation deadline and the summary of the proposals are from a commentary in The Edge; the September statement is from Bernama. Each part rests on one source. The consultation paper itself was not read.",
  });

  // ---- Indonesia: why the AI presidential regulations were delayed
  addFacts("id", {
    topic: "Regulation", date: "2026-06-11",
    text: "On 11 June 2026 Communication and Digital Affairs Minister Meutya Hafid said the AI presidential regulations were finished in principle and would be issued in 2026. She said the draft had been reopened after some US companies asked to discuss it again, and had since gone back to the State Secretariat. In August 2026 the ministry said the roadmap regulation names ten priority sectors and eight government programmes, including free nutritious meals.",
    level: "corroborated",
    sources: [
      S("InvestorTrust - Perpres AI ditargetkan terbit tahun ini, Menkomdigi ungkap alasan pembahasan molor (11 Jun 2026)", "https://investortrust.id/national/106082/perpres-ai-ditargetkan-terbit-tahun-ini-menkomdigi-ungkap-alasan-pembahasan-molor"),
      S("detikInet - Tak mau AI lepas kendali, pemerintah pastikan Perpres AI terbit tahun ini (12 Jun 2026)", "https://inet.detik.com/law-and-policy/d-8529010/tak-mau-ai-lepas-kendali-pemerintah-pastikan-perpres-ai-terbit-tahun-ini"),
      S("Katadata - Bocoran aturan AI yang segera terbit: label, MBG, tiga tingkat risiko (7 Aug 2026)", "https://katadata.co.id/digital/teknologi/6a7568af9df16/bocoran-perpres-ai-yang-segera-terbit-label-mbg-tiga-tingkat-risiko"),
    ],
    note: "The request from US companies is reported by InvestorTrust only; the priority sectors and programmes by Katadata only. No report of either regulation being signed was found when checked on 14 Dec 2026.",
  });

  // Preview pictures: only an image seen in the source page itself.
})();
