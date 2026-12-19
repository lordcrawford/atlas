// Archipelago: agreements, key documents and model codes from the 14 December 2026 audit. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  // ---- WAICO: Georgia and Pakistan
  const w = A.collaborations.find((c) => c.id === "waico");
  if (w) {
    for (const id of ["ge", "pk", "ls"]) if (!w.members.includes(id)) w.members.push(id);
    w.text += " Pakistan's foreign minister Ishaq Dar signed in Shanghai as a founding member. Georgia's ambassador signed in Beijing on 31 July 2026, and Georgia's parliament was reported on 10 December 2026 to have ratified the agreement by 83 votes to 10. Lesotho's foreign minister Limpho Tau also signed as a founding member.";
    w.sources.push(
      S("Ministry of Foreign Affairs of Georgia (Embassy in China) - Ambassador of Georgia signed the agreement of the World AI Cooperation Organization (31 Jul 2026)", "https://china.mfa.gov.ge/en/news/698378-saqartvelos-elchma-kheli-moatsera-ai-is-tanamshromlobis-msophlio-organizatsiis-shetankhmebas"),
      S("JAM News - Georgia joins China-initiated organisation on AI: what does it mean? (10 Dec 2026)", "https://jam-news.net/georgia-joins-china-initiated-organisation-on-ai-what-does-it-mean/"),
      S("Government of Lesotho - Lesotho joins the founding members of WAICO (Jul 2026)", "https://www.gov.ls/ict/lesotho-joins-the-founding-members-of-waico/"),
      S("The Express Tribune - Dar heads to Shanghai to formalise Pakistan's founding role in AI organisation (Jul 2026)", "https://tribune.com.pk/story/2618538/dar-heads-to-shanghai-to-formalise-pakistans-founding-role-in-ai-organisation"),
    );
  }

  // ---- Spain and Andorra
  A.collaborations.push({
    id: "es-ad", kind: "bilateral", date: "2026-05-14",
    title: "Spain–Andorra memorandum on safe digital spaces",
    short: "Digital memorandum",
    a: "es", b: "ad",
    text: "Signed in Barcelona on 14 May 2026 by Spain's digital transformation minister Óscar López and Andorra's minister Marc Rosell. It covers cooperation on safe digital spaces and on applying AI, including Andorra's use of Spain's public ALIA AI infrastructure.",
    level: "single",
    sources: [S("La Moncloa - López firma un memorando con Andorra para impulsar espacios digitales seguros (14 May 2026)", "https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/transformacion-digital-y-funcion-publica/Paginas/2026/140526-lopez-memorando-espana-andorra-digital.aspx")],
  });

  // ---- Key documents (the file was opened: 22 pages, dated January 2026)
  const D = A.docs;
  D.pt = [{ t: "National Artificial Intelligence Agenda (ANIA)", kind: "Strategy", year: "2026", by: "Government of Portugal", u: "https://bo.digital.gov.pt/api/assets/etic/46374100-aa5b-4eab-856d-086ed6bdc724/", note: "English version, January 2026. Presented by the government on 8 January 2026." }, ...(D.pt || [])];

  // ---- Model codes
  const C = A.model.codes;
  // Slovakia: its own AI Act implementing law passed, as Hungary and Greece are coded.
  C.sk.posture = ["regulate", "On 8 December 2026 the National Council passed", ...C.sk.posture.slice(1)];
  // UAE: a federal decree-law on AI use by federal bodies is an AI law of its own (it does not bind companies).
  C.ae.route = ["own", "On 8 December 2026 the UAE issued a federal decree-law"];
  // Pakistan and Georgia: WAICO membership.
  C.pk.bloc = ["cn", "@waico"];
  C.ge.bloc = [...C.ge.bloc, "@waico"];
  C.ls.bloc = ["cn", "@waico"];
  // Bahamas: an AI Governance Act is promised and being drafted, as Antigua and Barbuda is coded.
  C.bs.posture = ["regulate", "The May 2026 Speech from the Throne said the government intends"];
  C.bs.route = ["own", "The May 2026 Speech from the Throne said the government intends"];
  // Lithuania, Iceland and Tuvalu: newer facts added to the basis.
  C.lt.posture = [...C.lt.posture, "On 5 November 2026 the Seimas"];
  C.is.posture = [...C.is.posture, "In July 2025 the Ministry of Cu"];
  C.is.route = [...C.is.route, "The EU AI Act does not yet apply in Iceland"];
  C.tv.posture = [...C.tv.posture, "Tuvalu's National ICT Policy was approved"];
  // Portugal and Greece: newer facts added to the basis.
  C.pt.posture = ["adopt", "On 8 January 2026 the government presented the National AI Agenda", ...C.pt.posture.slice(1)];
  C.gr.posture = [...C.gr.posture, "In early December 2026 Parliament's plenary passed"];
})();
