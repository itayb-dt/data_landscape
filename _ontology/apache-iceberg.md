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
  - {id: storage-compute-separation, reason: The data sits in object storage and any engine can be the compute}
articles:
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
  - {title: "SAP acquires Dremio", url: /blog_posts/acq/003_ACQ_dremio_by_sap.html}
---
## What it is

Apache Iceberg is an [open table format]({{ '/ontology/open-table-format/' | relative_url }}): a specification for turning data files in object storage into tables with transactions, schema changes and time travel. It was [developed at Netflix](https://news.apache.org/foundation/entry/asf-project-spotlight-apache-iceberg), entered the Apache incubator in 2018 and [became a top-level Apache project](https://incubator.apache.org/projects/iceberg.html) in May 2020. Its creators later founded Tabular, which Databricks bought in 2024.

Iceberg is not a database and not a server. It is a set of rules for files: which files make up a table, what the table looks like, and how to change it safely. The software that follows the rules lives elsewhere: in the engines that read and write the tables, and in a catalog that keeps track of them.

That split is the whole point. The data is written once, in open files, in your own storage, and any engine that speaks Iceberg can use it: Spark for the nightly job, Trino for analysts, DuckDB on a laptop, Snowflake for the finance team, and your own service through a library. No engine owns the data.

## How the pieces fit together

<figure class="shot">
  <img src="{{ '/assets/images/ontology/iceberg-architecture.svg' | relative_url }}" alt="Four layers: engines such as Spark, Trino, DuckDB, Snowflake, Flink and your own service; an Iceberg REST catalog such as Apache Polaris or AWS Glue; metadata files (metadata.json, manifest list, manifests); and data files in object storage (Parquet, Avro, ORC, Puffin). Numbered arrows show an engine asking the catalog for the table, getting the metadata location, reading the metadata and then reading only the needed data files." loading="lazy">
  <figcaption>The four layers of an Iceberg table, and the path of a query. Based on the <a href="https://iceberg.apache.org/spec/">Iceberg specification</a> and the <a href="https://polaris.apache.org/">Polaris documentation</a>.</figcaption>
</figure>

An Iceberg table has four layers. From the bottom up:

**1. Data files.** The rows themselves, in object storage such as S3, Azure Blob Storage or Google Cloud Storage. The [specification](https://iceberg.apache.org/spec/) allows three file formats for data: [Parquet]({{ '/ontology/apache-parquet/' | relative_url }}), Avro and ORC. Parquet is the default almost everywhere, for example in [Trino](https://trino.io/docs/current/connector/iceberg.html). A fourth format, Puffin, holds extra information such as deletion vectors and statistics, not rows.

- **CSV and JSON files are not data files in Iceberg.** To put a CSV or a JSON log file into an Iceberg table, an engine reads it and writes the rows as Parquet.
- **Newer formats are coming.** In February 2026 the Iceberg project [finalized a File Format API](https://iceberg.apache.org/blog/apache-iceberg-file-format-api/) that makes file formats pluggable, and named [Vortex](https://vortex.dev/) and Lance as formats it would allow to integrate. Vortex, a Linux Foundation columnar format built for fast scans and random access, lists Iceberg support as "coming soon" in its repository.

**2. Metadata files.** Also files in object storage, written by the engines next to the data:

- The **metadata file** (`metadata.json`) has the schema, the partitioning and the list of snapshots. A snapshot is the table at one point in time.
- Each snapshot has a **manifest list**, which points to **manifests**, with partition statistics for each.
- A **manifest** lists data files, with statistics for each file, such as the minimum and maximum value of each column.

A commit writes new data files and a new metadata file, then replaces the old metadata "with an atomic swap". Old files stay until they are cleaned up, which is how time travel works.

**3. The catalog.** Something has to know which metadata file is the current one for each table, and make the swap atomic when two writers commit at the same time. That is the catalog. The [Polaris documentation](https://polaris.apache.org/releases/1.10.0/) defines its two jobs: "storing the current metadata pointer" for each table, and "performing atomic operations" to update it. A good catalog also handles access control: who may read or write which table.

Iceberg defines a standard [REST catalog API](https://iceberg.apache.org/rest-catalog-spec/), so any engine can talk to any catalog that implements it. The main ones:

- **[Apache Polaris](https://polaris.apache.org/).** An open source catalog, "built on the open source Apache Iceberg REST protocol". Snowflake [introduced and open sourced it](https://www.snowflake.com/en/blog/introducing-polaris-catalog/) in 2024, it [entered the Apache incubator](https://incubator.apache.org/projects/polaris.html) in August 2024 and became a top-level Apache project in February 2026. Polaris is a catalog, not an engine: it runs no queries. It can also sync tables from other catalogs, such as Snowflake or AWS Glue, and expose them read-only.
- **Cloud catalogs.** AWS Glue Data Catalog, [AWS S3 Tables](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html), Google BigLake and the [Cloudflare R2 Data Catalog](https://blog.cloudflare.com/r2-data-catalog-public-beta/) each manage Iceberg tables in their own storage.
- **Others.** Lakekeeper, and Databricks Unity Catalog, which [serves Iceberg tables](https://docs.databricks.com/aws/en/external-access/iceberg) through the REST API to Spark, Flink and Trino. Older setups use a Hive metastore, a JDBC database or Nessie.

**4. The engines.** Everything that reads or writes the table. They do the real work: parse SQL, read the metadata, plan which files to open, and write new files on insert.

## How it is queried

Take a table of application logs, with a query for the errors of the last hour. The numbers match the diagram:

1. The engine asks the catalog for the table `logs.events`.
2. The catalog returns the location of the current metadata file. Catalogs such as Polaris can also hand out short-lived credentials to the storage, so the engine does not need its own keys to the bucket.
3. The engine reads the metadata file, the manifest list and the manifests. From their statistics, it drops every file whose timestamps are all older than one hour, without opening it.
4. The engine reads only the Parquet files that are left, and in each file only the columns the query needs.

Because the rules are in the format and the catalog speaks a standard API, the engine can be almost anything. Some examples:

- **DuckDB** attaches a REST catalog and then queries its tables like local ones. From the [DuckDB documentation](https://duckdb.org/docs/2.0/core_extensions/iceberg/catalogs), for Polaris:

  ```sql
  ATTACH 'quickstart_catalog' AS polaris_catalog (
      TYPE iceberg,
      URI '<polaris_rest_catalog_endpoint>',
      ACCESS_DELEGATION_MODE 'vended_credentials'
  );
  SELECT count(*) FROM polaris_catalog.logs.events WHERE level = 'ERROR';
  ```

- **Trino** has an [Iceberg connector](https://trino.io/docs/current/connector/iceberg.html). You set `iceberg.catalog.type` to `rest`, `glue`, `hive_metastore`, `jdbc`, `nessie` or `snowflake`, and every table in the catalog becomes a Trino table.
- **Your own service** can skip SQL engines. [PyIceberg](https://py.iceberg.apache.org/) is "a Python implementation for accessing Iceberg tables, without the need of a JVM": load the catalog, load the table, scan it with a filter, and get the result as Arrow or pandas. There are also a Java API and a Rust library, iceberg-rust.
- **Warehouses.** [Snowflake](https://docs.snowflake.com/en/user-guide/tables-iceberg), [Google BigQuery](https://docs.cloud.google.com/bigquery/docs/iceberg-tables) and [ClickHouse](https://clickhouse.com/docs/en/engines/table-engines/integrations/iceberg) read Iceberg tables too, so the same table can serve a warehouse and a data science notebook.

## What data it holds

Iceberg is built for tables: rows with typed columns. Numbers, strings, dates and timestamps are the common case, and the spec also has nested types (structs, lists and maps) for structured records.

- **JSON and semi-structured data.** Version 3 of the spec added a `variant` type. In the spec's words, variants "are similar to JSON", and "the structure and data types in a variant are not necessarily consistent across rows". A log event whose attributes differ from one service to the next fits in a variant column and can still be queried by field. Before v3, the common way was to store JSON as a string.
- **Geospatial data.** Version 3 also added `geometry` and `geography` types.
- **Images, PDFs and other files.** Iceberg is not a file store. Today the usual way is to keep the files in object storage and store their path and attributes in the table, or to put small files in a `binary` column. Version 4 of the spec, which is "under active development and has not been formally adopted", adds a `file` type for exactly this: a reference to an external file (or the bytes inline), with its size, content type and checksum. It also adds a `vector` type, for embeddings.

## Hidden partitioning and partition evolution

**Hidden partitioning.** A table can be partitioned by, for example, the day of a timestamp, and a query that filters on the timestamp uses the partitions without knowing about them. The user never writes a partition column in a query.

**Partition evolution.** The partitioning can change later, for example from daily to hourly when the volume grows, without rewriting old data. Old files keep the old layout, new files use the new one, and the engine plans each part with its own layout.

A comparison with Delta Lake, including how the two track their files, is on the [Delta Lake page]({{ '/ontology/delta-lake/' | relative_url }}#delta-lake-compared-to-apache-iceberg).

## Real-world use

- **LinkedIn** built [FastIngest](https://engineering.linkedin.com/blog/2021/fastingest-low-latency-gobblin), a streaming ingestion pipeline from Kafka that writes to Iceberg. Ingestion latency went from about 45 minutes to 5.
- **Orca Security**, the Israeli cloud security company, built a petabyte-scale data lake [on Iceberg and AWS](https://aws.amazon.com/blogs/big-data/orca-securitys-journey-to-a-petabyte-scale-data-lake-with-apache-iceberg-and-aws-analytics). It chose Iceberg for transactions, time travel, hidden partitions and because it works with "all popular processing engines", to avoid lock-in.
- **CyberArk** turns raw support logs [directly into Iceberg tables](https://aws.amazon.com/blogs/big-data/how-cyberark-uses-apache-iceberg-and-amazon-bedrock-to-deliver-up-to-4x-support-productivity) with PyIceberg, in one pass.

## Alternatives

- **[Delta Lake]({{ '/ontology/delta-lake/' | relative_url }}).** The same job, with a log of JSON commits instead of a metadata tree. It is the default format on Databricks, and a Delta table can also write Iceberg metadata through UniForm.
- **[Apache Hudi](https://hudi.apache.org/).** Built around upserts, deletes and incremental pipelines, with its own indexes.
