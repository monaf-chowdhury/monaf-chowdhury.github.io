---
layout: page
permalink: /publications/
title: publications
description:
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

<!-- {% include bib_search.liquid %} -->

<div class="publications">

<nav class="pub-jump" aria-label="Jump to a section">
  <a href="#under-review">Under review</a>
  <a href="#y2027">2027</a>
  <a href="#y2026">2026</a>
  <span class="is-empty" title="No papers from 2025 yet">2025</span>
  <a href="#y2024">2024 and below</a>
</nav>

<!-- Papers with status={review} in papers.bib are listed here instead of under their year. -->
<h2 class="bibliography" id="under-review">Under review</h2>
{% bibliography --group_by none --query @*[status=review] %}

<h2 class="bibliography" id="y2027">2027</h2>
{% bibliography --group_by none --query @*[year=2027,status!=review] %}

<h2 class="bibliography" id="y2026">2026</h2>
{% bibliography --group_by none --query @*[year=2026,status!=review] %}

<!-- 2025 has no papers yet. When one is added, give it a heading like 2026's above and turn the 2025 chip into a link. -->
<div class="pub-anchor" id="y2024"></div>
{% bibliography --query @*[year<=2025,status!=review] %}

</div>
