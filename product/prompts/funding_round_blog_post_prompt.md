# Prompt: Write a Blog Post About a Startup Funding Round

**Before writing, read [_writing_rules.md](_writing_rules.md). Its rules override everything below: no research-process language in the article, unverified facts are left out unless the author approves, and the text must not read as AI-written.**

Use this prompt to generate an analytical blog post about a startup funding round in the data/AI space.

---

You are writing a technical business blog post about a startup funding announcement.

## Objective
Write a concise, insightful post that explains:
1. What problem the startup is addressing
2. How its product/technology solves that problem
3. How it compares to main competitors
4. Why this funding round matters strategically
5. How prior rounds and investor quality shape confidence

## Required Tone and Style
- Analytical and technical, but readable to business and technical audiences
- Specific and evidence-driven; avoid hype and generic claims
- Clear section headings and short paragraphs
- No invented facts, metrics, or investor names

## Title
The title says what the startup does. It is not about who backed it or how much is known about the money.

- Standard form: `<startup> raises <amount> to <what it does>`. Example: "Edelbyte raises $70M to build search and analytics for AI agents".
- If the amount is not public, leave it out of the title. Write `<startup> raises funding to <what it does>`, or, when the company has announced nothing, just say what it does: "turbopuffer builds search for AI apps on object storage". Never write "undisclosed", "unknown" or "amount not public" in a title.
- Do not put the investors, the founders' past or the round name in the title. Examples of what not to write: "X is backed by Thrive and Lachy Groom", "from the people who built Y" (it sounds like they funded it). The round and the lead investor go in The Round section.

## Required Structure

New structure since December 2026. The samples are [Databricks](../../blog_posts/fund/053_FUND_databricks_4b_round.md), [ClickHouse Series E](../../blog_posts/fund/050_FUND_clickhouse_500m_series_e.md) and [Eon](../../blog_posts/fund/049_FUND_eon_250m_round.md), which shows the About section. Older funding articles still use the previous structure (Technical Overview first) until they are migrated. The page layout no longer shows a facts block above funding articles, so the article must carry its own.

Every block of text sits under a heading. No paragraph or image comes before "The Round".

### 1. The Round (always first)

Start with this exact list. Keep the labels and the order. Wrap the amount and the valuation in `<span class="num">`, which shows them in the color of the article type (green for funding).

```md
## The Round

- **Round:** {{round name, as the company calls it; "Strategic funding, no series named" when there is no letter}}
- **Amount:** <span class="num">{{amount}}</span>
- **Valuation:** <span class="num">{{valuation}}</span>
- **Investors:** {{lead first, marked (lead), then the main others}}
- **Announcement:** [{{company}}, {{Month D, YYYY}}]({{URL of the announcement, ideally the company's own}})
```

- If the amount or the valuation is not public, write `Undisclosed` without the span.
- Do not add other lines (no "Startup", no "Problem Area").

#### What was announced (a `###` heading in the article)

A subsection under The Round. It holds the facts of the round and nothing else: what this round changes or reveals. It does not explain what the company does. The samples are [Eon](../../blog_posts/fund/049_FUND_eon_250m_round.md) and [Edelbyte](../../blog_posts/fund/040_FUND_edelbyte_70m_seed_series_a.md).

The section always starts with an image: the announcement image from the company's post, or from the lead investor's post, or the press release, with a caption that names the source. Look for it before writing (the page's `og:image` is usually it). Use a generic site banner only when no announcement image exists.

What goes here, in this order, each only when known:

1. Timing and valuation: how long since the previous round, and how the valuation moved.
2. Numbers the company disclosed: revenue or run-rate, growth, customer count, employees. Mark them as the company's figures.
3. What the money is for, in one sentence.
4. Board or investor changes, in one clause (for example, a new board member).
5. A short observation about the round itself, when there is one: the round was brought forward, the company stopped naming its rounds.
6. A pointer to a product launched with the round: "Hex also released Hex 4.0, described below."

What does not go here, and where it goes instead:

- The problem, the pitch, how the company describes itself: `### The problem` or `### How they solve it`.
- Quotes from the CEO or the founders about the problem, the market or the product: `### The problem` or `### How they solve it`. They are good material, in the right section.
- Quotes from the investors about the company or the founders: `### The problem` or `### How they solve it`, where they support a point. Leave them out when they are only praise.
- Named customers, customer results, product lists: `### How they solve it`.
- Product diagrams and screenshots: `### How they solve it`. The only images here are the announcement image or a chart of the numbers in point 2.

A quote stays here only when it is about the round: why the company raised now, or what the money is for. Keep the section to 40 to 120 words. Do not repeat the title or The Round list.

#### Previous rounds (a `###` heading in the article)

A subsection under The Round, after What was announced. Always include it. Use a table of the earlier rounds only, without the current one:

```md
| Date | Round | Amount | Valuation | Lead | Source |
|---|---|---|---|---|---|
| Mon YYYY | Series X | $... | $... or empty | ... | [Company](url) |
```

- Mark a valuation that the company did not confirm as "reported".
- Link an earlier round to our own article about it when there is one.
- One or two sentences under the table are fine when they add something (a spin-out, an acquisition announced with the round).
- This section is an exception to rule 3 of the writing rules: if there is no reliable information about earlier rounds, keep the heading and say so plainly, for example "TextQL's earlier rounds were not announced by the company or reported by a trusted outlet." Do not fill the table from aggregators.

### 2. About {{company}} (background)

For readers who do not know the company. It opens with one or two sentences on what the company is. For seed and Series A rounds, a short paragraph on the founders follows (see Founders below). Then these subsections:

- `### The problem`: the pain point, with concrete examples.
- `### How they solve it`: the products in practical terms, with customer results where the company published them.
- `### Competitive landscape`: who counts as a competitor and why, the main competitors, and where the company is stronger or weaker. See Competitive Landscape below.

The background does not change much between rounds, so it is written once per company. When we already have an article about the same company, keep this section short: two or three sentences on what the company does, a link to the earlier article for the full background, and only what changed since then (new products, new markets, a changed pitch). Do not rewrite the problem and the solution again.

### 3. New Product: {{name}} (one section per launch, optional)

When the company launches a product or feature together with the round, give it its own `## New Product: <name>` section after About: what it is, the problem it solves, how it works, and its architecture image if the company published one. If nothing was launched, leave the section out.

### 4. One structure for every round

Every funding article, from seed to late stage, has the same sections in the same order:

1. `## The Round`, with `### What was announced` and `### Previous rounds`
2. `## About {{company}}`, with `### The problem`, `### How they solve it` and `### Competitive landscape`
3. `## New Product: {{name}}` (only when something launched with the round)
4. `## My Take` (only when the author gives one)
5. `## Updates` (only when there are later developments)

There is no Summary and no "Why This Round Matters" section, at any stage. What the round signals goes in What was announced (facts) or My Take (opinion). When the author gives no My Take, the article ends after About, New Product or Updates. Do not replace a missing My Take with a summary or closing paragraph. The stage changes only what goes inside the sections: the founders paragraph and the business model are for seed and Series A, as described below. The sample is [Hex](../../blog_posts/fund/052_FUND_hex_100m_round.md).

**The Problem**
- Explain the core technical/business pain point.
- Describe why existing workflows or tools are insufficient.
- Include concrete examples of where teams get blocked.

**How They Solve It**
- Explain the startup's product or architecture in practical terms.
- Highlight differentiators (for example: semantic layer, knowledge graph, model orchestration, governance, deployment model, integrations).
- Connect capabilities to measurable business outcomes when data is available.
- Seed rounds: the article is about what the startup does. Spend most of the text on the problem and how the product works, and keep the funding part short, even when the facts about the money are thin. Do not build a seed article around who invested or how much.
- Seed and Series A only: add a few sentences on the business model when the company or its site says how it plans to make money: open source core with a paid cloud or enterprise version, usage-based pricing, licensing, services. Say what is free, what is paid and who pays. No exact prices or price tables. If the company has not said how it will monetize, leave the point out and do not guess.

**Competitive Landscape**
- This is our own analysis, not the company's. Do not leave it out because the company names no competitors.
- Always open with the definition of a competitor for this company: "Defining who is your competitor is sometimes not so trivial. I see a competitor here if ..." The definition is usually: sells to the same buyer, does the same job, and a customer would pick it instead of this company, not next to it. Then apply it. The sample is [Hex](../../blog_posts/fund/052_FUND_hex_100m_round.md).
- No table. Keep it to two short paragraphs.
- Identify the main competitors in the same segment.
- Explain where the startup is stronger/weaker (speed, accuracy, integration depth, enterprise readiness, pricing model, etc.).
- Avoid absolute claims like "best" unless supported.

**Founders (seed and Series A)**
- In the first rounds, seed and Series A, try to write about the founders. At this stage they are a large part of what investors are buying.
- No heading of its own. It is one short paragraph, two or three sentences, inside About, right after the opening sentences on what the company is.
- Name the founders, their roles, and only the parts of their past that matter for this company: prior companies and exits, deep domain research, major platform leadership. Leave out the rest of the CV. Use trusted sources only.
- Leave the paragraph out when it adds no clear value, for example when nothing in the founders' past explains the company, or when trusted sources say little about them.
- From Series B on, there is usually no need to mention the founders. The company speaks for itself by then. Mention them only when it adds something clear, such as a founder's earlier company that explains the product.
- If a founder's previous project explains the product (for example, an engine they built at a big company), explain that project in How They Solve It, in plain words, including what it is called today. Say plainly that the new product is an assumption based on their past work when the company has not described it.

### 5. My Take (optional, last before Updates)

- Only when the author gives one, or asks for a draft. Written in the author's voice. If it is drafted for the author, follow [rule 9 in the writing rules](_writing_rules.md) on Israeli founders. Opinions only, no new facts without sources.


### 6. Updates (optional)

Dated entries for later developments, as in other articles.

## Content Requirements
- Validate factual details before using them.
- Leave out facts you cannot confirm. Never guess.
- Do not fabricate valuations, customer counts, ARR, or investor participation.
- Prioritize strategic insight over announcement-style wording.

## Publication date
Set `published` to a date a few days after the real announcement (usually 2 to 4 days), as if the article was written then, not the day it is actually written. Write the body as of that date: do not mention later events, releases or numbers in the body. Put anything newer in an `## Updates` entry with its own date (see the Updates section where available).

## Length Target
- 700-1200 words

## Input Variables
Use these inputs when provided:
- Startup name: {{startup_name}}
- Startup website: {{startup_website}}
- Amount raised: {{amount_raised}}
- Funding round: {{funding_round}}
- Main investors: {{main_investors}}
- Problem area: {{problem_area}}
- Product details: {{product_details}}
- Main competitors: {{competitors}}
- Previous rounds: {{previous_rounds}}
- Founder background (optional): {{founder_background}}
- Optional quotes: {{quotes}}

Now write the full blog post.
