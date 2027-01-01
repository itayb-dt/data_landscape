---
title: "Vector Capital acquires SingleStore to grow it as a standalone database company"
published: 2025-09-13
---
SingleStore [announced on September 10, 2025](https://www.singlestore.com/media-hub/releases/singlestore-announces-growth-buyout-led-by-vector-capital/) that the private equity firm Vector Capital will lead a growth buyout of the company and take majority ownership. The financial terms were not disclosed; Bloomberg put Vector's equity investment at about $500 million ([Bloomberg Law](https://news.bloomberglaw.com/private-equity/google-dell-backed-singlestore-is-said-to-near-sale-to-vector)). The one thing that matters: this is not a classic acquisition. Nobody is buying SingleStore's technology to merge it into another product. A fund is buying control of a database company and keeping it as it is.

<figure class="shot">
  <img src="{{ '/assets/images/singlestore/growth-buyout-hero.png' | relative_url }}" alt="The SingleStore logo" loading="lazy">
  <figcaption>The image of the announcement. Source: <a href="https://www.singlestore.com/media-hub/releases/singlestore-announces-growth-buyout-led-by-vector-capital/">SingleStore</a>.</figcaption>
</figure>

## The Problem: Real-time applications need transactions and analytics, usually in two databases

Most companies run two kinds of databases. An operational database, such as Postgres or MySQL, handles many small reads and writes: an order, a login, a payment. An analytical database or warehouse handles large scans and aggregations: revenue per region, error rate per service over the last week. Data is copied from the first to the second by a pipeline, usually every few minutes or hours.

That works for reports. It breaks when an application needs both at once. A fraud check has to write the new transaction and, in the same second, compare it with the customer's last 30 days. A product page wants to show live stock together with what similar customers bought. With two databases, the analytical side is always behind, and the two can disagree. Ask "how many orders did this customer place today?" and the operational database and the warehouse can give two different numbers, both correct for the moment their data was copied.

## The Solution: One distributed SQL engine for transactions and analytics

[SingleStore](https://www.singlestore.com/), called MemSQL until it [changed its name in 2020](https://www.singlestore.com/blog/revolution/), is a distributed SQL database that aims to do both jobs in one engine. Tables come in two types, according to [its documentation](https://docs.singlestore.com/cloud/create-a-database/choosing-a-table-storage-type/): an in-memory **rowstore** for fast reads and writes of single rows, and an on-disk **columnstore**, which SingleStore calls Universal Storage, for analytical scans. The columnstore is the default in SingleStore Helios, the managed cloud service. The database can also be self-hosted. One SQL query can combine relational tables, JSON, vectors and full-text search, so an AI application can search and join in the same place.

In October 2024 SingleStore [acquired BryteFlow](https://www.singlestore.com/media-hub/releases/singlestore-acquires-bryteflow-to-accelerate-adoption-of-real-time-analytics-genai/), a data integration company from Sydney, and turned it into SingleStore Flow, which copies data into SingleStore from other databases.

The business is healthy. Six days before the buyout, SingleStore [reported](https://www.singlestore.com/media-hub/releases/singlestore-delivers-record-performance-in-the-second-quarter-of-fiscal-year-2026/) ARR of over $123 million, up 23% year over year, with the managed cloud at more than 35% of it. It has more than 400 customers, more than $150 million in cash, zero debt, and free cash flow of about negative $2 million over the last 12 months, "within touching distance of break even".

### Funding history

- Series F - Jul 2022 - $116M, led by Goldman Sachs Asset Management - https://www.singlestore.com/media-hub/releases/singlestore-announces-116m-funding/

SingleStore raised $464.1 million in total before the buyout, according to [TechTarget](https://www.techtarget.com/searchdatamanagement/news/366630612/SingleStore-agrees-to-growth-buyout-by-private-equity-firm).

## Understanding the Acquisition

In most acquisitions in this blog, a company buys a smaller company for its technology. Databricks bought [Neon]({{ '/blog_posts/acq/015_ACQ_neon_by_databricks.html' | relative_url }}) to add Postgres to its platform; ClickHouse bought [PeerDB]({{ '/blog_posts/acq/018_ACQ_peerdb_by_clickhouse.html' | relative_url }}) to move Postgres data into ClickHouse. The target becomes part of the buyer's product.

This deal is different. [Vector Capital](https://vectorcapital.com/about) is a private equity firm that invests only in technology companies. It has no database of its own to merge SingleStore into. It buys a majority of the company and puts new money in, and the goal is to make the company worth more.

<figure class="shot">
  <img src="{{ '/assets/images/singlestore/strategic-vs-growth-buyout.svg' | relative_url }}" alt="Strategic acquisition vs growth buyout. In a strategic acquisition the target merges into the buyer's platform and often becomes a feature. In a growth buyout a private equity fund becomes the majority owner and the company keeps its name, CEO and product" loading="lazy">
  <figcaption>In a strategic acquisition the target merges into the buyer. In a growth buyout only the owner changes.</figcaption>
</figure>

What stays the same, according to the announcement:

- **Management.** CEO Raj Verma and the management team continue to lead the business.
- **Investors.** Google Ventures, Dell Technologies Capital, IBM and REV Venture Partners remain investors, as minority holders next to Vector.
- **The product.** "This transaction will accelerate, not change, our product roadmap," Verma told [TechTarget](https://www.techtarget.com/searchdatamanagement/news/366630612/SingleStore-agrees-to-growth-buyout-by-private-equity-firm). "With Vector's backing, we can invest more aggressively in innovation." The announcement says nothing about changes in pricing, products or names.

For Vector, it is a big bet. "SingleStore represents the largest new platform investment Vector has made in over 15 years," said Stephen Goodman, a principal at the firm. A "platform investment" in private equity language is a company the fund plans to build on, often by buying smaller companies and adding them to it. Vector lists add-on acquisitions for its portfolio companies among its strategies, and SingleStore's own results release described its cash as the basis for growth "both organic and inorganic". No acquisition was announced with the deal.

The price says something too. TechTarget writes that SingleStore's valuation is "down substantially from a peak of $1.3 billion", reached during the funding rounds of 2020 to 2022. Analysts read the deal in two ways. Sanjeev Mohan of SanjMo: "If the company had such tremendous growth and such a tremendous product, it would not need to be bought out." Stephen Catanzano of Omdia sees the risk in "reduced autonomy in decision-making and possible pressure to prioritize short-term financial goals over long-term innovation", and says keeping the management team helps mitigate it.

## Relevant Products and Companies

- [TiDB](https://www.pingcap.com/): a distributed SQL database from PingCAP that also combines transactions and analytics, and the closest technical alternative.
- [Couchbase](https://www.couchbase.com/): another database company bought by a private equity firm in 2025. Haveli Investments agreed in June to take it private in a deal valued at about $1.5 billion ([SiliconANGLE](https://siliconangle.com/2025/06/22/couchbase-enters-definitive-agreement-acquired-haveli-1-5b/)).
- [MariaDB](https://mariadb.com/): taken private by K1 Investment Management [in 2024](https://mariadb.com/newsroom/press-releases/k1-acquires-a-leading-database-software-company-mariadb-and-appoints-new-ceo/). In August 2025 it bought back SkySQL, a company it had spun out 18 months earlier ([SiliconANGLE](https://siliconangle.com/2025/08/26/mariadb-buys-former-subsidiary-skysql-enhance-agentic-ai-serverless-capabilities/)), an example of what a fund-owned database company does next.

## My Take

*Draft for the author to rewrite.*

This is a pure financial play. Vector is not buying a database engine to put inside another product, the way Databricks bought Neon. It is buying control of a company with $123 million in ARR, no debt and almost no cash burn, at a price below what venture investors paid in 2022. The early investors get a way out, the management gets a patient owner, and the customers get the same product from a company that is not going to run out of money.

So, what will change? In the near term, probably very little, and the CEO says so. The question is the next few years, and here Vector's history is the best guide. This is not its first database company. It bought [MarkLogic](https://vectorcapital.com/investments/case-study/marklogic), a database for enterprise and government customers, in October 2020, worked on product development, go-to-market and the leadership team, and [sold it to Progress Software](https://vectorcapital.com/investments/case-study/marklogic) in February 2023. It has also owned other infrastructure software companies: [LANDesk](https://vectorcapital.com/investments/case-study/landesk), spun out of Intel; [WatchGuard](https://vectorcapital.com/investments/case-study/watchguard) and [SafeNet](https://vectorcapital.com/investments/case-study/safenet) in security; [CollabNet](https://vectorcapital.com/investments/case-study/collabnet-versionone), the company behind Subversion, which bought VersionOne under Vector; and [Riverbed](https://vectorcapital.com/investments/case-study/riverbed), which sells networking and IT observability. MarkLogic's former lead independent director and CFO now lead Riverbed as CEO and CFO. In its own words, it brought its "experience owning and operating leading database companies" to the SingleStore deal.

So I expect the same playbook: more money into sales, a few add-on acquisitions, as SingleStore already did with BryteFlow, and in a few years a sale, most likely to a larger software company that wants a database, the way Progress bought MarkLogic.

It also says something about the market. SingleStore has a good product and real revenue, and still did not find a path to an IPO. An independent database vendor of this size competes with the cloud providers, with Postgres in all its forms, and with ClickHouse and Databricks on analytics. Staying independent with a private owner may be the best option for a company in that position.

## Updates

*Late additions, published after the original article and not part of the official announcements.*

### October 1, 2025: Three product launches

Three weeks after the announcement, SingleStore [announced](https://www.singlestore.com/media-hub/releases/singlestore-drops-three-major-upgrades-to-power-the-next-decade-of-ai-applications/) AI Functions, which call machine learning models and LLMs from SQL, Zero Copy Attach, and Aura Analyst, a conversational analytics assistant.

### October 27, 2026: Helios Fall 2026 and self-hosted version 10

A year after the deal, SingleStore [released](https://www.singlestore.com/forum/t/the-singlestore-helios-fall-2026-release-and-self-hosted-version-10-are-here/8778) the Helios Fall 2026 release and version 10 of the self-hosted database. It adds float16 vectors, which "use half the storage space of our existing float32 (F32) vectors", new views for monitoring memory and query execution, Kafka Connect pipelines with Amazon Kinesis as the first source, and `UPDATE` and `DELETE` with `RETURNING`. The roadmap continued in the same direction, as Verma said it would.
