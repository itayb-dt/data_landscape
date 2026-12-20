---
title: OLAP
kind: concept
subject: Query engines and databases
summary: Queries that scan and aggregate lots of data to answer questions, as opposed to handling many small transactions.
related:
  - {id: storage-compute-separation, reason: Cloud analytics engines usually separate storage from compute}
articles:
  - {title: "ClickHouse raises $500M Series E", url: /blog_posts/fund/050_FUND_clickhouse_500m_series_e.html}
  - {title: "Database types", url: /blog_posts/db/000_DB_database_types.html}
---
OLAP stands for online analytical processing. It means queries that read many rows and summarize them: revenue by country, errors per hour, the top products last quarter.

**How it differs from OLTP.** An OLTP database serves an application, with many small reads and writes of single rows. An OLAP engine serves questions, with few queries that each touch a large part of the data. Because of that, OLAP engines usually store data by column, so a query reads only the columns it needs, and compress it well.

**Examples.** Data warehouses, and engines such as ClickHouse, Druid and DuckDB. Real-time analytics is OLAP where the data is fresh within seconds.
