---
title: Data lake
kind: architecture
subject: Storage and formats
summary: Cheap object storage holding raw files in open formats, read by many engines.
related:
  - {id: lakehouse, reason: A lakehouse adds tables and transactions on top of a lake}
  - {id: open-table-format, reason: A table format turns the files of a lake into tables}
articles:
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
---
A data lake is a large store of files, usually in object storage such as S3, kept in open formats like Parquet. Data lands as it arrives, with no table design up front, and any engine that can read the files can query them.

**Why it exists.** A warehouse charges for structured storage and locks the data to one engine. A lake is cheap, takes any shape of data, and lets several tools share the same copy.

**The catch.** Files are not tables. Without a layer on top, two jobs writing to the same folder can leave readers with half a table, and nobody knows which files belong together. That gap is what [open table formats]({{ '/ontology/open-table-format/' | relative_url }}) and the [lakehouse]({{ '/ontology/lakehouse/' | relative_url }}) fill.

## Data lake compared to a data warehouse

<figure class="shot">
  <img src="{{ '/assets/images/ontology/data-lake-vs-warehouse.svg' | relative_url }}" alt="Data warehouse vs data lake. The warehouse extracts, transforms and loads business data into its own storage and serves BI and SQL reports. The data lake stores raw logs, traces, metrics and events as files in object storage, which engines such as Spark, Trino, DuckDB and Athena read directly. A plain lake has no transactions, no schema and no catalog" loading="lazy">
  <figcaption>A warehouse accepts only clean tables. A lake accepts any file, and leaves the meaning to whoever reads it.</figcaption>
</figure>

A **data warehouse**, such as Snowflake, BigQuery or Redshift, cleans and models data before it loads it (**schema on write**), keeps it in its own format and runs the queries with its own engine. The result is fast, trusted SQL for reports.

A **data lake** keeps data as it arrived, in files in object storage (**schema on read**). In observability, that is months of logs, traces and events at a fraction of the cost of a warehouse, which data scientists and investigation tools can read with any engine. What it lacks is what makes a warehouse trusted: transactions, a schema and a catalog of which files form a table. Adding those three on top of the lake is what makes it a [lakehouse]({{ '/ontology/lakehouse/' | relative_url }}).

| | Data warehouse | Data lake |
|---|---|---|
| Stores | Clean, modeled tables | Any file: Parquet, JSON, CSV, images |
| Cost | Higher, storage and compute sold together | Low, object storage priced per GB |
| Who queries it | The warehouse's engine | Any engine that reads the files |
| Consistency | Transactions | None on its own |
| Best at | Trusted BI and reports | Cheap, long retention and data science |
