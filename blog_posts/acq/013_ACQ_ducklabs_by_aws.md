---
title: "AWS acquires DuckLabs to bring DuckDB's in-process analytics closer to S3"
published: 2026-09-02
---
AWS is acquiring DuckLabs, the Amsterdam company behind DuckDB, but [not the DuckDB project itself](https://www.aboutamazon.com/news/company-news/aws-ducklabs), which stays open source under the MIT license and the independent DuckDB Foundation. DuckLabs is small: about 30 people ([InfoWorld](https://www.infoworld.com/article/4214800/aws-acquires-ducklabs-but-what-does-it-want-from-the-team-behind-duckdb.html)) and, according to [Dealroom](https://app.dealroom.co/companies/ducklabs_1), bootstrapped, living on support contracts rather than venture capital.

<figure class="shot">
  <img src="{{ '/assets/images/ducklabs/hero.png' | relative_url }}" alt="DuckLabs and AWS logos" loading="lazy">
  <figcaption>DuckLabs joins AWS. Source: <a href="https://ducklabs.com/news/2026/08/26/ducklabs-to-join-aws">DuckLabs</a>.</figcaption>
</figure>

## The Problem: Analytics needs a data warehouse, with all its complexity

Most analytical questions are not big data problems. They are medium data problems: a few hundred gigabytes to a few terabytes of events, orders or logs that someone wants to slice quickly. The standard answer has been a cloud data warehouse or a cluster: load the data, size the compute, wait for it to start, and pay for it while it sits idle.

That is a poor fit for a growing share of work. Analysts want answers in seconds on a laptop. Application developers want to embed analytics inside a product without running a separate system. Data engineers want to test a transformation on real files before it goes to production.

The cost is not only money. Every copy of the data into a warehouse is another pipeline to maintain and another place where numbers can drift. Take a simple question: "How many active users did we have last week?" Does "active" mean logged in, or performed a billable action? The answer depends on definitions, and the more systems the data passes through, the harder it is to agree on which number is right.

The industry has been moving towards a simpler pattern: keep the data once, in open file formats on object storage, and bring a fast query engine to it, wherever the user happens to be.

## The Solution: A database that runs inside the application

DuckLabs is the company behind DuckDB, an open source analytical SQL database that runs inside the application as a library: no server, no cluster. It is columnar and vectorized, so scans and aggregations over large tables are fast. It reads Parquet, CSV and JSON files directly, and runs on a laptop, in a serverless function, or in the browser.

According to the [DuckDB announcement](https://duckdb.org/2026/08/26/ducklabs-to-join-aws), the projects around it, DuckDB, DuckLake and Quack, all remain MIT-licensed. [SiliconANGLE](https://siliconangle.com/2026/08/26/aws-buys-ducklabs-to-bring-duckdbs-embeddable-analytics-to-more-enterprises/) reports that DuckLabs earned its revenue from commercial support contracts and feature development partnerships, and that the company was founded just over five years ago by Hannes Mühleisen and Mark Raasveldt, who still lead its core engineering.

The adoption numbers explain the deal. The DuckDB team [reported](https://duckdb.org/2026/08/05/github-40k-stars) on August 5, 2026 that DuckDB has "50M+ monthly downloads in PyPI, more than double the 20M we reported last time," and that its GitHub repository passed 40,000 stars. [PyPI Stats](https://pypistats.org/packages/duckdb) currently shows about 54.9 million downloads in the last month, roughly 16.6 million in the last week and 1.5 million in the last day (7-day smoothing). SiliconANGLE reports that DuckLabs said downloads reached more than three million a day at one point. PyPI counts include automated installs, so read them as a sign of reach rather than a count of users.

The differentiators are practical:

- **Zero operations.** There is nothing to deploy. It is a library.
- **SQL as the interface.** Anyone who knows SQL can use it immediately.
- **Files as tables.** It queries data where it already lives, without a load step.
- **Open source with a foundation.** The project's governance is separate from the company.

### Funding history

Public Funding Rounds: Not publicly available from credible sources.

## Understanding the Acquisition

The strategic logic is about where analytics runs. AWS already holds a very large share of the world's data in S3. The more queries run directly against that data, the more AWS wins. Constellation Research analyst Michael Ni put it to SiliconANGLE plainly: "AWS wins if more of that work happens directly against S3 and inside its AWS services."

The two companies already worked together. AWS and DuckLabs collaborated on DuckDB support for Amazon S3 Tables and Amazon SageMaker Lakehouse, according to SiliconANGLE. Amazon says the relationship goes back further: Andy Warfield, an AWS VP and distinguished engineer, said in the announcement, "We've been working closely with the DuckLabs team for the past two years."

AWS was explicit about the direction on day one. In its [announcement post](https://aws.amazon.com/blogs/big-data/aws-and-ducklabs-building-the-future-of-analytics-together/) on August 26, Mai-Lan Tomsen Bukovec, an AWS technology VP, wrote that AWS will "continue to invest in deep integration between DuckDB and our building block services" and will look at how to "integrate DuckDB's performance and simplicity in our other AWS services." The stated aim is to combine DuckDB's strength on everyday queries of a terabyte or less with AWS scale. At re:Invent in December, AWS showed the first results (see [Updates](#updates)).

The deal also solves a sustainability question. A small company maintaining a project used by millions is hard to fund through support contracts. SiliconANGLE reports AWS will now fund the open source work. The [DuckDB announcement](https://duckdb.org/2026/08/26/ducklabs-to-join-aws) says the Foundation will set up a Technical Advisory Board that can influence the projects' direction, and DuckLabs plans to let DuckDB run extensions signed by other developers and organizations.

For users, nothing changes for now. The roadmap, licensing and governance model stay the same. The thing to watch is influence: who sits on the advisory board, who contributes, and whether the open extension model ends up opening the ecosystem or tilting it towards AWS services.

## Relevant Products and Companies

[MotherDuck](https://motherduck.com/): DuckDB as a serverless cloud service, and the company most tightly coupled to DuckLabs. It was [started in partnership with the DuckLabs team](https://motherduck.com/blog/duckdb-amazon/), has submitted hundreds of patches to DuckDB, and has three engineers among the project's top 10 outside contributors. It raised a [$52.5M Series B at a $400M valuation](https://theregister.com/2023/09/21/motherduck_funding/) in 2023. Its pitch after the AWS deal is the product around the engine: developer ergonomics, collaboration, governance and a home for analysts and agents ([MotherDuck podcast](https://motherduck.com/explain-analyze/0010-aws-bought-ducklabs/)).

<figure class="shot">
  <img src="{{ '/assets/images/ducklabs/motherduck.jpg' | relative_url }}" alt="MotherDuck cover art: DuckDB outgrows its nest" loading="lazy">
  <figcaption>MotherDuck's response to the deal: "DuckDB outgrows its nest". Source: <a href="https://motherduck.com/blog/duckdb-amazon/">MotherDuck</a>.</figcaption>
</figure>

[chDB](https://github.com/chdb-io/chdb): the closest equivalent on the ClickHouse side, an in-process OLAP SQL engine powered by ClickHouse that needs no server. It [joined ClickHouse](https://clickhouse.com/blog/chdb-joins-clickhouse-family) in March 2024.

## My Take

DuckDB is an amazing technology. It is also another example of how Postgres is the starting point for everything, including analytics: DuckDB speaks a familiar SQL, and there is now a Postgres extension that embeds it.

Users do not really care about any of this. They want three things:

1. **Fast reads on a large amount of data.**
2. **Cheap storage.** That is why S3 is great.
3. **Simplicity, through SQL.**

DuckDB, S3 and SQL deliver all three, and AWS has just bought the company that makes the first piece.

Embedding DuckDB in [Aurora](https://aws.amazon.com/about-aws/whats-new/2026/09/aurora-postgresql-query-apache-iceberg-and-parquet/) is the next reasonable step. Postgres is where an application's data already lives, DuckDB reads the lake directly from S3, and SQL is the one interface everyone knows. Putting DuckDB inside Postgres gives users all three without a pipeline in between.

What about MotherDuck? It is now a partner that AWS could compete with. Its CEO saw this coming: ["Some day, Amazon will likely release their own service based on DuckDB... We welcome the competition."](https://motherduck.com/blog/duckdb-amazon/) Will a company that uses both Aurora and MotherDuck drop MotherDuck and pay only AWS? Mostly no, though some will.

Aurora covers the simplest case: joining your Postgres data with Parquet or Iceberg files in S3. Teams that use MotherDuck for exactly that, especially ones already fully on AWS, may consolidate. Aurora is not a shared analytics workspace, though. The scans run on the same cluster as production, and AWS itself suggests materializing the data when you need low latency. Analysts who want collaboration, their own compute, or a setup that isn't tied to AWS have little reason to leave. MotherDuck is betting on [the product around the engine](https://motherduck.com/explain-analyze/0010-aws-bought-ducklabs/), not on owning DuckDB.

The bigger threat to MotherDuck is not Aurora but the stand-alone DuckDB service that AWS may launch next. I have no data on how many customers use both, so this is my judgment, not a measurement.

## Updates

*Late additions, published after the original article as the market evolves. They are not part of the official announcements listed at the top.*

### Dec 1, 2026: AWS goes all in on DuckDB for the agentic era

Three months after the deal, AWS used re:Invent to show what it plans to do with DuckDB. Its [announcement](https://www.aboutamazon.com/news/aws/amazon-athena-duckdb-faster-analytics-queries) is titled "AWS goes all in on DuckDB to power analytics for the agentic era", and the framing is a trend, not one product: "As AI agents become the superusers of data, AWS is transforming its analytics services with DuckDB."

<figure class="shot">
  <img src="{{ '/assets/images/ducklabs/reinvent-slide.png' | relative_url }}" alt="AWS re:Invent slide: The next generation of analytics on AWS, with DuckDB, DuckDB Scales and Amazon Athena (preview)" loading="lazy">
  <figcaption>A slide from AWS re:Invent 2026: "The next generation of analytics on AWS". Source: AWS re:Invent 2026.</figcaption>
</figure>

- **The trend.** Agents send many queries at once and need fast answers, and servers are now powerful enough to run work that once needed a distributed system. AWS says "DuckDB was designed to get the most out of a single server, so it answers most queries without splitting the work", and that when agents pick their own tools, "they most often pick DuckDB."
- **One language.** DuckDB becomes "the universal engine for AWS analytics and DuckDB SQL its universal language." An agent can write a query once and run it in each place.
- **Where it starts.** Amazon Athena is the first AWS analytics service built on DuckDB, in preview, with EMR next and a version "built directly into Amazon Redshift, with more services to follow throughout 2027." AWS claims up to 2x faster and up to 50% cheaper queries, which [has not been verified independently](https://siliconangle.com/2026/12/01/aws-doubles-down-on-duckdb-for-data-analytics/).
- **Open source.** AWS says the DuckLabs team continues to lead DuckDB as an open source project.

### My Take on the update

My Take above expected a stand-alone DuckDB service from AWS next, and Athena is that service. The "SQL for everyone" item on my list of what users want is now AWS's stated plan.

I did not think the integration would happen this fast. AWS plans to use DuckDB internally in Athena and the other analytics tools, and to make the DuckDB dialect the universal analytics language across them. What I like is the framing: AWS describes a shift in who uses data and how, and not only a faster query engine. It also makes the independence question I said to watch more important.
