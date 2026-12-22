---
title: "RisingWave 3.1 adds lakehouse features to its streaming database"
---
# RisingWave 3.1 Adds Lakehouse Features to Its Streaming Database

## Opening Context

RisingWave is a streaming database. You write SQL, and it keeps the results up to date as new events arrive. RisingWave Labs released version 3.1 on [October 16, 2026](https://risingwave.com/blog/introducing-risingwave-3-1-smarter-lakehouse-integration-flexible-pipelines-and-more-powerful-sql/), three months after [3.0](https://risingwave.com/blog/announcing-risingwave-3-0-the-real-time-data-platform-for-agentic-ai/), which the company called its biggest release yet. Both releases push in the same direction: closer to Apache Iceberg and the lakehouse, and toward AI agents as users.

The company was founded in January 2021 in San Francisco by Yingjun Wu, who worked on Amazon Redshift at AWS and before that was a researcher at IBM Almaden, where he worked on parts of IBM Db2. It announced [$36M in new funding](https://www.techtarget.com/searchdatamanagement/news/252526292/RisingWave-Labs-raises-36M-for-stream-processing-database) on October 18, 2022, and its [About page](https://risingwave.com/about-us/) says it has raised more than $40M in total.

## What Problem Is It Solving?

Many teams need answers that are seconds old, not hours old: fraud checks, inventory, monitoring, and now the context an AI agent reads before it acts. The usual setup is Kafka for the events, Apache Flink for the processing, and a separate database to serve the results. That is three systems, and Flink jobs are written in Java or a Flink SQL dialect and need people who know how to run them.

RisingWave's pitch is to collapse the processing and the serving into one system that speaks SQL. If it works, a data engineer who knows Postgres can build a streaming pipeline without learning a streaming framework.

## What It Does

The core idea is the materialized view that is maintained incrementally. You define a view in SQL over a Kafka topic, a CDC stream from Postgres or MySQL, or another source. RisingWave updates the result on every new event instead of recomputing it, and you query the view like a table. It speaks the Postgres protocol, so Postgres clients and tools can connect to it.

Compute and storage are separated. State is kept on object storage, and the company says this design gives it "10x cost efficiency" and results "in under 100 ms". Those are the company's figures. The engine is written in Rust and is open source under the [Apache 2.0 license](https://github.com/risingwavelabs/risingwave).

What 3.0 added, in July 2026:

- Iceberg V3 support for writing real-time tables to the lakehouse.
- Exactly-once delivery for pipelines.
- Native ingestion into pgvector, for teams that keep embeddings in Postgres.
- [Apache DataFusion](/ontology/apache-datafusion/) as the default engine for batch queries.
- An optimizer that rewrites a batch query to use an existing materialized view when it can.
- More operations done in SQL, such as backups, backfill settings and credential rotation.

What 3.1 adds:

- A VARIANT type for semi-structured data, based on the Parquet Variant spec.
- Upserts by primary key into Iceberg tables, and automatic compaction.
- Materialized views that refresh on a schedule, for results that do not need to be updated on every event.
- Swapping the source of a sink without replaying all the history.

In April 2026 the company also released [RisingWave Cloud V2](https://risingwave.com/blog/risingwave-cloud-v2-agentic-era/) in public preview: a rewritten control plane, a CLI called `rwc`, and an MCP server and a skill so that coding agents such as Claude Code can create and manage pipelines.

## How It Should Help the Company

The main gain is fewer moving parts. One SQL system replaces a stream processor plus a serving database, and the skills needed are the ones most data teams already have.

A public example is [KLP Eiendom](https://risingwave.com/blog/how-klp-eiendom-replaced-sesam-with-risingwave/), the real estate arm of Norway's KLP group. It used RisingWave to replace Sesam, an integration hub that was being phased out, and moved its business logic for matching and reconciling records between applications into SQL. "With RisingWave, we can express that logic in SQL," said Truong Le, its head engineer. The company also shows PepsiCo and Siemens among the logos on its home page and says more than 1,000 companies use it.

The Iceberg work matters for teams that already have a lakehouse. RisingWave can write fresh data into Iceberg tables that Spark, Trino, Snowflake or Databricks then read, so the streaming system feeds the lakehouse instead of being a separate island.

## Implementation Notes

There are three ways to run it, per the [pricing page](https://risingwave.com/pricing/):

- Self-hosted open source, free, under Apache 2.0.
- RisingWave Cloud, fully hosted or in your own cloud account (BYOC) on AWS, GCP or Azure, paid by usage or by annual contract.
- A self-managed license for on-premises or Kubernetes, with premium features and support.

Some features are premium only, among them several connectors (for example the Snowflake sink and SQL Server CDC), time travel, managed Iceberg and SSO. Check the list before you assume the open source version covers your case.

Sources include Kafka, Google Pub/Sub, MQTT, WebSocket and CDC from Postgres, MySQL and SQL Server. Sinks include Iceberg, Delta Lake, Kafka, JDBC databases and HTTP endpoints.

## Tradeoffs and Limitations

Streaming SQL is easier than a Flink job, but it is still streaming. Joins over unbounded streams need state, state needs memory and storage, and a badly designed view can grow without limit. The SQL looks familiar, and the cost model does not.

Flink is the default. It has a large community, Confluent sells it as a managed service, and most streaming engineers know it. Choosing RisingWave means a smaller pool of people who have run it in production.

The company changes its pitch often. It has called itself a streaming database, an event streaming platform and now "the leading real-time compute engine for agentic AI". The agent features in Cloud V2 are in public preview.

For many teams the answer is simpler than any streaming engine. If a result can be a few minutes old, a scheduled job or the materialized views in Postgres or ClickHouse will do, with one system less to run.

## Who Should Care

Data engineers who run Flink, or who were about to adopt it, and want SQL instead. Platform teams that feed a lakehouse and want fresher Iceberg tables without writing Spark streaming jobs. Teams building agents that need live context, if they are willing to use a preview product.

## Competitors

- [Apache Flink](https://flink.apache.org/), the most common stream processor, also sold managed by Confluent and by the cloud providers.
- [Materialize](https://materialize.com/), the closest match: a Postgres-compatible database built on incrementally maintained views.
- [Timeplus](https://www.timeplus.com/), a streaming SQL engine with an open source core.
- Spark Structured Streaming on Databricks, for teams already on Spark.
- Arroyo, a Rust stream processor, was bought by Cloudflare ([our article](/blog_posts/acq/034_ACQ_arroyo_by_cloudflare.html)).

## Further Reading

- [RisingWave 3.1 release post](https://risingwave.com/blog/introducing-risingwave-3-1-smarter-lakehouse-integration-flexible-pipelines-and-more-powerful-sql/)
- [RisingWave 3.0 release post](https://risingwave.com/blog/announcing-risingwave-3-0-the-real-time-data-platform-for-agentic-ai/)
- [RisingWave Cloud V2](https://risingwave.com/blog/risingwave-cloud-v2-agentic-era/)
- [KLP Eiendom case study](https://risingwave.com/blog/how-klp-eiendom-replaced-sesam-with-risingwave/)
- [GitHub repository](https://github.com/risingwavelabs/risingwave)
- [TechTarget on the 2022 funding](https://www.techtarget.com/searchdatamanagement/news/252526292/RisingWave-Labs-raises-36M-for-stream-processing-database)
