---
title: "About"
show_title: true
---
<p class="disclaimer"><strong>These are my personal opinions. They do not represent Dynatrace in any way.</strong></p>

<div class="tabs" id="about-tabs">
  <span class="tab on" data-t="site">About this site</span>
  <span class="tab" data-t="me">About me</span>
</div>

<div id="about-site" markdown="1">

Data/Landscape follows the main moves in the data and AI market: who buys whom, who raises money, who shuts down, and where each move points. Most writing about data is about tools, which one to pick and how to tune it. This site takes the view from above, written by someone who has built products and led them inside a large company.

## What You'll Find Here

Funding rounds and acquisitions come first. Each article starts with the facts from the announcement, with links to the original sources, and leaves out numbers nobody has confirmed. Vendor claims are labeled as claims. Then I try to understand why it happened: what problem the company solves, what the buyer or the investors are betting on, and what it says about where the market is going.

The second subject is Random Thoughts, my own views on the data market as a whole, bigger than any single event.

## On Timing and Perspective

I usually write about an announcement a few days after it happens, enough time to read the primary sources and separate signal from noise. When something develops later, I add a dated entry under Updates at the bottom of the article instead of rewriting it. In a world of instant hot takes, I'd rather be accurate than first.

## Avoid AI Slop

Yes, I use AI, and I want to be clear about how much. I decide what to write about and what goes into each article: the facts that matter, the angle and, of course, the My Take. AI writes most of the text, and I review and edit every article before it goes live. English is not my first language, so this works better for the reader than my own drafts would.

The rules are the same as for any writer. Facts come from the company's announcement or a trusted outlet, with links. Numbers nobody has confirmed stay out. The opinions are mine.

The hardest part is length. I try to keep each article short, but not so short that it stops being useful. It is always a balance, and I don't always get it right.

</div>

<div id="about-me" markdown="1">

I'm Itay Braun and I live in Israel. I started my career as a solution architect at Microsoft UK, then co-founded and became CTO of an Israeli professional services company in the databases world.

- **SkyGiraffe:** co-founder and CTO. It built a platform for mobile enterprise apps, and [ServiceNow acquired it in 2017](https://www.servicenow.com/company/media/press-room/servicenow-acquires-skygiraffe.html).
- **Metis:** co-founder and CTO. It built AI-powered database observability, and [Dynatrace acquired it in 2025](https://devops.com/dynatrace-acquires-metis-revolutionizing-database-observability-with-ai/).
- **Today:** principal product manager at Dynatrace, building our database observability app.

I've been on both sides of an acquisition, and I believe you learn the most from your mistakes.

Find me on [LinkedIn](https://www.linkedin.com/in/itay-braun/) and [X](https://x.com/itaybraun).

</div>

<script>
(function(){
  var tabs=document.querySelectorAll('#about-tabs .tab');
  var panels={site:document.getElementById('about-site'),me:document.getElementById('about-me')};
  function show(t){
    for(var i=0;i<tabs.length;i++){tabs[i].classList.toggle('on',tabs[i].getAttribute('data-t')===t);}
    panels.site.hidden=(t!=='site');
    panels.me.hidden=(t!=='me');
    if(history.replaceState){history.replaceState(null,'',t==='me'?'#me':location.pathname+location.search);}
  }
  for(var i=0;i<tabs.length;i++){tabs[i].addEventListener('click',function(){show(this.getAttribute('data-t'));});}
  show(location.hash==='#me'?'me':'site');
})();
</script>
