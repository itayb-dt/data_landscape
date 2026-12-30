---
title: Column store
kind: concept
subject: Storage and formats
summary: Storing data column by column instead of row by row, so analytical queries read only the columns they need and the data compresses well.
related:
  - {id: apache-parquet, reason: Parquet is the most common column-store file format}
  - {id: olap, reason: Analytical queries are what column stores are built for}
  - {id: apache-datafusion, reason: It runs queries on columnar data in memory}
articles:
  - {title: "Database types: a map of the landscape", url: /blog_posts/db/000_DB_database_types.html}
  - {title: "Supabase brings in the Hydra team, maintainers of pg_duckdb", url: /blog_posts/acq/030_ACQ_hydra_by_supabase.html}
---
## The example

A service called **checkout** reports **10 metrics every minute**: CPU, memory, requests, errors, three latency percentiles (p50, p95 and p99), threads, garbage collection (gc) time and database calls. With a timestamp, that is 11 columns. As a table, the first minutes look like this:

| ts | cpu % | mem MB | req | err | p50 ms | p95 ms | p99 ms | threads | gc ms | db calls |
|---|---|---|---|---|---|---|---|---|---|---|
| 10:00 | 41 | 812 | 1,204 | 3 | 18 | 95 | 240 | 64 | 12 | 3,410 |
| 10:01 | 43 | 815 | 1,187 | 2 | 19 | 97 | 251 | 64 | 11 | 3,365 |
| 10:02 | 40 | 815 | 1,230 | 4 | 18 | 96 | 238 | 66 | 14 | 3,502 |
| 10:03 | 44 | 820 | 1,342 | 41 | 22 | 180 | 610 | 71 | 35 | 3,980 |

Something went wrong at 10:03. The table is the same in every database. What differs is how it is laid out on disk, which is one long line of bytes.

## How a relational database stores it

A relational database such as PostgreSQL or MySQL is a **row store**. It writes each minute as one row, with its 11 values next to each other, and fills fixed-size pages with rows:

```
page 1:  [10:00, 41, 812, 1204, 3, 18, 95, 240, 64, 12, 3410]
         [10:01, 43, 815, 1187, 2, 19, 97, 251, 64, 11, 3365]
         [10:02, 40, 815, 1230, 4, 18, 96, 238, 66, 14, 3502]
         [10:03, 44, 820, 1342, 41, 22, 180, 610, 71, 35, 3980]
         ...
```

## How a column store stores it

A **column store**, such as ClickHouse or a [Parquet]({{ '/ontology/apache-parquet/' | relative_url }}) file, writes each column on its own, one after the other:

```
ts:        10:00, 10:01, 10:02, 10:03, ...
cpu_pct:   41,    43,    40,    44,    ...
mem_mb:    812,   815,   815,   820,   ...
p95_ms:    95,    97,    96,    180,   ...
...        (one list for each of the 11 columns)
```

<figure class="shot">
  <img src="{{ '/assets/images/ontology/column-store-read.svg' | relative_url }}" alt="Animation with two queries on 6 minutes of one service. The average p95 latency reads all 66 values in a row store and only the 6 values of one column in a column store. Everything about one minute reads one row in a row store and 11 values in 11 places in a column store" loading="lazy">
  <figcaption>The same 6 minutes stored both ways, with two queries that alternate: a dashboard and an investigation.</figcaption>
</figure>

## Where a column store excels

- **Dashboards and aggregations.** "The average p95 latency of checkout over the last week" needs one column out of 11. The column store reads only that column, about a tenth of the data. The row store reads every row in full and throws most of it away. With hundreds of metrics, the gap is hundreds of times.
- **Compression.** The values in one column look alike. Timestamps grow by 60 seconds, memory barely moves, and threads repeat. Encodings such as delta (store +60 instead of the full time) and dictionary (store each repeated value once) shrink such columns to a fraction. In the [Parquet example]({{ '/ontology/apache-parquet/' | relative_url }}), one column of instance names went from 1.72 MB to 277 bytes. Less data on disk also means less to read.
- **Wide tables.** Adding a 12th metric adds one more column file. Queries that do not use it are not affected.
- **Fast processing.** An engine can process a column as a batch of values of the same type, which suits modern CPUs.

## Where it does not

- **Reading one full row.** "Show me everything about 10:03" is one read in a row store, and 11 reads in 11 places in a column store. For a single row that is fine. For thousands of single-row lookups, a row store wins.
- **Writing one row at a time.** Each new minute adds a value to 11 columns, and compressed columns are not built for small appends. Column stores expect data in batches. ClickHouse, for example, recommends inserting thousands of rows at once rather than one by one, and Parquet files are written once and never changed.
- **Updates and deletes.** Changing one value means rewriting part of a compressed column. Transactional work, such as orders and payments, belongs in a row store.

This is why observability systems usually do both. Incoming data is buffered as rows, in memory or in a log, and written to columnar storage in batches every few seconds, where the dashboards and investigations read it.
