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
A table has rows and columns, but a disk is one long line of bytes, so a database has to choose an order. A **row store** writes all the values of one row together: the time, the instance, the metric and the value of the first row, then the second row, and so on. A **column store** writes all the values of one column together: all the times, then all the instances, then all the metrics, then all the values.

<figure class="shot">
  <img src="{{ '/assets/images/ontology/column-store-read.svg' | relative_url }}" alt="Animation: to compute the average of one column, a row store reads all 16 blocks, while a column store reads only the 4 blocks of that column" loading="lazy">
  <figcaption>The same 4 rows stored both ways. To average one column, the row store reads everything, and the column store reads one column.</figcaption>
</figure>

**Why it helps analytics.** An analytical query, such as the average CPU of all database instances last week, touches millions of rows but only two or three columns. A column store reads only those columns and skips the rest of the data.

**Why it compresses well.** The values of one column have the same type and are often similar or repeated. A column of instance names holds the same 50 names again and again, and a column of timestamps grows by one minute at a time. Simple encodings shrink such data a lot:

- **Dictionary:** store each distinct value once, and a small number for each row.
- **Run-length:** store "db-prod-17, 1,440 times" instead of 1,440 copies.
- **Delta:** store the difference from the previous value, such as +60 seconds, instead of the full timestamp.

Engines can also process a column in batches of values of the same type, which suits modern CPUs.

**The catch.** Writing or updating a single row touches every column, and reading one full row means visiting every column. That is why transactional databases, such as PostgreSQL and MySQL, are row stores, and analytical ones, such as ClickHouse, Snowflake, BigQuery and DuckDB, are column stores. Most column stores also keep rows in batches, so one batch of rows can be written and read as a unit. In [Apache Parquet]({{ '/ontology/apache-parquet/' | relative_url }}) these batches are called row groups.
