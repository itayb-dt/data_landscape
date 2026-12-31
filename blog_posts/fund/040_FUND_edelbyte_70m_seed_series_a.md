---
title: "Edelbyte raises $70M to build search and analytics for AI agents"
published: 2026-11-11
---
# Edelbyte Raises $70M to Build Search and Analytics for AI Agents

## The Round

- **Round:** Seed and Series A, announced together
- **Amount:** <span class="num">$70M</span>
- **Valuation:** Undisclosed
- **Investors:** Sequoia and Quiet Capital (leads), with Greenoaks, Swish Ventures and Startpoint Capital
- **Announcement:** [Edelbyte, November 11, 2026](https://www.financialcontent.com/article/accwirecq-2026-11-11-sequoia-backs-microsoft-veterans-edelbyte-with-70m-to-challenge-data-infrastructure-giants)

### What was announced

<figure class="shot">
  <img src="{{ '/assets/images/edelbyte/hero.png' | relative_url }}" alt="Edelbyte homepage: What would you build if cost wasn't a problem?" loading="lazy">
  <figcaption>The Edelbyte homepage. Source: <a href="https://edelbyte.io/">Edelbyte</a>.</figcaption>
</figure>

Edelbyte announced its seed and Series A as one $70M amount, and did not say how it splits. [Sequoia](https://sequoiacap.com/article/partnering-with-edelbyte-data-infrastructure-that-keeps-up-with-ai-s-curiosity) says it led the seed. The company was founded in 2025, so this is a large first raise for a company of its age. It says it already runs petabyte-scale deployments with Fortune 500 customers, and [Globes](https://en.globes.co.il/en/article-israeli-data-infrastructure-co-edelbyte-raises-70m-1001563008) reports about 40 employees in Israel, the US and Europe.

### Previous rounds

This is Edelbyte's first announced funding. The seed and the Series A were announced together, in this round.

---

## About Edelbyte

Edelbyte builds a data platform for search and analytics over very large data, for AI agents as well as people. It is based in Tel Aviv and San Francisco.

The four founders built **Kusto**, Microsoft's engine for logs and telemetry, described below. CEO Avner Aharoni spent 25 years at Microsoft and led Kusto from a project to a product, and CTO Evgeney Ryzhyk invented the Kusto engine and its query language, according to Sequoia. Alexander Sloutsky and Yoni Leibowitz, who lead engineering, worked with them on Microsoft's data systems for more than a decade.

### The problem

Data platforms were designed for people. A person can only type so many questions a day, so the system could be priced and sized for that. An AI agent does not work that way. Sequoia puts it this way: "One agent might fire off fifty queries where a person would run one."

That breaks the economics. Sequoia lists the trade-offs companies make today: keeping less history so queries stay fast, asking fewer questions so the bill stays reasonable, and building the product inside whichever cloud the database happens to run in. Imagine a security team that wants an agent to investigate every alert across a year of logs. If each question costs real money, the team has to limit the agent, or delete the history it would need.

Search and analytics are also usually separate systems. Finding a specific event (search) and summing a million events (analytics) have often been stitched together from different products, according to Sequoia.

### How they solve it

Edelbyte describes its product as "a unified data platform for search and analytics, built for a new generation of builders and AI applications", with "an architecture designed for performance and cost efficiency at scale". Sequoia says it keeps detailed history queryable at interactive speed, scales as data and query volume grow, and gives people, applications and AI agents governed access to the same data. It runs in any public or private cloud and on premises, managed or self-hosted.

The company's claims are about cost: lower platform costs and, "in some cases, ten times as many queries within the same budget".

The announcement does not describe how the engine works. Because the founders built Kusto, it is reasonable to assume that Edelbyte is something similar, rebuilt for AI workloads. That is my assumption, not something the company has said.

Kusto was [named after the oceanographer Jacques Cousteau](https://sequoiacap.com/article/partnering-with-edelbyte-data-infrastructure-that-keeps-up-with-ai-s-curiosity), "because it was built for diving into oceans of data". It started more than a decade ago as a small incubation project inside Microsoft, and it was built to query very large volumes of fast-arriving data, such as logs, telemetry and security events, in seconds instead of hours. Its query language was meant to be simple enough for anyone, not only big-data engineers. It became the data engine under Microsoft Sentinel, Microsoft Defender and Azure Monitor.

Customers know it as **Azure Data Explorer**, the name under which Microsoft offered it, and that service still exists. Microsoft Fabric added a second product on the same engine, [Eventhouse](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/create-eventhouse) in Real-Time Intelligence, and Microsoft documents a path for [moving to it](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/migrate-api-to-eventhouse). The Kusto name lives on in the Kusto Query Language.

### Competitive landscape

Defining who is your competitor is sometimes not so trivial. I see a competitor here if a company would keep its logs, telemetry and event data in it, and run its search and analytics there instead of on Edelbyte.

By that definition, the press release names the big three: Snowflake, Databricks and ClickHouse, where companies run analytics today. On the search side, it is the log search engines, such as Elasticsearch and OpenSearch. The most direct competitor may be the founders' own earlier work: Kusto is still sold by Microsoft, as Azure Data Explorer and as Eventhouse in Fabric. Edelbyte's pitch against all of them is the same: a platform designed for AI workloads from the start can keep more history and answer more questions for the same money.

---

## Summary

At petabyte scale, cost is the big issue. Every extra query and every extra month of history adds to the bill, and AI agents multiply both. Today companies answer by keeping less data or asking fewer questions. Edelbyte is one of the new players trying to end that trade-off, and it is built by the team that made a data engine for exactly this kind of data at Microsoft.
