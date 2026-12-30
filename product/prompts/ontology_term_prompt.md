# Prompt: how to write an ontology term

Use this for a **concept** (an idea or technique, such as OLAP or change data capture) or an **architecture** (a layout of a whole system, such as a lakehouse or RAG). For a technology or a format, use `ontology_tool_prompt.md`. The categories are explained in `product/decisions/DEC-003-ontology-categories.md`.

Read `_writing_rules.md` first. It wins over this file.

One term is one file in `_ontology/<slug>.md`. The slug is the term in lowercase with hyphens, and it is the id other terms link to.

## Front matter

- `title`: the term as people say it.
- `kind`: `concept` or `architecture`.
- `subject`: one of the seven areas in `_data/ontology_subjects.yml` (Storage and formats, Query engines and databases, Data movement, Transformation and orchestration, Governance and quality, Analytics and BI, AI retrieval and search). Do not invent a new one without the author.
- `summary`: one sentence, shown in the index. It must stand alone.
- `related`: other terms, each with a `reason` that says how they connect (`{id: slug, reason: ...}`).
- `articles`: site articles that use the term (`{title, url}`). Add one only when the article clearly covers it.

## Body

Aim for short: 100 to 250 words, three small paragraphs at most. A very technical concept can be much longer when the reader needs the internals, the trade-offs or a diagram to understand it, as in [column store](../../_ontology/column-store.md).

1. What it is, in plain words, with a concrete example if that helps.
2. Why it exists or what it gives you.
3. The catch, trade-off or common confusion.

Link to other terms with `[text]({{ '/ontology/<slug>/' | relative_url }})`. Define a term the first time it appears. No history, no vendor marketing, no opinions about companies.

## Accuracy

State only what is generally established. Name a company or product only when it is the standard example. If a claim depends on a version or a vendor, say which.
