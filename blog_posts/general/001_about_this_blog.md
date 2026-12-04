---
title: "About"
show_title: true
---
<p class="disclaimer" style="color:#ff5a5a;font-weight:700;border-left:3px solid #ff5a5a;background:rgba(255,90,90,.1);padding:10px 14px;border-radius:0 8px 8px 0"><strong style="color:#ff5a5a">These are my personal opinions. They do not represent Dynatrace in any way.</strong></p>

<div class="tabs" id="about-tabs">
  <span class="tab on" data-t="site">About this site</span>
  <span class="tab" data-t="me">About me</span>
</div>

<div id="about-site" markdown="1">

Data/Landscape is a site about the data and AI market: who is buying whom, who is raising money, who is shutting down, and what it means. I read the announcements, check the facts, and add my own view.

## Why This Site Matters

Most discussions about data focus on the tactical: which tools to use, how to optimize pipelines, or the latest machine learning frameworks. While these topics have their place, they miss the bigger picture. The real challenge isn't technical, it's strategic. How do you build data systems that survive organizational changes, market shifts, and the relentless pace of technological evolution?

This site aims to bridge that gap with a high-level, strategic view of the data landscape from someone who has been both a builder and a product leader inside a large company.

## What You'll Find Here

Funding rounds and acquisitions come first. Each article starts with the facts from the announcement, with links to the original sources, and leaves out numbers nobody has confirmed. Vendor claims are labeled as claims. Then I try to understand why it happened: what problem the company solves, what the buyer or the investors are betting on, and what it says about where the market is going.

The second subject is Random Thoughts, my own views on the data market as a whole, bigger than any single event.

## On Timing and Perspective

I usually write about an announcement a few days after it happens, enough time to read the primary sources and separate signal from noise. When something develops later, I add a dated entry under Updates at the bottom of the article instead of rewriting it. In a world of instant hot takes, I'd rather be accurate than first.

</div>

<div id="about-me" markdown="1">

I'm Itay Braun and I live in Israel. I started my career as a solution architect at Microsoft UK, then co-founded and became CTO of an Israeli professional services company in the databases world.

- **SkyGiraffe:** co-founder and CTO. It built a platform for mobile enterprise apps, and [ServiceNow acquired it in 2017](https://www.servicenow.com/company/media/press-room/servicenow-acquires-skygiraffe.html).
- **Metis:** co-founder and CTO. It built AI-powered database observability, and [Dynatrace acquired it in 2025](https://devops.com/dynatrace-acquires-metis-revolutionizing-database-observability-with-ai/).
- **Today:** principal product manager at Dynatrace, building our database observability app.

I've been on both sides of an acquisition, and I believe you learn the most from your mistakes. Find me on [LinkedIn](https://www.linkedin.com/in/itay-braun/) and [X](https://x.com/itaybraun).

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
