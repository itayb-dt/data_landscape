# Detailed changelog

For the author only. This folder is not published. Every change to the site, newest first, one line per commit with its hash. The public, short version is [changelog.md](../changelog.md).

To update: add the new commits at the top under their date. `git log --format="%ad|%h|%s" --date=short` lists them.

## 2026-12-29

- `25586e9` Simplify merger and shutdown cards: type tags, no role labels, no Status or merger facts
- `f87a6db` Simplify acquisition cards to 'X acquires Y' with an Acquisition tag and only the Amount
- `bc4316f` Simplify funding cards: add a Funding tag, align Amount and Round columns, drop Lead and the Raised label
- `5b7b216` Align the Market Moves search box with the subtitle and give it a green outline and search icon
- `65ffe6c` Color article titles and headings by article type, and drop inline disclaimer colors in the Honeydew and definity articles
- `93e0206` Make Random Thoughts rows shorter: smaller thumbnail, date on the title line, two-line summary, one-line subtitle
- `fb16ea1` Show Random Thoughts as a list with a thumbnail, a green serif title and a short summary, and require image and summary on each post
- `57758e4` Add a five-layer diagram to the modern data stack post
- `64d5987` Add a public changelog page linked in the footer and a detailed changelog for the author

## 2026-12-28

- Home page: remove the personal-opinions line under the buttons, and remove the full-screen hero so the cards follow the text.
- Market Moves compact view: make each row with an article one link, with a › at the end and a hover state, instead of an Analysis button.
- About me: put "Find me on LinkedIn and X" on its own line.
- About this site: add the "Avoid AI Slop" section on how AI is used.
- Add this detailed changelog and a public changelog page, linked in the footer next to Ontology.

## 2026-12-28

- `7b2b1ef` Switch the site to a light design: warm off-white background, black serif headings, deep green accent and a daytime landing scene

## 2026-12-22

- `e7be703` Add Neo4j and Tinybird to links to review as article ideas
- `a1426a3` Add unpublished RisingWave tech review draft to on_hold for author review
- `93eff9e` Add random thought on ontologies: Databricks and NVIDIA launches, comparison with semantic layer, metric store and topology, managing an ontology in production, and SNOMED CT and FIBO examples

## 2026-12-20

- `f7f217b` Mark the 50 topics in DEC-003 as a test set, not a plan
- `181fe8f` Accept DEC-003 and update the Ontology prompts for kind, category and is_a
- `a27ae67` Categorize Ontology topics by kind, seven subjects and category, with shapes and a kind filter on the map

## 2026-12-19

- `42d4963` Propose how Ontology topics are categorized, with the first 50 topics

## 2026-12-17

- `fb69271` Shorten the suggested-numbers part of the turbopuffer funding section
- `617502f` Note the Dec 18, 2025 anchor in the turbopuffer backlog entry
- `e0699b4` Anchor the turbopuffer draft on the Dec 18, 2025 TBPN interview and state clearly that no official amount exists

## 2026-12-16

- `c774080` Title rule: say what the startup does, not who backed it, and drop unknown amounts; retitle the turbopuffer draft
- `9c6c257` Draft the turbopuffer funding article and card on hold, and update its backlog entry
- `215a0fe` Add a draft tweet thread for the Databricks $4B round
- `8c41a63` Open the Databricks article with the end of named rounds and suggest Series N
- `f1e174f` Add the Databricks $4B round article and Market Moves card
- `13f1a62` Add Apache DataFusion as the first tool topic in the Ontology, with a Query engines subject
- `2e8da5d` Restyle the Ontology map: glossy nodes, teal links with moving dots, dark label pills, gold highlight, framed canvas
- `a223c6d` Show the Ontology as an interactive 3D map with a side panel, ported from db-internals
- `79d7f40` Add an intro to the Ontology page explaining what the list is for
- `a0efa84` Add the prompt for writing tool topics and layout support for tool facts and alternatives
- `a4e543d` Add six seed Ontology terms and the prompt for writing more
- `e0d2321` Replace the Ontology mockup with a real term index and term pages

## 2026-12-15

- `1eb43ec` Add a draft tweet thread for the Hex $100M round, not to be posted
- `37027ca` Add the Hex $100M round article and Market Moves card

## 2026-12-14

- `c0c69d9` Restyle the About tabs as plain underlined tabs and even out the spacing
- `5db72f8` Add a Random Thoughts post on Bessemer's Data 3.0 roadmap
- `3e5e87c` Add Graphit to the article backlog, no public funding round found yet
- `cd0a012` Add the ClickHouse $500M Series E article and Market Moves card

## 2026-12-05

- `de7515b` Place search beside the Market Moves title and tighten the gap above the timeline
- `35834cd` Put the nav tabs next to the logo and move search to the Market Moves page
- `0247d1a` Add the draft tweet thread for the Eon $250M round
- `3bfc735` Center the article column under the header on post pages
- `018486c` Add the Eon $250M round article and Market Moves card

## 2026-12-04

- `03a1b91` Use one page width, add a footer and keep it at the bottom
- `c59863e` Update the QA scripts for the new pages
- `b45cc48` Add a main page with a landscape background and move Market Moves to /market-moves/
- `701a8ab` Replace the About intro and Why This Site Matters with one paragraph
- `792f021` Add a links-to-review file with the databasestory.com link
- `8d7e8b5` Split About into two tabs and rewrite what the site covers
- `3f13028` Remove the All Posts page and put About first in the tabs
- `ef99e2c` Rewrite the DuckLabs update around AWS re:Invent

## 2026-11-26

- `d34a186` Add the Zipher tweet thread
- `3f5316c` Add the Zipher $53M seed and Series A article and Market Moves card
- `07c706b` Save the FalkorDB homepage banner for a future article
- `5206442` Ask for business model and Israeli founders in funding articles
- `eda2f93` Add physical-AI data and FalkorDB research to the article backlog
- `b1ca7d6` Rename the two backlog files so each name says what it holds

## 2026-11-23

- `2d3b8d5` Add the product backlog with five site and workflow items

## 2026-11-19

- `6755670` Use the Honeydew homepage screenshot as the article image
- `934a010` Rewrite the third Honeydew tweet around a single version of the truth
- `2a76089` Add the Honeydew tweet thread
- `6ae6856` Add Market Moves cards for TigerBeetle, DBOS, Honeydew and LanceDB
- `c9c32f2` Add the LanceDB $57.5M Series B article
- `9501f6c` Add the Workday acquisition of Honeydew article with an investor disclosure and My Take
- `207cb91` Add the DBOS $8.5M seed article
- `d719640` Add the TigerBeetle $24M Series A article

## 2026-11-17

- `6698775` Add the MongoDB logo and the Firebolt tweet thread, and link the last post in every thread
- `401022c` Rewrite the Firebolt acquisition analysis and move the exit commentary into My Take
- `b170181` Shorten the Firebolt competitors section to one paragraph
- `4616d5c` Add a writing rule for when to link to other articles on the site
- `f28bb58` Add the MongoDB acquisition of Firebolt article and card

## 2026-11-13

- `284d0e5` Add article ideas and a seed-round category idea to the backlog
- `4ebd83e` Leave out missing funding data and integration dates in the acquisition prompt
- `376054e` Add the EDB acquisition of Altinity article, card and tweet thread

## 2026-11-12

- `4b2ef2c` Add the Edelbyte homepage image to the article
- `f67fe58` Add definity $12M Series A article, card and tweet thread
- `0085cc9` Simplify the Edelbyte title and add a plain-title rule to the prompts
- `afb924d` Add twitter folder with thread prompts and the Xata and Edelbyte threads

## 2026-11-11

- `454d930` Replace Why This Round Matters with a Summary in the Keewano, ParadeDB and SurrealDB articles
- `41527bf` Add Edelbyte $70M seed and Series A article and Market Moves card
- `e27e369` Add shared writing rules and a Summary section for seed and Series A articles
- `7cd025f` Add LinkedIn link to the About page and README
- `440e40c` Rewrite README as a reader-facing intro with a link to the site
- `49b41fe` Add ClickHouse Series D article and Market Moves card

## 2026-11-10

- `9e91520` Xata article: reword the Problem heading to say test databases are slow and expensive to create
- `0747e0d` Add Databricks/Tabular acquisition article and Market Moves card
- `a6b690f` Make the About disclaimer red with inline styles
- `49accc5` Fix events.yml: restore misplaced logo-abbreviation lines on the Arroyo, SDF and GX cards
- `b78a5f3` Rewrite About page as a site, with a red personal-opinions disclaimer
- `3f394e1` Add ClickHouse/Xata acquisition article and Market Moves card
- `f459349` Add FICO/GX Cloud acquisition article and Market Moves card
- `7643082` Add dbt Labs/SDF Labs acquisition article and Market Moves card
- `7fdd446` Add Cloudflare/Arroyo acquisition article and Market Moves card

## 2026-11-07

- `411f59c` Add full-text search to the header
- `199fccc` Add Mergers category and the Fivetran/dbt Labs merger article
- `0ce52a4` Add on_hold folder for unpublished drafts: Tigris Series A and S3 object storage concept

## 2026-11-05

- `b9d17f4` Add Supabase/Hydra article and Market Moves card
- `81cf0c1` Oriole article: backdate to Apr 18, 2024 and move beta facts to Updates
- `5a4b594` Prompts: date articles a few days after the announcement

## 2026-11-04

- `d718438` Add Supabase/Oriole acquisition article and Market Moves card
- `4e31591` Add SurrealDB Series A extension article and Market Moves card
- `6a4c119` Add ParadeDB Series A article and Market Moves card
- `bbd9f6b` Trim Explorium article and card: drop dates, customers and employees
- `d30f7f6` Add shutdown article prompt and list it in the READMEs
- `f19c1dc` Add Explorium shutdown article and Market Moves card

## 2026-11-03

- `65b948a` Remove unsourced Elementary Cloud feature list
- `36aaf25` Add Boomi/Elementary Data acquisition article and Market Moves card
- `6bd472f` Add Replit/Chroma acquisition article and Market Moves card
- `1dbcbff` Remove investor chips from funding cards on Market Moves

## 2026-11-02

- `1c134ab` Replace acquisition card reasons with a one-line signal
- `73abd38` Color Market Moves card headlines by event type, drop footer chips
- `06c33a0` Make Market Moves detailed cards shorter and wider
- `ce20ee1` Tidy logo image CSS selector
- `a5bafed` Use company logos in Market Moves detailed cards, matching the compact view
- `5082e4e` Add SQream Series C (Sep 2023) to Market Moves
- `6155dd0` Show startup shutdowns on Market Moves: new 'shut' event type, SQream card
- `aa14ada` Add Shutdowns category with SQream article, SQream Series C, Supabase/Turso and Snowflake/Crunchy articles; drop Dash0/Polar Signals; funding logos

## 2026-10-31

- `e2dfe53` Add Databricks/Responsive acquisition article

## 2026-10-29

- `a755d58` Add local images to analysis posts, figure styles, image guidance in acquisition prompt
- `c82b553` Add PeerDB/ClickHouse article, Rockset My Take, acquirer logos in compact view

## 2026-10-28

- `27f74d0` Add Ontology tab (mockup only): smoke background with drifting data terms
- `129d912` Drop funding events older than 3 years from the events file
- `44d374b` Add Databricks/Mooncake Labs acquisition article
- `1cf70b6` Add QA scripts, require My Take in acquisition prompt, add My Take to Electric article
- `c36236e` Add Databricks/Electric acquisition article with Neon Realtime update
- `67ca807` Show published date on posts without an event; date Random Thoughts posts
- `653df21` Postgres article: fix stale facts, add adoption data, history and limits; show dates on Random Thoughts posts

## 2026-10-27

- `5073800` Add Databricks/Neon acquisition article, drop deal status from cards and prompt
- `6876de1` DuckLabs article: header format, Aug 26 direction, Aurora update, MotherDuck take
- `9951c4a` Simplify post header: colored title, date, inline facts
- `b1f255b` Post header as properties list, article type label, remove section numbers
- `8a200c7` Unify acquisition article structure, redesign post pages, move prompts under product
- `1e0dd95` Add Random Thoughts category, Postgres post, Honeydew and Mooncake events

## 2026-10-26

- `cff79ba` Add Boomi acquires Elementary Data event
- `2950b07` Add DuckLabs acquisition analysis and card
- `027fb57` Add Great Expectations acquisition and Databricks funding rounds
- `abf556e` Add compact events view, product folder, and 11 new acquisition events
- `5d12da0` Add Jekyll site for GitHub Pages based on Market Moves mockup

## 2026-09-22

- `f1a641d` v0.6

## 2026-09-20

- `b24aa55` 0.5

## 2026-05-19

- `b79b6ba` 0.4

## 2026-05-16

- `4300482` 0.4
- `7cec30b` 0.3

## 2026-05-15

- `3dd5b35` no
- `1d23b00` 0.1
- `f11fcf3` Initial commit
