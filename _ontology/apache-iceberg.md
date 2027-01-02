---
title: Apache Iceberg
kind: format
category: Table format
is_a: open-table-format
subject: Storage and formats
summary: An open table format, created at Netflix, that tracks the Parquet files of a table through a tree of metadata and a catalog, so many engines can share the same table.
website: https://iceberg.apache.org/
oss: true
repo: https://github.com/apache/iceberg
license: Apache-2.0
related:
  - {id: delta-lake, reason: The other major open table format, with a full comparison}
  - {id: apache-parquet, reason: Iceberg tables usually store their data as Parquet files}
  - {id: lakehouse, reason: Iceberg is the table format of most lakehouses outside Databricks}
  - {id: data-lake, reason: It turns lake files into tables}
alternatives:
  - {name: Delta Lake, id: delta-lake, difference: "Keeps a log of JSON commits instead of a metadata tree, and is the default format on Databricks"}
  - {name: Apache Hudi, url: "https://hudi.apache.org/", difference: "Built around upserts, deletes and incremental pipelines, with its own indexes"}
articles:
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
  - {title: "SAP acquires Dremio", url: /blog_posts/acq/003_ACQ_dremio_by_sap.html}
---
## What it is

Apache Iceberg is an [open table format]({{ '/ontology/open-table-format/' | relative_url }}): a specification for turning data files in object storage, usually [Parquet]({{ '/ontology/apache-parquet/' | relative_url }}), into tables with transactions, schema changes and time travel. It was [developed at Netflix](https://news.apache.org/foundation/entry/asf-project-spotlight-apache-iceberg), entered the Apache incubator in 2018 and [became a top-level Apache project](https://incubator.apache.org/projects/iceberg.html) in May 2020. Its creators later founded Tabular, which Databricks bought in 2024.

Most large data platforms support it. Spark, Flink, Trino and Presto read and write it, and so do [Snowflake](https://docs.snowflake.com/en/user-guide/tables-iceberg), [AWS S3 Tables](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html), [Google BigQuery](https://docs.cloud.google.com/bigquery/docs/iceberg-tables), [ClickHouse](https://clickhouse.com/docs/en/engines/table-engines/integrations/iceberg) and [DuckDB](https://duckdb.org/docs/2.0/core_extensions/iceberg/overview.html).

## How it works

In the [specification's](https://iceberg.apache.org/spec/) words, "table state is maintained in metadata files". The metadata is a tree:

- A **catalog** holds a pointer to the current metadata file of each table.
- The **metadata file** has the schema, the partitioning and the list of snapshots. A snapshot is the table at one point in time.
- Each snapshot has a **manifest list**, which points to **manifests**, with partition statistics for each.
- A **manifest** lists data files, with statistics on the values in each file.

A commit writes new files and a new metadata file, then replaces the old metadata "with an atomic swap". A reader uses the statistics in the manifest list and the manifests to skip most files before it reads any data.

Two features stand out. **Hidden partitioning**: a table can be partitioned by, for example, the day of a timestamp, and a query that filters on the timestamp uses the partitions without knowing about them. **Partition evolution**: the partitioning can change later without rewriting old data.

The diagram and a full comparison with Delta Lake are on the [Delta Lake page]({{ '/ontology/delta-lake/' | relative_url }}#delta-lake-compared-to-apache-iceberg).

## Real-world use

- **LinkedIn** built [FastIngest](https://engineering.linkedin.com/blog/2021/fastingest-low-latency-gobblin), a streaming ingestion pipeline from Kafka that writes to Iceberg. Ingestion latency went from about 45 minutes to 5.
- **Orca Security**, the Israeli cloud security company, built a petabyte-scale data lake [on Iceberg and AWS](https://aws.amazon.com/blogs/big-data/orca-securitys-journey-to-a-petabyte-scale-data-lake-with-apache-iceberg-and-aws-analytics). It chose Iceberg for transactions, time travel, hidden partitions and because it works with "all popular processing engines", to avoid lock-in.
- **CyberArk** turns raw support logs [directly into Iceberg tables](https://aws.amazon.com/blogs/big-data/how-cyberark-uses-apache-iceberg-and-amazon-bedrock-to-deliver-up-to-4x-support-productivity) with PyIceberg, in one pass.
