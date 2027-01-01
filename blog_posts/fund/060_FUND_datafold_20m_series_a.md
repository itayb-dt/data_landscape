---
title: "Datafold raises $20M to test data before a change breaks it"
published: 2021-11-12
---
# Datafold Raises $20M to Test Data Before a Change Breaks It

## The Round

- **Round:** Series A
- **Amount:** <span class="num">$20M</span>
- **Valuation:** Undisclosed
- **Investors:** NEA (lead), Amplify Partners
- **Announcement:** [TechTarget, November 9, 2021](https://www.techtarget.com/searchdatamanagement/news/252509297/Datafold-raises-20M-for-data-reliability-engineering)

### What was announced

<figure class="shot">
  <img src="{{ '/assets/images/datafold/data-diff-before-merge.svg' | relative_url }}" alt="A data diff compares a production table with the same table after a code change, and reports changed and missing rows" loading="lazy">
  <figcaption>What a data diff shows, in a simplified example.</figcaption>
</figure>

Datafold calls what it does data reliability engineering. According to [VentureBeat](https://venturebeat.com/business/data-reliability-platform-datafold-raises-20m), the money goes to the platform and the team. CEO Gleb Mezhanskiy expects fivefold growth and a team of 40 or more by the end of 2022. The company has a few dozen customers, among them Patreon, Thumbtack, Faire, Dutchie, Amino, Truebill and Vital.

Mezhanskiy told [TechTarget](https://www.techtarget.com/searchdatamanagement/news/252509297/Datafold-raises-20M-for-data-reliability-engineering) why he wants to catch problems early: "by the time you detect issues, likely the damage is already done." He also set a high bar for automation: "We believe that probably about 80% of what our users are doing day to day with their data workflows should be automated."

NEA's Peter Sonsini joins the board. Amplify Partners, which also invested, [wrote](https://amplifypartners.com/blog-posts/announcing-datafold) that "Gleb completely convinced me of the need for data reliability engineering to give data teams freedom under responsibility."

### Previous rounds

| Date | Round | Amount | Valuation | Lead | Source |
|---|---|---|---|---|---|
| Summer 2020 | Y Combinator (S20 batch) | | | Y Combinator | [Datafold](https://www.datafold.com/blog/datafold-from-breaking-data-to-series-a/) |

Datafold launched on Hacker News during the batch as "a diff tool for SQL databases".

---

## About Datafold

Datafold, based in San Francisco, builds tools that show data teams what a change to their pipelines will do to the data, before the change goes live.

It was founded in 2020. Gleb Mezhanskiy, co-founder and CEO, [previously built](https://www.datafold.com/blog/datafold-from-breaking-data-to-series-a/) three data platforms in Silicon Valley, including at Lyft and Autodesk.

### The problem

Analytics code changes every day. An engineer edits a SQL model to fix one column, and the fix quietly changes another: a join now drops rows, a filter removes a country, a currency conversion runs twice. The code review looks fine, because the reviewer reads SQL, not the data it produces.

The first person to notice is often a business user looking at a dashboard a week later. By then the wrong numbers have gone into reports, into finance and into machine learning models. This is the damage Mezhanskiy means. Finding it is slow, because someone has to trace which change, in which of hundreds of models, caused it.

Software engineers solved the same problem years ago with tests that run before a merge. Data teams mostly had none, or had a few hand-written checks ("this column is never null") that catch only what someone thought of in advance.

### How they solve it

Datafold's main product is Data Diff. It compares two versions of a table, the production table and the same table built with the new code, row by row and column by column. The result is a report: how many rows are identical, which values changed, which rows are missing or new. The reviewer sees the effect of the change on the data, not only the code.

VentureBeat describes how it is used:

- **In change management.** Data Diff runs as part of CI/CD, so every proposed change to a pipeline gets an automatic data test before it is merged. No one has to write a test for the specific thing that breaks.
- **In production.** Datafold also monitors pipelines with machine learning and sends alerts to Slack when data looks wrong. The company plans smarter alerting with the new money.

The idea behind the diff is simple and that is its strength: it needs no rules written in advance, so it catches the mistakes nobody expected.

### The open source data-diff

In 2022, Datafold released [data-diff](https://github.com/datafold/data-diff) as open source under the MIT license. It compares tables within one database or across two different databases, for example a source system and the warehouse it copies to. It became one of the best known tools in the space, with about 3,000 stars on GitHub and more than 300 forks.

On May 17, 2024, Datafold stopped developing it and archived the repository. The README says that "Datafold is no longer actively supporting or developing open source data-diff", and the company [explained the decision](https://www.datafold.com/blog/sunsetting-open-source-data-diff) in a blog post. A community fork, [reladiff](https://github.com/erezsh/reladiff), continues the code.

The diff stayed at the center of the company while the product around it changed. Datafold now sells data migrations to Databricks, Snowflake and Google Cloud, and [checks them](https://www.datafold.com/blog/the-datafold-migration-agent-2-0/) the same way: "Each table is compared with the legacy system, value by value."

### Competitive landscape

Defining who is your competitor is sometimes not so trivial. I see a competitor here if a data team would use it instead of Datafold to know that its data is right.

By that definition, the closest competitors are the data observability companies, Monte Carlo and Bigeye, which [VentureBeat](https://venturebeat.com/business/data-reliability-platform-datafold-raises-20m) also names. They watch production data and alert when it changes in unexpected ways. Datafold's bet is earlier in the process: stop the bad change before it is merged, instead of detecting it after. Its monitoring competes with them directly, and there they are bigger and better funded.

The other competitor is hand-written tests: Great Expectations, or the tests built into dbt. They are free and many teams already use them, but they check only what someone thought to write down. A diff checks everything that changed.

---

## Summary

Data teams now work like software teams: code in Git, reviews, CI. What they lack is a way to see what a change does to the data itself, since a SQL diff says little about the rows it produces. Observability tools find problems after they reach production. Datafold is one of a few young companies betting that the better place to catch them is the code review, where fixing them is cheap.

---

## Updates

*Late additions, published after the original article and not part of the official announcements.*

### May 2025: More money on top of the A

Datafold raised more money in 2025 without announcing a new round. A [Form D filed with the SEC](https://www.sec.gov/Archives/edgar/data/1891176/000189117625000002/primary_doc.xml) on May 28, 2025 shows an equity offering of $7M, of which $4M was sold to six investors, with the first sale on May 13, 2025. The filing does not name the round.
