// Archipelago dataset, batch 6 of the larger countries inside the scope (added 29 Nov 2026, largest first).
// Same verification rules as the other data files (see METHODOLOGY.md): every source was fetched and its key
// details checked by hand. Readiness ranks are from the Oxford Insights table (validated January 2026 report),
// AI usage from Microsoft's H2 2025 appendix, and population, GDP and internet use from the World Bank API.
// Only Syria is in this batch so far: the shared web-search budget ran out before the other countries
// (Mali, Burkina Faso, Malawi, Zambia, Sri Lanka, Chad, Kazakhstan, Chile) could be researched.

(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });

  A.nations.push(
    // ------------------------------------------------------------------ SYRIA
    {
      id: "sy", name: "Syria", flag: "🇸🇾", region: "Levant", group: "Middle East", geo: [36.29, 33.51], isoN: "760",
      stance: "Rebuilding first: no AI strategy or law on record, with AI folded into the communications ministry's plans to rebuild networks and data centres",
      summary:
        "Syria has no national AI strategy or AI law on record. Since 2025 the Ministry of Communications and Information Technology has treated AI as part of rebuilding the country's digital infrastructure, signing memorandums with Saudi technology companies that cover a national data centre and AI services. In June 2026 it backed a first national AI symposium, where an AI association launched an initiative to train one million Syrians in AI.",
      glance: { firstStrategy: "—", latestStrategy: "—", newestBody: "—", newestBodyDate: "" },
      stats: { population: { v: 25620427, year: 2025 }, gdpPerCapita: { v: 1057, year: 2022 }, internet: { v: 33.8, year: 2018 } },
      oxford: { rank: 165, scores: [4.0, 33.2, 30.13, 6.77, 16.83, 32.74] },
      msAdoption: { h1_2025: 6.7, h2_2025: 7.1, q1_2026: null, q2_2026: null, rankLatest: null },
      facts: [
        {
          topic: "Skills & education", date: "2026-06-25",
          text: "On 25 June 2026 the Syrian Association for AI and Entrepreneurship, working with the Ministry of Communications and Information Technology, held the first Syrian AI symposium at the National Library in Damascus. Its first 11 AI trainers graduated after 100 hours of training, and the association launched an initiative to train one million Syrian AI users. Minister Abdulsalam Haykal said Syria was laying the foundations of a digital state in which digital transformation and AI are a core pillar, rebuilding networks, cables and data centres from the ground up.",
          level: "single",
          sources: [
            S("SANA - First Syrian AI symposium graduates its trainers and launches an initiative to train one million users (25 Jun 2026)", "https://sana.sy/locals/2511130/"),
          ],
          note: "The initiative is the association's; the ministry co-organised the symposium. A second report (al-Iqtisadi) sits behind a bot check and was not used.",
        },
        {
          topic: "Strategy & readiness", date: "2026-02-04",
          text: "Speaking at the World Government Summit in Dubai in February 2026, Communications Minister Abdulsalam Haykal said that entering the age of AI is not optional for Syria, and that the question is how to align AI and its standards with state sovereignty over data, infrastructure and culture.",
          level: "single",
          sources: [
            S("Annahar - Preparing for AI: how Lebanon, Jordan and Syria hope to navigate the coming revolution (4 Feb 2026)", "https://en.annahar.com/en/region/gcc/275333/preparing-for-ai-how-lebanon-jordan-and-syria-hope-to-navigate-the-coming-revolution"),
          ],
          note: "No national AI strategy, AI law or AI body was found for Syria when checked on 29 November 2026.",
        },
        {
          topic: "Economy", date: "2026-02",
          text: "In February 2026 aiXplain, a Silicon Valley AI company with a large presence in Saudi Arabia, signed a memorandum of understanding with the Ministry of Communications and Information Technology to help Syria build AI infrastructure and services, secure data and train Syrians in AI skills. Its first pilots are with Syriatel, the largest telecom operator: an AI coding tool and an Arabic customer-service agent. Current AI work relies partly on GPUs in Saudi Arabia and Europe.",
          level: "single",
          sources: [
            S("EnterpriseAM - Can AI help Syria recover from civil war? (8 Oct 2026)", "https://enterpriseam.com/ai/2026/10/08/can-ai-help-syria-recover-from-civil-war/"),
          ],
          note: "No ministry or company release confirming the February memorandum was found when checked on 29 November 2026.",
        },
        {
          topic: "Compute & infrastructure", date: "2025-05-31",
          text: "In May 2025 the Saudi company GO Telecom signed a memorandum of understanding with the Syrian Ministry of Communications and Technology in Damascus covering government digital services, the establishment of a national data centre, the adoption of AI and the Internet of Things, cloud services and cybersecurity.",
          level: "corroborated",
          sources: [
            S("Argaam - GO signs MoU to accelerate digital transformation, enable AI in Syria (31 May 2025)", "https://www.argaam.com/en/article/articledetail/id/1818090"),
            S("GO Telecom - GO Telecom signs MoU with Syrian Ministry of Communications to accelerate digital transformation and enable AI adoption", "https://www.go.com.sa/en/agreement-ar-syr-"),
          ],
          note: "A memorandum, not a contract; whether the data centre has been built was not confirmed.",
        },
        {
          topic: "International", date: "2025-05-07",
          text: "Damascus hosted the first regional conference on AI and entrepreneurship in May 2025, attended by Communications Minister Abdulsalam Haykal. It closed on 7 May with three cooperation agreements signed by the Arab Federation for Communications and the Internet, one of them with the Ministry of Communications and Technology, as a framework for later work on infrastructure, training and AI.",
          level: "single",
          sources: [
            S("Syria TV - AI and entrepreneurship conference closes in Damascus with three cooperation agreements (8 May 2025)", "https://www.syria.tv/%D8%A8%D8%AA%D9%88%D9%82%D9%8A%D8%B9-3-%D8%A7%D8%AA%D9%81%D8%A7%D9%82%D9%8A%D8%A7%D8%AA-%D8%AA%D8%B9%D8%A7%D9%88%D9%86-%D8%A7%D8%AE%D8%AA%D8%AA%D8%A7%D9%85-%D9%85%D8%A4%D8%AA%D9%85%D8%B1-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A-%D9%88%D8%B1%D9%8A%D8%A7%D8%AF%D8%A9-%D8%A7%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84-%D8%A8%D8%AF%D9%85%D8%B4%D9%82"),
          ],
        },
      ],
      news: [
        {
          date: "2026-10-11", title: "President al-Sharaa meets technology experts on AI",
          summary: "President Ahmad al-Sharaa met Syrians working at international technology firms, entrepreneurs, investors and researchers at the People's Palace, with Communications Minister Abdulsalam Haykal present. The presidency said the talks covered using Syrian expertise in AI and digital transformation and widening cooperation with international technology companies.",
          level: "single",
          sources: [
            S("Arab News - Damascus courts global tech giants for AI boom (11 Oct 2026)", "https://www.arabnews.pk/node/3003870"),
          ],
        },
        {
          date: "2026-10-08", title: "AI pilots with Syriatel test a reconstruction bet",
          summary: "aiXplain, which signed a memorandum with the communications ministry in February, is running an AI coding tool and an Arabic customer-service agent with Syriatel. Analysts told EnterpriseAM the government should also set clear legal rules on how AI is used.",
          level: "single",
          sources: [
            S("EnterpriseAM - Can AI help Syria recover from civil war? (8 Oct 2026)", "https://enterpriseam.com/ai/2026/10/08/can-ai-help-syria-recover-from-civil-war/"),
          ],
        },
        {
          date: "2026-06-25", title: "First Syrian AI symposium launches a one-million training drive",
          summary: "The first 11 AI trainers graduated at the symposium in Damascus, co-organised with the communications ministry, and an AI association launched an initiative to train one million Syrian AI users.",
          level: "single",
          sources: [
            S("SANA - First Syrian AI symposium graduates its trainers and launches an initiative to train one million users (25 Jun 2026)", "https://sana.sy/locals/2511130/"),
          ],
        },
      ],
    },
  );

  Object.assign(A.model.codes, {
    sy: { posture: ["absent","Speaking at the World Government Summit"], route: ["none"], compute: ["none"], bloc: ["none"] }, // Syria
  });

  Object.assign(A.images, {
    "https://sana.sy/locals/2511130/": "https://cdn.sananews.sy/2026/06/086A2641-2-1024x683.jpg",
    "https://enterpriseam.com/ai/2026/10/08/can-ai-help-syria-recover-from-civil-war/": "https://i0.wp.com/ent.news/2026/10/421.jpg?fit=%2C&ssl=1",
  });
})();
