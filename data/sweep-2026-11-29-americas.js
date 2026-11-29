// Archipelago: news and status sweep for 21–29 November 2026 (americas). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Barbados: Bridgetown Special Summit on AI Safety
  const bbSummit = [
    S("UN News - UN chief urges talks on global AI safety framework, warns of historic shift in power (23 Nov 2026)", "https://news.un.org/en/story/2026/11/1168861"),
    S("Barbados Today - Barbados sets February deadline for CARICOM AI framework (23 Nov 2026)", "https://barbadostoday.bb/2026/11/23/barbados-sets-february-deadline-for-caricom-ai-framework/"),
    S("CBC Barbados - PM Mottley calls for urgent investment to build global AI capacity (23 Nov 2026)", "https://www.cbc.bb/main-stories/pm-mottley-calls-for-urgent-investment-to-build-global-ai-capacity/"),
  ];
  addFacts("bb", {
    topic: "International", date: "2026-11-23",
    text: "On 23 November 2026 Barbados and the United Nations co-hosted the Bridgetown Special Summit on AI Safety. Its Bridgetown Call to Action asks UN member states to develop, within a year, a principles-based multilateral framework for managing AI risk with independent oversight, and asks for early pledges to a proposed Global Fund for AI Capacity-Building. Barbados and the UN invited countries to endorse it.",
    level: "verified",
    sources: bbSummit,
    note: "Barbados Today and CBC do not name the Call to Action; its content is from UN News. The summit excluded military uses of AI.",
  });
  addFacts("bb", {
    topic: "Regulation", date: "2026-11-23",
    text: "Closing the Bridgetown summit, Prime Minister Mia Mottley said that if the CARICOM AI commission agreed by heads of government in July has not reported by February 2027, Barbados is prepared to go ahead with its own AI regulatory framework. At the summit she also said that a buyer's ability to cut off an AI product should be a condition of its sale.",
    level: "corroborated",
    sources: [bbSummit[1], bbSummit[0]],
    note: "The February deadline is reported by Barbados Today only; the condition-of-sale remark is from UN News.",
  });
  addNews("bb", {
    date: "2026-11-23", title: "Barbados and the UN host a summit on AI safety",
    summary: "The Bridgetown summit, with UN Secretary-General António Guterres, called for talks on a multilateral AI risk framework within a year. Mottley said Barbados would write its own AI rules if a CARICOM framework is not ready by February.",
    level: "verified",
    sources: bbSummit,
  });

  // ---- Brazil: joint action on AI-generated child abuse images; federal AI governance policy
  const brCsam = [
    S("O Tempo (Folhapress) - Brasil cobra plataformas para barrar criação de imagens de violência sexual infantil com IA (27 Nov 2026)", "https://www.otempo.com.br/brasil/2026/11/27/brasil-cobra-plataformas-para-barrar-criacao-de-imagens-de-violencia-sexual-infantil-com-ia"),
    S("TV Sim Brasil - Brasil cobra empresas de IA para barrar imagens de abuso infantil (29 Nov 2026)", "https://tvsimbrasil.com.br/brasil/tecnologia/noticia/2026/11/29/brasil-cobra-empresas-ia-imagens-abuso-infantil"),
  ];
  addNews("br", {
    date: "2026-11-27", title: "Authorities press AI firms to block child abuse imagery",
    summary: "The data protection authority ANPD, the Justice Ministry and the Federal Police said they will inspect AI platforms' safety filters, detection and reporting channels and refer possible crimes. The ANPD has monitored 22 AI services since August, and the Justice Ministry sent police a list of 32 sites that make nude images from photos.",
    level: "corroborated",
    sources: brCsam,
    note: "No deadline or penalties were announced. Being on the ANPD's monitoring list does not mean a violation was found.",
  });
  addNews("br", {
    date: "2026-11-23", title: "Minister says a federal AI governance policy is coming",
    summary: "Management Minister Esther Dweck said more than 300 AI tools run in 78 federal bodies, with 600 more in development, and that the government will formalise a general AI governance policy covering risk management, the AI Nucleus and ethics reviews. Two AI services able to change public records through chat are awaiting launch.",
    level: "single",
    sources: [S("Convergência Digital - Governo está prestes a lançar duas IA transacionais nos serviços digitais (24 Nov 2026)", "https://convergenciadigital.com.br/governo/governo-esta-prestes-a-lancar-duas-ia-transacionais-nos-servicos-digitais/")],
    note: "Remarks at the opening of Semana Dados BR in Brasília. The policy had not been issued when checked.",
  });

  // Preview pictures: og:image tags read from each source page.
  Object.assign(A.images, {
    "https://news.un.org/en/story/2026/11/1168861": "https://global.unitednations.entermediadb.net/assets/mediadb/services/module/asset/downloads/preset/Collections/Embargoed/2026/11/23-11-2026-Barbados-Guterres-01.jpg/image770x420cropped.jpg",
    "https://barbadostoday.bb/2026/11/23/barbados-sets-february-deadline-for-caricom-ai-framework/": "https://barbadostoday.bb/wp-content/uploads/2026/11/instappa-post-DgGJyfOmUcd-3-1-scaled.jpg",
    "https://www.otempo.com.br/brasil/2026/11/27/brasil-cobra-plataformas-para-barrar-criacao-de-imagens-de-violencia-sexual-infantil-com-ia": "https://www.otempo.com.br/content/dam/otempo/editorias/pol%C3%ADtica%20governo/2026/1/21/pol%C3%ADtica%20governo-grok-deepfakes-conte%C3%BAdos%20pornogr%C3%A1ficos-1769001835.jpg",
    "https://convergenciadigital.com.br/governo/governo-esta-prestes-a-lancar-duas-ia-transacionais-nos-servicos-digitais/": "https://convergenciadigital.com.br/wp-content/uploads/2025/09/Esther-Dweck_Ministra_PainelTelebrasil2025.jpg",
  });
})();
