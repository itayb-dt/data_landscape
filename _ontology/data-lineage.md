---
title: Data lineage
kind: concept
subject: Governance and quality
summary: A map of where data comes from and which tables, jobs and reports depend on it.
related:
  - {id: data-lake, reason: Lineage is hardest to keep when many tools write to shared storage}
articles:
  - {title: "definity raises $12M Series A", url: /blog_posts/fund/041_FUND_definity_12m_series_a.html}
  - {title: "SDF Labs joins dbt Labs", url: /blog_posts/acq/035_ACQ_sdf_labs_by_dbt_labs.html}
---
Data lineage records how data moves: which source produced a table, which jobs transformed it, and which dashboards or models read it.

**Two directions.** Looking upstream, it answers "where did this number come from?". Looking downstream, it answers "what breaks if I change this column?".

**Why it matters.** When a pipeline fails or a figure looks wrong, lineage shows what is affected and where to look. Tools build it by reading query logs, parsing SQL, or watching jobs as they run. Column-level lineage, which follows single fields, is more useful and harder to get.
