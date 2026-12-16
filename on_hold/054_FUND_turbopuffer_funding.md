---
title: "turbopuffer raises funding to build vector and full-text search on object storage"
---
# turbopuffer Raises Funding to Build Vector and Full-Text Search on Object Storage

## Technical Overview

- Startup: turbopuffer ([turbopuffer.com](https://turbopuffer.com/)), founded in 2023 by Simon Hørup Eskildsen and Justine Li, both ex-Shopify
- Funding Round: New funding discussed on TBPN on [December 18, 2025](https://www.tbpndigest.com/story/2025-12-18/turbopuffers-simon-eskildsen-on-adding-thrive-capital-reaching-trillions-of-objects-and-building-a-concentrated-cap-table-like-a-team), when the CEO said a new investor had joined that morning. turbopuffer has not announced an amount or a round name. Aggregators call it a seed round.
- Main Investors: Thrive Capital (new) and Lachy Groom (existing), who are named on turbopuffer's own [About page](https://turbopuffer.com/about)
- Problem Area: Vector and full-text search on object storage

---

## The Problem

Search for AI apps keeps a large index close to memory, and memory is expensive. A product like a code editor or a notes app has millions of small indexes, one per user or per codebase, and most of them are idle most of the time. Paying for RAM or SSD clusters for all of them is the cost problem turbopuffer was built for.

## How It Works

turbopuffer calls itself "vector and full-text search built on object storage." Object storage is the source of truth, and each search namespace is a prefix in it. After the first query, a namespace's documents are cached on NVMe SSD, so repeat queries are fast. Writes go to a write-ahead log on object storage, and a write that returns is durably stored there. Consistency is strong by default. The vector index is based on SPFresh, and text search uses a BM25 inverted index.

The company claims it is 10 times cheaper than the alternatives and states scale of more than 1 trillion documents and more than 100,000 queries per second. Those are the company's own figures. It names Cursor, Notion, Linear, Superhuman, Telus, Readwise and Anthropic as customers. It prices by usage, with plans starting at a $16 monthly minimum.

---

## The Funding

There is no official funding amount. turbopuffer has not published a round size, a valuation or a revenue figure. Its own About page says only "We're backed by Lachy Groom, Thrive, and most importantly, our team." The round surfaced on December 18, 2025, when CEO Simon Eskildsen was a guest on TBPN and said "We got a new investor on board this morning." The [interview](https://www.tbpndigest.com/story/2025-12-18/turbopuffers-simon-eskildsen-on-adding-thrive-capital-reaching-trillions-of-objects-and-building-a-concentrated-cap-table-like-a-team) is about Thrive Capital joining, and gives no amount. He said the cap table is meant to be "few people, highly concentrated", and that the team had grown to 22 from five at the start of the year.

Numbers that others have suggested are below. None of them comes from the company's own pages, so take them with a grain of salt.

- **Total raised.** [Sacra](https://sacra.com/c/turbopuffer) reports that turbopuffer has raised less than $1M of primary capital in total as of May 2026, and attributes it to the CEO.
- **First check and valuation.** A [TBPN digest](https://www.tbpndigest.com/story/2026-10-28/turbopuffer-hits-100m-arr-with-50-employees-after-seed-investor-accepted-a-shut-it-down-if-its-not-working-pitch) from October 2026 says Lachy Groom invested $700K at a $14M valuation. It names no source.
- **Revenue.** The same digest says turbopuffer passed $100M in annual recurring revenue with about 50 employees. It also names no source, and the company has not stated a revenue figure. The one revenue milestone the company has said itself, in a podcast, is a million dollars in ARR about a year after launch.
- **Round name.** [BetaKit](https://betakit.com/ex-shopify-engineers-raise-fresh-financing-to-scale-turbopuffers-ai-search/) reports the new funding with Thrive as a new investor and Groom as an existing one, and does not give the amount. Aggregators such as Tracxn and Seedtable list it as a seed round.

---

## My Take

The vector and search database market is very crowded, and turbopuffer is doing well in it. Cursor, Notion and Linear are hard customers to win, and the company names them itself. Its pitch is clear: search on object storage, with vector and full-text in one engine, at a lower price than keeping indexes in memory.

The competition is long. Pinecone is the best known managed option. Qdrant, Weaviate, Milvus (Zilliz) and Chroma are open source or have an open source core. [LanceDB](/blog_posts/fund/047_FUND_lancedb_57m_series_b.html) is built on object storage too. Elasticsearch, OpenSearch, MongoDB and Postgres all offer vector search too, as one feature among many.

Pinecone raised a lot early. CTech, citing The Information, puts its total at $138M, and it has been very quiet since. That is not necessarily bad. The same reports say it changed CEO in September 2025 and explored a sale, after losing Notion, which turbopuffer now lists as a customer. None of that is confirmed by Pinecone. Pinecone was first and raised early, and the market has filled up since.

The strongest competitor is not a startup. It is Postgres. For many teams pgvector is good enough, and it means no second database, no syncing data between two systems and no new thing to maintain. The vendors who write about it make the same point from both sides. Aiven says pgvector "keeps your architecture blessedly boring, reliable, and manageable." Qdrant argues that "just use pgvector" only works when six conditions hold together, among them under about a million vectors, no need for hybrid search and a small team. Both are vendors, so each leans toward its own product.

That is where I think turbopuffer fits: the teams that outgrow Postgres, with many indexes, a lot of data and a bill that grows with it, and there the object storage design is the point. The company says little about money and a lot about customers.

---

## Resources

Company
- [turbopuffer home](https://turbopuffer.com/), [About](https://turbopuffer.com/about), [architecture](https://turbopuffer.com/docs/architecture), [launch post](https://turbopuffer.com/blog/turbopuffer), [pricing](https://turbopuffer.com/pricing), [customers](https://turbopuffer.com/customers)

Funding reports
- [TBPN: Simon Eskildsen on adding Thrive Capital, December 18, 2025](https://www.tbpndigest.com/story/2025-12-18/turbopuffers-simon-eskildsen-on-adding-thrive-capital-reaching-trillions-of-objects-and-building-a-concentrated-cap-table-like-a-team)
- [BetaKit: Ex-Shopify engineers raise fresh financing to scale turbopuffer's AI search](https://betakit.com/ex-shopify-engineers-raise-fresh-financing-to-scale-turbopuffers-ai-search/)
- [Sacra: turbopuffer](https://sacra.com/c/turbopuffer)
- [TBPN digest, October 28, 2026](https://www.tbpndigest.com/story/2026-10-28/turbopuffer-hits-100m-arr-with-50-employees-after-seed-investor-accepted-a-shut-it-down-if-its-not-working-pitch)

Interviews and case studies
- [Latent Space interview with Simon Eskildsen](https://www.latent.space/p/turbopuffer)
- [AWS Startups: how turbopuffer is refactoring the economics of search](https://aws.amazon.com/aws-startups/learn/how-turbopuffer-is-refactoring-the-economics-of-search/) (co-marketed with AWS)

Market and Postgres analysis
- [CTech: Pinecone names a new CEO](https://www.calcalistech.com/ctechnews/article/bjsgtha9gx)
- [Novalogiq: From shiny object to sober reality, the vector database story two years later](https://novalogiq.com/2025/11/17/from-shiny-object-to-sober-reality-the-vector-database-story-two-years-later/)
- [Aiven: pgvector isn't your vector database cure-all](https://aiven.io/blog/pgvector-isnt-your-vector-databasing-cure-all)
- [Qdrant: pgvector tradeoffs](https://qdrant.tech/blog/pgvector-tradeoffs/)
- [Encore: You probably don't need a vector database](https://encore.dev/blog/you-probably-dont-need-a-vector-database)
