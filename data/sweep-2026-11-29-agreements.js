// Archipelago: agreements found in the 21–29 November 2026 sweep, each source read. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };

  A.places.eu = { name: "European Union (Brussels)", flag: "🇪🇺", geo: [4.35, 50.85] };

  const keEu = [
    S("European Commission - EU and Kenya hold successful digital dialogue (24 Nov 2026)", "https://digital-strategy.ec.europa.eu/en/news/eu-and-kenya-hold-successful-digital-dialogue"),
    S("ITWeb Africa - Kenya, EU advance digital ties (26 Nov 2026)", "https://itweb.africa/article/kenya-eu-advance-digital-ties/JN1gPvOARBPMjL6m"),
  ];
  const frontier = [
    S("UAE Ministry of Foreign Affairs - A Call for Control of Frontier AI Models (21 Sep 2026)", "https://www.mofa.gov.ae/en/Missions/Helsinki/Media-hub/Embassy-News/7-10-2026-2"),
    S("Government of the Netherlands - A Call for Control of Frontier AI Models (22 Sep 2026)", "https://www.government.nl/documents/2026/09/22/a-call-for-control-of-frontier-ai-models"),
    S("Al Jazeera - 20 countries propose global oversight body to manage AI dangers (22 Sep 2026)", "https://www.aljazeera.com/economy/2026/9/22/20-countries-propose-global-oversight-body-to-manage-ai-dangers"),
  ];
  const antalya = [
    S("Ministério das Comunicações - Brasil assume compromisso global para tornar inteligência artificial mais sustentável e proteger empregos (16 Nov 2026)", "https://www.gov.br/mcom/pt-br/noticias/2026/novembro/brasil-assume-compromisso-global-para-tornar-inteligencia-artificial-mais-sustentavel-e-proteger-empregos"),
    S("SBT News - Brasil assina acordo para uso sustentável da IA na COP31 (17 Nov 2026)", "https://sbtnews.sbt.com.br/noticia/politica/brasil-assina-acordo-para-uso-sustentavel-da-ia-na-cop-31"),
    S("ITU - COP31's Antalya AI Pledge to tackle artificial intelligence's climate footprint (16 Nov 2026)", "https://www.itu.int/en/mediacentre/Pages/PR-2026-11-16-COP31-Antalya-AI-Pledge.aspx"),
  ];

  A.collaborations.push(
    {
      id: "ke-eu", kind: "bilateral", date: "2026-11-24",
      title: "EU–Kenya Digital Dialogue roadmap",
      short: "EU–Kenya Digital Dialogue",
      a: "ke", b: "eu",
      text: "At their digital dialogue in Brussels on 23–24 November 2026, Kenya and the European Commission launched a roadmap for digital cooperation and issued a joint communiqué. They agreed EU–Kenya AI Factories partnerships, starting with language diversity and agriculture, and to explore an AI talent partnership and an open-access AI compute facility for Kenyan startups, small firms and researchers. They also concluded technical talks on mutual data adequacy.",
      level: "corroborated",
      sources: keEu,
      note: "The €10 million for the AI Factories links is reported by ITWeb only.",
    },
    {
      id: "frontier-ai-call", kind: "group", date: "2026-09-21",
      title: "Call for Control of Frontier AI Models",
      short: "Frontier AI call",
      hub: "fi", members: ["no", "au", "at", "bh", "hr", "dk", "ee", "de", "is", "ie", "kz", "ke", "lv", "li", "lu", "md", "nl", "pt", "ro", "sl", "sg", "za", "es", "tr", "ae"],
      text: "A leaders' statement launched by Finland and Norway at the UN General Assembly on 21 September 2026. It says AI must stay under human direction, oversight and control, and calls for mandatory pre-deployment testing and independent evaluation by companies, shared reporting of serious incidents, and for UN member states to explore an international institution that can set standards and verify them. Leaders or foreign ministers of 28 countries and the President of the European Commission had endorsed it by 24 September, including Canada and France, which the site lists only as partners. It stays open for endorsement.",
      level: "verified",
      sources: frontier,
      note: "The signatory list and endorsement dates are from the UAE embassy page; the Dutch page shows the first 20 signatories. Norway's government pages could not be read.",
    },
    {
      id: "antalya-ai-pledge", kind: "group", date: "2026-11-16",
      title: "Antalya AI Pledge (COP31)",
      short: "Antalya AI Pledge",
      hub: "tr", members: ["br"],
      text: "A voluntary pledge launched at COP31 in Antalya on 16 November 2026 by Türkiye's COP31 Presidency and the ITU. Signatories commit to power AI infrastructure with low- and zero-emission energy, design and procure AI sustainably, report its environmental footprint, and support AI for climate action in developing countries. Brazil endorsed it on the day.",
      level: "single",
      sources: antalya,
      note: "Brazil's endorsement rests on its communications ministry; SBT News reports the ministry's account. The ITU names no government signatories, so only Brazil is listed here.",
    },
  );

  const vnJp = [S("TNGlobal - Vietnam, Japan sign AI research, patent fast-track deal during top leader visit (10 Nov 2026)", "https://technode.global/2026/11/10/vietnam-japan-sign-ai-research-patent-fast-track-deal-during-top-leader-visit/")];
  const auCn = [S("ABC News - Australia and China agree to AI talks as Albanese wraps up international trip (21 Nov 2026)", "https://www.abc.net.au/news/2026-11-21/australia-strikes-deal-on-ai-talks-with-china-after-apec/107411592")];
  A.collaborations.push(
    {
      id: "vn-jp", kind: "bilateral", date: "2026-11-09",
      title: "Vietnam–Japan memorandum on AI research",
      short: "AI research memorandum",
      a: "vn", b: "jp",
      text: "Signed in Tokyo during To Lam's official visit by Vietnam's Minister of Science and Technology and a deputy minister of Japan's education and science ministry (MEXT). It covers joint research on AI and AI for science, exchanges of researchers, and sharing and applying research results. The two sides plan to extend their NEXUS workforce programme to AI and to support the training of 100 AI doctoral candidates.",
      level: "single",
      sources: vnJp,
      note: "TNGlobal reports the signing on the word of Vietnam's science ministry.",
    },
    {
      id: "au-cn", kind: "bilateral", date: "2026-11-20",
      title: "Australia–China AI dialogue",
      short: "AI dialogue",
      a: "au", b: "cn",
      text: "At their meeting in Beijing on 20 November 2026, Prime Minister Albanese and Premier Li Qiang agreed that Australia and China will hold talks on artificial intelligence and look for ways to work together on it.",
      level: "single",
      sources: auCn,
      note: "An agreement to hold talks; no document was reported.",
    },
  );

  addNews("ke", {
    date: "2026-11-24", title: "Kenya and the EU agree an AI Factories partnership",
    summary: "At the EU–Kenya Digital Dialogue in Brussels, the two sides launched a digital cooperation roadmap, agreed AI Factories partnerships on language diversity and agriculture, and agreed to explore an open-access AI compute facility in Kenya.",
    level: "corroborated", sources: keEu,
  });
  addNews("br", {
    date: "2026-11-16", title: "Brazil endorses the Antalya AI Pledge at COP31",
    summary: "Brazil joined a voluntary pledge, launched by Türkiye's COP31 Presidency and the ITU, on cutting the environmental footprint of AI and supporting AI for climate action.",
    level: "single", sources: antalya,
  });

  Object.assign(A.images, {
    "https://technode.global/2026/11/10/vietnam-japan-sign-ai-research-patent-fast-track-deal-during-top-leader-visit/": "https://technode.global/wp-content/uploads/2026/11/Ministry-of-Science-and-Technology.jpg",
    "https://www.abc.net.au/news/2026-11-21/australia-strikes-deal-on-ai-talks-with-china-after-apec/107411592": "https://live-production.wcms.abc-cdn.net.au/36364cc3a1b12ecfd1bbba7778eccc34?impolicy=wcms_watermark_news&cropH=900&cropW=1600&xPos=0&yPos=0&width=862&height=485&imformat=generic",
    "https://www.aljazeera.com/economy/2026/9/22/20-countries-propose-global-oversight-body-to-manage-ai-dangers": "https://www.aljazeera.com/wp-content/uploads/2026/09/2026-09-21T161851Z_11785766_RC2SNNA174UA_RTRMADP_3_UN-ASSEMBLY-SECURITY-1790035742_58a1b5-1790042361.jpg?resize=1200%2C630&quality=80",
    "https://sbtnews.sbt.com.br/noticia/politica/brasil-assina-acordo-para-uso-sustentavel-da-ia-na-cop-31": "https://sbtnews.sbt.com.br/imagens/COP_31_8e30fef0d1.png",
  });
})();
