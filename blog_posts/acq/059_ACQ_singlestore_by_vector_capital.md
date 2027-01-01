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

In a classic acquisition, a company buys another for its technology and merges it into its product, as Databricks did with [Neon]({{ '/blog_posts/acq/015_ACQ_neon_by_databricks.html' | relative_url }}). Here the buyer, [Vector Capital](https://vectorcapital.com/about), is a private equity firm that invests only in technology companies. It has no product to merge SingleStore into. It takes a majority stake, puts new money in, and aims to make the company worth more.

<figure class="shot">
  <img src="{{ '/assets/images/singlestore/strategic-vs-growth-buyout.svg' | relative_url }}" alt="Strategic acquisition vs growth buyout. In a strategic acquisition the target merges into the buyer's platform and often becomes a feature. In a growth buyout a private equity fund becomes the majority owner and the company keeps its name, CEO and product" loading="lazy">
  <figcaption>In a strategic acquisition the target merges into the buyer. In a growth buyout only the owner changes.</figcaption>
</figure>

CEO Raj Verma and his team stay, and Google Ventures, Dell Technologies Capital, IBM and REV Venture Partners remain investors. "This transaction will accelerate, not change, our product roadmap," Verma told [TechTarget](https://www.techtarget.com/searchdatamanagement/news/366630612/SingleStore-agrees-to-growth-buyout-by-private-equity-firm). Vector calls SingleStore "the largest new platform investment Vector has made in over 15 years". A platform investment is a company a fund plans to build on, often by adding smaller companies to it.

The price is lower than the venture rounds. TechTarget writes that SingleStore's valuation is "down substantially from a peak of $1.3 billion", reached in the 2020 to 2022 rounds, and [Bloomberg](https://news.bloomberglaw.com/private-equity/google-dell-backed-singlestore-is-said-to-near-sale-to-vector) put Vector's equity investment at about $500 million. Sanjeev Mohan of SanjMo put it bluntly: "If the company had such tremendous growth and such a tremendous product, it would not need to be bought out."

## My Take

This is a pure financial play. Nobody is merging SingleStore's engine into another product. A fund is buying control of a company with $123 million in ARR, no debt and almost no cash burn, at a price below its 2022 peak.

Vector has done this before with a database. It bought [MarkLogic](https://vectorcapital.com/investments/case-study/marklogic) in 2020 and sold it to Progress Software in 2023. It also owns or owned other infrastructure software companies, such as [WatchGuard](https://vectorcapital.com/investments/case-study/watchguard) and [Riverbed](https://vectorcapital.com/investments/case-study/riverbed).

So I expect the same playbook: more money into sales, a few add-on acquisitions, as SingleStore already did with BryteFlow, and in a few years a sale, most likely to a larger software company that wants a database, the way Progress bought MarkLogic.

It also says something about the market. SingleStore has a good product and real revenue, and still did not find a path to an IPO. Its direct competitors are the products a customer would pick instead of it for the same job: a real-time application that needs fresh data and fast analytics on it.

The competition is tough, because I think customers increasingly want one platform for both. Databricks bought [Neon]({{ '/blog_posts/acq/015_ACQ_neon_by_databricks.html' | relative_url }}) and Snowflake bought [Crunchy Data]({{ '/blog_posts/acq/023_ACQ_crunchy_data_by_snowflake.html' | relative_url }}), so both now offer a transactional Postgres next to their analytics. Maybe even ClickHouse, which bought [PeerDB]({{ '/blog_posts/acq/018_ACQ_peerdb_by_clickhouse.html' | relative_url }}) to bring Postgres data into it. When the big platforms offer transactions and analytics together, a standalone engine that does both has a harder story to tell.
