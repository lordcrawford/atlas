# Methodology

## Scope (5 Nov 2026)

Archipelago covers countries outside the AI frontier: those that neither produce frontier AI models nor hold a key place in the AI chip supply chain. Until 5 November 2026 the scope was sovereign states under 15 million people.

- **Yardstick.** The Stanford AI Index 2026, chapter 1. Figure 1.1.1 counts notable AI models by country in 2025: United States 59, China 35, South Korea 8, and one each for Canada, France, Hong Kong, Singapore and the United Kingdom. Section 1.3 describes the AI hardware supply chain: chip and memory design (Nvidia and Micron in the United States; SK Hynix and Samsung in South Korea), fabrication (TSMC in Taiwan, Samsung in South Korea) and packaging (ASE in Taiwan, Amkor in the United States).
- **Left out:** United States, China, South Korea, Taiwan, Canada, France, United Kingdom. Hong Kong is a territory, and territories are not included.
- **Exception:** Singapore is credited with one notable model but stays on the site, by the owner's decision.
- **Coverage:** 186 countries so far: every sovereign state under 15 million people (121) and 65 larger ones. Three more (Myanmar, Yemen, Angola) fall inside the scope and are still to be added; the list is in `data/scope.js`. A country appears only once its facts are sourced and checked, so the Findings counts lean towards the smaller countries until then.
- The yardstick counts one year of models and the supply-chain roles one report names. It does not capture every way a country takes part in AI (chip equipment in the Netherlands and Japan, for example), so those countries are inside the scope.

## First larger countries (5 Nov 2026)

India, Indonesia, Pakistan, Nigeria and Brazil were added, the five largest countries inside the new scope.

- Readiness ranks and pillar scores were read from the Oxford Insights table, AI usage from the appendix of Microsoft's H2 2025 report, and population, GDP per capita and internet use from the World Bank API.
- Every source was fetched and its dates, numbers and names checked by hand. Portuguese and Indonesian sources were read in the original.
- India: the 2018 NITI Aayog strategy paper, the March 2024 Cabinet approval of the IndiaAI Mission (the government release says "over Rs 10,300 crore", press reports Rs 10,372 crore), the November 2025 governance guidelines and the February 2026 New Delhi Declaration (reported as 86 countries plus two organisations, or 88 in all).
- Indonesia: the August 2025 white paper on a national AI roadmap rests on one outlet; the ministry's own June 2025 release confirms only that the roadmap was being drafted. Whether the roadmap has since been issued as a regulation was not confirmed, so the page does not say.
- Pakistan: the cabinet's approval of the National AI Policy 2025 (two outlets; Dawn's report sits behind a bot check and was not used).
- Nigeria: the April 2025 strategy launch, the February 2025 approval of a National AI Trust and the digital-economy bill before the National Assembly in January 2026. Whether the bill has passed was not confirmed.
- Brazil: the Senate's approval of the AI bill (Agência Senado), the lower house's postponement of its vote, and the final version of the Brazilian AI Plan (R$23.03 billion; one outlet's text also contains a stray "R$28 billion").
- Model codes: all five are adoption first. Nigeria and Brazil are coded "own AI law or bill" (the rule now also covers AI rules inside a wider digital law), Indonesia "regional body" through the ASEAN guide, India and Brazil "national" compute on the strength of funded state programmes. Indonesia was added to the ASEAN guide agreement.
- Not yet covered for these five: key documents beyond India's 2018 strategy, and agreements with other governments.

## Search, comparable countries and briefs (14 Dec 2026)

- **Comparable countries.** The Search page ranks results for a chosen country and the countries most like it. Likeness is two things only: a population between a third and three times the chosen country's (World Bank), and the same legal tradition. Countries matching both come first, nearest in size first; if fewer than six do, countries with the same legal tradition outside that size range are added, nearest in size first. Income group is held in the data but not used. The reader can add and remove countries, and the page shows each country's values. Legal traditions are a grouping of the CIA World Factbook's "Legal system" field, read from a public copy of the Factbook pages because the Factbook was retired in 2026. Whether a country has a frontier AI lab, and how far it relies on foreign AI providers, are not used: no official source gives either for every country. The values are in `data/peers.js`.
- **Instruments.** A topic search lists instruments grouped by approach: guidance, amending existing law, a new statute, an international instrument, a strategy or programme. Each instrument also has a type (binding, binding if passed, non-binding) and a status. Key documents are coded from their kind and agreements from their type. Facts are coded by wording rules; the facts coded as laws, bills, guidance or international instruments were then read one by one and corrected, and the facts coded as strategies were spot-checked only. The codes are editorial readings and sit in `data/instruments.js`. News items are not coded.
- **Answers (changed later on 14 Dec).** An answer now opens with a paragraph, then practical steps (each with a government that has done it), who has done this, partnerships to consider where an agreement on record bears on the question, and what the data does not show. One follow-up question can be asked; a conversation stops at two answers for now. The comparable countries still rank results but are no longer listed on the page. Questions are limited per address and overall, and are taken only from the site's own pages.
- **Briefs.** A question is answered by Claude Sonnet from the site's records only (`api/ask.js`). The model cites records by number. The server checks every number against the records it sent, fills the comparison table (country, title, year, type, status, source link) from the records themselves, and removes any statement whose citation does not resolve, or any option phrased as what a government should do. A brief that rests on no record is replaced by a plain statement that the record cannot answer. A link to a brief stores its wording and the ids of its records; the table and footnotes are rebuilt from the site's current records when it is opened.
- **Not yet recorded.** The site does not log when each country was last checked on a topic, so "nothing recorded" means none was found in the sources read, not that none exists. Briefs say so.

## Tenth audit and news update (6 Dec 2026)

- **News search 30 November to 6 December 2026** for all 186 countries, in two rounds, adding 43 news items and 77 facts in `data/sweep-2026-12-06-*.js`. Little happened in the week itself (Benin's ministry AI advisers, Senegal's schools plan, Mauritius's AI learning portal and planned AI Act, Australia's encryption warning, Qatar's humanitarian AI charter, Greece's AI-at-work bill debate, the Azerbaijan–US memorandum and the Paris Call for European technological leadership). Most additions fill older gaps: Greece's AI Act law (July 2026), Türkiye's 2026–2030 AI Action Plan, Croatia's draft AI plan to 2032, Italy's two AI decrees, Kazakhstan's AI law in force (January 2026), the Philippines' National AI Council (Executive Order 131), Mongolia's 2025 strategy, Venezuela's published National AI Plan, Vietnam's high-risk list and decree, Thailand's draft AI Act hearing, Sweden's police facial-recognition law, Kenya's Cabinet AI committee, Zimbabwe's strategy approval, Mozambique's AI commission, Uruguay's draft public-sector AI decree, and others.
- **Every country's record re-read** against its sources, newest claims first. The summary, stance or glance of 55 countries was brought up to date (for example Malta's and Cyprus's strategies are adopted, not drafts; Iran's AI law was sent to the government in September; Tunisia's 2021–2025 roadmap is not on record as adopted, and its 2026–2030 strategy was validated in November; Papua New Guinea's revised draft AI policy replaces the March draft). Claims that rested only on a banned source and could not be confirmed elsewhere were cut, among them a Swiss "ruled out a horizontal law" reading, Hungarian central-bank supervision, Seychelles' steering committee, an Irish "second AI bill", Romania's penalty figures and Liechtenstein's EU AI Board observer seat.
- **Banned sources removed.** 86 distinct links to law firms, consultancies, legal publishers, PR wires, a trade lobby (US-ASEAN Business Council) and crypto media were replaced, usually by the law or decision itself, the government's release or a news report; none remains. OECD.AI is no longer cited anywhere (Tunisia's roadmap and the GPAI agreement now rest on other sources). Levels were lowered where a removed source left fewer independent ones.
- **Link check.** 1,562 source and document links were requested with a browser user agent: 1,398 opened, 90 sat behind bot checks, 44 gave no answer and 2 were dead. Each failure was checked by hand; dead pages now link Internet Archive copies (Botswana's Daily News, Egypt's Daily News Egypt, Algeria's APS, Ghana's ministry pages and strategy PDF, Denmark's strategy PDF), the rest were false alarms or whole-site outages.
- **Corrected dates and titles.** Bhutan's Gelephu data-centre item (6 July, not 20 June), Hungary's AI Act law (in force 1 December 2025), Comoros' AI forum (31 March) and Singapore's agentic-AI headline (no longer "world-first", the government's own framing). A news item or document whose date, title or link changes keeps its old note key (`noteKey`, `keyU`), so readers' notes stay attached.
- **Agreements.** Nine corrected (Pax Silica adds Germany and Italy; the Paris Call lists 20 governments; Latam-GPT adds Brazil; the frontier-AI call counts 28 countries; Singapore–Australia adds the 24 November joint statement; GPAI and the ASEAN guide lost banned sources). Ten added: Azerbaijan–US, Azerbaijan–Israel, India–Japan, Spain–Mexico, UAE–Greece, Canada–Saudi Arabia, Australia–Canada–India (ACITI), the Paris AI Action Summit statement, the Hiroshima AI Process Friends Group and the Paris Call for European technological leadership.
- **Key documents.** Japan's AI Act now links the official Japanese text on e-Gov (the Ministry of Justice translation no longer opens from outside links); Slovenia's programme is dated 2021; Pakistan's National AI Policy and Venezuela's National AI Plan were added.
- **Model codes.** Greece moves to "rules first" on its AI Act law (as Hungary is coded); Mongolia from "aligning" to "adoption first"; Azerbaijan's bloc becomes the United States (the 1 December memorandum). Tunisia, Papua New Guinea, the Philippines and Saint Kitts and Nevis were re-based on current facts.
- **Not resolved.** Greece's AI-at-work bill may have passed in early December (one headline, page blocked). Chile's substitute AI bill text (due 4 December), Slovakia's and Luxembourg's AI Act bills, Panama's Bill 588, Indonesia's two AI regulations and Kenya's AI policy were not confirmed either way. Sri Lanka's strategy file is offline and its archive copy could not be read. Three older agreements found in the audit were added after checking (India–Japan, 2 July 2026; Spain–Mexico, September 2026; Azerbaijan–Israel, 3 February 2026). India–Sweden was not: its February 2026 statement of intent was signed by the IndiaAI Mission and Business Sweden, a trade body, not the Swedish government.

## Ninth audit (29 Nov 2026)

- **Link check.** All 1,132 source, key-document and picture links were requested again (HEAD, then GET, with a browser user agent and a few requests at a time). One was dead: Digital Luxembourg's May 2019 page on the first AI strategy (HTTP 404). It now links the Internet Archive's copy, which was read and confirms the date. 72 links sit behind bot checks and 19 more gave rate limits, certificate errors or time-outs; none was bypassed, and those retried later opened except the UNESCO and InfoPublik pages, which still time out. No picture had stopped loading; two were dropped because their source pages were removed (below), and two were added for new news items.
- **Banned sources removed.** OECD.AI's policy database, incident monitor, GPAI page and file copies were cited in 17 claims and 2 key documents. 13 of the claims and both documents were fixed: Norway's 2020 strategy and Sweden's 2018 national approach now link the governments' own files (Sweden's through the Internet Archive, since the government no longer serves it); Malta's 2019 strategy and its certification scheme now rest on the strategy itself; Mauritania's strategy fact was rewritten from the ministry's own PDF (6 priorities, 16 objectives, 38 measures); Lesotho's policy fact and summary now rest on the two news reports; the rest kept their other sources. VLO Law Firm's country "trackers" (generic AI Act explainers) and a Luxembourg AI consultancy's blog were also removed. Austria's news item on the pending AI Act authority, which rested only on VLO, was removed, and Luxembourg's news item was corrected: MeluXina-AI has not come online, and the AI Factory's own page says it is scheduled for 2026.
- **Levels.** Six claims went from 3+ sources to 2 because a source was dropped or two links came from one publisher (Cyprus's strategy approval cites Cyprus Mail twice); two went from 2 to 1 (both pages of the Czech AI Factory item are from the Czech Technical University, and Luxembourg's AI Factory item lost the consultancy blog). Finland's AI Act news item kept 2 sources by citing the law itself.
- **Status checks of pending bills and strategies,** with 9 facts and 2 news items added in `data/updates-2026-11c.js` and 9 summaries brought up to date:
  - Czechia: the government approved the AI Act implementing bill and set up a Government Council for AI on 9 November (industry ministry, Česká justice); it had not reached the Chamber of Deputies by 19 November.
  - Panama: President Mulino returned the adaptive AI governance bill (Bill 588) with a partial objection on 28 September (Panamá América); the summary had said it was awaiting signature.
  - Nigeria: the Senate committee chair said on 27 October that the digital-economy bill had reached third reading (National Assembly Library Trust Fund); no passage was found.
  - Sweden: AI Act authorities designated by government decision on 4 June 2026, until 31 December 2026 (the decision itself).
  - Norway: the AI Act bill is now aimed at the Storting in spring 2027 (Altinget). Luxembourg: the Council of State's opinion on Bill 8476 of 10 July 2026, with one formal objection (the opinion itself).
  - Brazil: PL 2338/2023 still awaits the rapporteur's report in the Chamber's special committee (the Chamber's record, read 29 November; Times Brasil). Indonesia: both AI presidential regulations were said in September to need only the President's signature (Kontan). Jamaica: the AI policy was still being drafted in mid-October (Gleaner).
  - Checked and unchanged: Bolivia's AI bill (no action found in the Chamber of Deputies), Costa Rica's AI bills, Pakistan and India (nothing adopted in November).
- **Key documents.** The 19 EU AI Act cards now link the regulation's official text on EUR-Lex rather than the Commission's policy page. Norway's strategy links the government's PDF; Portugal's links the government's strategy page, with a note, because the government's PDF is no longer online and the only copy is OECD.AI's.
- **Model codes.** No basis string had stopped matching (every country page was opened in a headless browser and its console read). The Dominican Republic's rules code moved from "none on record" to "own AI law or bill", on the strength of Decree 787-26, as the Vatican's decree already is.
- 17 source titles were put into the "Publisher - Headline (date)" form.
- **Not resolved.** Tunisia's 2021–2025 AI Roadmap still rests only on OECD.AI, and the GPAI membership claims (Malta and the GPAI agreement) still cite OECD.AI's GPAI page, the only published membership list. Switzerland, Denmark, Serbia, Malta, Bahrain, Lebanon and Kuwait were not re-checked for status changes, because the search allowance ran out. Most news-card sources still give the publisher name only, and about 760 titles have no date.

## Eighth audit and news update (22 Nov 2026)

- All 854 cited pages were fetched again and each claim's numbers and dates were compared with the text of its sources. 788 pages were read automatically and 3 more in a browser (Sweden's AI strategy page, the Council of Europe's notice on its AI convention and the Nordic Council's 2018 declaration). 62 sit behind bot checks, time out or return empty pages; none is bypassed, and each was read in an earlier audit. 1 was dead. Of 592 claims, 66 were flagged by the comparison and reviewed by hand; all but the ones below were differences of format (a date taken from the page's publication day, "US$ 400.000", "cuatro años y medio").
- **Group agreements were missing the larger countries added on 5 November.** Each fix rests on a source already cited:
  - GPAI: OECD.AI now lists 47 member countries, not 46. India (a founding member) and Brazil were added, so 26 nations on this site are members.
  - Bletchley Declaration: Brazil, India, Indonesia and Nigeria are on GOV.UK's list of the 28 countries and were added.
  - WAICO: Reuters names Belarus and Brazil among the 29 founding signatories; both were added.
  - San Francisco Declaration: India, already named in the text, was added as a member.
- **Pax Silica.** The State Department's page now lists the declaration's signatories. El Salvador, Finland, Greece, India, Norway, Panama, Qatar, Singapore, Sweden and the UAE were added beside Paraguay and Costa Rica, and the page is cited.
- **San Francisco Declaration re-sourced.** The State Department release that could not be found on 16 November is now online and confirms the date, the ten governments and the five working groups. It and The National were added and the badge went from 2 sources to 3+ on the agreement and on the Singapore, Qatar and UAE news items.
- **Dead link replaced:** Morningstar's copy of Firebird's 8 August 2026 press release (HTTP 404). The fact now cites the Armenian prime minister's office and the news item cites Zawya's copy of the same release.
- **Removed:** "for 2026–2028" from the Turkmenistan news item of 20 May 2026. The UNDP page it cites does not give the strategy's period; the fact beside it keeps the period, which UN APCICT's note supports.
- **Not reachable on 22 November, left in place:** the Lithuanian economy ministry's pages, Muscat Daily and the Ukrainian government portal (verification walls), AGBI (refuses the request), u.ae, edbmauritius.org, mtnima.gov.mr and two aiffp.gov.au pages (time-outs), asean.org (redirect loop). Eleven claims had no source readable by script; three of them were confirmed in a browser as above.
- Kosovo's readiness assessment is a Word file, so it was unpacked and read directly; its date (April 2026), Regulation No. 04/2026 and findings match the two facts that cite it.
- **News search, 17 to 22 November 2026,** covering every region and the five larger countries. 6 news items, 4 facts and 3 agreements were added, in `data/updates-2026-11b.js`:
  - Singapore: three National AI Missions for financial services, announced on 18 November (MAS, TNGlobal, Indiplomacy).
  - Greece: the bill on AI and algorithms at work tabled on 20 November (Greek City Times, Dnews, Parapolitika).
  - Fiji: the Civil Service AI Initiative launched on 20 November (Fiji Sun, an IANS report in the Free Press Journal).
  - Jamaica: the Cabinet-approved exploratory memorandum on AI infrastructure announced on 15 November (the Star and Gleaner counted once, Caribbean National Weekly, IRIE FM).
  - Dominican Republic: Decree 787-26 of 2 November approving an AI ethics code for public services (Diario Libre, Infobae). It fell inside the previous search window and was missed then.
  - India: a news item for its signature of the San Francisco Declaration.
  - Agreements: the UAE–Dominican Republic One Million AI Coders programme (The National, Hoy; Dominican Today translates Hoy and is counted with it); the US-led Joint Statement on AI Opportunity Partnership, with 54 countries of which 35 are on this site (State Department, ITIF); and the GCC AI Strategy approved by the Gulf digital-government ministers in late October (one outlet, marked single).
  - Checked and not added: Zimbabwe's AI charter and the Dutch AI vision (countries not on the site); Google's grant to IIT Kharagpur (a company, not a government act); Nigeria's reported use of AI in intelligence work (one outlet, no programme named); the UAE AI Office's training initiative for Arab women (the WAM page could not be read); Brazil's AI bill (no vote scheduled).
- The governance codes were not changed. Whether signing Pax Silica or the AI Opportunity Statement should move a country's bloc code is left for a separate review.
- 15 preview images were added for the new source pages, each checked to load.

## Seventh audit and news update (16 Nov 2026)

- All 794 cited pages were fetched again and every claim's dates, numbers and names were checked against them. 699 pages were read automatically, 86 sit behind bot checks or returned empty pages (they were read in a browser where a claim depended on them, and none is bypassed), and 9 could not be reached at all.
- **Re-sourced:** Benin's National AI and Big Data Strategy 2023–2027. The ministry's PDF link returns 404; the same file (68 pages, adopted 18 January 2023, 123 actions, CFA 4.68 billion) is now served by ASIN, the national digital agency, and the key document and the fact both point there. Kiribati's National ICT Policy 2019: UNIDIR's copy has been removed (HTTP 410), so the fact now links the Internet Archive's January 2024 capture, which opened in a browser; the archive's rate limit stopped the text being re-read by script.
- **Not reachable on 16 November, left in place:** belarus.by (refuses automated requests), economic.bg and radiomoldova.md (server errors), asean.org (redirect loop) and the Euronews page on Estonia's AI Leap (blocks scripts, reads fine in a browser). Each claim keeps at least one other live source except Belarus's 2024 remarks on AI, which were read in a browser in earlier audits.
- Dates derived from a page's publication day were re-confirmed by hand: the Bahrain Shura Council's approval on 28 April 2024 (GDN, published 29 April, says "yesterday") and the China–Laos centre on 23 February 2025 (China Daily, published 24 February, says "Sunday").
- The number check now ignores thousands separators, which removed most of the earlier false mismatches; the remaining ones are index scores inside PDF tables and were reviewed by hand.
- **News search, 27 October to 16 November 2026.** Searches covered every region and the five larger countries. 16 news items, 6 facts, 3 agreements and 1 key document were added, in `data/updates-2026-11.js`:
  - Singapore: the joint ministry statement on the US interim final rule of 16 November that requires licences for advanced AI chips going to Singapore, Malaysia, Thailand, Indonesia and Brazil (three outlets); GovTech's GovHarness for government AI agents (the minister's speech on two official sites, counted once, plus GovInsider); Singapore's signature of the San Francisco Declaration.
  - Indonesia and Brazil: the same US rule; Komdigi's description of the pending risk-based AI ethics regulation (CNBC Indonesia, Antara); the suspension of Brazil's R$959 million supercomputer tender on 29 October (Capital Digital and Rádio Plug Araucária both rest on the FACC notice, Convergência Digital covers the earlier postponement).
  - India: the release of EKA-1 and the Dhīr models (PTI, News On AIR, MediaNama). The reported push for home-grown models in critical sectors rests on unnamed officials in Business Standard and is described as under consideration.
  - Pakistan: the planning minister's restatement of the one-million-professionals target and seven AI centres (Dawn, The Nation).
  - Cyprus: the Council of Ministers' approval of the National AI Strategy 2032 on 10 November (Cyprus Mail twice, Politis). The key document is the July 2026 consultation text, since the approved version had not been posted.
  - Ireland: the informal EU leaders' meeting on AI in Dublin on 13 November (Department of the Taoiseach, RTÉ, Eunews).
  - Agreements: the Paris Call for AI safety and security (9 November; France, with twelve countries on this site among the signatories on the Élysée's updated list, though same-day reports name only six governments), the UK–Norway joint statement of intent on AI (12 November; GOV.UK, Xinhua), and the San Francisco Declaration of the Pax Silica coalition (15 November; ANI and Investing.com, both citing a State Department release that was not found online). Qatar's bloc code changed from "none on record" to "United States" on the strength of the declaration.
  - Checked and not added: the claim on several compliance sites that Bahrain's AI law has received royal assent (no official or news source confirms it; the bill remains before the Council of Representatives); a reported Qatar customs AI strategy for 2027–2030 (one outlet only); Kuwait's minister's remarks at a virtual conference; Fiji's youth AI readiness ranking (an index, not a government act).
- 18 preview images were added for the new source pages, each checked to load.

## Sixth audit (5 Nov 2026)

- All 775 cited pages were fetched again and every claim's dates, numbers and names were checked against them. 730 pages were read automatically and 13 in a browser. The other 32 sit behind bot checks, which are not bypassed, or are files that would not open; their claims rest on earlier audits.
- **Lesotho corrected.** The page said the AI Policy and Implementation Plan was published on 17 August 2026. No source says so: stakeholders validated the policy in 2025, OECD.AI lists it as proposed or under development, and 17 August was the first day of a strategy workshop. The fact, summary and stance were rewritten, and Lesotho's approach code changed from adoption first to aligning (counts are now 49 adoption first, 27 aligning).
- **Removed, because no current source carries them:** the sentence that Qatar's Cabinet approved the National Center for AI draft in September 2025; the note that no Norwegian funding decisions had been made by April 2025; Cuba's 2025 index score repeated in a 2026 news item.
- **Re-sourced:** the UAE's October 2017 strategy launch and its place in Centennial 2071 (UAE Ministry of Foreign Affairs, 17 Oct 2017); the UAE, Malaysia and Rwanda memorandum (the Bernama page no longer shows the article; replaced by the Dubai Future Foundation and Economy Middle East, which carry the same WAM release and count as one source).
- **Dead links dropped:** Eviden's Gefion press release (Denmark, still three independent sources) and the Chambers guide for Norway (still two).
- All 87 key-document links were checked. None is dead; 12 refuse automated requests but open in a browser.
- No news items were added in this audit.

## News pictures (5 Nov 2026)

Each news card shows the preview image that one of its source pages publishes for link previews (its `og:image`). The picture is loaded from the source's own server and credited under the card; nothing is copied into this site. An image is used only if it loaded when checked, is not shared by several different pages (a site logo) and is not tiny. 187 of 273 news source pages have one. A card with no picture, or whose picture fails to load, shows the country's flag.

## Verification levels

| Badge | Meaning |
|---|---|
| **3+ sources** (green) | At least 3 independent sources agree on the substance of the claim |
| **2 sources** (blue) | 2 independent sources agree |
| **1 source** (amber) | Only 1 source found. Shown, but flagged |

The badge counts independent sources, so it can be lower than the number of links listed (two pages from one organisation count once). In the data files the levels are still called `verified`, `corroborated` and `single`.

Pages from the same organisation count as **one** source. Primary sources (government releases, official documents, the publisher's own report) were preferred, then checked against independent coverage (news outlets and research bodies).

## Which sources count

Government and parliament sites, international organisations, established news outlets and recognised research bodies. Law-firm and consultancy pages, PR wires and Wikipedia are not used. Third-party AI-policy tracker sites (for example anuragverma.co, regulations.ai, levellers.ai, straitsai.institute, aipolicytracker.org), auto-generated regulation explainers, compliance-vendor blogs and personal blogs or newsletters are not used: they are not independent evidence, and several are projects much like this one.

## Index figures

These were read from the publisher's own data, not from secondary summaries:

- **Oxford Insights Government AI Readiness Index 2025**: the full rankings table (pp. 59–68) of the validated January 2026 report. The December 2025 release had errors, and many third-party sites still quote it (e.g. Estonia 19th, Uruguay 52nd, UAE 23rd).
- **Microsoft AI Diffusion**: the H2 2025 report appendix (PDF). Q1 2026 figures are from WAM and Telecom Review coverage. Q2 2026 figures are from Microsoft's 22 Sep 2026 release.
- **World Bank WDI**: population, GDP per capita and internet use, pulled from the World Bank API.

Since 21 October 2026 the overview no longer re-plots these datasets (the readiness heatmap, the Microsoft AI-use charts and the Stanford talent chart were removed). The comparison table keeps the Oxford Insights readiness rank as context, nation pages keep their stat tiles, and the overview links to each publisher's own report.

## Full audit (10 Oct 2026)

Every claim on the site was re-checked after the build:

1. All cited pages (~470) were fetched. A script extracted each claim's dates, numbers and names and tested whether every cited page contained them.
2. Each mismatch was reviewed by hand against the closest passage on the page.
3. Bot-blocked pages were opened in a browser where possible. Bot challenges (e.g. Bloomberg, gov.mt) were not bypassed, and readable independent sources replaced them.
4. Details no readable source supported were removed, and badges were lowered where three independent confirmations could not be found.
5. Articles that republish another outlet's text word for word count as one source.

## Fourth batch (12 Oct 2026)

The 25 nations added on 12 October 2026 went through the same audit before publication. All 140 cited pages (out of about 210 read during research) were fetched, every claim's dates and numbers were checked against them, and each claim the script could not confirm was reviewed by hand. Index figures (Oxford Insights, Microsoft, World Bank) were taken from the parsed source tables, not typed in. Several of these nations have little independent coverage, so more of their claims carry a single-source badge. Two outlets carrying the same wire report (for example the Vientiane Times story on Laos's draft AI strategy) count as one source.

## Fifth batch (13 Oct 2026)

Six African nations (Libya, Congo, Gabon, Djibouti, Eswatini, Lesotho) were added through the same audit: 27 claims, each checked against its cited pages, with the seven the script could not confirm reviewed by hand. Where only one source carries a detail (for example the cost of Gabon's data centre), the claim says so in a note. Microsoft's figure for Congo (7.8%) is a Central Africa regional estimate shared with Cameroon, Chad, the Central African Republic and DR Congo.

## Sixth batch (14 Oct 2026)

25 more nations were added through the same audit: 84 claims, each checked against its cited pages, with the ones the script could not confirm reviewed by hand. Four pages that block automated requests (two Antigua News Room articles and two UNDP pages) were read in a browser and are marked as such. Many of these states, especially microstates and Pacific and Caribbean islands, have little independent coverage, so a large share of their claims carry single-source badges. State media (for example in Belarus and Nicaragua) are flagged in notes.

During this batch the overview's EU AI Act highlight was corrected. It had said Norway and Iceland were already bound through the EEA; the Act is still under scrutiny for incorporation into the EEA Agreement, so the highlight now counts EU members only and lists the EEA states as pending.

## Reliability pass (20 Oct 2026)

- Sources that block automated requests were re-read through archived copies on the Internet Archive's Wayback Machine where one existed, or opened in a browser. Bot checks were never bypassed; where a page stayed blocked (for example some Lithuanian, Finnish and Norwegian government pages behind Cloudflare), the claim was checked against its other sources, and a further source was added where one was needed.
- Weaker sources were replaced where a stronger one exists: crypto-news sites for El Salvador's AI law and NVIDIA letter of intent (now Diario El Mundo and DCD), two AI-news newsletters for the France–UAE framework (now Reuters via AGBI and Computing), a newsletter for Bahrain's AI policy (now the iGA's own release, which also corrected the policy's name and date to the National Policy for the Use of AI, 27 July 2025), and small AI-news sites for the Firebird factory opening in Armenia (now Armenpress and ARKA). Norway's digitalisation strategy gained an Altinget report confirming its 26 September 2024 launch.
- Details that turned out to rest on one outlet were flagged in a note or the badge was lowered: the AWS scholarships in the Dominican Republic and the UAE's 70% faster-lawmaking projection. Uruguay's Latin American AI Index fact now uses the 2026 edition, which has primary and independent sources.

## Coded governance model (4 Nov 2026)

To compare nations, each is coded on four questions. The codes are in `data/models.js`; the site shows them on each nation's page (with the facts they rest on), on the Nations map and table, and counts them on the Findings page.

| Question | Codes | Rule |
|---|---|---|
| Approach: what leads its AI policy? | Rules first · Adoption first · Aligning · No AI policy yet | Rules first: binding AI rules lead (a law or bill of its own, or a national law and regulator set up to enforce an inherited one, carries more weight in its record than any strategy). Adoption first: a national strategy, programme or investment to use and build AI leads. Aligning: no adopted strategy or law of its own yet; its policy so far is a treaty, a regional position or EU alignment, or work led by an outside body (UNESCO, UNDP, World Bank). No AI policy yet: none of these on record. |
| Rules: where do its AI rules come from? | Own AI law or bill · EU AI Act · Regional body or treaty · None on record | Applied in this order: an AI-specific law of its own (in force, before the legislature or being drafted); the EU AI Act (EU members, and EEA states once it is added to the EEA Agreement); membership of a regional body that has adopted an AI framework (African Union, CARICOM, Pacific Islands Forum, ASEAN, CIS) or signature of the Council of Europe AI convention. |
| Compute: where does its AI computing power come from? | National · Shared · Foreign partner · None on record | National: a state-owned or state-backed facility in the country. Shared: hosts or has joined a EuroHPC AI Factory or a consortium supercomputer. Foreign partner: built, owned or paid for mainly by a foreign company, government or donor. |
| Bloc: which outside power is it tied to on AI? | Europe · United States · China · More than one · None on record | Europe: EU or EEA member, Council of Europe convention signatory, or EU-led alignment work. United States: a government-to-government AI agreement. China: a government AI agreement, or membership of WAICO or the SCO AI memorandum. Deals with single European states, Gulf states, India, Japan or South Korea do not count as a bloc. |

- A code is an editorial reading of the sourced facts, not a fact. Each code lists the facts, agreements or memberships it rests on.
- Approach is the one judgement call. The other three follow the fixed rules above. EU, EEA, African Union, CARICOM, Pacific Islands Forum and ASEAN memberships are taken as given.
- "None on record" means the site holds no sourced fact. For compute this is often a gap in coverage (for example, several EU members take part in AI Factories that the site does not yet record), so the compute finding is a pattern among the nations with a facility on record, not a census.
- Counts on 4 Nov 2026: approach 50 adoption first, 12 rules first, 26 aligning, 33 no policy yet; rules 10 own, 23 EU AI Act, 62 regional or treaty, 26 none; compute 6 national, 11 shared, 5 foreign partner, 99 none; bloc 30 Europe, 6 United States, 6 China, 3 more than one (Serbia, Georgia, Uruguay), 76 none.
- Map colours: each question has at most three coloured values plus neutrals, because only three categorical colours stay distinguishable for colour-blind readers when any two can sit side by side on a map.

## Fact topics (4 Nov 2026)

Facts were filed under 48 labels, more than half of them used once. They are now filed under ten: Strategy & readiness (116), Regulation (54), International (35), Public sector (28), Institutions (27), Compute & infrastructure (23), Skills & education (22), Economy (21), Research & models (11), Society & ethics (7). Readiness assessments and index standings sit with strategy; voluntary governance frameworks and certification with regulation; company partnerships, funding and adoption figures with economy. No fact's text, date, sources or badge changed.

## Findings page (4 Nov 2026)

The Findings page states six claims. The wording is fixed, but every number in it is counted from the data each time the page is drawn, and each group opens to the nations behind it. The "outside bodies" count is a text search of the facts for UNESCO, UNDP or the World Bank, and links to the matching fact for each nation.

## Key documents

Each nation page lists up to two key documents: the national AI strategy or policy, an AI law, or official guidance. Each card links to the document itself, normally the issuing government's PDF, reached by following OECD.AI entries, press releases and ministry pages back to the file. Where a government publishes the document only as web pages (Uruguay's strategy, New Zealand's Public Service AI Framework, the UAE AI Charter) or has not posted it at all (Bahrain's AI policy, Oman's programme, Papua New Guinea's draft strategy), the card links the official page and its note says so. Belgium's AI 4 Belgium report links an archived copy because the original link no longer works. EU member states also list the EU AI Act, linked to the European Commission's AI Act page because EUR-Lex links were redirecting to its front page. Every file was opened and its first pages read on 20 October 2026; files on sites that block automated checks (Finland, Norway, the UAE and the Council of Europe) were checked through Internet Archive copies. Stand-ins that were not the document itself (OECD.AI summaries and European Commission country reports) were removed, so Mauritius, Tunisia, Lesotho, Libya, Hungary, Bulgaria, Latvia, Cyprus, Malta and Estonia now list fewer or no national documents until an official file can be found. 45 nations have at least one document listed. Each file also shows a "From" link: the page that publishes or links it where that was confirmed (for example the Czech ministry's press release), otherwise the issuing body's website.

## Fifth audit and news update (26 Oct 2026)

- All 782 cited links were fetched again; 767 loaded, and the 15 pages that block automated requests were read from the copies and Internet Archive snapshots saved on 24 October. Every claim's dates, numbers and names were checked against its sources again; the five claims the check now rated lower than on 24 October were all cases where a page that blocked automated requests had been read in a browser two days earlier, and were left as reviewed. No source was removed and no badge changed.
- Key-document links: all 110 were requested. The 35 that refused automated requests are all on sites that do so by policy (the European Commission, the Council of Europe, the UAE, Finnish, Norwegian, Swedish, Lithuanian and Azerbaijani governments); the Council of Europe and Azerbaijan PDFs download normally in a browser. None is a dead link.
- **New since 24 October:** Paraguay formally signed the Pax Silica declaration at the US State Department on 23 October, as its 26th signatory (three Paraguayan outlets); the Collaborations entry now records both the June summit and the October signing. Singapore's Anthropic memorandum gained Anthropic's own announcement as a second source, which also reports that more than 1,500 GovTech engineers use Claude Code. The news search covered all regions for 24–26 October; the Dubai AI Festival (26–27 October) produced no government decision by the cut-off.

## Fourth audit and news update (24 Oct 2026)

- All 788 cited links were fetched again. 683 loaded on the first pass. For the pages that block automated requests, 48 copies saved in the 20 October audit and 41 Internet Archive snapshots were used, and the rest were read in a browser where needed. Each claim's dates, numbers and names were checked against its sources, and every claim the check could not confirm, and that was new, changed or had lost a source since 20 October, was reviewed by hand.
- **Sources removed under the source rule** (51 citations): Digital Watch (dig.watch), the CADE civil-society policy feed and Lingua Sinica (policy trackers), the Future of Life Institute's AI Act site (a tracker), MENAFN and Devdiscourse (aggregators), Middle East AI News and Africa AI News (one person's Substack newsletters), and Access Partnership, Grant Thornton, BDO and Cullen International (consultancy content).
- **Replacements** for the six claims left without a source: Latvian Public Media and Research Latvia for Latvia's AI Centre Law (now dated to the final reading on 6 March 2025), CMS and Chambers for Hungary's AI Act law (the exact start date was dropped, since only trackers gave it), Lex Mundi for Liechtenstein's EEA position, and Matangi Tonga for Tonga's Privacy Bill (an Electronic Transactions Act could not be confirmed and was removed). Finland's official law database (Finlex) now backs the Act 1377/2025 claim.
- **Badges corrected:** 34 badges were lowered to the sources left after the removals, and 7 more were lowered because several pages from one organisation had been counted separately (Uruguay's 2019 strategy, Gabon's AI Days, two Estonian items, Singapore's first strategy, Jamaica's AI task force, Djibouti's forum and Moldova's AI programme). One badge went up (Liechtenstein's AI strategy, which gained a second source).
- **Dead links:** nine EU AI Watch country pages and three UN Economic Commission for Africa pages on Gabon were taken down; they now link to Internet Archive copies, labelled as such. No key-document link was broken. Some document sites (the European Commission, the Council of Europe, the UAE, Finnish, Norwegian, Swedish and Lithuanian governments) refuse automated requests but open in a browser.
- **New since 20 October:** the 2026 Latin American AI Index scores for Panama, El Salvador, Trinidad and Tobago, Paraguay, Jamaica, Cuba, Bolivia and Honduras; Qatar's National Center for AI (Cabinet Decision 34 of 2026, ratified 19 October); Singapore's S$45 million fund for AI in manufacturing (21 October); Rwanda's AI agency being brought into operation (22 October); and Jordan's first AI compute platform, Klstrai (15 September, missed earlier). The news search covered all regions for 20–24 October.

## News update (20 Oct 2026)

Region-by-region searches for 10–20 October 2026 added nine news items, each checked against its sources: the 2026 Latin American AI Index for Uruguay, Costa Rica and the Dominican Republic (published by CENIA and ECLAC on 20 October), Anthropic's AI safety memorandum with Singapore, Abu Dhabi's $3.5 billion AI-government investment and TAMM Global, France–Kuwait data and AI cooperation, Finland's classified-information AI pilot, Fiji's push for responsible-AI standards and New Zealand's election split on AI regulation. Candidates left out: items dated before 10 October, company-only deals with no government party, and reports that could not be confirmed (an Iceland AI proposals report whose date could not be checked, and the UAE's WEF prize, which is an event rather than policy).

## Third audit (20 Oct 2026)

- Every cited link (about 760) was fetched fresh and every claim, news item and collaboration re-checked against its sources; the 140 or so that the automatic check could not fully match were reviewed by hand, and pages that block automated requests were read in a browser. No page behind a bot check was bypassed.
- Sources removed under the source rule: Digital Policy Alert (a policy tracker), Nemko (compliance-vendor explainers), AI Baltics (an AI-law aggregator), Peter Fisk (a personal blog), Frank Group, Vistra, MindTitan, Singapore Legal Advice and Global Relay (consultancy and vendor content), Mappr (republished Microsoft's table) and Wikipedia. Also dropped: a dead Sierra Leone ministry page, a Jordan Times page behind a bot check, and a Hespress report that said only that Malta wanted to join GPAI.
- 16 badges were lowered to match the sources left. Replacements were added where a primary or news source exists: the US Commerce Department for the US–Uruguay memorandum (dated 10 April 2024, not 11), Jordan's digital-economy ministry and Jordan News for the HUMAIN memorandum, OECD.AI for Malta's GPAI membership, DPL News for El Salvador's 20%-of-GDP goal, Derasat for the UAE AI Charter, and Telecom Review for the Q1 2026 Microsoft figures.
- Removed: São Tomé and Príncipe's $10 billion "AI nation" memorandum (only a crypto news blog reported it) and the number of design meetings behind Uruguay's Instituto Vidart.
- CONATEL's website (Haiti) could not be reached; its one claim is kept with a note.

## Second audit (14 Oct 2026)

- Every cited link (about 730) was fetched again and every claim re-checked against its pages; mismatches were reviewed by hand.
- Every Oxford Insights rank and pillar score, Microsoft usage figure, World Bank statistic and Stanford AI Index talent figure was re-checked against the dataset. All 101 nations matched.
- Tracker, vendor-explainer and personal-blog sources were removed. 65 claims kept other credible sources (badges recalculated), about 10 were re-sourced, and 28, mostly "country X has no AI law" statements only trackers supported, were deleted. Summaries were edited to match.
- Corrected: Panama (strategy approved by Cabinet on 11 August 2026; an unverified resolution number removed), Sweden (an October 2025 inquiry proposing PTS as lead authority, not June 2026 interim authorities), Slovenia (National AI Strategy to 2030 adopted 5 March 2026), Greece (Daedalus not yet in full service), Georgia (news summary), and a Singapore MAS item whose cited OECD page no longer exists.
- Removed as unconfirmable without trackers: Hungary's 2026 decree moving AI supervision, Croatia's missed AI Act deadline, Malta's "72 actions", and several exact dates and decree numbers (Czechia, Slovakia, Congo, Maldives).

## News feed ranking

In every sort (relevance, newest, oldest), items confirmed by two or more independent sources are listed first and single-source items after them (owner's request, 5 Nov 2026).

The news feed sorts by date (newest or oldest) or by relevance. There is no click or popularity data, so relevance is computed from each item's own text, sources and date. It is the average of three signals, each scaled from 0 to 1 across the items being ranked, plus a small bonus for 2 or 3+ independent sources. Each item shows the signals that placed it.

- **Trending:** items are matched to themes (strategies, laws, data centres and compute, partnerships, skills, AI in government services, rankings, safety and misuse, investment, China and WAICO). A theme's heat is the number of items on it, weighted by recency (roughly a 30-day decay). An item's trending score is its own recency (roughly a 3-week decay) times one plus the heat of its themes. The hottest themes over the last 60 days are shown as filters.
- **Impact:** keyword points for a law or binding rule adopted (5), a strategy or policy decision (4), billion-scale money (4), a new public body (3), million-scale money, compute infrastructure or an international agreement (2 each), minus 1.5 for events and trainings.
- **Insight:** points for data or an assessment such as an index, ranking, survey or report (3), a percentage (1.5), a comparison (1), up to three specific figures (0.75 each) and a noted caveat or source disagreement (1.5).

These are simple rules, not editorial judgements of importance.

## The last 19 nations (21 October 2026)

To cover every sovereign state under 15 million people, 19 more were added: Timor-Leste, Vanuatu, Samoa, Kiribati, Micronesia, the Marshall Islands, Nauru, Tuvalu, Turkmenistan, Cuba, Dominica, Saint Vincent and the Grenadines, South Sudan, the Central African Republic, Eritrea, Guinea-Bissau, Equatorial Guinea, Kosovo and the Holy See. Israel stays excluded, and territories (such as Puerto Rico, Greenland and Hong Kong) are not included. The list was built from the World Bank's population data (economies under 15 million, minus territories), plus the Holy See, which the World Bank does not cover.

- Index figures were read from the publishers' own files: Oxford Insights ranks and pillar scores from the validated 2025 report's table, Microsoft's H2 2025 figures from its report appendix, and World Bank figures from its API. Oxford Insights does not rank Kosovo or the Holy See, and the World Bank has no data for the Holy See; their pages say so instead of showing a number. Microsoft figures for South Sudan, Eritrea, the Central African Republic, Guinea-Bissau and Turkmenistan are shared regional estimates and are labelled as such.
- Every source was fetched and its key details checked by hand. Pages that block automated requests (Diario de Cuba, Ecofin, Natural Resources Canada) were read in a browser or from an Internet Archive copy, and say so in a note. Republished copies (PINA's copy of a World Bank release, a UN legal database's summary of a gazette) count as one source with the original.
- Two regional decisions are shared by several of these nations: the Pacific Islands Forum's endorsement of AI principles (September 2026, also added as a group on the Collaborations tab) and the African Union's Continental AI Strategy (July 2024).
- Left out: a reported AI centre of excellence in the Central African Republic, found only on a press-review site that republishes other outlets; a claim that Nauru has a "national digital transformation strategy", which no government source confirmed; the Marshall Islands' 2025 digital identity law, whose official text could not be read; and Dominica's membership of the World AI Cooperation Organization, which Chinese state media implied but did not state.
- Collaborations: Cuba was added to WAICO (Reuters names it among the 29 founding signatories), Dominica and Saint Vincent and the Grenadines were added to the CARICOM roadmap entry as CARICOM members, and a Pacific Islands Forum AI principles group was added.

## Collaborations tab

The Collaborations tab lists only agreements between governments: two-country deals (memorandums, joint centres, compute or research agreements) and groups of countries (shared supercomputers, treaties, regional bodies). Deals with companies and projects run by development agencies are not on this tab; they stay on the nation pages.

Entries that match a claim already on a nation's page keep its text, badge and sources. New entries went through the same checks: fetched and token-checked, with every flagged mismatch reviewed by hand. Pages that block automated requests (IMDA, the Australian industry department, the Danish Data Protection Authority and the Council of Europe) were read in a browser and are marked so in the entry's note. Group entries rest on the strongest source for the group, and a note says when a single country's membership rests on one source.

Candidates dropped because no government or news source confirmed a country-to-country AI agreement: Qatar–United States, India–Mauritius, Bhutan–India, a Malta bilateral, Qatar–South Korea and Lithuania–Taiwan. (The Shanghai Cooperation Organisation was dropped in the first round and added in the second, once its September 2026 memorandum on AI was reported.)

A second round (14 October 2026) added 26 entries, from 25 to 51. Left out in that round: deals where one side was a company or an association rather than a government (Jordan–HUMAIN, Azerbaijan–Presight, a Saudi–Kuwaiti association MoU), a Georgia–Japan digital memorandum that mentions AI only in passing, a New Zealand–Korea joint statement, and anything involving Israel, which this site does not cover. ZDNet's report on the Singapore–US crosswalk no longer loads, so that entry rests on Singapore government sources, counted as one. Pages that block automated requests (the Nordic Council of Ministers, the Swedish government, ASEAN and Ukraine's Cabinet of Ministers) were read in a browser; Georgia's 1TV, which shows a bot check, was not used.

A legitimacy check on 21 October 2026 re-read every entry to confirm that it is an AI agreement between governments, with sources that say so. Three were removed, from 51 to 48: Laos–China health AI (the Lao health ministry's partners were three Chinese companies, not the Chinese government), Haiti–Malaysia (a memorandum between the two telecom regulators that is not about AI; it stays on Haiti's page as a telecom fact) and the SICA regional entry (a digital-strategy presidency, not an AI agreement). Two were corrected: Serbia was added to WAICO, as one of the 29 countries that signed its founding agreement in Shanghai in July 2026; and the CARICOM entry now describes COTED's July 2026 endorsement of the UNESCO Caribbean AI Policy Roadmap, with a note that it rests on one newspaper column and that no CARICOM or UNESCO release confirming the date was found. Entries kept on a single source are badged as such: CARICOM, Georgia–South Korea, UAE–UK, UAE–India, Singapore–France, UAE–Malaysia–Rwanda, Ukraine–UK–Estonia and Singapore–US. The Laos–China AI centre entry is with the Guangxi regional government, not the national one, and says so.

On the map, a solid line joins the two countries in a bilateral deal. A dashed line runs from each group member to the group's host or coordinator, which is a placement choice, not a claim about who leads. Partner countries that are not on the site (for example the United States, France and China) appear as hollow dots.

## Link check

All ~340 source URLs were requested programmatically. Broken links (404) were replaced with verified alternatives. Some publishers (Bloomberg, gov.mt, uaecabinet.ae, MaltaToday, openai.com and others) block automated requests (403) but open normally in a browser.

## Corrections made during checking

- Denmark's deepfake copyright bill was introduced in October 2026. Some sites report it as already law.
- Luxembourg's AI Act bill 8476 is still pending. One database lists it as a 2024 law.
- The UAE's 'first strategy' (Oct 2017) and its full National AI Strategy 2031 (Cabinet, Apr 2019) are separate steps.
- The UAE AI & Data Authority was approved on **14 June 2026**, not September.
- The UAE AI strategy was **launched in Oct 2017**, and the full **National AI Strategy 2031** was adopted by Cabinet in **Apr 2019**.
- Estonia's AI Leap expansion to vocational schools, announced for Sep 2026, is now only "being considered".
- A reported $17.5M Gates Foundation commitment to Rwanda's AI hub could not be confirmed and is excluded.

## Limits

- The 115 nations added after the first six have 1–5 key facts each, not full profiles. Some of the smallest (Eritrea, the Marshall Islands, Micronesia, Nauru) have almost no public AI activity, and their pages say so rather than padding them out.
- Microsoft reports one shared figure for several West African countries (Benin, Sierra Leone, Togo, Liberia, Mauritania) for Guyana, Suriname, Venezuela and French Guiana, for Congo and its Central African neighbours, for Tajikistan, and for Burundi. Nation pages label these as regional estimates.
- Map boundaries are Natural Earth 110m. They are approximate and don't imply any position on disputed borders. Tiny states are shown as dots.
- This is a snapshot. Full research ran to 10 Oct 2026 (12–14 Oct for the last three batches). A news update on 20 Oct 2026 searched each region for developments from 10 to 20 October and added nine items; it was not an exhaustive nation-by-nation search, so smaller nations may have recent news that is not here. The news feed does not update itself.
- Summaries and "stance" lines are editorial synthesis.
- Programme-reported figures (e.g. AI Leap teacher usage) are not independent evaluations.
- Disclosure: compiled by Claude (Anthropic). Anthropic is party to agreements described here (Rwanda MOU, Estonia AI Leap talks). Those facts rely on both parties' public statements.
