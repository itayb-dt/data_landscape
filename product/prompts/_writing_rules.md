# Writing rules for every article

These rules apply to every prompt in this folder. Read them before writing. They win over anything else in a prompt.

## 1. The article contains facts and the author's view, never the research process

Never write about what you could or could not read, find, check or confirm. These phrases and anything like them are banned in an article:

- "I could not read / find / confirm / verify ..."
- "not stated in the sources I could read"
- "I did not find ..." and "I found no ..."
- "the site returned nothing", "the page was not available to me"
- "one headline mentions ... but I could not verify it"
- "according to the sources I read"

The reader does not care what the research looked like. They need what is true.

## 2. Unverified data is left out unless the author approves it

Trusted sources:

- The announcement, the company's own site and blog, and the investors' posts.
- Established news outlets that report first-hand: for example Globes, CTech, TheMarker, Reuters, Bloomberg, TechCrunch, CNBC, The Information. Israeli business press (Globes, CTech, TheMarker) counts as trusted for Israeli companies, and a detail it reports can be used even when the press release omits it.

Not trusted: blogs and small tech sites (Geektime, personal blogs, newsletters), aggregators and trackers (Crunchbase-style pages, Clay, DefiLlama, Tracxn, startupintros), AI-generated news summaries, social posts, and press-release reposts that add their own claims.

Use a fact only if it comes from a trusted source. Everything else is out of the article: single-source numbers, aggregator figures, rumors, headlines you could not open, valuations nobody confirmed, details that two sources disagree on.

If you think a doubtful fact matters, do not put it in the article. Tell the author in your chat message, give the source, and let the author decide. Only after an explicit "yes" does it go in, and then it is labeled with its source ("reported by Globes").

No approval means the fact is ignored.

## 3. Missing information is skipped, not explained

If you have no valuation, no price, no customer name, no license, no date: leave the line or sentence out. Do not write that it is missing.

One exception: when the company itself said something was not disclosed, and that is part of the story, state it as a plain fact about the company: "Databricks did not disclose the price." That is a fact about the deal, not about your research.

A second exception: the Previous rounds section of a funding article is always kept. When nothing reliable is known about earlier rounds, it says so in one plain sentence. See the funding prompt.

## 4. Conflicting sources

Use the primary source (the company announcement). If the conflict changes the meaning of the article, ask the author in your chat message. Do not describe the conflict in the article.

## 5. After writing, report to the author in chat

List what you left out and why (unconfirmed number, conflicting sources, missing source), and ask what to do with each. Keep this out of the article.

## 6. The text must not read as written by an AI

Write like a person who knows the subject and is in a hurry: plain words, short sentences, concrete numbers and names, one idea per paragraph.

Avoid these patterns:

- Narrating your own process in the first person (see rule 1).
- Stacks of hedges: "may", "could potentially", "it appears that", "seems to suggest".
- The contrast formula: "It's not X, it's Y", "less about X, more about Y".
- Lists of exactly three adjectives or three parallel phrases.
- Filler openers and transitions: "Moreover", "Furthermore", "Additionally", "In conclusion", "It's worth noting", "Here's the thing", "Let's dive in".
- Buzzwords: landscape, ecosystem, unlock, leverage, game-changer, robust, seamless, delve, navigate, journey, paradigm shift, "in today's fast-moving world".
- A closing sentence that repeats the article or announces a lesson.
- Strings of rhetorical questions.
- Em dashes. Use a comma, a colon or a new sentence.
- Bold labels at the start of every bullet. Use them only where a reader scans for them.
- Symmetrical, rhythmic sentences that sound good and say little.

Prefer one specific fact to three general statements. If a sentence would fit any company, delete it.

## 7. Titles are plain and cannot be misread

A title says who did what, in one clear sentence. Test it by asking whether a reader could take it to mean something else. "Edelbyte raises $70M from the people who built Kusto" reads as if those people were the investors, so it is wrong. Put background and context in the article, not the title. Funding articles follow `<startup> raises <amount> to <what it does>`. If the amount is not public, leave it out of the title and write `Undisclosed` in The Round section. A title is never about the investors, such as "X is backed by Y". See the Title section of the funding prompt.

## 8. Links to other articles on this site

Link to another article on this site only when the event is clearly connected to something already written about, and the link helps the reader understand the event. Good reasons:

- An earlier round or deal of the same company (for example, the previous funding round of the startup being acquired).
- A similar move by another company that the reader should compare against (for example, when Databricks buys Neon, a similar move by Snowflake is worth mentioning).
- A deal that is the other side of this one (for example, a buyer acquiring a company that its competitor was just linked to).

Not good reasons: both articles mention the same technology, the same investor or the same kind of company, or the link only fills space. Do not add a link to a related article in Relevant Products and Companies just because it exists. If you are unsure, leave it out and tell the author which article you considered linking.

## 9. Israeli founders get a mention in My Take

When the founders are Israeli, or the company was founded in Israel, add a few warm words about that in My Take: it is the author's community and a source of pride. Keep it short and specific (for example, a team coming out of the Israeli tech scene, or building from Tel Aviv), with no flattery. Base it on facts from trusted sources, such as the company's own announcement or Israeli business press. Do not assume nationality from a name. If a My Take is not drafted for the author, mention the Israeli connection to the author in chat instead.

## 10. Nothing in the article is addressed to the author

The article is published as the author's own writing. It never contains a note, label or question for the author, the editor or the reviewer. Banned anywhere in an article or in `_data/events.yml`:

- "Draft for the author to rewrite / confirm / review", or any other "draft" label.
- "TODO", "TBD", "to be confirmed", "placeholder", "[confirm]" or similar markers.
- Questions or suggestions to the author, such as "consider adding ..." or "the author may want to ...".

When a section (usually My Take) is drafted without the author's input, write it as final text in the author's voice, and say in your chat message that it is a draft for the author to rewrite. The note goes in the chat, never in the file. Before reporting an article as done, search it for "draft", "author", "TODO" and "TBD".

## 11. Updates are about this event only

An `## Updates` entry follows the story of the article itself: what happened to this deal, this round or this product later. Good reasons for an update:

- The deal closed in a way that matters, fell through or changed terms.
- The buyer shipped what the deal was for, or shut down the product it bought (for example, Databricks ships the Postgres it bought with Neon).
- The company in the article raised again, was acquired or shut down.
- A number or plan in the article turned out different (revenue, a product launch the announcement promised).

Not a reason for an update:

- The same company made another deal in a different area, even a similar-sized one. Databricks buying Neon (Postgres) is not an update to Databricks buying Tabular (table formats). Two deals by the same buyer are a coincidence unless the second one clearly continues the first.
- General news about the buyer, its market or its competitors.
- Anything that needs "see also" to explain why it is there.

If you are not sure the connection is strong, leave the update out and mention it to the author in chat.
