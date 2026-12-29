---
title: "ClickHouse raises $500M to unify the enterprise data stack for AI agents"
published: 2026-12-14
---
# ClickHouse Raises $500M Series E at a $25B Valuation

## The Round

- **Round:** Series E
- **Amount:** <span class="num">$500M</span>
- **Valuation:** <span class="num">$25B</span>
- **Investors:** Growth Equity at Goldman Sachs Alternatives (lead), with new investors Qube Research & Technologies and Archerman Capital, and existing investors including BDT & MSD Partners, Benchmark Capital Advisors, Bessemer Venture Partners, Coatue Management, Index Ventures, J.P. Morgan Private Capital, Lightspeed Venture Partners and T. Rowe Price Associates
- **Announcement:** [ClickHouse, December 14, 2026](https://clickhouse.com/blog/clickhouse-raises-500-million-series-e)

### What was announced

<figure class="shot">
  <img src="{{ '/assets/images/clickhouse/series-e.png' | relative_url }}" alt="ClickHouse: $500 million raised to unify the enterprise data stack for the agentic era" loading="lazy">
  <figcaption>The ClickHouse announcement image. Source: <a href="https://clickhouse.com/blog/clickhouse-raises-500-million-series-e">ClickHouse</a>.</figcaption>
</figure>

The round comes 11 months after the Series D, and the valuation rose from a reported $15B to $25B in that time.

ClickHouse says the round is meant to "unify the enterprise data stack for the agentic AI era." The company argues that stitching together many separate data systems no longer works when AI agents query data at scale. CEO and co-founder Aaron Katz says "AI agents are changing the standards for data infrastructure."

The money goes to research and development across the platform, and to go-to-market investment as ClickHouse works with the largest enterprises. Besides its core real-time analytics and data warehousing, the company names four products to expand: ClickHouse Managed Postgres, ClickHouse Observability, Langfuse and ClickHouse Security. The announcement also mentions agent-native Postgres from the Xata acquisition. No new product is launched with the round.

ClickHouse says it serves more than 5,000 customers, and names Tesla, Meta, Visa, Cisco, Ramp, Lovable and Sierra. It describes the past year as "hypergrowth" but gives no revenue or growth figure. Two customer results are company claims: Cisco cut infrastructure costs for a major security workload by 75%, and Visa turned multi-day reporting into near-instant answers using AI agents.

Nikesh Arora, Chairman and CEO of Palo Alto Networks, has joined the board of directors. Mike Reilly of Goldman Sachs Alternatives says ClickHouse "is on the path to become core infrastructure for the agentic AI era."

### Previous rounds

| Date | Round | Amount | Valuation | Lead | Source |
|---|---|---|---|---|---|
| Sep 2021 | Series A | About $50M | | Index Ventures and Benchmark | [ClickHouse](https://clickhouse.com/blog/en/2021/clickhouse-inc/) |
| Oct 2021 | Series B | $250M | $2B | Coatue and Altimeter | [ClickHouse](https://clickhouse.com/blog/click-house-raises-a-250m-series-b-at-a-2b-valuationand-we-are-hiring) |
| May 2025 | Series C | $350M | $6.35B | Khosla Ventures | [Business Wire](https://www.businesswire.com/news/home/20250529254399/en/ClickHouse-Raises-%24350-Million-Series-C-to-Power-Analytics-for-the-AI-Era), [Bloomberg](https://bloomberg.com/news/articles/2025-05-29/khosla-led-deal-values-data-startup-clickhouse-at-6-35-billion) |
| Jan 2026 | Series D | $400M | $15B, reported | Dragoneer | [Our analysis]({{ '/blog_posts/fund/039_FUND_clickhouse_400m_series_d.html' | relative_url }}) |

The Series A was the spin-out of ClickHouse, Inc. from Yandex. The Series D was announced together with the acquisition of Langfuse.

---

## About ClickHouse

ClickHouse is a column-oriented, open source database built for fast analytical queries over very large tables, and it also sells the managed ClickHouse Cloud. It suits live dashboards inside applications, observability data and AI workloads that query data many times a minute. The full background is in our [Series D article]({{ '/blog_posts/fund/039_FUND_clickhouse_400m_series_d.html' | relative_url }}).

What changed since the Series D is the size of the product line. ClickHouse bought Langfuse, for LLM observability, together with that round. In November 2026 its Managed Postgres became generally available, and on the same day it [acquired Xata]({{ '/blog_posts/acq/037_ACQ_xata_by_clickhouse.html' | relative_url }}), a Postgres platform known for instant database branching. It now pitches itself as one stack for analytics, transactions, observability and security, no longer only as a fast analytical database.

---

## My Take

ClickHouse is doing very well, and it is a great example of how to build a company around open source. The [database itself](https://github.com/ClickHouse/ClickHouse) is open source under Apache 2.0 and very popular, with more than 50,000 stars on GitHub. The money comes from ClickHouse Cloud, the commercial service, which has closed-source parts of its own.

Around that core, the company keeps adding pieces that bring more data into ClickHouse. [Managed Postgres](https://clickhouse.com/cloud/postgres) runs next to it on the same platform, and keeps the two in sync, with sub-second replication in private preview. [chDB](https://github.com/chdb-io/chdb) runs ClickHouse inside the application, as a local database. It competes with DuckDB, so far without great success. My impression is that DuckDB is an order of magnitude more popular, but that is a subject for another article.

I like this company. They keep shipping, the community keeps growing, and the valuation went from [$2B in 2021](https://clickhouse.com/blog/click-house-raises-a-250m-series-b-at-a-2b-valuationand-we-are-hiring) to $25B in five years. They are clearly doing something right, and it is great to see. I am also impressed by the release rhythm. There is a new version every month, version 26.11 was the eleventh of 2026, and each one comes with a [blog post](https://clickhouse.com/blog/clickhouse-release-26-11) that explains what is new and how to use the new features.
