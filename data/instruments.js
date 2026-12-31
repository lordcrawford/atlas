// Archipelago: policy instruments, read out of the records for the Search page and the Ask brief.
// An instrument is a record of something a government issued, passed, proposed or joined: a key document, an
// agreement, or a fact about a law, bill, guidance or strategy. Each gets three codes:
//   approach  "guidance" | "amend" (amending existing law) | "statute" (new law) | "international" | "strategy"
//   binding   "yes" | "ifpassed" (a bill or draft law) | "no"
//   status    a short label: In force, Passed, Proposed, Rejected or stalled, Published, Draft, Announced, Signed, Adopted
// Key documents are coded from their kind and agreements from their type. Facts are coded by the wording rules
// below, then corrected by hand in OVERRIDES (null = not an instrument). The codes are editorial readings, like the
// country codes in models.js; the record and its sources are always shown beside them.
// The file runs in the browser (window.ATLAS.instruments) and in Node (tools/build-search.js).
(function (root) {
  const slug = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
  const APPROACHES = [
    ["guidance", "Guidance first", "Guidelines, frameworks, principles or codes of practice. No new law."],
    ["amend", "Amending existing law", "AI rules added to a law already on the books."],
    ["statute", "New statute", "A law, decree or bill of its own on AI."],
    ["international", "Joining an international instrument", "A treaty, EU law, declaration or agreement between governments."],
    ["strategy", "Strategy or programme", "A national strategy, policy, plan or funded programme."],
  ];
  const BINDING = { yes: "Binding", ifpassed: "Binding if passed", no: "Non-binding" };

  // ---- key documents and agreements
  function codeDoc(d) {
    const k = d.kind || "";
    if (/^EU AI Act/.test(d.t)) return ["international", "yes", "In force"];
    if (k === "Treaty") return ["international", "yes", "Signed"];
    if (k === "Law") return [/amend/i.test(d.t) ? "amend" : "statute", "yes", "In force"];
    if (k === "Bill") return ["statute", "ifpassed", "Proposed"];
    if (k === "Rules") return ["statute", "yes", "In force"]; // binding rules made by a court body or regulator
    if (k === "Consultation") return ["guidance", "no", "Draft"];
    if (k === "Guidance") return ["guidance", "no", "Published"];
    if (/^Draft (strategy|policy)$/.test(k)) return ["strategy", "no", "Draft"];
    if (/^(Strategy|Policy|Plan|Programme)$/.test(k)) return ["strategy", "no", "Published"];
    return null;
  }
  const codeCollab = (c) => ["international", c.id === "coe" ? "yes" : "no", "Signed"];

  // ---- facts, by wording
  const first = (t) => (String(t).match(/^.*?(?<!\b(?:No|Nos|Art|Dr|Mr|Ms|St|Jr))[.!?](?=\s+[A-Z(']|$)/) || [String(t)])[0];
  const INTENT = /\b(said (it|the government|they|he|she) (would|was|is|will)|plans? to|planned to|committed to|is preparing|was preparing|preparing (a|an|its|legislation)|is drafting|was drafting|were drafting|being drafted|started work|intends? to|will (draft|introduce|prepare|table)|would need to|called for|proposed (creating|setting))\b/i;
  const NONE = /\b(has|have|had) no\b|\bno (dedicated|specific|standalone|binding|single) |\bdoes not have\b|\bwithout (a|an) /i;
  const LAWWORD = /\b(act|law|laws|bill|bills|decree|decree-law|ordinance|proclamation|statute|legislation|regulation|regulations|resolution|code)\b/i;
  const GUIDE = /\b(guidance|guidelines?|guide|framework|principles|code of (practice|conduct|ethics)|charter|playbook|toolkit|standards?|circular|directive|recommendations?|rules for)\b/i;
  const STRAT = /\b(strategy|strategies|roadmap|action plan|white paper|blueprint|masterplan|(national|ai|digital|artificial intelligence)[\w\s-]{0,30}\b(policy|plan|programme|program|mission|agenda))\b/i;
  const ISSUED = /\b(published|adopted|approved|launched|released|issued|presented|unveiled|endorsed|validated|consultation|draft|drafting|developed|drew up|set out|announced)\b/i;
  const INTL = /\b(signed|ratified|joined|acceded to|endorsed)\b.{0,80}\b(convention|treaty|declaration|recommendation|pledge|compact|charter)\b/i;
  // Mentions of someone else's law are not this country's instrument.
  const scrub = (t) => t.replace(/\b(EU|European Union('s)?) (AI|Artificial Intelligence) Act\b/gi, " ").replace(/\b(the )?AI Act('s)?\b(?= (applies|authorit|market|obligation|implementation|sandbox))/gi, " ")
    .replace(/\b(data[- ]protection|privacy|cybercrime|cybersecurity|computer crime|personal data|copyright|electoral|criminal|penal)( and [a-z]+)? (act|law|code|proclamation|bill)\b/gi, (m) => (/amend/i.test(t) ? m : " "));
  function codeFact(f) {
    const full = String(f.text || ""), s = scrub(first(full));
    if (NONE.test(first(full))) return null;
    const at = (re) => { const m = re.exec(s); return m ? m.index : -1; };
    const pos = { amend: /\bamend(s|ed|ing|ments?)?\b/i.test(s) && LAWWORD.test(first(full)) ? at(/\bamend/i) : -1, statute: at(LAWWORD), guidance: at(GUIDE), strategy: ISSUED.test(s) ? at(STRAT) : -1, international: at(INTL) };
    const hit = Object.entries(pos).filter(([, i]) => i >= 0).sort((a, b) => a[1] - b[1]);
    if (!hit.length) return null;
    let approach = pos.amend >= 0 ? "amend" : pos.international >= 0 ? "international" : hit[0][0];
    const law = approach === "statute" || approach === "amend";
    const voluntary = /\b(non-binding|voluntary|not legally binding|advisory)\b/i.test(full);
    let status, binding;
    if (INTENT.test(s)) { status = "Announced"; binding = "no"; }
    else if (law) {
      if (/\b(rejected|vetoed|withdrawn|lapsed|shelved|struck down|returned it|partial objection)\b/i.test(full)) { status = "Rejected or stalled"; binding = "ifpassed"; }
      else if (/\b(took effect|takes effect|in force|entered into force|enters into force|came into force|promulgated|signed into law|enacted|gazetted|was published|published on|published in the|passed (it|the (act|law))|adopted the (act|law)|approved the (act|law)|has applied since)\b/i.test(full) && !/\b(bill|draft)\b/i.test(s)) { status = "In force"; binding = "yes"; }
      else { status = "Proposed"; binding = "ifpassed"; }
    } else if (approach === "international") { status = "Signed"; binding = /\b(convention|treaty)\b/i.test(s) && /\bratified\b/i.test(s) ? "yes" : "no"; }
    else { status = /\b(draft|consultation|public comment|proposed)\b/i.test(s) ? "Draft" : "Published"; binding = "no"; }
    if (voluntary) binding = "no";
    return [approach, binding, status];
  }

  // ---- corrections made by hand after reading the coded facts (record id -> codes, or null to leave it out)
  // Codes are three letters: approach (G guidance, A amend, S statute, I international, P strategy), binding (y, i = if passed, n),
  // status (F in force, X passed, P proposed, R rejected or stalled, U published, D draft, N announced, S signed, O adopted). "x" = not an instrument.
  const AP = { G: "guidance", A: "amend", S: "statute", I: "international", P: "strategy" }, BI = { y: "yes", i: "ifpassed", n: "no" };
  const ST = { F: "In force", X: "Passed", P: "Proposed", R: "Rejected or stalled", U: "Published", D: "Draft", N: "Announced", S: "Signed", O: "Adopted" };
  const decode = (c) => (c === "x" ? null : [AP[c[0]], BI[c[1]], ST[c[2]]]);
  const OVERRIDES = {
    // 31 December 2026 audit: the new facts, read one by one
    "fact:ke:2026-12-21:in-december-2026-the-central-bank-of-kenya-issued-a-directiv": "GyF",
    "fact:is:2026-09:the-government-s-legislative-programme-for-the-2026-2027-ses": "SnN",
    "fact:ie:2026-12:the-central-bank-of-ireland-s-innovation-sandbox-programme-2": "x",
    "fact:cy:2026-03-13:in-march-2026-the-house-of-representatives-passed-a-bill-by-": "AyX",
    "fact:nz:2026-05-27:the-ministry-for-regulation-published-guidance-in-may-2026-t": "GnU",
    "fact:nz:2025-11-03:the-privacy-commissioner-s-biometric-processing-privacy-code": "GyF",
    "fact:bj:2026-12-14:on-14-december-2026-in-cotonou-digital-minister-mahuna-akplo": "PnU",
    "fact:cr:2025-03-24:in-early-2025-the-science-ministry-micitt-opposed-the-ai-bil": "x",
    "fact:se:2026-12-30:from-1-january-2027-the-post-and-telecom-authority-pts-which": "x",
    "fact:lv:2026-12-17:on-17-december-2026-the-saeima-voted-to-continue-work-on-ame": "AiP",
    "fact:lv:2025-09-11:on-11-september-2025-the-saeima-adopted-a-law-on-digital-ope": "SyX",
    "fact:mn:2026-07-03:a-law-of-3-july-2026-added-rules-on-ai-to-mongolia-s-law-on-": "AyX",
    "fact:om:2025-05-17:in-may-2025-the-ministry-of-transport-communications-and-inf": "GnU",
    "fact:sv:2025:resolution-0001-2025-of-the-national-ai-agency-ania-sets-rul": "SyF",
    "fact:be:2026-12-22:on-22-december-2026-the-council-of-ministers-approved-a-prel": "SiP",
    "fact:hu:2025-11-04:government-resolution-1405-2025-of-4-november-2025-ordered-a": "PyF",
    "fact:sk:2026-12-21:on-21-december-2026-the-president-signed-an-amendment-to-the": "AyX",
    "fact:rs:2026-10-06:in-mid-august-2026-marija-gnjatovi-state-secretary-at-the-mi": "SnN",
    "fact:me:2026-11-04:in-its-2026-report-the-european-commission-said-montenegro-s": "x",
    "fact:kg:2026-02-05:chapter-11-of-the-digital-code-on-personal-data-has-applied-": "x",
    "fact:ly:2026-06-01:libya-s-ai-strategy-for-2026-2030-plans-a-national-ai-author": "PnU",
    "fact:fj:2025-04:fiji-s-national-digital-strategy-2025-2030-plans-a-national-": "PnU",
    "fact:mr:2025-12:the-digital-ministry-s-national-digital-transformation-agend": "PnU",
    "fact:mv:2026-12-23:on-23-december-2026-president-muizzu-ratified-the-data-prote": "x",
    "fact:ga:2026-12-15:on-15-december-2026-the-council-of-ministers-adopted-a-bill-": "x",
    "fact:dj:2025-06-30:on-30-june-2025-the-national-assembly-adopted-djibouti-s-fir": "x",
    "fact:sz:2026-06-11:at-the-international-labour-organization-s-conference-in-gen": "x",
    "fact:mk:2026-11-04:in-its-2026-report-the-european-commission-said-north-macedo": "x",
    "fact:mk:2026-05-08:on-8-may-2026-justice-minister-igor-filkov-signed-the-counci": "InS",
    "fact:ad:2025-03-05:presenting-the-digital-transformation-strategy-2030-to-parli": "x",
    "fact:tj:2026-12-28:decree-no-1270-signed-by-president-emomali-rahmon-on-28-dece": "PnU",
    "fact:tm:2026-01-30:a-state-programme-for-the-development-of-the-digital-economy": "PnO",
    "fact:sb:2025-09:the-government-s-digital-data-people-technology-and-cyber-st": "PnU",
    "fact:gd:2026:a-presentation-of-grenada-s-digital-transformation-agenda-pu": "x",
    "fact:bi:2026-04-22:burundi-s-national-ai-strategy-sets-out-work-on-governance-e": "PnU",
    "fact:gq:2026-06-23:decree-61-2026-of-23-june-2026-named-scar-ondo-ngomo-former-": "x",
    "fact:xk:2026-11-04:in-its-2026-report-the-european-commission-said-kosovo-shoul": "x",
    "fact:ng:2026-03-10:on-10-march-2026-the-central-bank-of-nigeria-issued-baseline": "GyF",
    "fact:br:2026-09-15:law-15-504-of-15-september-2026-created-redata-a-special-tax": "SyF",
    "fact:br:2026-03-02:on-2-march-2026-the-superior-electoral-court-set-ai-rules-fo": "SyF",
    "fact:ma:2026-09-09:morocco-s-draft-framework-law-on-digital-matters-known-as-di": "SnD",
    "fact:uz:2026-07-06:a-presidential-decree-of-6-july-2026-approved-a-roadmap-for-": "PyF",
    "fact:uz:2025-10-22:presidential-decree-up-189-of-22-october-2025-sets-ai-target": "PyF",
    "fact:sa:2026-12-27:on-27-december-2026-sdaia-with-the-digital-government-author": "GnU",
    "fact:sa:2026-08:in-early-august-2026-the-cabinet-approved-the-statute-of-the": "x",
    "fact:gh:2026-10:in-october-2026-the-governor-of-the-bank-of-ghana-johnson-pa": "GnN",
    "fact:eg:2026-11-18:on-18-november-2026-the-cabinet-approved-a-draft-prime-minis": "x",
    "fact:np:2026-07-02:on-2-july-2026-the-supreme-court-s-full-court-endorsed-the-j": "GyF",
    "fact:au:2026-12-10:since-10-december-2026-organisations-and-commonwealth-agenci": "AyF",
    "fact:et:2026-09-28:in-september-2026-the-council-of-ministers-sent-a-draft-nati": "x",
    "fact:co:2024-12-16:agreement-pcsja24-12243-of-the-superior-council-of-the-judic": "GyF",
    "fact:bf:2026-10-23:on-23-october-2026-yaya-traor-the-digital-ministry-s-permane": "x",
    "fact:zm:2026-07-17:in-july-2026-kusobile-kamwambi-head-of-the-presidential-deli": "PnN",
    "fact:td:2026-12-28:on-28-december-2026-digital-minister-haliki-choua-mahamat-op": "PnD",
    "fact:td:2026-11:the-2027-finance-bill-adopted-by-chad-s-council-of-ministers": "SyX",
    "fact:ar:2026-12-22:on-22-december-2026-the-chamber-of-deputies-passed-the-super": "SyX",
    "fact:za:2026-12-01:on-1-december-2026-the-financial-sector-conduct-authority-th": "GnD",
    "fact:it:2026-12-29:on-29-december-2026-the-senate-gave-final-approval-to-the-20": "SyX",
    "fact:it:2025-10-10:article-26-of-law-132-2025-added-article-612-quater-to-the-p": "AyF",
    "fact:ec:2026-02:in-february-2026-the-data-protection-superintendency-issued-": "GyF",
    "fact:zw:2026-12-02:speaking-at-zimbabwe-ai-and-innovation-week-in-harare-on-2-d": "GnU",
    "fact:no:2026-12-07:the-government-is-preparing-a-new-national-ai-strategy-to-fo": "PnN",
    "fact:is:2026-04-10:iceland-s-first-general-industrial-strategy-approved-by-the-": "PnO",
    "fact:kh:2026-12-25:on-25-december-2026-the-cabinet-approved-the-national-strate": "PnO",
    "fact:bn:2026-06:in-early-june-2026-the-digital-brunei-council-launched-digit": "PnU",
    "fact:al:2026-11-04:the-european-commission-s-2026-report-says-albania-s-draft-n": "PnD",
    "fact:sm:2026-02-04:law-no-17-of-4-february-2026-on-regulatory-sandboxes-approve": "SyF",
    "fact:gm:2024:the-published-national-digital-economy-master-plan-says-the-": "PnU",
    // 24 December 2026 audit: the new facts, read one by one
    "fact:ae:2026-12-10:a-federal-decree-law-announced-on-10-december-2026-amended-t": "AyF",
    "fact:mu:2026-07-02:answering-a-parliamentary-question-reported-on-2-july-2026-i": "SnN",
    "fact:se:2026-12-10:on-10-december-2026-the-government-extended-to-1-september-2": "x",
    "fact:am:2026-08-28:on-28-august-2026-the-national-assembly-adopted-in-second-an": "x",
    "fact:om:2026-12-16:royal-decree-no-123-2026-issued-by-sultan-haitham-bin-tarik-": "IyS",
    "fact:hr:2026-12-17:on-17-december-2026-the-government-adopted-the-national-plan": "PnO",
    "fact:rs:2026-06-30:on-30-june-2026-the-secretary-general-of-the-independent-jou": "x",
    "fact:mv:2026-04-20:on-20-april-2026-president-mohamed-muizzu-said-a-bill-to-set": "SnN",
    "fact:na:2026-09-23:at-the-launch-of-the-national-ai-institute-on-23-september-2": "PnD",
    "fact:ga:2026-12-18:on-18-december-2026-in-libreville-digital-economy-minister-m": "SnN",
    "fact:ga:2026-05-22:the-council-of-ministers-of-22-may-2026-adopted-a-decree-cre": "x",
    "fact:by:2025-09-19:a-working-group-on-a-draft-law-on-artificial-intelligence-in": "SnN",
    "fact:ua:2026-12-03:according-to-the-ministry-of-digital-transformation-the-coun": "x",
    "fact:uz:2026-12-10:presidential-resolution-pp-419-of-10-december-2026-extends-t": "GyF",
    "fact:pl:2026-07-14:in-july-2026-the-council-of-ministers-adopted-a-resolution-g": "x",
    "fact:jp:2026-12-18:on-18-december-2026-the-cabinet-office-opened-a-public-comme": "SnN",
    "fact:vn:2026-08-11:decision-no-1528-q-ttg-of-11-august-2026-approved-a-national": "PnO",
    "fact:cm:2026-07-16:on-16-july-2026-in-shanghai-posts-and-telecommunications-min": "x",
    "fact:ne:2026-11-27:on-27-november-2026-in-ouagadougou-the-ministers-for-digital": "InD",
    "fact:ml:2026-11-27:on-27-november-2026-in-ouagadougou-the-ministers-for-digital": "InD",
    "fact:bf:2026-11-27:on-27-november-2026-in-ouagadougou-the-ministers-for-digital": "InD",
    "fact:kz:2026-05-12:on-12-may-2026-president-tokayev-signed-a-decree-on-bringing": "GyF",
    "fact:kz:2025-12-25:a-presidential-decree-in-force-from-25-december-2025-moved-f": "x",
    "fact:ng:2025-11-10:on-10-november-2025-the-senate-and-house-committees-held-a-o": "x",
    "fact:cl:2026-12-14:on-14-december-2026-the-science-ministry-presented-its-subst": "x",
    "fact:rw:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    "fact:bi:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    "fact:ss:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    "fact:ug:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    "fact:tz:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    "fact:ke:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    "fact:so:2026-10-31:at-the-21st-sectoral-council-on-education-science-and-techno": "x",
    // 14 December 2026 audit: the new facts, read one by one
    "fact:ae:2026-12-08:on-8-december-2026-the-uae-issued-a-federal-decree-law-on-th": "SyF",
    "fact:at:2026-07-30:on-30-july-2026-the-greens-criticised-the-government-for-hav": "x",
    "fact:gr:2026-12-02:in-early-december-2026-parliament-s-plenary-passed-the-labou": "SyX",
    "fact:om:2026-04-30:royal-decree-no-50-2026-issued-by-sultan-haitham-bin-tarik-o": "SyF",
    "fact:be:2026-12-02:when-the-eu-ban-on-ai-nudification-tools-took-effect-on-2-de": "x",
    "fact:sk:2026-12-08:on-8-december-2026-the-national-council-passed-the-law-on-st": "SyX",
    "fact:na:2026-08-05:in-august-2026-ict-minister-emma-theofelus-met-deloitte-touc": "x",
    "fact:gy:2026-12-11:on-11-december-2026-president-irfaan-ali-told-a-news-confere": "GnN",
    "fact:to:2026-06-01:tonga-is-one-of-six-pacific-countries-in-responsible-adoptio": "x",
    "fact:sb:2026-06-01:solomon-islands-is-one-of-six-pacific-countries-in-responsib": "x",
    "fact:ws:2026-06-01:samoa-is-one-of-six-pacific-countries-in-responsible-adoptio": "x",
    "fact:tm:2026-01-24:at-a-cabinet-meeting-on-the-digital-system-reported-on-24-ja": "SnN",
    "fact:uz:2026-07-24:presidential-decree-pf-141-of-24-july-2026-provides-for-the-": "PnN",
    "fact:jp:2026-12-07:on-7-december-2026-the-ai-strategy-expert-panel-received-the": "SnN",
    "fact:pt:2026-01-08:on-8-january-2026-the-government-presented-the-national-ai-a": "PnO",
    "fact:lt:2026-11-05:on-5-november-2026-the-seimas-adopted-a-law-implementing-the": "SyX",
    "fact:kw:2026-07-13:in-july-2026-the-telecoms-regulator-citra-signed-a-memorandu": "x",
    "fact:sz:2026-10-27:on-27-october-2026-the-eswatini-standards-authority-eswasa-a": "x",
    "fact:tj:2024:an-ai-council-under-the-ministry-of-industry-and-new-technol": "x",
    "fact:ag:2026-01-12:opening-the-2026-law-year-the-acting-chief-justice-of-the-ea": "GnN",
    "fact:lc:2026-04-22:the-ministry-of-the-public-service-transport-information-and": "SnN",
    "fact:mh:2025-04-21:the-digital-transformation-and-identity-verification-act-202": "x",
    "fact:ss:2025-06-24:after-a-forum-in-st-petersburg-in-june-2025-elijah-alier-man": "x",
    "fact:cf:2026-12-08:on-8-december-2026-economy-plan-and-international-cooperatio": "x",
    "fact:pl:2026-12:the-social-council-for-artificial-intelligence-the-advisory-": "x",
    "fact:bh:2026-06-19:in-june-2026-the-chair-of-the-shura-council-s-legislative-an": "SnN",
    "fact:cv:2026-04:a-government-brochure-on-the-digital-economy-issued-in-april": "PnN",
    "fact:mk:2026-10-14:on-14-october-2026-digital-transformation-minister-stefan-an": "PnN",
    "fact:sg:2024-05-30:imda-and-the-ai-verify-foundation-released-the-model-ai-gove": "GnU",
    "fact:ee:2026-06-17:on-17-june-2026-the-eesti-ai-advisory-board-agreed-that-esto": "x",
    "fact:ae:2026-09-02:on-2-september-2026-the-cabinet-launched-a-cabinet-ai-advise": "x",
    "fact:ae:2025-04-14:on-14-april-2025-the-cabinet-approved-a-regulatory-intellige": "x",
    "fact:no:2025-06-30:norway-is-implementing-the-eu-ai-act-through-the-eea-but-it-": "IiP",
    "fact:ie:2026-07-21:the-regulation-of-artificial-intelligence-act-2026-no-31-of-": "SyF",
    "fact:lt:2025:the-seimas-approved-amendments-making-the-communications-reg": "AyX",
    "fact:lt:2026:the-ministry-of-economy-and-innovation-drew-up-national-ai-s": "PnU",
    "fact:ch:2025-02-12:in-february-2025-the-federal-council-decided-to-bring-the-co": "InN",
    "fact:bh:2025:the-bill-has-not-been-enacted-the-government-has-argued-that": "x",
    "fact:bt:2023-12:gelephu-mindfulness-city-was-announced-in-december-2023-and-": "x",
    "fact:cr:2026-11-11:micitt-is-developing-a-national-agent-for-public-services-wi": "x",
    "fact:se:2026-06-04:on-4-june-2026-the-government-designated-sweden-s-ai-act-aut": "x",
    "fact:gr:2026-07-16:in-july-2026-parliament-passed-the-digital-governance-minist": "SyX",
    "fact:gr:2025-12-17:on-17-december-2025-parliament-passed-by-majority-a-digital-": "SyX",
    "fact:lv:2025-03-06:on-6-march-2025-the-saeima-passed-the-artificial-intelligenc": "SyX",
    "fact:am:2026-08-06:on-6-august-2026-the-cabinet-approved-a-draft-law-renaming-t": "x",
    "fact:bn:2026-05-01:aiti-published-a-second-edition-of-the-guide-in-2026-after-a": "GnU",
    "fact:sv:2025-02-26:on-26-february-2025-the-legislative-assembly-passed-the-law-": "SyX",
    "fact:do:2026-11-02:president-luis-abinader-signed-decree-787-26-on-2-november-2": "GyF",
    "fact:be:2025:the-2025-2029-federal-coalition-agreement-plans-to-make-the-": "x",
    "fact:hu:2025-12-01:hungary-implemented-the-eu-ai-act-through-act-lxxv-of-2025-a": "SyF",
    "fact:sk:2026-04-08:the-government-set-up-a-government-council-for-digital-trans": "x",
    "fact:sk:2025-07-04:on-4-july-2025-the-government-approved-resolution-no-368-the": "x",
    "fact:az:2026-02-27:on-27-february-2026-president-aliyev-signed-a-decree-creatin": "x",
    "fact:kg:2025-01-27:a-cabinet-resolution-of-january-2025-under-the-digital-trans": "x",
    "fact:kg:2025-08:parliament-adopted-the-digital-code-on-18-june-2025-and-pres": "SyX",
    "fact:lb:2026-10-05:a-bill-to-create-a-ministry-of-technology-and-ai-passed-parl": "x",
    "fact:la:2026-01-27:on-27-january-2026-laos-presented-its-unesco-ai-ethics-readi": "x",
    "fact:mv:2024-10:in-october-2024-president-muizzu-on-the-cabinet-s-recommenda": "PnN",
    "fact:hn:2026-06-03:congress-was-set-to-debate-a-reform-of-the-school-bullying-l": "AiP",
    "fact:bb:2026-11-23:closing-the-bridgetown-summit-prime-minister-mia-mottley-sai": "x",
    "fact:cg:2026-01-12:in-january-2026-the-telecoms-regulator-arpce-held-a-five-day": "x",
    "fact:md:2026-04-28:the-ministry-of-economic-development-and-digitalization-bega": "PnN",
    "fact:by:2026-07:a-senior-official-at-the-national-academy-of-sciences-said-t": "x",
    "fact:by:2026-05-28:at-the-eurasian-economic-forum-in-may-2026-lukashenko-said-b": "x",
    "fact:ad:2024-09-05:andorra-was-among-the-first-signatories-of-the-council-of-eu": "InS",
    "fact:mc:2026-10-05:a-sovereign-ordinance-created-the-interministerial-delegatio": "x",
    "fact:sm:2024-09-05:san-marino-was-among-the-first-signatories-of-the-council-of": "InS",
    "fact:sm:2025-04-28:after-italy-s-senate-approved-its-ai-bill-the-political-grou": "x",
    "fact:tj:2026-08-31:on-31-august-2026-the-un-general-assembly-adopted-resolution": "InO",
    "fact:tj:2025-07:the-un-general-assembly-adopted-tajikistan-s-resolution-the-": "InO",
    "fact:pg:2026-05-01:at-the-media-summit-2026-ict-secretary-steven-matainaho-outl": "GnN",
    "fact:to:2025:on-6-august-2025-the-legislative-assembly-passed-the-privacy": "x",
    "fact:ag:2025-08-31:prime-minister-gaston-browne-said-his-government-had-prepare": "SnN",
    "fact:kn:2024-03-11:asked-how-consumers-are-protected-from-ai-the-government-poi": "x",
    "fact:vu:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:ws:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:ki:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:fm:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:mh:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:nr:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:tv:2026-09:in-september-2026-the-leaders-of-the-pacific-islands-forum-w": "InO",
    "fact:dm:2026-05:with-technical-assistance-from-natural-resources-canada-domi": "x",
    "fact:gw:2025-03-28:decree-10-2025-published-in-the-official-gazette-on-28-march": "PnU",
    "fact:xk:2026:under-a-2026-government-regulation-no-04-2026-responsibility": "x",
    "fact:va:2025-01-01:guidelines-on-ai-for-vatican-city-state-issued-as-a-decree-o": "GyF",
    "fact:id:2020:indonesia-s-first-framework-was-the-national-ai-strategy-202": "PnU",
    "fact:ua:2026-06-15:on-15-june-2026-the-ministry-of-digital-transformation-said-": "SnN",
    "fact:uz:2026-01-21:on-21-january-2026-president-shavkat-mirziyoyev-signed-law-n": "AyF",
    "fact:uz:2024-10-14:presidential-resolution-pp-358-of-14-october-2024-approved-t": "PnU",
    "fact:my:2021:malaysia-s-first-structured-national-ai-framework-was-the-ai": "PnU",
    "fact:ru:2025-11-19:at-ai-journey-in-november-2025-putin-warned-against-overly-s": "x",
    "fact:ru:2020-04-24:federal-law-no-123-fz-of-24-april-2020-set-up-a-five-year-ex": "SyF",
    "fact:ru:2019-10-10:presidential-decree-no-490-of-10-october-2019-approved-the-n": "PnU",
    "fact:et:2026-03-02:at-its-53rd-regular-session-the-council-of-ministers-approve": "x",
    "fact:mx:2024-11-28:the-decree-creating-the-digital-transformation-and-telecommu": "x",
    "fact:jp:2025-09-01:the-ai-strategic-headquarters-was-set-up-when-the-ai-act-cam": "x",
    "fact:ph:2026-11-12:executive-order-no-131-signed-by-president-ferdinand-marcos-": "GyF",
    "fact:ph:2024-07-02:the-dti-implements-naisr-2-0-and-cair-under-the-tatak-pinoy-": "x",
    "fact:ph:2024-02:the-philippines-is-a-founding-member-of-asean-1967-whose-ase": "InO",
    "fact:vn:2026-05:government-decree-no-142-2026-n-cp-sets-out-detailed-rules-f": "SyF",
    "fact:vn:2025-12-10:the-national-assembly-passed-the-law-on-artificial-intellige": "SyX",
    "fact:pe:2026-05-01:ministerial-resolution-152-2026-pcm-published-on-1-may-2026-": "PnU",
    "fact:mg:2026-01-19:in-january-2026-the-digital-minister-named-a-sovereign-secur": "x",
    "fact:mg:2025-12-17:undp-s-digital-readiness-assessment-of-madagascar-handed-to-": "x",
    "fact:ci:2026-06-25:on-25-june-2026-digital-minister-djibril-ouattara-said-the-g": "x",
    "fact:ci:2026-02-04:on-4-february-2026-the-council-of-ministers-adopted-a-decree": "x",
    "fact:np:2026-07-06:bills-to-regulate-artificial-intelligence-are-among-the-151-": "SnN",
    "fact:ve:2026-02-23:the-science-ministry-through-its-directorate-general-for-the": "GnU",
    "fact:ne:2026-09-25:on-25-september-2026-in-ouagadougou-the-telecoms-regulators-": "x",
    "fact:au:2026-11-24:on-24-november-2026-the-joint-select-committee-on-artificial": "x",
    "fact:au:2026-11-10:on-10-november-2026-the-prime-minister-announced-that-mandat": "SnN",
    "fact:au:2026-07-15:on-15-july-2026-the-prime-minister-announced-that-the-govern": "SnN",
    "fact:kp:2013:north-korea-set-up-an-artificial-intelligence-research-insti": "x",
    "fact:sd:2025-11-05:on-5-november-2025-prime-minister-kamil-idris-issued-a-decre": "x",
    "fact:ug:2026-10-21:in-october-2026-the-ministry-of-ict-and-national-guidance-la": "PnU",
    "fact:ug:2026-07-06:at-the-un-global-dialogue-on-ai-governance-in-geneva-on-6-ju": "x",
    "fact:sy:2026-02-04:speaking-at-the-world-government-summit-in-dubai-in-february": "x",
    "fact:ml:2023-08:ciar-mali-was-created-by-an-ordinance-in-august-2023-as-a-pu": "x",
    "fact:bf:2025-10-28:on-28-october-2025-the-ministry-of-digital-transition-posts-": "x",
    "fact:td:2026-04-27:on-27-april-2026-the-digital-minister-installed-a-34-member-": "x",
    "fact:td:2025-10-21:presidential-decree-no-2690-pr-pm-mtenda-2025-of-21-october-": "x",
    "fact:kz:2026-01-09:on-9-january-2026-president-tokayev-signed-the-digital-code-": "SyX",
    "fact:kz:2026-01-06:on-6-january-2026-president-tokayev-signed-a-decree-declarin": "x",
    "fact:kz:2026-06-09:presidential-decree-no-1311-of-9-june-2026-approved-the-nati": "PnU",
    "fact:kz:2025-11-17:on-17-november-2025-president-kassym-jomart-tokayev-signed-t": "SyF",
    "fact:kz:2025-09-18:a-presidential-decree-of-18-september-2025-turned-the-minist": "x",
    "fact:cl:2026-11-03:by-early-november-2026-the-government-had-not-formally-submi": "x",
    "fact:cl:2026-05-26:in-may-2026-science-minister-ximena-lincolao-presented-the-s": "SiP",
    "fact:cl:2025-10-13:on-13-october-2025-the-chamber-of-deputies-passed-the-bill-r": "SiP",
    "fact:ar:2026-06:by-june-2026-the-government-had-sent-congress-bills-to-refor": "AiP",
    "fact:ir:2026-09-13:parliament-passed-the-national-artificial-intelligence-devel": "SyX",
    "fact:ir:2025-10-26:on-26-october-2025-iran-s-parliament-approved-an-amendment-t": "SiP",
    "fact:ir:2024-11-05:the-supreme-council-of-the-cultural-revolution-chaired-by-pr": "x",
    "fact:tr:2026-08-18:presidential-circular-2026-9-of-17-august-2026-published-in-": "PnU",
    "fact:th:2025-07:at-its-meetings-in-2025-the-national-ai-committee-approved-i": "x",
    "fact:tz:2025-02-24:the-ministry-published-the-digital-economy-strategic-framewo": "PnU",
    "fact:it:2026-08-04:on-4-august-2026-the-council-of-ministers-gave-final-approva": "SyX",
    "fact:it:2026-05-06:a-prime-ministerial-decree-of-6-may-2026-signed-by-undersecr": "x",
    "fact:ke:2026-10:the-artificial-intelligence-bill-2026-senate-bills-no-4-spon": "SiP",
    "fact:sn:2026-03-03:in-march-2026-the-national-assembly-adopted-bill-no-04-2026-": "SyX",
    "fact:ec:2026-09-15:on-15-september-2026-the-national-assembly-s-plenary-at-firs": "SiR",
    "fact:gn:2026-04-15:on-15-april-2026-the-ministry-of-communication-and-digital-e": "x",
  };

  const factId = (n, f) => `fact:${n.id}:${f.date || ""}:${slug(f.text)}`;
  const newsId = (n, f) => `news:${n.id}:${f.date || ""}:${slug(f.title)}`;
  const docId = (n, d) => `doc:${n.id}:${slug(d.t)}:${d.year || ""}`;
  const collabId = (c) => `collab:${c.id}`;
  const year = (d) => (String(d || "").match(/\d{4}/) || [""])[0];

  // Every instrument in the data: [{ id, kind, n (country id or ids), title, line, approach, binding, status, year, date, level, href, sources, text }]
  function build(A) {
    const out = [];
    const push = (id, code, rest) => { const c = id in OVERRIDES ? decode(OVERRIDES[id]) : code; if (c) out.push(Object.assign({ id, approach: c[0], binding: c[1], status: c[2] }, rest)); };
    for (const n of A.nations) {
      for (const d of (A.docs || {})[n.id] || [])
        push(docId(n, d), codeDoc(d), { kind: "document", n: [n.id], title: d.t, line: [d.by ? `${d.kind} by ${d.by}` : d.kind, d.note].filter(Boolean).join(". "), year: year(d.year), date: String(d.year || ""), level: null, href: `#${n.id}`, sources: [{ t: d.t, u: d.u }], text: `${d.t} ${d.kind} ${d.by || ""} ${d.note || ""}` });
      for (const f of n.facts)
        push(factId(n, f), codeFact(f), { kind: "fact", n: [n.id], title: first(f.text), line: f.text.length > first(f.text).length ? f.text.slice(first(f.text).length).trim() : "", year: year(f.date), date: f.date || "", level: f.level, href: `#${n.id}`, sources: f.sources || [], text: `${f.topic} ${f.text}` });
    }
    for (const c of A.collaborations) {
      const parties = [c.a, c.b, c.hub, ...(c.members || [])].filter((p) => p && A.nations.some((x) => x.id === p));
      push(collabId(c), codeCollab(c), { kind: "agreement", n: parties, title: c.title, line: c.text, year: year(c.date), date: c.date || "", level: c.level, href: `#collab/${c.id}`, sources: c.sources || [], text: `${c.title} ${c.text}` });
    }
    return out;
  }

  const api = { APPROACHES, BINDING, OVERRIDES, build, codeFact, codeDoc, codeCollab, factId, newsId, docId, collabId, slug, first };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root && root.window) (root.window.ATLAS = root.window.ATLAS || {}).instruments = api;
  else if (typeof window !== "undefined") (window.ATLAS = window.ATLAS || {}).instruments = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
