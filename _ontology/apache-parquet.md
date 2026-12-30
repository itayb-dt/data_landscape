---
title: Apache Parquet
kind: format
category: File format
subject: Storage and formats
summary: An open columnar file format, the default way to store analytical data in files on object storage and data lakes.
website: https://parquet.apache.org/
oss: true
repo: https://github.com/apache/parquet-format
license: Apache-2.0
related:
  - {id: column-store, reason: Parquet stores each column of a table together}
  - {id: open-table-format, reason: Iceberg and Delta Lake tables are made of Parquet files}
  - {id: data-lake, reason: Most data lake files are Parquet}
  - {id: lakehouse, reason: A lakehouse keeps its data in Parquet files}
  - {id: apache-datafusion, reason: It reads and writes Parquet}
articles:
  - {title: "Supabase brings in the Hydra team, maintainers of pg_duckdb", url: /blog_posts/acq/030_ACQ_hydra_by_supabase.html}
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
  - {title: "LanceDB raises $57.5M to build a data platform for multimodal AI", url: /blog_posts/fund/047_FUND_lancedb_57m_series_b.html}
---
## What it is

Apache Parquet is an open file format for tables. It stores data by column, not by row (see [column store]({{ '/ontology/column-store/' | relative_url }})), compresses it, and keeps a small index of what is inside at the end of the file. It was created at Twitter and Cloudera in 2013, based on Google's Dremel paper, and is now an Apache project. Almost every analytical engine reads and writes it: Spark, DuckDB, ClickHouse, Snowflake, BigQuery and [DataFusion]({{ '/ontology/apache-datafusion/' | relative_url }}), among others. Tables in [Iceberg and Delta Lake]({{ '/ontology/open-table-format/' | relative_url }}) are made of Parquet files. In observability, InfluxDB 3 [stores its time series](https://docs.influxdata.com/influxdb3/core/reference/internals/storage-engine/) and Grafana Tempo [stores its traces](https://grafana.com/docs/tempo/latest/operations/schema/) as Parquet files.

Parquet is a file, not a database. There is no server, no transactions and no updates. A program writes a file once, and many programs read it.

## Parquet compared to CSV

Take one day of database monitoring data: **50 database instances, 50 metrics each, one value per minute**. That is 1,440 × 50 × 50 = **3.6 million rows**, each with a timestamp, an instance name, a metric name and a value. I generated such a day with DuckDB and saved it both ways:

| Format | Size |
|---|---|
| CSV | 203 MB |
| CSV, gzip | 22 MB |
| Parquet, zstd | 6.8 MB |

The values are generated, so real data will compress differently, but the gap is typical. Size is not the only difference:

- **Types.** CSV is text, so every reader has to guess that "2026-12-29 10:15:00" is a timestamp and "73.25" is a number. Parquet stores the schema and the types in the file.
- **Reading part of the file.** To average one metric, a reader of CSV parses every byte. A Parquet reader opens only the columns and the parts of the file it needs, as shown below.
- **Writing.** CSV is easy to write a line at a time and to read by a human. Parquet needs a library, and is written in large batches.

## Inside the file

<figure class="shot">
  <img src="{{ '/assets/images/ontology/parquet-file-layout.svg' | relative_url }}" alt="The layout of a Parquet file: a magic number, row groups that each hold one column chunk per column, each chunk made of a dictionary page and data pages, then the footer with the schema and the min and max values of every column chunk" loading="lazy">
  <figcaption>The layout of a Parquet file, based on the <a href="https://parquet.apache.org/docs/file-format/">Parquet specification</a>.</figcaption>
</figure>

- **Row groups.** The rows are cut into batches called row groups. DuckDB, for example, writes 122,880 rows per row group, so the monitoring day above became 30 row groups. The Parquet documentation recommends large row groups, of 512 MB to 1 GB.
- **Column chunks.** Inside a row group, each column is stored on its own, as a column chunk. In the monitoring file, the value column takes 6.47 MB of the 6.8 MB. The timestamps, instance names and metric names together take about 40 KB, because they repeat so much.
- **Pages.** A column chunk is cut into pages, the unit that is encoded and compressed. A dictionary page, when used, comes first.
- **Footer.** The file ends with its metadata: the schema, where each row group and column chunk starts, and statistics for each column chunk, such as the **minimum and maximum value** and the number of nulls. A reader starts by reading the footer, and decides from it what else to read. The footer is written last, which lets a writer produce the file in one pass.

## Encodings and compression

Each page is first **encoded**, a way to write values in fewer bits that uses what is known about them, and then **compressed** with a general codec. The main encodings in the [specification](https://parquet.apache.org/docs/file-format/data-pages/encodings/):

- **Dictionary.** Each distinct value is stored once in the dictionary page, and the data pages store small numbers. The 50 instance names in the monitoring file need 6 bits per row instead of a 10-character string. If the dictionary grows too big, the writer falls back to plain encoding.
- **Run-length and bit-packing.** Repeated values are stored as one value and a count, and small numbers are packed into as few bits as they need.
- **Delta.** Integers and timestamps are stored as the difference from the previous value. A timestamp every 60 seconds becomes a long run of "+60".
- **Byte stream split.** For floating point numbers, the bytes of each value are spread into separate streams. It does not make the data smaller on its own, but the codec that follows compresses it much better.
- **ALP.** A newer encoding for floating point numbers, in preview in the specification since 2026.

The codecs are Snappy, gzip, zstd, LZ4, Brotli and LZO. Zstd and Snappy are the common choices.

Here is one example from the monitoring file: the instance column of one row group. The file is sorted by time, so each instance name repeats 50 times in a row, once per metric.

<figure class="shot">
  <img src="{{ '/assets/images/ontology/parquet-encoding-example.svg' | relative_url }}" alt="The instance column of one row group, 122,880 rows: 1.72 MB written plain, 5.7 KB after dictionary and run-length encoding, and 277 bytes after zstd compression" loading="lazy">
  <figcaption>From 1.72 MB to 277 bytes: dictionary and run-length encoding do most of the work, and zstd finishes it. Measured with DuckDB and PyArrow.</figcaption>
</figure>

## How filtering works, without indexes

Parquet has no index in the database sense, no B-tree that points to a row. A reader finds data in three ways, from the cheapest:

1. **Read only the needed columns.** A query on the value of one metric does not read anything else.
2. **Skip row groups.** The reader checks the minimum and maximum of the filtered column in the footer, and skips every row group whose range cannot match.
3. **Skip pages.** An optional page index stores the minimum and maximum of each page, so the reader can skip pages inside a row group. Optional bloom filters help with equality on columns with many distinct values, such as a request id: they can say "this value is not in this column chunk" for sure.

Skipping only works when similar values are next to each other, so **the sort order of the file decides which filters are fast**. Here is the monitoring day again, written twice with different sort orders, and the row groups that the footer lets a reader skip:

<figure class="shot">
  <img src="{{ '/assets/images/ontology/parquet-row-group-skipping.svg' | relative_url }}" alt="Row group skipping in two files with 30 row groups. Sorted by time: a filter on one hour reads 2 row groups and a filter on one instance reads all 30. Sorted by instance: a filter on one hour reads 29 and a filter on one instance reads 1" loading="lazy">
  <figcaption>Row groups read for each filter, measured on the generated monitoring day with DuckDB and PyArrow.</figcaption>
</figure>

- **One hour, file sorted by time.** Each row group covers about 49 minutes, so the hour from 10:00 to 11:00 is in 2 of the 30 row groups. The reader skips the other 28.
- **One instance, file sorted by time.** Every row group holds all 50 instances, so its minimum is db-prod-01 and its maximum is db-prod-50. The footer cannot rule anything out, and the reader scans the instance column of all 30 row groups. It still reads only the columns it needs, not the whole file.
- **The same filters, file sorted by instance.** Now one instance is in a single row group, but one hour is spread across 29 of them.

One sort order cannot serve every filter. Systems combine it with **partitioning**: the files are split into folders by a column, such as `date=2026-12-29/hour=10/`, and a query for one hour opens only that folder. Inside each file, the rows are sorted by the next most common filter, such as the instance. Table formats such as Iceberg go one step further and keep the minimum and maximum of every file, so whole files are skipped before any footer is read.

## Inserts and updates

A Parquet file cannot be changed in place. The footer at the end describes the whole file, so adding rows means writing a new file, and changing or deleting a row means rewriting the file that holds it.

Systems that ingest a stream, such as metrics arriving every minute, keep new rows in memory or in a log and write them as a Parquet file every few seconds or minutes. That creates many small files, which are slow to query, so a background job later **compacts** them into larger, sorted files. For updates and deletes, [table formats]({{ '/ontology/open-table-format/' | relative_url }}) add files that list the deleted rows, and merge them when the data is rewritten. Parquet is built for data that is written once and read many times, which fits logs, metrics and traces well.

## Alternatives

Parquet's strength is that everything reads it, and that is hard to replace. The alternatives below are worth knowing, but each wins in a narrower job.

**Vortex.** [Vortex](https://vortex.dev/) is an open source columnar file format (Apache-2.0). It was created by the startup Spiral, which donated it to the Linux Foundation, where it is an incubation project of LF AI & Data. It keeps Parquet's basic idea, data stored by column in a file, and changes what Parquet makes hard:

- **Encodings are pluggable.** New encodings can be added without changing the format, and they can be stacked, for example a dictionary whose codes are then compressed again. It uses recent research encodings: FastLanes for integers, FSST for strings and ALP for floating point numbers.
- **Compute on compressed data.** Some operations, such as filters, run on the encoded data without decoding it first.
- **Random access.** Reading a few rows from the middle of a file is much cheaper than in Parquet, which has to decode whole pages. This matters for AI workloads that fetch single rows.

The project's own benchmarks show scans several times faster than Parquet and much faster random access, with files of a similar size. These are its own figures. The file format has been stable, with backward compatibility, since version 0.36. Parquet also keeps absorbing new ideas: ALP, one of the encodings Vortex uses, is now in preview in the Parquet specification.

**The others:**

- **[Apache ORC](https://orc.apache.org/)** is the other columnar format from the Hadoop era, with a similar design of stripes, which are like row groups, and a footer. It is still used with Hive and Trino, but Parquet became the default almost everywhere else.
- **[Lance](https://github.com/lance-format/lance)** is a columnar format built for AI data, such as images, embeddings and documents, with fast random access and vector search. It comes from LanceDB, [which we covered]({{ '/blog_posts/fund/047_FUND_lancedb_57m_series_b.html' | relative_url }}).
- **[Nimble](https://github.com/facebookincubator/nimble)** is Meta's columnar format, meant as a replacement for Parquet and ORC in tables with thousands of columns, such as machine learning features.

Two formats are often mentioned next to Parquet but do a different job. Apache Avro is row based and is used for messages and streaming, one record at a time. Apache Arrow is a columnar format for data in memory, and Parquet is how that data is usually stored on disk.
