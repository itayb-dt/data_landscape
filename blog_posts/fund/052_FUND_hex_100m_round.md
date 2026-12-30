---
title: "Hex raises $100M to rebuild its analytics platform for AI agents"
published: 2026-12-15
---
# Hex Raises $100M to Rebuild Its Analytics Platform for AI Agents

## The Round

- **Round:** No series named. It follows the $70M Series C.
- **Amount:** <span class="num">$100M</span>
- **Valuation:** <span class="num">$1.2B</span>
- **Investors:** PeakXV and 137 Ventures (leads), with Amplify, Avra, a16z, Next Legacy, Redpoint, Sequoia and Zero Prime
- **Announcement:** [Hex, October 27, 2026](https://hex.tech/blog/hex-new-era/)

### What was announced

<figure class="shot">
  <img src="{{ '/assets/images/hex/hero.png' | relative_url }}" alt="Hex: announcing our $100M raise, led by PeakXV and 137 Ventures" loading="lazy">
  <figcaption>The Hex announcement image. Source: <a href="https://hex.tech/blog/hex-new-era/">Hex</a>.</figcaption>
</figure>

The round comes 17 months after the Series C. Hex says more than 2,500 customers use it, up from more than 1,500 teams at the time of the [Series C](https://hex.tech/blog/series-c/), and that it just closed its best-ever quarter, without giving a figure. The money is for the team and go-to-market, according to the company. Hex also released Hex 4.0, described below.

### Previous rounds

| Date | Round | Amount | Valuation | Lead | Source |
|---|---|---|---|---|---|
| Mar 2021 | Seed | $5.5M | | Amplify Partners | [TechCrunch](https://techcrunch.com/2021/03/31/hex-lands-5-5m-seed-to-help-data-scientists-share-data-across-the-company/) |
| Oct 2021 | Series A | $16M | | Redpoint Ventures | [Hex](https://hex.tech/blog/series-a/) |
| Mar 2022 | Series B | $52M | | a16z, with Snowflake and Databricks | [Hex](https://hex.tech/blog/series-b/) |
| Mar 2023 | No series named | $28M | | Sequoia, with existing investors | [TechCrunch](https://techcrunch.com/2023/03/23/hex-lands-another-28m-as-data-collaboration-platform-continues-to-gain-traction/) |
| May 2025 | Series C | $70M | | No lead named | [Hex](https://hex.tech/blog/series-c/) |

Hex did not publish a valuation for the earlier rounds.

## About Hex

Hex, founded in 2019 and based in San Francisco, describes itself as "an AI analytics platform for trusted data exploration, agentic notebooks, conversational self-serve analytics, and interactive data apps." Data teams do their analysis in it, and business users ask questions in plain language and use the apps the data team publishes.

### The problem

Analytics work is spread over many tools. At the Series C, Hex described it as "jumping between fragmented tools. Copy-pasting queries. Sharing a screenshot of a chart in a PDF of a deck via an email." Analysts move between SQL editors, local notebooks and BI tools, and business users who want an answer open a ticket with the data team and wait.

AI agents made this wider, according to Hex. Analysis now also happens in Claude, Codex and Cursor, and in vibe-coded dashboards shared as HTML files, "without permissions, provenance, context, or observability." Data teams end up, in Hex's words, "managing code they didn't write, answers they didn't review, and apps they didn't even know existed."

### How they solve it

Hex puts this work in one workspace that connects to the company's warehouse, such as Snowflake, BigQuery or Databricks.

- **Notebooks:** SQL, Python and no-code cells in one project, with a Notebook Agent that writes and runs the analysis.
- **Data apps:** a notebook can be published as an interactive app for business users, who can also ask questions about it.
- **Threads:** business users ask questions in plain language, in Hex, in Slack or from other AI tools through MCP.
- **Context:** database descriptions, semantic models and business rules are given to the agents, so their answers use the company's definitions.

Two customers published measured results:

- **Supabase:** billing tickets are resolved in 10 seconds instead of 2 minutes, fraud is caught the same day instead of six weeks later, and about $300K in fraudulent transactions were stopped over 10 months, per [Hex's case study](https://hex.tech/customers/supabase/). Before Hex it used Tableau and Redash.
- **Mercor:** 230 employees use Hex, and the company credits its Hex dashboards with $100M in revenue in one year, per [Hex's case study](https://hex.tech/customers/mercor/).

### Competitive landscape

Defining who is your competitor is sometimes not so trivial. I see a competitor here if it sells to the same data team, does the same job (exploring data and sharing the answer with business users), and a customer would pick it instead of Hex, not next to it.

By that definition, few direct competitors are left. Deepnote is one, and Mode is now part of ThoughtSpot. The bigger threat is the warehouses. Snowflake and Databricks both invested in Hex, and both now sell their own notebooks and chat-with-your-data tools, so a buyer can ask why they should pay for Hex at all. The BI tools are where Hex wins customers. Supabase moved off Tableau and Redash, and Doximity off Jupyter notebooks, per Hex's [customer stories](https://hex.tech/customers/).

## New Product: Hex 4.0

CEO Barry McCardel calls Hex 4.0 "truly a from-scratch rewrite for the era of agents." It rests on one assumption, that everything is code. Projects and charts are backed by code files instead of a YAML spec, so people and agents edit the same thing.

- **Outside agents:** users can work from Hex or from Claude, Codex or Cursor. For example, an analysis started in Claude can be pushed to Hex and published as an app.
- **Lineage:** any number in an app can be inspected, down to the full chain of steps that produced it.
- **Execution engine:** queries run in parallel, results stream in, and only the steps affected by a change run again.

<figure class="shot">
  <img src="{{ '/assets/images/hex/hex-4-speed.png' | relative_url }}" alt="Dashboard load times in Hex 3.0 and 4.0: 4x, 11x, 12x and 5x faster on four internal dashboards" loading="lazy">
  <figcaption>Load times of four of Hex's own internal dashboards, before and after 4.0. Source: <a href="https://hex.tech/blog/introducing-hex-4-0/">Hex</a>.</figcaption>
</figure>

Hex measured the new engine on its own internal dashboards, which load 4 to 12 times faster. Hex 4.0 is in public beta for users with an editor role or higher, and existing projects keep working. StubHub and Ro were alpha testers.

## My Take

There is one question every software company is asking itself today: how will the agentic world affect us? For BI tools, the near future is clear. There will still be demand and real use cases for them. The question is what happens two years from now.

Maybe people will start expecting custom dashboards, made for them on the spot, and Hex can help there. But we also need to remember that a large part of the work, maybe most of it, will be done by agents. That raises a question for any tool like this: do agents need it, or will they analyze the data directly and, every now and then, show humans what they found in a custom UI?

I honestly don't know how this will look. I do know it is a huge question, and everybody is asking it these days.
