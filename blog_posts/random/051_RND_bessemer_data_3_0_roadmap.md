---
title: "Bessemer's Data 3.0 roadmap, and what it says about where investors are looking"
published: 2026-12-14
image: /assets/images/bessemer/data-architecture-evolution.png
summary: "Bessemer's Data 3.0 roadmap names the layers and startups the firm is watching. What it says, and how its bets look today."
---
# Bessemer's Data 3.0 Roadmap, and What It Says About Where Investors Are Looking

## What it is

In March 2025 Bessemer Venture Partners published ["Roadmap: Data 3.0 in the Lakehouse Era"](https://www.bvp.com/atlas/roadmap-data-3-0-in-the-lakehouse-era) on its Atlas site. The authors are Janelle Teng Wade and Lauri Moore, both partners at Bessemer. It follows the firm's Data Infrastructure roadmap from 2021, whose premise was the modern data stack. The new one opens by saying the industry is "evolving quickly past the modern data stack."

The roadmap is built around four theses. Under each, it names the companies and open source projects Bessemer sees as shaping the layer:

- **AI-native ingestion and transformation.** Pipelines, orchestration and streaming. Examples: Prefect, Windmill, dltHub, Tobiko, Chalk, Apache Kafka and Apache Flink.
- **The metadata layer.** Catalogs, lineage and control of the open table formats. Examples: Datastrato (Gravitino), Vakamo (Lakekeeper), Acryl Data (DataHub) and Ryft.
- **Compute and query engines.** Examples: Snowflake and Databricks, DuckDB for local development, ClickHouse and Druid for real-time analytics, Daft and typedef for AI workloads, Mooncake and Bauplan on Iceberg, and Spark and Ray.
- **The convergence of data and software engineering.** Examples: dbt Labs, Gable, Temporal and Inngest.

## Why they publish it

It reads as an investment thesis. The roadmap says the shift "represents one of the most compelling investment opportunities in enterprise infrastructure today," and it ends by inviting founders to contact the two authors. It also lists what Bessemer offers data infrastructure startups: advisors, a talent network, events, and credits on vendor software.

Bessemer's own later post points the same way. Announcing its ClickHouse investment, the authors write that they have been "roadmapping the AI infrastructure and data infrastructure landscape," and the words "data infrastructure" link to the Data 3.0 roadmap. So the roadmap is the map, and the investments follow it.

## What changed since Data 2.0

Bessemer's framing is that Data 2.0, the modern data stack, was built around two architectures: the cloud data warehouse and the data lake. Data 3.0 is built around the lakehouse, which the roadmap calls "a foundational shift" that combines the power of a warehouse with the flexibility of a lake.

<figure class="shot">
  <img src="{{ '/assets/images/bessemer/data-architecture-evolution.png' | relative_url }}" alt="Timeline from the Bessemer roadmap: Data 1.0 enterprise data warehouse in the late 1980s, Data 2.0 cloud data warehouse in the late 2000s, Data 2.1 enterprise data lake in the early 2010s, and Data 3.0 for AI and ML in the 2020s" loading="lazy">
  <figcaption>Bessemer's timeline of enterprise data architecture, from Data 1.0 (the enterprise data warehouse) to Data 3.0 (AI/ML and the lakehouse). Source: <a href="https://www.bvp.com/atlas/roadmap-data-3-0-in-the-lakehouse-era">Bessemer Venture Partners</a>.</figcaption>
</figure>

In my reading of the roadmap, these are the main changes it describes:

- **One architecture instead of two.** Companies used to copy data from the lake into a warehouse. The roadmap lists the cost of that: redundant data, governance gaps and vendor lock-in.
- **Open table formats.** Delta Lake, Iceberg and Hudi make files in object storage behave like tables, with transactions, schema changes and time travel. Parquet and Arrow are the open standards underneath.
- **Metadata as the source of truth.** The catalog stops being a reflection of the data and becomes the place where schemas and definitions live.
- **Compute is open to competition.** Once the data sits in open formats, any engine can read it. Bessemer expects the engine landscape to be "reshaped," with batch and streaming co-existing.
- **AI workloads.** The roadmap says they "often require real-time, multimodal, and composable data processing which traditional architecture is not purpose-built for."
- **Engineering roles blur.** Data and software engineering converge, with tools such as dbt, Temporal and Inngest on that line.

For the earlier history, see the [modern data stack](/blog_posts/random/012_RND_modern_data_stack.html) post.

<figure class="shot">
  <img src="{{ '/assets/images/bessemer/data-3-0-market-map.png' | relative_url }}" alt="Bessemer's Data 3.0 in the Lakehouse Era market map: ingestion and transformation, compute and query engines, metadata, file and table formats, and databases and storage, with company logos in each" loading="lazy">
  <figcaption>The market map from the roadmap, with companies grouped by layer. Source: <a href="https://www.bvp.com/atlas/roadmap-data-3-0-in-the-lakehouse-era">Bessemer Venture Partners</a>.</figcaption>
</figure>

## My Take

This is a very interesting read. It is great to see a big VC publish its vision of where the data market is going, and to name the layers and the companies it is watching. I hope more VCs will publish a similar data roadmap.

It is hard to be right about every single startup, of course, and I appreciate the courage of naming them in public. Looking at the map today, the outcomes are mixed. Some ended with a sad acquisition, such as [Firebolt](/blog_posts/acq/043_ACQ_firebolt_by_mongodb.html) by MongoDB. [Mooncake](/blog_posts/acq/017_ACQ_mooncake_by_databricks.html) and [Xata](/blog_posts/acq/037_ACQ_xata_by_clickhouse.html) were acquired too, and Fivetran and dbt Labs [merged](/blog_posts/merger/033_MERGER_fivetran_dbt_labs.html). Others raised big funds. The roadmap names ClickHouse, with Druid, as a real-time analytics engine. Two months later, in May 2025, Bessemer joined its $350M Series C and [explained why](https://www.bvp.com/news/accelerating-enterprise-transformation-toward-high-performance-analytics-with-clickhouse), and ClickHouse has since raised a [$500M Series E](/blog_posts/fund/050_FUND_clickhouse_500m_series_e.html) at a $25B valuation. [LanceDB](/blog_posts/fund/047_FUND_lancedb_57m_series_b.html) raised a $57.5M Series B led by Bessemer and Innovation Endeavors.
