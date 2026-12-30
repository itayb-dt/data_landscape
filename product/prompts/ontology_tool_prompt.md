# Prompt: how to write an ontology technology or format topic

Use this for a **technology** (software you install, run or buy, such as Apache DataFusion, DuckDB or Debezium) or a **format** (a specification that several tools implement, such as Parquet, Apache Iceberg or MCP). For a concept or an architecture, use `ontology_term_prompt.md`. The categories are explained in `product/decisions/DEC-003-ontology-categories.md`. Read `_writing_rules.md` first. It wins over this file.

One topic is one file in `_ontology/<slug>.md`. A topic is about the product or the spec, never the company: funding and acquisitions belong in Market Moves.

## Pick the variant

Decide which variant fits, from the tool's own site and repository, before you write.

1. **Open source.** The code is public under a license approved by the Open Source Initiative (OSI). Fill `repo` and `license`.
2. **Open core or source-available.** The code is public, but part of it is paid, or the license limits use (BSL, SSPL, Elastic License and similar). Say so in one sentence, name the license exactly, and do not call it open source.
3. **Commercial.** No public code. Set `oss: false`, leave out `repo` and `license`, and say how it is sold (SaaS, license, usage).
4. **Managed service of an open source project.** Treat it as a commercial tool, and name the project it runs. Link to the project's own topic when one exists.

## Front matter

- `title`: the name people use, for example `Apache DataFusion`.
- `kind`: `technology` or `format`. If a project ships both a spec and libraries (Iceberg, Arrow), it is a `format`: the spec is what matters.
- `category`: the specific type, from the list in DEC-003, for example `Query engine`, `Data warehouse`, `Streaming platform`, `Table format`, `File format`, `Protocol`. Add a new one only when none fits.
- `is_a`: the slug of the category's own topic when one exists, for example `query-engine`, `open-table-format`, `data-catalog`, `vector-database`, `data-warehouse`. The map draws it as a link.
- `subject`: one of the seven areas in `_data/ontology_subjects.yml`. Do not invent a new one without the author.
- `summary`: one sentence that says what it is and what it is for. It stands alone in the index.
- `website`: the official site.
- `oss`: `true` or `false`. `true` only for the OSI-approved case (variant 1).
- `repo`: the official repository URL (variants 1 and 2). Use the project's own organization, not a fork or a mirror.
- `license`: the SPDX name, for example `Apache-2.0`, `MIT`, `AGPL-3.0`, `BUSL-1.1`. Copy it from the `LICENSE` file or the repository's license field, not from memory.
- `related`: other topics on this site, each with a `reason` (`{id: slug, reason: ...}`).
- `alternatives`: see below.
- `articles`: site articles that cover the tool or its company (`{title, url}`). Add one only when the article is clearly about it.

## Body

Aim for short: up to 250 words, in two sections with these exact headings.

A very technical subject can be much longer, when the reader needs the internals, the alternatives, or the pros and cons to understand it. For example, [Apache Parquet](../../_ontology/apache-parquet.md) explains the file layout, encodings, filtering and inserts with a measured example and diagrams. Then use `##` headings for each part, start with What it is, and keep Real-world use. Move general ideas that are not specific to the topic to their own concept page and link to it, as Parquet does with [column store](../../_ontology/column-store.md). On a long page, the alternatives go in an `## Alternatives` section of the body, with more than one sentence each where it helps, and the `alternatives` front matter is left out, so the list does not appear twice.

**What it is.** One paragraph. Say what it does, in which language it is written, how you use it (a library you embed, a server you run, a service you pay for), and what problem it solves. Define each term the first time it appears. Say what it is not when people confuse it with something else (for example, DataFusion is a query engine you build on, not a database you install).

**Real-world use.** Two to four bullets, each one a named organization or product that uses it, and for what. A use case counts only when the project's docs or blog, the user's own engineering blog, a conference talk or a trusted news outlet states it. Write who and what, such as "InfluxDB 3 uses it as its query engine." Do not write generic uses ("good for analytics") and do not infer a customer from a job post or a logo wall. If you find no verified user, write nothing in this section and say so in your report to the author.

The license and repository go in the front matter. The page shows them in a facts box, so do not repeat them in the text.

## Alternatives

`alternatives` is the list of relevant tools. Only direct competitors: tools a team would evaluate instead of this one, because they do the same job in the same way.

- Same category and same way of using it. A library to embed competes with other libraries to embed, not with a server. A managed warehouse competes with other managed warehouses.
- Three to six entries. Fewer good ones beat a long list. Do not pad it with tools that are only "related to data".
- Each entry: `{name, difference, id or url}`. `difference` is one short sentence on how it differs, a fact such as the language, the license, the deployment model or the target workload. No ranking and no "better" or "worse".
- `id` links to a topic on this site when one exists. Otherwise give the official `url`.
- Include a paid competitor of an open source tool, and the open source alternative of a commercial one, when they are direct competitors.

## Accuracy

- Every fact comes from the project's site, its repository, its docs, or a trusted outlet, per `_writing_rules.md`. Aggregators such as Crunchbase, Tracxn, DB-Engines rankings pages written as claims, and AI summaries are not sources.
- Check the license on the repository today. Projects change license, and a changed license is worth one sentence in the body.
- Do not give version numbers, star counts or benchmark figures. They go stale.
- No opinion about which tool to choose. This is a reference page.
- In your report to the author, list what you could not verify and what you left out.
