---
title: Lakehouse
kind: architecture
subject: Storage and formats
summary: A data lake with tables, transactions and SQL on top, so one copy of the data serves analytics and AI.
related:
  - {id: data-lake, reason: The lakehouse is built on a data lake}
  - {id: open-table-format, reason: The table format is what makes lake files behave like tables}
  - {id: storage-compute-separation, reason: Lakehouse engines read shared storage from separate compute}
articles:
  - {title: "What does the modern data stack actually mean?", url: /blog_posts/random/012_RND_modern_data_stack.html}
  - {title: "Bessemer's Data 3.0 roadmap", url: /blog_posts/random/051_RND_bessemer_data_3_0_roadmap.html}
---
A lakehouse keeps data in cheap object storage like a [data lake]({{ '/ontology/data-lake/' | relative_url }}), but adds what a warehouse offers: tables, transactions, schemas and fast SQL.

**How it works.** Files stay in an open format such as Parquet. An [open table format]({{ '/ontology/open-table-format/' | relative_url }}) records which files make up each table, so several engines can read and write the same data safely.

**Why it matters.** Companies used to copy data between a lake for data science and a warehouse for reports. A lakehouse aims for one copy that both use. The cost is that the table format and catalog become the part you depend on, so the choice is hard to reverse.
