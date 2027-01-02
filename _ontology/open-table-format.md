---
title: Open table format
kind: format
category: Table format
subject: Storage and formats
summary: A metadata layer that turns a pile of lake files into tables that many engines can use safely.
related:
  - {id: data-lake, reason: Table formats exist because lake files are not tables}
  - {id: lakehouse, reason: The table format is the core of a lakehouse}
articles:
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
  - {title: "SAP acquires Dremio", url: /blog_posts/acq/003_ACQ_dremio_by_sap.html}
---
An open table format is a specification for tracking which files belong to a table, what its schema is, and how it changed over time. The best known are [Apache Iceberg]({{ '/ontology/apache-iceberg/' | relative_url }}), [Delta Lake]({{ '/ontology/delta-lake/' | relative_url }}) and Apache Hudi. The [Delta Lake page]({{ '/ontology/delta-lake/' | relative_url }}#delta-lake-compared-to-apache-iceberg) compares the first two.

**What it gives you.** Transactions, so readers never see half a write. Schema changes without rewriting files. Time travel to an earlier version of a table. And, because the format is open, several engines can work on the same table.

**The catch.** An engine that speaks one format may not read another. Choosing a format is close to choosing a camp, and switching later means rewriting the data. That is why Databricks buying Tabular, the company behind Iceberg, got so much attention.
