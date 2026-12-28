---
title: "TextQL raises $17M to build an AI analyst on top of a company ontology"
published: 2026-04-20
---
# TextQL Raises $17M to Build an AI Analyst on Top of a Company Ontology

<figure class="shot">
  <img src="{{ '/assets/images/textql/announcement-17m.jpg' | relative_url }}" alt="TextQL: $17M strategic round led by Blackstone, with HOF, Neo, DCM, Allison Pickens, Unshackled, Dropbox Ventures and Varsha Rao" loading="lazy">
  <figcaption>The TextQL announcement image. Source: <a href="https://textql.com/blog/textql-raises-17m-blackstone">TextQL</a>.</figcaption>
</figure>

## Technical Overview

- Startup: TextQL ([textql.com](https://textql.com/)), founded in 2022
- Amount Raised: $17M
- Funding Round: Strategic round, [announced April 17, 2026](https://textql.com/blog/textql-raises-17m-blackstone). TextQL does not name a series.
- Main Investors: Blackstone Innovations Investments (lead), with HOF, Neo, DCM, Allison Pickens, Unshackled, Dropbox Ventures and Varsha Rao
- Problem Area: Answering business questions over enterprise data with AI agents

---

## The Problem

Most companies already have a warehouse, a BI tool and a data team. The bottleneck is the person in the middle. A sales leader or a CFO has a question, files a request and waits for an analyst to find the right tables, write the query, check the numbers and build a chart.

The first wave of AI tools tried to cut out that wait by turning a question into SQL. That works on a clean demo schema. On a real warehouse, with hundreds of tables, old columns nobody uses and three definitions of "revenue", the model writes valid SQL that returns the wrong number. The user has no way to tell. In a finance or healthcare company, a confident wrong number is worse than no answer.

There is also a volume problem. TextQL argues that agents send 100 to 1,000 times more queries than human analysts. A setup built for a few analysts a day does not hold up when every employee can ask questions all day.

---

## How They Solve It

TextQL sells an AI analyst called Ana. Users ask in plain language, and Ana runs the analysis: it writes the queries, builds charts, schedules reports, reconciles data and runs transformations, end to end.

Ana does not work on the raw tables alone. Under it sits what TextQL calls the Ontology. It maps the relationships across a company's datasets and records what they mean in business terms: which tables describe customers, how they join to orders, which column is the official revenue. TextQL first described it in 2024 as a model of the data built from business nouns. Every query runs through that layer, so the agent starts from the company's own definitions, not from a guess about column names.

The product also includes a purpose-built warehouse that runs inside the customer's private environment. TextQL says about half of its production workloads run on-premises or inside customer VPCs. That matters for the industries it targets: banks, insurers and hospitals often cannot send data to an outside service.

TextQL says it runs in production at Amazon and Dropbox, and at large companies in healthcare, financial services, real estate and technology. Adam Richter, Director of Revenue at Dropbox, is quoted in the announcement: "When I take a number, I feel confident that I can bring it in front of a CFO and know it's been vetted by TextQL."

Blackstone invested after testing the product in its own operations. Its CTO John Stecher called it "one of the fastest time-to-value he's seen for AI operating over complex enterprise data," according to TextQL.

### Business model

TextQL sells one Enterprise plan with custom pricing plus compute charges. It includes unlimited seats and connectors, and deployment in the customer's own cloud on AWS, Azure or GCP, or in an air-gapped environment.

---

## Competitive Landscape

TextQL competes with three groups.

- **The data platforms.** Snowflake has Cortex Analyst and Databricks has AI/BI Genie. Both answer plain-language questions over data that already sits in their platform. They are cheap to try for an existing customer. TextQL's case is that it works across platforms, and inside the customer's own environment.
- **BI and analytics tools adding agents.** Tableau, Power BI, Looker and newer tools such as Hex let users ask questions about the models and dashboards they already have. They are limited to what the BI team has modeled.
- **Enterprise AI and ontology vendors.** TechCrunch named Palantir and C3.ai as competitors when TextQL raised its seed. Palantir also builds a company ontology, but sells it with long, large deployments. TextQL sells a narrower product that starts from analytics.

The bigger question is the frontier labs. Fortune asked Ethan Ding whether they could build the same product. He said: "I'm vaguely self-aware that Anthropic wants to have this ecosystem of companies building within all the verticals. And if a vertical grows fast enough, they want to run after it." His plan is to stay in markets like financial services and healthcare, where data is hard to move and deals take time.

---

## Previous Rounds and Capital Trajectory

- Seed - Jan 2024 - $4.1M, led by Neo and DCM, with Unshackled, Indicator, FirstHand, PageOne, Worklife and angels including Tristan Handy - [TextQL](https://www.textql.com/blog/fundraising), [TechCrunch](https://techcrunch.com/2024/01/24/textql-aims-to-add-ai-powered-intelligence-on-top-of-business-data)
- Strategic round - Apr 2026 - $17M, led by Blackstone Innovations Investments - [TextQL](https://textql.com/blog/textql-raises-17m-blackstone), [Fortune](https://fortune.com/2026/04/17/textql-blackstone/)

At the seed, TechCrunch reported about ten employees, half a dozen customers and annual revenue in the six figures. The new round is four times larger. Neo, DCM and Unshackled invested again. Dropbox joined as both a customer and an investor, through Dropbox Ventures.

---

## Founder Background

Ethan Ding, CEO, co-founded TextQL in 2022 with Mark Hay. Before that, Ding was on the data team at Bessemer Venture Partners. Hay, the CTO, was an engineer on Facebook's machine learning team.

---

## Summary

Every employee can now ask a data question, and agents ask many more than people do. Text-to-SQL on its own breaks on real warehouses, and semantic layers only cover what a data team had time to model. The warehouses and BI vendors are adding chat on top of what they already have. TextQL and a few others are betting that the hard part is the layer under the chat: a map of what the company's data means, which the agent uses and keeps updated.

---

## My Take

When text-to-SQL took off after ChatGPT, I thought it was a bad base for a startup. Turning a question into SQL is exactly what the frontier models get better at with every release, and every warehouse vendor can ship it as a feature. Vanna is a good example. It was an open source text-to-SQL library, MIT licensed, with close to 24,000 stars on GitHub. In March 2026 the repository was archived, and its site says the hosted services have shut down (the current status of Vanna is not really clear to me). Waii took the other exit: [Salesforce bought it]({{ '/blog_posts/acq/002_ACQ_waii_by_salesforce.html' | relative_url }}) for Tableau's semantic engine.

I think TextQL understands this too. It offers much more than text to SQL: the whole layer that makes sure the answers are accurate. The ontology knows what "revenue" means at this company, and which table is the right one. The Dropbox quote is about exactly that, a number you can take to the CFO. That layer is built separately for each customer, and it is much harder for a model provider to copy than the SQL itself.

---

## Updates

*Late additions, published after the original article and not part of the official announcements.*

### May 2026: Ontology 3.0

On May 21, 2026, TextQL [launched Ontology 3.0](https://textql.com/blog/ontology-v3). The Ontology now lives in a git repository, as files in a TextQL format called .tql. When Ana learns something new while answering a question, it proposes a change to the Ontology as a pull request, and the data team reviews and merges it. Documentation and data models, which used to be separate, now sit in the same repository and can reference each other. TextQL says the median cost per query drops 7 times or more as the Ontology builds up. The Ontology can also be used from Cursor, Copilot, Claude and ChatGPT.

<figure class="shot">
  <img src="{{ '/assets/images/textql/ontology-3-connects-to-agents.png' | relative_url }}" alt="TextQL Ontology 3.0 connected to Cursor, Copilot, Claude and ChatGPT" loading="lazy">
  <figcaption>Ontology 3.0 as a shared layer for other agents. Source: <a href="https://textql.com/blog/ontology-v3">TextQL</a>.</figcaption>
</figure>

A few days later, TextQL published [Semantic Layers Are a Patch. Ontologies Are the Fix.](https://textql.com/blog/semantic-layers-are-a-patch-ontologies-are-the-fix) Its chart of the market puts Vanna under text-to-SQL tools, with about 40% accuracy on raw enterprise data, and dbt MetricFlow, Cube and AtScale under semantic layers, which it says are close to 100% accurate on modeled data and blind outside it.
