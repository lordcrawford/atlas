// Archipelago: news sweep and audit, 24 Dec 2026, americas. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Brazil: AI bill given urgent status; floor vote put off to February 2027
  const brBill = [
    S("Câmara dos Deputados - PL 2338/2023, ficha de tramitação (read 24 Dec 2026)", "https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262"),
    S("Mobile Time - Marco Legal da IA será votado em fevereiro de 2027 (21 Dec 2026)", "https://www.mobiletime.com.br/noticias/21/12/2026/marco-legal-da-ia-fevereiro-de-2027/"),
    S("Congresso em Foco - Sem acordo, Câmara adia votação do marco da IA para 2027 (21 Dec 2026)", "https://www.congressoemfoco.com.br/noticia/132686/sem-acordo-camara-adia-votacao-do-marco-da-ia-para-2027"),
    S("Teletime - Parecer do PL de IA sugere ANPD regulando aplicações de Internet (16 Dec 2026)", "https://teletime.com.br/16/12/2026/pl-de-ia-anpd-aplicacoes-internet/"),
    S("Mobile Time - Câmara aprova requerimento de urgência para PL do Marco Legal de IA (16 Dec 2026)", "https://mobiletime.com.br/noticias/16/12/2026/camara-urgencia-votar-ia"),
  ];
  addFacts("br", {
    topic: "Regulation", date: "2026-12-21",
    text: "The Chamber of Deputies approved urgent status for the AI bill (PL 2338/2023) on 16 December 2026 by 298 votes to 154, with two abstentions, so it can go to the floor without a committee report. The same day rapporteur Aguinaldo Ribeiro filed a substitute text that rewrites most of the bill the Senate passed in 2024. It keeps payment to rights holders for works used to train generative AI, gives the data protection authority (ANPD) powers to regulate and inspect AI, and creates a Brazilian Council for AI. The floor did not vote on it on 16, 17 or 21 December. On 21 December Chamber president Hugo Motta said party leaders had agreed to hold the vote in February 2027, after the new Congress takes office. If the Chamber changes the text, it goes back to the Senate.",
    level: "verified",
    sources: brBill,
    note: "The Chamber's record shows the urgency vote, the rapporteur's two preliminary reports of 16 December and no floor decision up to 21 December. The February date and the leaders' agreement are from Mobile Time and Congresso em Foco.",
  });
  addNews("br", {
    date: "2026-12-21", title: "Chamber puts off the vote on Brazil's AI bill to February 2027",
    summary: "Deputies gave the bill urgent status on 16 December by 298 to 154 and the rapporteur filed a rewritten text, but party leaders agreed to delay the floor vote.",
    level: "verified",
    sources: brBill,
  });

  // ---- Argentina: Senate passes the 'Super RIGI' incentive bill with changes
  const arRigi = [
    S("Buenos Aires Times - Senate approves 'Super RIGI' tech tax incentives, 2027 Budget (18 Dec 2026)", "https://batimes.com.ar/news/argentina/senate-approves-super-rigi-tech-tax-incentives-2027-budget.phtml"),
    S("Chequeado - 'Súper RIGI': las 3 claves del proyecto que el Senado aprobó con cambios (18 Dec 2026)", "https://chequeado.com/nota/super-rigi-las-3-claves-del-proyecto-que-trata-la-camara-de-diputados"),
    S("Forbes Argentina - De madrugada el Senado aprobó el Súper RIGI con más peso para proveedores locales y sancionó la Ley Hojarasca (18 Dec 2026)", "https://www.forbesargentina.com/money/el-senado-aprobo-super-rigi-mas-peso-proveedores-locales-sanciono-ley-hojarasca-n104829"),
    S("Buenos Aires Times - Milei's 'Super RIGI' investment bill approved by lower house (25 Jun 2026)", "https://batimes.com.ar/news/economy/mileis-super-rigi-investment-bill-approved-by-lower-house.phtml"),
  ];
  addFacts("ar", {
    topic: "Economy", date: "2026-12-18",
    text: "Early on 18 December 2026 the Senate passed, by 42 votes to 28, the bill creating an Incentive Regime for Large Investments in New Industries, known as the 'Super RIGI'. It is aimed at industries not yet present in Argentina, among them very large AI data centres, and applies to projects of at least US$1 billion. It offers a 15% income tax rate, no export duties and full exemption from import duties, for 30 years. Opposition senators and environmental groups objected that it sets no limits on the water and electricity data centres may use. The Senate changed the text, so it returns to the Chamber of Deputies, which had passed it in June 2026 by 130 votes to 106 with seven abstentions.",
    level: "verified",
    sources: arRigi,
    note: "The tax terms are from Chequeado. The outlets describe the Senate's changes differently (local suppliers in Forbes Argentina, university funding in the Buenos Aires Times), so they are not detailed here.",
  });
  addNews("ar", {
    date: "2026-12-18", title: "Senate passes 'Super RIGI' tax breaks aimed at AI data centres",
    summary: "The bill, for investments of US$1 billion or more in new industries, passed by 42 votes to 28 with changes and returns to the lower house.",
    level: "verified",
    sources: arRigi,
  });

  // ---- Chile: substitute text presented to the Senate committee
  addFacts("cl", {
    topic: "Regulation", date: "2026-12-14",
    text: "On 14 December 2026 the science ministry presented its substitute text for the AI bill to the Senate's Committee on Challenges of the Future, Science, Technology and Innovation. Senator Ricardo Celis said it lacked provisions on AI governance and on users' skills. Minister Ximena Lincolao said the text does not allow copyrighted content to be used to train AI models, which an earlier draft would have eased. At a seminar reported on 18 December, senators Rojo Edwards, Daniella Cicardini and Ricardo Celis said they would file further amendments. Once the committee has voted on the amendments, the bill goes to the Senate floor.",
    level: "corroborated",
    sources: [
      S("La República (Bloomberg) - Chile busca flexibilizar la regulación de inteligencia artificial para atraer mayor inversión (15 Dec 2026)", "https://www.larepublica.co/globoeconomia/chile-busca-flexibilizar-la-regulacion-de-inteligencia-artificial-para-atraer-inversion-4547708"),
      S("Radio Agricultura - Regulación de la IA: expertos y parlamentarios analizan los desafíos de la legislación (18 Dec 2026)", "https://www.radioagricultura.cl/noticias/nacional/regulacion-de-la-ia-expertos-y-parlamentarios-analizan-los-desafios-de-la-legislacion_20261218/"),
    ],
    note: "The committee presentation is from the Bloomberg report, published on Tuesday 15 December, which says it took place 'on Monday'. The senators' plan to amend is from Radio Agricultura.",
  });

  // ---- Trinidad and Tobago: national AI strategy targeted for 2027
  const ttPlan = [S("Caribbean National Weekly - Trinidad and Tobago unveils roadmap to build a digital nation (3 Dec 2026)", "https://www.caribbeannationalweekly.com/posts/trinidad-and-tobago-unveils-roadmap-to-build-a-digital-nation")];
  addFacts("tt", {
    topic: "Strategy & readiness", date: "2026-12-02",
    text: "At the Building Digital NationTT event in Port of Spain on 2 December 2026, Minister of Public Administration and Artificial Intelligence Dominic Smith said the government is targeting 2027 for its first National AI Strategy, with public consultations expected that year. He said more than 9,000 government employees in 30 ministries and agencies have access to AI tools and more than 3,000 have been trained, and that 10 more AI access centres are planned in addition to more than 20 existing ones. The event presented findings of two national assessments done with UNDP and UNESCO, which named data governance, coordination between institutions and workforce development as areas needing investment.",
    level: "single",
    sources: ttPlan,
    note: "One outlet; no government release on the event was found.",
  });
  addNews("tt", {
    date: "2026-12-02", title: "Trinidad and Tobago targets 2027 for a national AI strategy",
    summary: "The AI minister said public consultations are expected in 2027 and that more than 9,000 government employees now have access to AI tools.",
    level: "single",
    sources: ttPlan,
  });

  // Preview pictures: each is the og:image read in the source page itself.
  Object.assign(A.images, {
    "https://www.mobiletime.com.br/noticias/21/12/2026/marco-legal-da-ia-fevereiro-de-2027/": "https://www.mobiletime.com.br/wp-content/uploads/2026/12/hugomotta_pl2338_211226.jpg",
    "https://www.caribbeannationalweekly.com/posts/trinidad-and-tobago-unveils-roadmap-to-build-a-digital-nation": "https://mspuvrxvxla8izul.public.blob.vercel-storage.com/Dominic%20Smith-1200x630.jpg",
  });
})();
