---
title: Apache DataFusion
kind: technology
category: Query engine
is_a: query-engine
subject: Query engines and databases
summary: An embeddable query engine written in Rust, on Apache Arrow, that other data systems are built on.
website: https://datafusion.apache.org/
oss: true
repo: https://github.com/apache/datafusion
license: Apache-2.0
related:
  - {id: olap, reason: It runs analytical queries over columnar data}
  - {id: open-table-format, reason: Iceberg and Delta Lake libraries in Rust plug into it}
alternatives:
  - {name: DuckDB, url: "https://duckdb.org/", difference: "An in-process analytical database written in C++, used directly as a serverless database"}
  - {name: Polars, url: "https://pola.rs/", difference: "A DataFrame library, also written in Rust and built on Arrow"}
  - {name: Velox, url: "https://velox-lib.io/", difference: "A C++ execution engine library from Meta, without a SQL frontend or query optimizer"}
articles:
  - {title: "ParadeDB raises $12M Series A", url: /blog_posts/fund/027_FUND_paradedb_12m_series_a.html}
---
**What it is.** Apache DataFusion is a query engine written in Rust. It keeps data in Apache Arrow, a columnar in-memory format, and runs SQL or DataFrame queries in parallel inside one process. It reads Parquet, CSV, JSON and Avro, including from object stores such as S3. It started inside the Arrow project and is now governed by the Apache Software Foundation.

It is not a database you install. The project says it targets developers who build data systems, with hooks to add your own functions, data sources, optimizer rules and plan nodes. A subproject, Ballista, runs it across several machines.

**Real-world use.** The project keeps a list of known users. Among them:
- InfluxDB, a time series database.
- The dbt Fusion engine, dbt's Rust engine for understanding SQL across warehouse dialects.
- Apache Comet, a native execution plugin for Apache Spark.
- Cloudflare's R2 Query Engine, which queries tables in Iceberg catalogs.
