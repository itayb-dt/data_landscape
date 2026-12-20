# DEC-003: How Ontology topics are categorized

- **Status:** Accepted (2026-12-20)
- **Date:** 2026-12-19
- **Related:** [REQ-003 Ontology](../requirements/REQ-003-ontology.md), [concept term prompt](../prompts/ontology_term_prompt.md), [tool topic prompt](../prompts/ontology_tool_prompt.md)

## Context

The Ontology mixes different sorts of things under one "subject": Apache DataFusion (a product), OLAP (an idea), open table formats and Parquet (formats). One flat list of subjects cannot say both *what kind of thing* a topic is and *what area of the data stack* it belongs to. The scheme has to hold up as the list grows, so it was tested against a sample of 50 likely topics before applying it.

## Decision

Every topic gets three fields. Two are required, one only applies to some kinds.

### 1. `kind`: what sort of thing it is (required, closed list of four)

| Kind | Test | Examples |
|---|---|---|
| **Concept** | An idea or technique. You cannot install it or download a spec for it. | OLAP, index, change data capture, vector search |
| **Architecture** | A way to lay out a whole system from several parts. | Lakehouse, data lake, medallion architecture, RAG |
| **Format** | A specification that data or messages follow. Several tools can implement it. | Parquet, Apache Iceberg, Apache Arrow, MCP |
| **Technology** | Software you can install, run or buy: a product or a project. | Apache DataFusion, DuckDB, Snowflake, Kafka |

Rules for the hard cases:

- **Spec beats code.** Iceberg, Delta Lake and Arrow ship libraries, but what makes them matter is the spec, so they are formats. The libraries are not separate topics.
- **A category node has the kind of its members.** "Open table format" is a format, because Iceberg and Delta Lake are formats and they are *a* open table format. "Query engine", "Data warehouse", "Data catalog" and "Vector database" are technologies for the same reason. These category nodes are the hubs other topics point to.
- **Product or company.** A topic is about the product, never the company. "Databricks" means the platform. Funding and acquisitions stay in Market Moves.
- **Process patterns are concepts.** ETL and CDC describe a technique, not the layout of a system, so they are concepts. Architecture is kept for whole-system layouts.

### 2. `subject`: the area of the data stack (required, drives the colour on the map)

Seven areas, each a stage in where data goes:

1. **Storage and formats**: where data lives and in what shape.
2. **Query engines and databases**: what runs queries and stores operational data.
3. **Data movement**: getting data from one system to another, in batch or as a stream.
4. **Transformation and orchestration**: reshaping data and scheduling the jobs that do it.
5. **Governance and quality**: knowing what data exists, where it came from and whether to trust it.
6. **Analytics and BI**: answering questions and showing results to people.
7. **AI retrieval and search**: finding the right data for search, agents and models.

### 3. `category`: the specific type (technologies and formats only)

A short label from a list that grows as needed: Query engine, Data warehouse, OLAP database, Relational database, Key-value store, Data platform, Streaming platform, CDC tool, Data integration, Transformation tool, Orchestrator, Data catalog, Data quality testing, Analytics notebook, Vector database, Postgres extension, Search database, Table format, File format, In-memory format, Protocol.

When a category has its own topic (Query engine, Open table format, Data catalog, Vector database, Data warehouse), the member gets an `is_a` link to it, drawn on the map like any other link.

### On the map

- Colour stays the subject.
- The kind gets a shape, so it reads at a glance: a plain dot for a concept, a ring for a technology (as today), a diamond for a format, a hollow dot for an architecture.
- The legend gets a second filter, by kind.

## Test set: 50 sample topics

This list only tests that the categories hold up. It is not a plan, and these topics are not being written. Only the seven marked *(exists)* are on the site, and only they were categorized.

| # | Topic | Kind | Subject | Category / is a |
|---|---|---|---|---|
| 1 | Object storage | Concept | Storage and formats | |
| 2 | Columnar storage | Concept | Storage and formats | |
| 3 | Data lake *(exists)* | Architecture | Storage and formats | |
| 4 | Lakehouse *(exists)* | Architecture | Storage and formats | |
| 5 | Separation of storage and compute *(exists)* | Architecture | Storage and formats | |
| 6 | Open table format *(exists)* | Format | Storage and formats | Table format (category node) |
| 7 | Apache Iceberg | Format | Storage and formats | is a Open table format |
| 8 | Delta Lake | Format | Storage and formats | is a Open table format |
| 9 | Apache Parquet | Format | Storage and formats | File format |
| 10 | Apache Arrow | Format | Storage and formats | In-memory format |
| 11 | OLAP *(exists)* | Concept | Query engines and databases | |
| 12 | OLTP | Concept | Query engines and databases | |
| 13 | Index | Concept | Query engines and databases | |
| 14 | Query engine | Technology | Query engines and databases | Category node |
| 15 | Apache DataFusion *(exists)* | Technology | Query engines and databases | is a Query engine |
| 16 | Trino | Technology | Query engines and databases | is a Query engine |
| 17 | Apache Spark | Technology | Query engines and databases | is a Query engine |
| 18 | Data warehouse | Technology | Query engines and databases | Category node |
| 19 | Snowflake | Technology | Query engines and databases | is a Data warehouse |
| 20 | ClickHouse | Technology | Query engines and databases | OLAP database |
| 21 | DuckDB | Technology | Query engines and databases | OLAP database (embedded) |
| 22 | PostgreSQL | Technology | Query engines and databases | Relational database |
| 23 | RocksDB | Technology | Query engines and databases | Key-value store (embedded) |
| 24 | Databricks | Technology | Query engines and databases | Data platform |
| 25 | ETL and ELT | Concept | Data movement | |
| 26 | Change data capture | Concept | Data movement | |
| 27 | Stream processing | Concept | Data movement | |
| 28 | Apache Kafka | Technology | Data movement | Streaming platform |
| 29 | Debezium | Technology | Data movement | CDC tool |
| 30 | Fivetran | Technology | Data movement | Data integration |
| 31 | DAG | Concept | Transformation and orchestration | |
| 32 | Medallion architecture | Architecture | Transformation and orchestration | |
| 33 | Semantic layer | Concept | Transformation and orchestration | |
| 34 | dbt | Technology | Transformation and orchestration | Transformation tool |
| 35 | Apache Airflow | Technology | Transformation and orchestration | Orchestrator |
| 36 | Data lineage *(exists)* | Concept | Governance and quality | |
| 37 | Data observability | Concept | Governance and quality | |
| 38 | Data catalog | Technology | Governance and quality | Category node |
| 39 | Unity Catalog | Technology | Governance and quality | is a Data catalog |
| 40 | Great Expectations | Technology | Governance and quality | Data quality testing |
| 41 | Real-time analytics | Concept | Analytics and BI | |
| 42 | Hex | Technology | Analytics and BI | Analytics notebook |
| 43 | Vector search | Concept | AI retrieval and search | |
| 44 | Embedding | Concept | AI retrieval and search | |
| 45 | Full-text search (BM25) | Concept | AI retrieval and search | |
| 46 | RAG | Architecture | AI retrieval and search | |
| 47 | Vector database | Technology | AI retrieval and search | Category node |
| 48 | pgvector | Technology | AI retrieval and search | Postgres extension |
| 49 | turbopuffer | Technology | AI retrieval and search | is a Vector database |
| 50 | Model Context Protocol (MCP) | Format | AI retrieval and search | Protocol |

Totals: 16 concepts, 5 architectures, 6 formats, 23 technologies.

Also considered for the test: MVCC, vectorized execution, reverse ETL, data contract, business intelligence, hybrid search, Redpanda, Neon, SQLMesh, LanceDB, Pinecone, ParadeDB, Hudi, Substrait.

## Consequences

- Each topic file gets `kind`, and technologies and formats get `category` and, when a category node exists, `is_a`. The `kind: tool` used today becomes `kind: technology`.
- The three current subjects are renamed to the seven above. "Analytics" becomes "Query engines and databases" for OLAP; "Query engines" (DataFusion) merges into it.
- The two writing prompts are updated: the tool prompt covers technologies, the term prompt covers concepts and architectures, and formats use the tool prompt (they have a spec, a repository and a license).
- The map draws a shape per kind and adds a kind filter to the legend.
