---
title: Data lake
kind: architecture
subject: Storage and formats
summary: Cheap object storage holding raw files in open formats, read by many engines.
related:
  - {id: lakehouse, reason: A lakehouse adds tables and transactions on top of a lake}
  - {id: open-table-format, reason: A table format turns the files of a lake into tables}
articles:
  - {title: "Databricks acquires Tabular", url: /blog_posts/acq/038_ACQ_tabular_by_databricks.html}
---
A data lake is a large store of files, usually in object storage such as S3, kept in open formats like Parquet. Data lands as it arrives, with no table design up front, and any engine that can read the files can query them.

**Why it exists.** A warehouse charges for structured storage and locks the data to one engine. A lake is cheap, takes any shape of data, and lets several tools share the same copy.

**The catch.** Files are not tables. Without a layer on top, two jobs writing to the same folder can leave readers with half a table, and nobody knows which files belong together. That gap is what [open table formats]({{ '/ontology/open-table-format/' | relative_url }}) and the [lakehouse]({{ '/ontology/lakehouse/' | relative_url }}) fill.
