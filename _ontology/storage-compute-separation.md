---
title: Separation of storage and compute
kind: architecture
subject: Storage and formats
summary: Data lives in one shared layer and queries run in another, so each scales on its own.
related:
  - {id: lakehouse, reason: Lakehouse engines run on shared object storage}
  - {id: olap, reason: Most cloud analytics engines work this way}
articles:
  - {title: "Separation of storage and compute", url: /blog_posts/cncpt/004_CNCPT_separation_storage_compute.html}
---
In classic databases each server stores its own slice of the data and processes it. With separation, the data sits in shared storage, usually object storage, and compute clusters read it over the network.

**What you gain.** Compute scales up and down without moving data. Several teams can run their own clusters on the same copy. Storage and compute are billed separately.

**What you pay.** Reading over the network is slower than local disk, so engines rely on caching. The full explanation is in the concept article.
