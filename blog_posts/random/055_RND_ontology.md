---
title: "What an ontology is, and why everyone is shipping one"
published: 2026-12-21
image: /assets/images/ontology/nvidia-tables-and-concepts.jpg
summary: "Databricks and NVIDIA both shipped an ontology in the same week. What an ontology is, how it differs from a semantic layer, a metric store and a topology, and how to run one in production."
---
# What an Ontology Is, and Why Everyone Is Shipping One

"Ontology" is suddenly everywhere. In the same week, two large companies shipped one.

On December 16, Databricks launched [Unity Ontology](https://www.databricks.com/product/unity-ontology) together with its [$4B round](/blog_posts/fund/053_FUND_databricks_4b_round.html), and calls it "the open, governed context layer for enterprise AI." It is built into Unity Catalog and holds the definitions people write, such as domains and metric views, together with context Databricks learns from the data.

<figure class="shot">
  <img src="{{ '/assets/images/databricks/unity-ontology.png' | relative_url }}" alt="Unity Ontology architecture: Genie, Agent Bricks and any agent read learned and modeled knowledge from Unity Ontology, built on Unity Catalog and Unity Gateway over lakehouse, federated and business-app data" loading="lazy">
  <figcaption>Unity Ontology architecture. Source: <a href="https://www.databricks.com/product/unity-ontology">Databricks</a>.</figcaption>
</figure>

A day later, on December 17, NVIDIA published [Auto-Ontology](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/), part of its Agent Knowledge Foundation. It is a set of open toolkits that draft an ontology from database metadata, let experts review it, serve it to agents through MCP or REST, and test whether it makes their answers more accurate. Definitions move between tools in the format of Apache Ossie, an incubating Apache project.

<figure class="shot">
  <img src="{{ '/assets/images/ontology/nvidia-auto-ontology-flow.png' | relative_url }}" alt="NVIDIA Auto-Ontology flow: schema, query history, documentation and domain context go into generation tools that name business entities, resolve relationships and write definitions, rules and lineage, then experts test, edit and certify, with a feedback loop" loading="lazy">
  <figcaption>Auto-Ontology drafts definitions from schemas, query history and documentation, and experts test and certify them. Source: <a href="https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/">NVIDIA</a>.</figcaption>
</figure>

Both are aimed at the same problem. An AI agent can read a schema, but it does not know what "active customer" or "net revenue" means in your company, which table is the right one, or how two tables relate. The ontology is where that meaning is written down.

## What an ontology is

An ontology is a model of the things a business cares about and how they relate. It names the entities (customer, order, shipment, plane), their properties, the relationships between them (a customer places an order, an order ships from a warehouse), and the rules that apply. Then it maps each of these to the tables and columns that hold the data. NVIDIA puts it in one line: "An ontology records business concepts, maps them to tables and columns, and records their relationships."

<figure class="shot">
  <img src="{{ '/assets/images/ontology/nvidia-tables-and-concepts.jpg' | relative_url }}" alt="Two graphs of the same sample database: source tables such as PEOPLE, ORDERS and INVOICES on the left, and business concepts such as Person, Order and Invoice on the right" loading="lazy">
  <figcaption>The same database twice: the source tables on the left, the business concepts of the ontology on the right. Source: <a href="https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/">NVIDIA</a>.</figcaption>
</figure>

The idea is old. Here are a few examples, starting with the enterprise.

### Palantir, the enterprise

In enterprise data, the best known example is Palantir. Its [Ontology](https://www.palantir.com/docs/foundry/ontology/overview/) maps data sources into "objects, properties, and links," and adds action types, so a user or an application can change the business through the model, not only read it. Palantir calls it "a digital twin of the organization."

The largest public example is [Skywise](https://aircraft.airbus.com/en/services/enhance/skywise), the aviation data platform Airbus [launched with Palantir in 2017](https://www.airbus.com/en/newsroom/press-releases/2017-06-airbus-launches-skywise-aviations-open-data-platform). Airbus describes its applications as powered by the Skywise Ontology, a digital twin of the airline. Airlines use it for work such as [predictive maintenance](https://www.airbus.com/en/newsroom/press-releases/2019-06-airbus-partners-with-united-airlines-to-manage-aircraft-data-and), as United Airlines announced in 2019. Airbus [renewed the contract](https://www.businesswire.com/news/home/20260210301221/en/) in February 2026.

### Databricks, a first customer

Unity Ontology is days old, but Databricks already quotes users of the Genie context behind it. One is Agrifirm, the Dutch agricultural cooperative. Its definitions of an active and an inactive customer, and how long a customer must be inactive to count, are written down once, so Genie uses the same rules in every answer and shows the method behind each number. Henri van Dijk, its data governance and quality assurance officer, says: "What used to take me two weeks at a previous job, I can now do in five minutes." NVIDIA's Auto-Ontology names no customers yet. Its first use case is text-to-SQL, tested on public benchmarks.

What is new is the reader. Ontologies used to be written for people and for integration projects. Now they are written for agents, which is why both launches talk about MCP.

At the bottom I added more real-world examples from medicine and finance, where a whole industry agreed on a shared standard.

## Semantic layer

A semantic layer sits between the warehouse and the tools that query it. It defines measures and dimensions, the joins between tables and how each measure aggregates, and then it writes the SQL. Ask it for revenue by region and it returns the same number in every dashboard.

Real-world examples:

- **Looker's LookML**, the modeling language behind Looker dashboards, now part of Google Cloud.
- **The dbt Semantic Layer**, built on MetricFlow.
- **Cube**, an open source semantic layer that serves BI tools and applications through APIs.
- **AtScale**, which sells a semantic layer for enterprise BI.

The difference from an ontology is scope. A semantic layer is about computing numbers correctly. An ontology is about what things are and how they connect, and it may never compute anything. AtScale, which sells a semantic layer, puts it this way in its [response to NVIDIA](https://www.atscale.com/blog/nvidia-can-generate-your-ontology-now-what/): "An ontology describes the data. A semantic layer computes the metric." NVIDIA itself says its toolkits "complement existing semantic layers."

## Metric store

A metric store is a narrower piece: one central place to define each metric once, with its owner, its formula and its certified version, so every team uses the same definition. A semantic layer usually contains one. The metric store is the catalog, and the semantic layer is the engine that runs it.

Real-world examples:

- **Airbnb's Minerva**, the internal metric platform Airbnb built after teams reported different numbers for the same metric.
- **Uber's uMetric**, Uber's internal system for the same problem.
- **Transform**, a startup that sold a metric store and was acquired by dbt Labs in 2023. Its MetricFlow engine became the core of the dbt Semantic Layer.
- **Databricks metric views** and **Snowflake semantic views**, which put metric definitions inside the platform's catalog.

## Topology

Topology comes from a different world: operations. It is a live map of the technical system, with the hosts, containers, services and databases, and which one calls which. It is discovered automatically and changes every minute as things scale up and down. It answers questions such as "which services depend on this database" and "what broke first."

Real-world examples:

- **Dynatrace Smartscape**, which maps the dependencies between applications, services, processes and hosts.
- **The Datadog Service Map**, built from traces.
- **The ServiceNow CMDB**, the configuration database that IT teams use as the system of record for what runs where.

Topology looks like an ontology, since both are graphs of entities and relationships. The difference is in what the graph is about. An ontology models the business (customers, orders, contracts) and changes slowly, by people. A topology models the infrastructure (services, hosts, calls) and changes constantly, by discovery.

## Side by side

| | Describes | Built by | Changes | Main user |
|---|---|---|---|---|
| Ontology | Business entities and relationships | People, now with AI drafts | Slowly | Agents, applications, people |
| Semantic layer | Measures, dimensions, joins | Data teams | With the model | BI tools, agents |
| Metric store | Certified metric definitions | Data teams and metric owners | Rarely | Analysts, BI tools |
| Topology | Infrastructure and dependencies | Automatic discovery | All the time | SRE and operations |

## An ontology is a production system

Once agents act on an ontology, changing it is like changing a database schema or an API. A wrong edit to "customer" breaks every agent and report that reads it. So it needs what any production system needs: releases, tests, review of the blast radius, and rollback.

[Open Ontologies](https://github.com/fabio-rovai/open-ontologies), an MIT-licensed open source engine written in Rust, is a good example of what that looks like. It describes itself as a way to "plan, apply and roll back changes to a production ontology." It works like Terraform:

- **Plan.** You give it the full proposed ontology, and it shows the difference from the current one: classes and properties added and removed, and a risk score of low, medium or high. Any removal is at least medium, and high once other parts of the ontology reference the removed term.
- **Apply.** It writes only the changes. A "migrate" mode also adds links from old names to new ones, so systems that read the ontology keep working after a rename.
- **Locks.** Key terms can be locked. A change that removes or edits a locked term is refused unless it is forced, and the override is recorded.
- **Tests.** Every change can be checked against W3C SHACL rules and by a reasoner that looks for contradictions, and it reports whether the change alters anything the existing terms already implied.
- **Monitoring.** Watchers with thresholds can block the next change or roll back automatically, and every operation goes to an append-only audit trail.

Its documentation also shows how young this practice is. It warns that adding a single rule can have a blast radius of zero and still change the type of every existing record. And the plan step fails only on an error, so a CI pipeline has to read the risk score and block the change itself.

<figure class="shot">
  <img src="{{ '/assets/images/ontology/open-ontologies-proved-graph.png' | relative_url }}" alt="Open Ontologies view of ies-core.ttl: a person asserts 420 triples, the engine derives 257 that a Lean 4 checker proves, one forged line is rejected, and a 3D graph of 233 connected terms" loading="lazy">
  <figcaption>Open Ontologies on the ies-core ontology: what a person asserted, what the engine derived and proved, and one forged line it rejected. Source: <a href="https://github.com/fabio-rovai/open-ontologies">Open Ontologies</a>.</figcaption>
</figure>

## My Take

The four terms overlap, and vendors use them loosely. Databricks puts metric views inside its ontology, and NVIDIA's ontology holds "metric calculations" and lineage. So the ontology is becoming the wrapper: a semantic layer and a metric store sit inside it, and an agent reads all of it through one interface.

I think the word is hot because agents need it. A dashboard user knows that "customer" means a paying account. An agent does not, and it will not ask. Writing that knowledge down was always good practice and rarely done. Agents make it necessary.

The hard part has not changed. A tool can draft an ontology from metadata, but someone in the business still has to say whether it is right, and keep it right. That was the problem with every data dictionary I have seen.

This site has a small [Ontology](/ontology/) of its own, a map of the terms I use most, with their kind and how they relate. It is a useful exercise: you find out quickly how many words you use without a clear definition.

## More solutions and startups

On top of NVIDIA and Databricks, there are many more solutions and startups. A few:

- **Microsoft:** [Ontology in Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview), in preview.
- **Snowflake:** [semantic views](https://docs.snowflake.com/en/user-guide/views-semantic/overview), and it is a founding contributor to [Apache Ossie](https://ossie.apache.org/), the open format NVIDIA uses to exchange definitions.
- **TextQL:** [textql.com](https://textql.com/) describes itself as "The Sovereign Ontology Behind the World's Most Complex Industries."

## More real-world examples

Ontologies are not new in industries that had to share data long before AI agents. Medicine and finance each agreed on a shared standard, so different systems and organizations mean the same thing by the same word.

### SNOMED CT, medicine

[SNOMED CT](https://docs.snomed.org/snomed-ct-practical-guides/snomed-ct-starter-guide/4-snomed-ct-basics.md) is a clinical terminology used in more than eighty countries. A doctor types or picks a term in the patient record, and the system stores a concept ID, not the words. Every concept has one ID, many names, a parent and attributes. Reports, alerts and research then query the IDs, so it does not matter which name the doctor used, or in which language.

- **One disease, many names.** COVID-19 is concept [840539006](https://www.snomed.org/snomed-ct/covid-19). Its full name is "Disease caused by severe acute respiratory syndrome coronavirus 2," its short name is "COVID-19," and early releases called it "Disease caused by 2019 novel coronavirus." Records written under any of these names count as the same disease. The concept also has relationships: it is caused by the SARS-CoV-2 virus, and pneumonia caused by the virus is a separate concept linked to it. A query for all patients with viral pneumonia finds the COVID pneumonia cases through those links.
- **One drug, many names.** Paracetamol is concept [387517004](https://art-decor.org/terminology/snomed/viewConcept/387517004), "Paracetamol (substance)." The US edition shows it as "Acetaminophen," and the Dutch edition lists "PCM" too. A record from London and one from Boston store the same ID. Products are separate concepts linked to the substance, such as an acetaminophen 1 g oral tablet, and national drug dictionaries add the brand names, such as Panadol or Tylenol, on top. An allergy to paracetamol recorded once applies to all of them.

SNOMED describes things, not flows. It has concepts for procedures, such as an appendectomy, and for findings and situations, but it does not say which step comes after which. Care pathways and clinical workflows are written in other standards, such as HL7 FHIR's PlanDefinition and CarePlan resources or BPMN, and each step points to SNOMED codes. The ontology gives the steps a shared meaning, and the workflow gives them an order.

### FIBO, finance

[FIBO](https://spec.edmcouncil.org/fibo/), the Financial Industry Business Ontology, is an open standard from the EDM Council. It defines what finance talks about, such as legal entities, ownership, securities and loans, and how they relate.

**A use case: who owns whom.** A bank lends to "Acme Trading Ltd" in one system, trades derivatives with "ACME Trading Limited" in another, and holds bonds of "Acme Holdings plc" in a third. Risk and regulators ask one question: what is the total exposure to the Acme group? Without a shared model, someone matches names by hand and builds the ownership tree in a spreadsheet, again for every report.

FIBO gives each of these a fixed meaning: a legal entity, its Legal Entity Identifier (LEI), and its direct and ultimate parent. Those terms match public data. GLEIF, the foundation that runs the LEI system, publishes every LEI and its [parent relationships](https://www.gleif.org/ontology/L2/) ("who owns whom") as RDF, refreshed weekly, and FIBO's LEI module was adapted from GLEIF's relationship record format. A bank that maps its systems to FIBO can load the public ownership data as is and answer the group exposure question with one query. When a company is sold or restructured, the GLEIF update changes the answer, and no one rebuilds the spreadsheet.

## Resources

Recent launches
- [Databricks: Unity Ontology](https://www.databricks.com/product/unity-ontology), with customer quotes
- [NVIDIA: Ground agents in business context with Auto-Ontology](https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology/)
- [NVIDIA Auto-Ontology on GitHub](https://github.com/NVIDIA/auto-ontology)
- [AtScale: NVIDIA can generate your ontology. Now what?](https://www.atscale.com/blog/nvidia-can-generate-your-ontology-now-what/) (written by a semantic layer vendor)

Ontologies in practice
- [SNOMED CT starter guide](https://docs.snomed.org/snomed-ct-practical-guides/snomed-ct-starter-guide/)
- [SNOMED CT: COVID-19 content](https://www.snomed.org/snomed-ct/covid-19)
- [FIBO specification](https://spec.edmcouncil.org/fibo/) and [FIBO on GitHub](https://github.com/edmcouncil/fibo)
- [GLEIF: the LEI model in RDF](https://www.gleif.org/en/lei-data/semantic-representation-of-the-lei/lei-model-in-rdf-resource-description-framework)
- [Palantir: Ontology overview](https://www.palantir.com/docs/foundry/ontology/overview/) and [core concepts](https://www.palantir.com/docs/foundry/ontology/core-concepts/)
- [Airbus: Skywise](https://aircraft.airbus.com/en/services/enhance/skywise)

Managing an ontology
- [Open Ontologies on GitHub](https://github.com/fabio-rovai/open-ontologies) and its [lifecycle docs](https://github.com/fabio-rovai/open-ontologies/blob/main/docs/lifecycle.md)
