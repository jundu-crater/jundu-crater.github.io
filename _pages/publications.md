---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 3
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<style>
  .publications .author > em {
    font-weight: 700;
  }
</style>

<div class="publications">

{% bibliography %}

</div>

<script src="{{ '/assets/js/bold-self-authors.js' | relative_url }}" defer></script>
