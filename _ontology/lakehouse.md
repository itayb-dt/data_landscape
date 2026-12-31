---
title: Lakehouse
kind: architecture
subject: Storage and formats
summary: A data lake with tables, transactions and SQL on top, so one copy of the data serves analytics and AI.
related:
  - {id: data-lake, reason: The lakehouse is built on a data lake}
  - {id: open-table-format, reason: The table format is what makes lake files behave like tables}
  - {id: storage-compute-separation, reason: Lakehouse engines read shared storage from separate compute}
  - {id: apache-parquet, reason: Lakehouse tables are stored as Parquet files}
articles:
  - {title: "What does the modern data stack actually mean?", url: /blog_posts/random/012_RND_modern_data_stack.html}
  - {title: "Bessemer's Data 3.0 roadmap", url: /blog_posts/random/051_RND_bessemer_data_3_0_roadmap.html}
---
## What it is

A lakehouse keeps data in cheap object storage like a [data lake]({{ '/ontology/data-lake/' | relative_url }}), but adds what a warehouse offers: tables, transactions, schemas and fast SQL.

**How it works.** Files stay in an open format such as Parquet. An [open table format]({{ '/ontology/open-table-format/' | relative_url }}) records which files make up each table, so several engines can read and write the same data safely.

**Why it matters.** Companies used to copy data between a lake for data science and a warehouse for reports. A lakehouse aims for one copy that both use. The cost is that the table format and catalog become the part you depend on, so the choice is hard to reverse.

## Lakehouse compared to a data warehouse

<figure class="shot">
  <img src="{{ '/assets/images/ontology/warehouse-vs-lakehouse.svg' | relative_url }}" alt="Data warehouse vs lakehouse. The warehouse extracts, transforms and loads business data into its own storage and serves BI and SQL reports. The lakehouse stores raw logs, traces, metrics and events in object storage as Parquet files in Iceberg or Delta tables, refines them from bronze to silver to gold, and lets many engines serve BI, ML, AI agents and investigations from one copy" loading="lazy">
  <figcaption>A warehouse cleans data before it stores it. A lakehouse stores everything first and refines it in place.</figcaption>
</figure>

A **data warehouse**, such as Snowflake, BigQuery or Redshift, is a database built for analytics. Data is extracted from the source systems, cleaned and modeled, and only then loaded, usually on a schedule. This is called **schema on write**: the table design is decided before any data gets in. The warehouse keeps the data in its own storage format, and its own engine runs the queries.

A **lakehouse** turns this around. Data lands first, as it arrived, in files in object storage, and is refined later in place. A common pattern has three layers: **bronze** for raw data, **silver** for cleaned and parsed data, and **gold** for tables aggregated for reports. This is called **schema on read**. Because the files and the table format are open, several engines can read the same copy.

| | Data warehouse | Lakehouse |
|---|---|---|
| Where data lives | The warehouse's own storage | Files in object storage, such as S3 |
| Format | The vendor's own | Open: Parquet files in Iceberg or Delta tables |
| When data is cleaned | Before loading (schema on write) | After landing, in layers (schema on read) |
| Kinds of data | Structured tables | Anything, including logs, JSON and images |
| Who queries it | The warehouse's engine | Many engines: Spark, Trino, DuckDB and warehouses too |
| Best at | Fast, trusted SQL for reports | One copy for BI, machine learning and AI, at large scale |

## When to use which

In observability terms, a warehouse fits business reporting on clean, modeled data: billing, SLA reports per customer, incident counts per team. A lakehouse fits large volumes of raw telemetry kept for a long time: months of logs, traces and events in cheap storage, refined only where someone needs it, and readable by whatever engine the team prefers.

The line is blurring from both sides. Snowflake and BigQuery can now read and write Iceberg tables, and Databricks, the company behind the lakehouse idea, sells SQL warehouses for BI. The useful question is not which label a product carries, but where the data lives, in which format, and who else can read it.

