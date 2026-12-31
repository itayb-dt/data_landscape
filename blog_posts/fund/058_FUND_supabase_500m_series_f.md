---
title: "Supabase raises $500M Series F at a $10B valuation as AI tools launch most of its databases"
published: 2026-06-07
---
# Supabase Raises $500M Series F at a $10B Valuation as AI Tools Launch Most of Its Databases

## The Round

- **Round:** Series F
- **Amount:** <span class="num">$500M</span>
- **Valuation:** <span class="num">$10B</span> pre-money ($10.5B including the new money, per [CNBC](https://www.cnbc.com/2026/06/04/database-startup-supabase-raises-500-million-10point5-billion-valuation.html))
- **Investors:** GIC (lead), Georgian and Salesforce Ventures (new), Stripe (second investment), and all existing investors, including Accel, Y Combinator, Craft, Felicis and Coatue
- **Announcement:** [Supabase, June 4, 2026](https://supabase.com/blog/supabase-series-f)

### What was announced

<figure class="shot">
  <img src="{{ '/assets/images/supabase/series-f-users-growth.jpg' | relative_url }}" alt="Supabase cumulative users, 2020 to 2026" loading="lazy">
  <figcaption>Cumulative Supabase users since 2020. Source: <a href="https://supabase.com/blog/supabase-series-f">Supabase</a>.</figcaption>
</figure>

The round comes eight months after the Series E, and the pre-money valuation doubled from $5B to $10B. Fourteen months earlier, at the Series D, Supabase was valued at $2B.

The growth numbers in the announcement are about AI:

- Database launches on Supabase grew 600% in the past year.
- "More than 60% of new databases are launched by some sort of AI tool."
- Nearly 10 million developers build on Supabase, more than double the number eight months ago.
- Growth has been "accelerating since January as Claude Code and Codex expand the number of people who can build."
- Supabase for Platforms, the product for companies that build on top of Supabase, was its fastest growing product over the last year.

Supabase says the money goes to three things: open source Postgres tools, supporting its growth, and liquidity for employees. Employees can sell up to 25% of their vested stock in every round and have 10 years to exercise their options. CNBC reports more than 250,000 customers and 350 employees.

### Previous rounds

| Date | Round | Amount | Valuation | Lead | Source |
|---|---|---|---|---|---|
| 2022 | Series B | $80M | | | [SiliconANGLE](https://siliconangle.com/2024/09/25/supabase-postgres-based-application-development-platform-raises-80m-funding/) |
| Sep 2024 | Series C | $80M | | Peak XV and Craft Ventures | [SiliconANGLE](https://siliconangle.com/2024/09/25/supabase-postgres-based-application-development-platform-raises-80m-funding/) |
| Apr 2025 | Series D | $200M | $2B | Accel | [TechCrunch](https://techcrunch.com/2025/04/22/vibe-coding-helps-supabase-nab-200m-at-2b-valuation-just-seven-months-after-its-last-raise) |
| Oct 2025 | Series E | $100M | $5B pre-money | Accel and Peak XV | [Supabase](https://supabase.com/blog/supabase-series-e) |

## About Supabase

Supabase was founded in 2020 by Paul Copplestone (CEO) and Ant Wilson (CTO). It is often described as a database company, but it sells a full backend for an application. Every project gets a dedicated Postgres database, and the rest of the backend is built in or around it. Supabase also invests in Postgres itself: it [acquired OrioleDB]({{ '/blog_posts/acq/029_ACQ_oriole_by_supabase.html' | relative_url }}), a new storage engine for Postgres, and [brought in the Hydra team]({{ '/blog_posts/acq/030_ACQ_hydra_by_supabase.html' | relative_url }}), maintainers of pg_duckdb.

### The problem

An application needs more than a database. It needs user sign-in, file storage, an API between the app and the data, server code for things like payments and webhooks, live updates, and, for AI features, a place to store embeddings. Each of these is usually a separate service with its own account, its own permissions and its own bill, and someone has to connect them.

### How they solve it

Supabase gives each project these parts on one Postgres database:

- **Database:** a dedicated Postgres instance, with REST and GraphQL APIs generated automatically from the tables.
- **Auth:** user sign-up and sign-in. Users are stored in Postgres, and access rules are written as Postgres row-level security policies.
- **Storage:** S3-compatible file storage with a CDN.
- **Edge Functions:** server-side TypeScript code.
- **Realtime:** apps can subscribe to changes in the database.
- **Vector:** embeddings stored in Postgres with pgvector.
- **Cron and Queues:** scheduled jobs and message queues, also in Postgres.

The pieces share one data model and one set of permissions. That is also what makes Supabase easy for AI agents to use.

### How agents use Postgres through Supabase

There are two ways agents create and use Supabase databases.

**Coding agents.** Supabase released an [MCP server](https://supabase.com/blog/mcp-server) in April 2025. MCP is the protocol coding agents such as Claude Code, Codex and Cursor use to call outside tools. Supabase's server has more than 20 tools. With them the agent can create a project, design tables and record each change as a migration, run SQL to test its work, generate TypeScript types for the app code, deploy server functions and read Supabase's security and performance advisors. The developer asks for a feature, and the agent writes both the app code and the database schema.

**AI app builders.** Platforms that let people build an app from a prompt need a backend for every app they create. Supabase for Platforms, [launched in December 2025](https://supabase.com/blog/introducing-supabase-for-platforms), lets them create a Supabase project for each one. The user never opens Supabase; the platform creates the database on their behalf. Supabase names Lovable, Bolt.new, Vercel's v0 and Figma Make among the builders that run on it, and says Lovable, Bolt.new and Baidu's MeDo created "millions of Supabase projects" this way within a few months. Since September 2025, ["every project created in Lovable Cloud is powered by Supabase behind the scenes"](https://supabase.com/blog/lovable-cloud-launch).

<figure class="shot">
  <img src="{{ '/assets/images/supabase/agent-builds-backend.svg' | relative_url }}" alt="How an AI agent builds a backend on Supabase: the agent calls MCP server tools, which change one Supabase project" loading="lazy">
  <figcaption>How an AI agent builds a backend on Supabase. Tool names are from the <a href="https://supabase.com/docs/guides/getting-started/mcp">Supabase MCP documentation</a>.</figcaption>
</figure>

This is why "more than 60% of new databases are launched by some sort of AI tool" on Supabase. Supabase is not the only one to see this. In May 2025, when Databricks agreed to acquire Neon, it [said](https://www.databricks.com/company/newsroom/press-releases/databricks-agrees-acquire-neon-help-developers-deliver-ai-systems) that "over 80 percent of the databases provisioned on Neon were created automatically by AI agents rather than by humans." My prediction is that on Supabase, too, the share of databases created by agents will keep growing, and humans will be a minority among the people creating Postgres databases.

### Competitive landscape

Defining who is your competitor is sometimes not so trivial. I see a competitor here if it is the place where a new application's data is stored and the backend around it runs, chosen by a developer or by an agent. By that definition, Firebase is the closest competitor: it is also a full backend, but on a document database rather than Postgres. Neon, now part of Databricks, competes for the same agent-created Postgres databases, but sells the database, not the rest of the backend.

CNBC writes that Supabase is "taking direct aim at database services from companies like MongoDB and Amazon, which offers Aurora." Those are competitors when an application grows and its team picks a production database. That is the next fight for Supabase: keeping the apps that started on it as they grow, which is where Multigres comes in.

## New Product: Multigres

With the round, Supabase released [Multigres](https://supabase.com/blog/supabase-series-f) v0.1 as an alpha. Supabase describes it as "a scalable operating system for Postgres that provides high availability and operational simplicity." It is open source and can be self-hosted. In a future release it will provide "Vitess-grade horizontal scaling", which means splitting one database across many machines, as Vitess does for MySQL. Supabase says it is "ready to try, but not yet production-ready", and that it will come to the Supabase platform once it is out of alpha.

Two other Postgres projects were mentioned. OrioleDB is "targeting production-readiness this year", and sharding is "on the menu".

## My Take

I really like Supabase. Every time I look at their changelog I am impressed by how many features they release, and how many of them are both high quality and high value: Auth, Storage, Edge Functions, Realtime, Vector, Cron, Queues, an MCP server, and now Multigres, all on top of plain Postgres.

The smartest move, in my view, is the partnerships with the AI app builders. Lovable, Bolt.new, v0 and Figma Make create a database for every app their users build, and that database is Supabase. The people building those apps may never hear the name Supabase, but their data lives there. When more than 60% of new databases are launched by AI tools, being the default backend of these tools matters more than winning any developer's vote.

## Updates

*Late additions, published after the original article and not part of the official announcements.*

### October 2026: Supabase acquires Turso

On October 2, 2026, Supabase announced it is acquiring Turso, the company behind the SQLite rewrite of the same name. The details are in [my article on the acquisition]({{ '/blog_posts/acq/022_ACQ_turso_by_supabase.html' | relative_url }}). Press reports at the time mentioned a new $150M round alongside it; Supabase's own post does not.
