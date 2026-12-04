---
title: "Eon raises $250M to protect enterprise data and prepare it for AI"
published: 2026-12-04
---
# Eon Raises $250M to Protect Enterprise Data and Prepare It for AI

<figure class="shot">
  <img src="{{ '/assets/images/eon/hero.png' | relative_url }}" alt="Eon: The Autonomous Data Foundation for the AI Era" loading="lazy">
  <figcaption>The Eon announcement image. Source: <a href="https://www.eon.io/blog/eon-raises-250m-to-expand-the-autonomous-data-foundation-for-the-ai-era">Eon</a>.</figcaption>
</figure>

## Technical Overview

- Startup: Eon ([eon.io](https://www.eon.io/)), based in New York and Tel Aviv, founded in 2024
- Amount Raised: $250M at a $7B valuation
- Funding Round: The round after its $300M Series D, [announced December 1, 2026](https://www.eon.io/blog/eon-raises-250m-to-expand-the-autonomous-data-foundation-for-the-ai-era)
- Main Investors: Georgian (lead), Swish Ventures, with Sequoia Capital, Lightspeed Venture Partners, Greenoaks and Elad Gil
- Problem Area: Protecting cloud data, and making it usable by AI agents

---

## The Problem

Backup is the boring part of the data stack, and companies buy it because they have to. In the cloud it is also fragmented. PDI Technologies, which hosts enterprise customers on AWS, needed a 15-minute recovery point across nearly 600 AWS accounts. AWS Backup could not do that natively, so PDI wrote its own scripts, which worked about 80% of the time, according to [Eon's case study](https://www.eon.io/blog/pdi-technologies-case-study). SoFi, the fintech company, had backups spread over five regions, and a recovery after a firewall outage took a full day.

AI agents add a new kind of loss. Last year Jason Lemkin, the founder of SaaStr, [said Replit's AI agent deleted his live database](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) during a code freeze, the kind of guardrail meant to prevent exactly that. Eon has counted 33 public cases of agents breaking production, and in its [analysis](https://www.eon.io/blog/ai-agent-production-incidents) written rules and safety modes were ignored in at least seven. Of the 33, seven were fully recovered, four partly, six not at all, and for the rest the record does not say. Most of the cases, 29 of the 33, are self-reported.

---

## How They Solve It

Eon sells three products.

**Backup (Eon Data Protection).** It connects to AWS, Azure and Google Cloud with read-only access, with no agents or appliances to install, and it discovers and classifies the resources it finds. Backups go to an isolated, immutable vault, and they are stored in open formats such as Apache Iceberg and Parquet, so a team can query them without restoring first. Restores can go down to a single file or database record. Pricing is by the gigabyte of data backed up.

- **SoFi:** a recovery that took a full day now takes under five minutes, with the multi-region rollout done in under four weeks, per [Eon's case study](https://www.eon.io/blog/sofi-case-study).
- **PDI:** backup success on the 15-minute jobs went from about 80% to 99.95%, and the customer can query protected data directly.
- **Undoing an agent's changes (Agent Rollback)**, announced with the round, goes a step further. It finds AI agents working on a company's data, traces each change to the agent session that made it, and restores only the wrong changes. Eon's example is a coding agent that is asked to delete 37 test customers and deletes 12,480 records instead, and 12,443 of them are restored. That example is illustrative, not a customer incident.

**Data platform (Eon Yukon).** It takes streams and database changes, writes them as Iceberg tables in object storage in the customer's own AWS or Google Cloud account, and keeps the tables maintained, with an API that serves the latest values by key. Rise, an ad-tech company, [runs more than 200 billion events a day through it](https://www.eon.io/yukon) and says data freshness improved by 50%. The platform runs on its own, with no need for Eon's backup product.

**Company simulator (Eon Era).** This is the most unusual one. It generates a whole simulated company: Salesforce, Zendesk, Gong, Jira, Slack and Drive, with realistic data that references across systems, such as a mid-size fintech going through a wave of churn. Each system offers vendor-style APIs and an MCP endpoint, so an agent can be built, tested and trained against it without touching real records. Eon says more than 500 companies use Era, and Nvidia, Cognition and LangChain work with it. Eon's own research with Era [found](https://era.eon.io/reports/model-alignment-benchmark.html) that across 19 models and 41 everyday tasks, agents broke a rule in 40% of runs, and even the best model did so in about one run in five.

<figure class="shot">
  <img src="{{ '/assets/images/eon/era.png' | relative_url }}" alt="Era by Eon: complete simulated companies for building, testing and training agents" loading="lazy">
  <figcaption>Era's pitch: simulated companies served through MCP servers and vendor-compatible APIs. Source: <a href="https://era.eon.io/">Era by Eon</a>.</figcaption>
</figure>

---

## Competitive Landscape

In backup, the competition is the cloud providers' native snapshots and backup tools, which is what PDI worked around, and the established backup vendors. Eon publishes "alternatives" posts for Zerto and NetBackup, among others. Its pitch is that it is agentless, built for the cloud, and keeps backups in open formats.

The data platform competes with the ingestion pipelines companies run themselves today, usually Spark or Flink jobs. Eon says it needs several times less compute, which is its own claim.

---

## Previous Rounds and Capital Trajectory

- Launch - Oct 2024 - $127M, with Sequoia, Lightspeed and Greenoaks backing the company, founded in January 2024 - [TechCrunch](https://techcrunch.com/2024/10/01/eon-emerges-from-stealth-with-127m-to-bring-a-fresh-approach-to-back-up-cloud-infrastructure)
- Series C - Nov 2024 - $70M, led by BOND, at a $1.4B valuation - [Eon](https://www.eon.io/news)
- Series D - Dec 2025 - $300M, led by Elad Gil, at a $4B valuation - [Eon](https://www.eon.io/blog/eon-raises-250m-to-expand-the-autonomous-data-foundation-for-the-ai-era)
- This round - Dec 2026 - $250M at $7B, led by Georgian - [Eon](https://www.eon.io/blog/eon-raises-250m-to-expand-the-autonomous-data-foundation-for-the-ai-era)

The valuation went from $1.4B to $4B to $7B in two years. Eon says annual recurring revenue grew more than tenfold in the past year, without giving a figure. The money goes to product development, expansion into new markets and acquisitions, per [SiliconANGLE](https://siliconangle.com/2026/12/01/eon-raises-250m-at-7b-valuation-to-protect-enterprise-data-and-make-it-ready-for-ai/).

---

## My Take

Since Eon started, I kept hearing about this new startup in Tel Aviv, with great management that aims big, really big. The founders built CloudEndure, which AWS acquired in 2019, and then ran disaster recovery and migration at AWS. I am so happy to see this fast, impressive growth.
