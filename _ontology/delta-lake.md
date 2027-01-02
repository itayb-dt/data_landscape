---
title: Delta Lake
kind: format
category: Table format
is_a: open-table-format
subject: Storage and formats
summary: An open table format created by Databricks that adds transactions, versions and updates to Parquet files through a log of commits. It is the default table format on Databricks.
website: https://delta.io/
oss: true
repo: https://github.com/delta-io/delta
license: Apache-2.0
related:
  - {id: apache-iceberg, reason: The other major open table format, compared below}
  - {id: apache-parquet, reason: Delta tables store their data and checkpoints as Parquet files}
  - {id: lakehouse, reason: Delta Lake is the table format of the Databricks lakehouse}
  - {id: data-lake, reason: It turns lake files into tables}
articles:
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
---
## What it is

Delta Lake is an [open table format]({{ '/ontology/open-table-format/' | relative_url }}): a set of rules for turning a folder of [Parquet]({{ '/ontology/apache-parquet/' | relative_url }}) files in object storage into a table that several jobs can read and write safely. Databricks created it, open sourced it in 2019 and moved it to the Linux Foundation the same year. The [protocol](https://github.com/delta-io/delta/blob/master/PROTOCOL.md) is open. The [project site](https://delta.io/) lists engines that work with it, among them Spark, Flink, Trino, Snowflake, Google BigQuery, Athena and Redshift, and APIs for Scala, Java, Rust and Python.

On Databricks, "Delta Lake is the default format for all operations", per its [documentation](https://docs.databricks.com/aws/en/delta/): unless you say otherwise, every table is a Delta table. That is why people often say "Databricks Delta". The format itself is open, and Databricks adds its own optimizations on top in its platform.

Delta Lake is not a database or a storage service. There is no server. It is a file layout plus the libraries that read and write it.

## How it works

<figure class="shot">
  <img src="{{ '/assets/images/ontology/delta-vs-iceberg-metadata.svg' | relative_url }}" alt="Delta Lake keeps a folder of numbered JSON commit files with periodic Parquet checkpoints. Iceberg keeps a catalog pointer to a metadata file, a manifest list and manifests. Both point to the same kind of Parquet data files." loading="lazy">
  <figcaption>How Delta Lake and Iceberg track the files of a table, simplified from the <a href="https://github.com/delta-io/delta/blob/master/PROTOCOL.md">Delta protocol</a> and the <a href="https://iceberg.apache.org/spec/">Iceberg specification</a>.</figcaption>
</figure>

A Delta table is a folder with two kinds of files:

- **Data files.** Plain Parquet files with the rows.
- **The transaction log.** A subfolder called `_delta_log`. Every change to the table is one commit, written as one JSON file with a growing number (`…0043.json`, `…0044.json`). A commit lists actions: add these files, remove those files, change the schema.

To read the table, an engine reads the log and builds the list of files that are currently part of it. To keep that fast, the log writes a **checkpoint** every so often: one Parquet file with the full state of the table at that version. A reader starts from the last checkpoint and replays only the commits after it.

Writers use optimistic concurrency. Each writer prepares its new files, then tries to create the next numbered commit file. If another writer took that number first, it checks for a conflict and retries. This gives ACID transactions on object storage without a database server, and it is why a reader never sees half a write.

Because old commits and old files stay until they are cleaned up, every earlier version of the table can still be read.

## Main features

- **Time travel.** Query the table as of an earlier version or time, to audit a change or reproduce a report. [Docs](https://docs.delta.io/latest/delta-batch.html).
- **MERGE, UPDATE and DELETE.** Upserts on files that cannot be changed in place. [Docs](https://docs.delta.io/latest/delta-update.html).
- **Schema enforcement and evolution.** Writes that do not match the schema are rejected, and columns can be added without rewriting the table. [Docs](https://docs.delta.io/latest/delta-constraints.html).
- **Change data feed.** Read only the rows that changed between versions, for incremental pipelines. [Docs](https://docs.delta.io/latest/delta-change-data-feed.html).
- **Deletion vectors.** A delete or update marks rows as removed in a small side file, instead of rewriting the whole Parquet file. [Docs](https://docs.delta.io/latest/delta-deletion-vectors.html).
- **Liquid clustering.** The table keeps related rows together by chosen columns, and the columns can change later without rewriting the layout by hand. [Docs](https://docs.delta.io/latest/delta-clustering.html).
- **UniForm.** Writes Iceberg metadata next to the Delta log, so Iceberg readers can read the same table. See the comparison below. [Docs](https://docs.delta.io/latest/delta-uniform.html).

A related project, [Delta Sharing](https://github.com/delta-io/delta-sharing), is a separate open protocol for sharing tables with other organizations.

## Real-world use

These are from Databricks' own customer stories. Many are about logs and telemetry:

- **Comcast** ingests and enriches raw streaming telemetry with Delta Lake, and [replaced 640 machines with 64](https://www.databricks.com/customers/comcast) for that first processing step.
- **Atlassian** uses Delta Lake as the storage layer of its [Security Lakehouse](https://www.databricks.com/customers/atlassian/security-lakehouse). It keeps security logs for 12 months instead of the 30 days of its previous SIEM, and standardizes them on the Open Cybersecurity Schema Framework (OCSF).
- **Akamai**'s web security analytics tool ingests about 10 GB of security events per second into Delta Lake. [Ingestion time](https://www.databricks.com/customers/akamai) went from 15 minutes to under one.
- **Abnormal Security** streams threat signals from Kinesis Firehose [into Delta Lake](https://www.databricks.com/customers/abnormal), where data scientists can query them right away.

## Delta Lake compared to Apache Iceberg

Both formats do the same job: they keep Parquet data files in object storage and add a metadata layer that makes them a table with transactions, schema changes and time travel. A team picks one or the other for the same tables. The differences are in how the metadata is kept, who governs the format, and which engines speak it.

| | Delta Lake | [Apache Iceberg]({{ '/ontology/apache-iceberg/' | relative_url }}) |
|---|---|---|
| Created by | Databricks | Netflix |
| Governed by | Linux Foundation | Apache Software Foundation |
| Metadata | A log of numbered JSON commits, with Parquet checkpoints | A tree: metadata file, manifest list, manifests |
| How a commit is made | Create the next numbered file in the log | Write a new metadata file, then swap the pointer to it |
| Role of the catalog | Optional: the folder is the table | Central: the catalog holds the pointer to the current metadata |
| Partitioning | Partition columns, or liquid clustering | Hidden partitioning, with partition evolution |
| Strongest home | Databricks and Spark | Many engines and clouds: Snowflake, AWS, Google BigQuery, Trino, Flink |

**Metadata.** Delta's log is simple: read the checkpoint, replay the commits. Iceberg's tree is more work to write, but a reader can skip whole manifests by their partition statistics before it opens a data file, and unchanged manifests are reused between versions.

**Catalog.** A Delta table is a folder, and any engine that can list the folder can read it. An Iceberg table is found through a catalog, which holds the pointer to the current metadata file and makes the commit atomic. That is more setup, and it is also what lets many engines share one table: Iceberg defines a standard REST catalog API that engines and vendors implement.

**Partitioning.** Iceberg hides partitions from the user: a table can be partitioned by the day of a timestamp, and a query that filters on the timestamp uses it without knowing. The partition scheme can change later without rewriting old data. Delta uses regular partition columns. Databricks [describes](https://docs.databricks.com/aws/en/delta/clustering) liquid clustering as a technique that "replaces table partitioning", and its clustering keys can also change without rewriting existing data.

**Who supports it.** Many engines can read both. The difference is which one a platform builds on. Delta is the default only on Databricks. The other large platforms chose Iceberg for their open tables: [Snowflake](https://docs.snowflake.com/en/user-guide/tables-iceberg) has Iceberg tables, [AWS S3 Tables](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html) stores tables in the Iceberg format, and [Google BigQuery](https://docs.cloud.google.com/bigquery/docs/iceberg-tables) has managed Iceberg tables.

**The formats are moving closer.** In June 2024 Databricks [bought Tabular](https://www.databricks.com/company/newsroom/press-releases/databricks-agrees-acquire-tabular-company-founded-original-creators), the company of Iceberg's creators. It said the two formats "became incompatible due to independent development" and that it would work toward "a single, open, and common standard of interoperability". The near-term answer is UniForm: a Delta table that also writes Iceberg metadata, over one copy of the data files. Version 3 of the Iceberg spec added deletion vectors and row lineage, and Databricks [says](https://www.databricks.com/blog/apache-icebergtm-v3-moving-ecosystem-towards-unification) that its deletion vectors "use the same binary encodings across table formats".

A third format, [Apache Hudi](https://hudi.apache.org/), does the same job with a focus on upserts, deletes and incremental pipelines. Its site names Uber, Amazon, ByteDance and Robinhood among its users.
