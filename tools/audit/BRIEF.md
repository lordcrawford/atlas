# Audit brief for agents (Archipelago)

Site: this repository (vanilla JS; data in `data/*.js`, loaded in the order of the `<script>` tags in index.html; later files add to or change earlier ones). Read METHODOLOGY.md's newest audit entry first, including its "Not resolved" list.

Your prompt gives: **TODAY**, the **WINDOW** (dates of the news search), your **SET** name, your countries, a search budget, and a file of links that failed an automated check.

You have two jobs for each country in your set.

## Job 1: new sources in the WINDOW
Find what happened in each country's AI policy in the WINDOW, and anything important from earlier that the site is missing.
- **News**: government AI actions: strategies, laws or bills moving, regulators, AI institutes, government-backed compute or data centres, public-sector AI, major state-backed investment. Not company product news unless a government is a party.
- **Status changes**: if a pending bill, strategy or plan moved (passed, signed, vetoed, adopted, launched, lapsed), add a fact.
- **Agreements between governments** about AI (new bilateral memoranda, a country joining a group): DO NOT write these. List them in your report with sources and URLs.
Skip a country quickly if nothing turns up. Most small states will have nothing. Do not pad.

## Job 2: audit what is already there
Print each country's full merged record first:
```
node tools/audit/show.js <id>
```
It prints the summary, stance, glance, every fact and news item (with the file each came from), its key documents and its model codes. Then check, in this order:
1. **Items added in the previous audit** (the newest `data/sweep-*.js` files) have had no independent check. Open their sources and confirm dates, numbers, names, and what was actually decided versus proposed.
2. **Claims that are now false or stale.** The summary, stance and glance first, then the facts. Look hard at anything that says pending, draft, expected, planned, "will", "is preparing", "has not yet", "first reading", "consultation", and at rankings, money and dates. Has it moved? Does a later fact on the same page contradict it? Does the summary still match the newest facts?
3. **Claims the source does not support.** Spot-check what matters most: the summary and stance, the facts the model codes rest on, each key document link.
4. **Thin records** (three facts or fewer): an older strategy, law or body may simply be missing. Look for it.
5. **Banned sources and dead links.** Replace any banned source with an allowed one that supports the same claim; if none exists, cut the source, and if that leaves a claim unsupported, cut the unsupported part. Re-level the item. For links in your failed-links file: many are false alarms (sites that block scripts). If one is really dead, use an Internet Archive copy (end the source title with "(Internet Archive copy)") or a replacement.

## Sourcing rules (strict)
- Read every source yourself. Never rely on memory or a search snippet.
- Allowed: government, ministry and parliament pages, gazettes, intergovernmental bodies (UN agencies, EU institutions, AU, World Bank), state news agencies, established news outlets.
- NOT allowed: AI-policy trackers and aggregators (OECD.AI etc.), vendor explainers, law-firm or consultancy pages, legal publishers and directories, trade lobbies, crypto media, personal blogs, Wikipedia, PR wires re-hosting company releases.
- Never bypass a CAPTCHA or bot check. Internet Archive copies of official pages are fine.
- Use WebSearch and WebFetch only. Do not use other search engines or RSS feeds to get around a search limit. The search allowance is shared by all agents: do not exceed your budget, and prefer WebFetch on known official pages (ministry news pages, parliament bill pages, gazettes) over searching.
- Levels count INDEPENDENT sources (same organisation, or one outlet copying another, counts once): 1 = "single", 2 = "corroborated", 3+ = "verified". Keep "dataset" where it is already used.
- Source titles: `Publisher - Headline (D Mon YYYY)`.
- Before adding anything, check it is not already on the site (grep the URL and the topic in `data/`).

## Writing style
Plain, neutral, specific. Short sentences. No hype words ("landmark", "historic", "groundbreaking"), no em dashes, no "This marks...". Headlines in sentence case, under about 70 characters. Summaries one or two sentences. Dates as YYYY-MM-DD.

## How to write your changes
**New items** go in one new file only, `data/sweep-<TODAY as YYYY-MM-DD>-<SET>.js`:
```js
// Archipelago: news sweep and audit, <TODAY>, <SET>. Same rules as METHODOLOGY.md.
(function () {
  const A = window.ATLAS;
  const S = (t, u) => ({ t, u });
  const nation = (id) => A.nations.find((n) => n.id === id);
  const addNews = (id, ...items) => { const n = nation(id); if (n) n.news.unshift(...items); };
  const addFacts = (id, ...items) => { const n = nation(id); if (n) n.facts.unshift(...items); };

  // ---- Country
  addNews("xx", { date: "2026-12-09", title: "...", summary: "...", level: "single", sources: [S("Publisher - Headline (9 Dec 2026)", "https://...")] });
  addFacts("xx", { topic: "Regulation", date: "2026-12-09", text: "...", level: "single", sources: [S("...", "https://...")] });

  // Preview pictures: a photograph from the source page itself, keyed by that source URL. Download the picture and
  // LOOK at it before adding it. Never a logo, crest, letterhead, banner of text, site default card or icon: a
  // page's og:image is often one of these (press-release pages commonly give the issuer's logo). When it is,
  // use the first real photograph in the article body instead; if the page has none, add no picture.
  Object.assign(A.images, { "https://source-page-url": "https://its-og-image-url" });
})();
```
Fact topics (pick one): "Strategy & readiness", "Regulation", "International", "Compute & infrastructure", "Institutions", "Public sector", "Skills & education", "Economy", "Research & models", "Society & ethics".
A news item that changes the record (a law passed, a strategy adopted) usually gets a fact too; the two can share a sources array.

**Corrections to existing entries** (summary, stance, glance, fact text, sources, levels, notes): edit the entry in place in the file `show.js` says it came from, with the Edit tool only. Rules:
- Edit only entries for your own countries. Other agents are editing the same files for other countries at the same time, so Read the lines again right before each Edit, change only the exact text you need, and never rewrite, reformat, sed or script-replace a whole file.
- **Never change a news item's `title` or `date`, a key document's URL, or an agreement's `id`.** Readers' saved notes are keyed on them. If one is wrong, report it to me. Leave `noteKey` and `keyU` fields alone.
- Never delete a whole fact or news item. If one is false, report it to me with the evidence.
- Where a fact was true when written but has since been overtaken, leave it as history and add a new dated fact. Fix the summary, stance and glance so they describe the current position.
- Keep the first 30 characters of a fact's text unchanged where you can: the model codes find facts by how their text starts. If you must change them, say so in your report.
- Do not touch index.html, app.js, data/models.js, or any file outside data/. Do not run git.

## Check before finishing
- `node --check` passes on your new file and every file you edited.
- `node tools/audit/show.js <id>` loads without errors for each country you changed (it loads new sweep files even before they are in index.html).

## Report (compact, no preamble)
- Corrections made, one line each: country, what was wrong, what it says now, the source.
- New items, one line each: country, date, headline, level.
- Countries checked with nothing new (list ids).
- Agreements found (parties, date, sources with URLs).
- Changes that should alter a country's model codes, with the fact they rest on.
- False news titles or dates, wrong document links, or items you think should be removed, with evidence.
- Anything you could not check.

## Shared figures (lead only)

Run `node tools/update-datasets.js` once per audit. It refreshes the readiness ranks, AI use and World Bank figures in `data/datasets.js`. Regional passes leave those figures alone, but should report any summary that quotes an old rank.
