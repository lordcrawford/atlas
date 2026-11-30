// Archipelago: news and status sweep for 21–29 November 2026 (americas-b). Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Cuba: methodology for AI in public administration; science law with an AI ethics commission
  const cuMethod = [
    S("Periódico Cubano - Cuba revela un plan para introducir la inteligencia artificial en trámites y servicios (17 Nov 2026)", "https://www.periodicocubano.com/cuba-revela-un-plan-para-introducir-la-inteligencia-artificial-en-tramites-y-servicios/"),
    S("Directorio Cubano (Prensa Latina) - Cuba fija una metodología para la inteligencia artificial en el sector público (17 Nov 2026)", "https://www.directoriocubano.info/noticias/ciencia-tecnologia/cuba-inteligencia-artificial-administracion-publica/"),
  ];
  addFacts("cu", {
    topic: "Institutions", date: "2026-11-09",
    text: "The General Law on Science, Technology and Innovation, approved by the National Assembly in December 2025, was published in the Official Gazette on 9 November 2026. It formally creates an ethics commission to oversee and regulate AI-related processes.",
    level: "single",
    sources: [S("teleSUR - Díaz-Canel resalta el impacto de la nueva ley científica aprobada en Cuba (9 Nov 2026)", "https://www.telesurtv.net/diaz-canel-impacto-nueva-ley-cientifica-cuba/")],
    note: "teleSUR gives the Assembly approval as 18 December 2025 and does not give the law's number.",
  });
  addFacts("cu", {
    topic: "Public sector", date: "2026-11-17",
    text: "Resolution 24/2026 of the Ministry of Communications, published in the Official Gazette No. 96 on 17 November 2026 and in force from 24 November, sets a methodology for digital transformation and the introduction of AI in public administration. Each state body must set up a digital transformation committee and office, assess its staff, systems and data, and write a strategy. The roadmap runs to 2030, with AI pilots in 2028 and scaling in 2029–2030. Citizen and state data must stay on national infrastructure or under agreements deemed sovereign, AI systems must allow state audit, and bodies must plan for jobs that become obsolete.",
    level: "corroborated",
    sources: cuMethod,
    note: "Periódico Cubano gives the resolution number and says it was signed by Minister Mayra Arevich on 30 October; Directorio Cubano gives the 24 November entry into force. The Gazette itself could not be opened (403).",
  });
  addNews("cu", {
    date: "2026-11-17", title: "Cuba sets a method for bringing AI into public administration",
    summary: "A Ministry of Communications resolution tells state bodies how to prepare for AI, with pilots from 2028 and a roadmap to 2030. Data must stay on national infrastructure and AI systems must allow state audit.",
    level: "corroborated",
    sources: cuMethod,
  });

  // Preview pictures: none recorded (no og:image was read from these source pages).
  Object.assign(A.images, {});
})();
