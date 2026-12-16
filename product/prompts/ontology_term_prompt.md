# Prompt: how to write an ontology term

Read `_writing_rules.md` first. It wins over this file.

One term is one file in `_ontology/<slug>.md`. The slug is the term in lowercase with hyphens, and it is the id other terms link to.

## Front matter

- `title`: the term as people say it.
- `subject`: the group it belongs to on the index page. Reuse an existing subject when one fits.
- `summary`: one sentence, shown in the index. It must stand alone.
- `related`: other terms, each with a `reason` that says how they connect (`{id: slug, reason: ...}`).
- `articles`: site articles that use the term (`{title, url}`). Add one only when the article clearly covers it.

## Body

Short: 100 to 180 words, three small paragraphs at most.

1. What it is, in plain words, with a concrete example if that helps.
2. Why it exists or what it gives you.
3. The catch, trade-off or common confusion.

Link to other terms with `[text]({{ '/ontology/<slug>/' | relative_url }})`. Define a term the first time it appears. No history, no vendor marketing, no opinions about companies.

## Accuracy

State only what is generally established. Name a company or product only when it is the standard example. If a claim depends on a version or a vendor, say which.
