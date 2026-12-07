---
layout: default
title: beyond
permalink: /beyond/
---

<h1>beyond.</h1>

<p class="garden-introduction">
    A little collection of resources that inspire me,
    ideas I'm curious about, and defining moments.
</p>

<section class="section">

    <p class="eyebrow">LITTLE COLLECTIONS</p>

    <div class="collections-grid">

        <button type="button"
                class="collection collection-tab active"
                data-collection="herbarium"
                aria-controls="herbarium"
                aria-pressed="true">

            {% include collection-icon.html type="herbarium" %}

            <span class="collection-title">herbarium</span>

            <span class="collection-subtitle">
                Collected knowledge
            </span>

            <span class="collection-description">
                Papers, books, tools, and ideas I keep returning to.
            </span>

        </button>

        <button type="button"
                class="collection collection-tab"
                data-collection="pressed-moments"
                aria-controls="pressed-moments"
                aria-pressed="false">

            {% include collection-icon.html type="pressed-moments" %}

            <span class="collection-title">pressed moments</span>

            <span class="collection-subtitle">
                Things worth preserving
            </span>

            <span class="collection-description">
                Small memories, images, and moments I want to keep.
            </span>

        </button>

    </div>

</section>

{% capture herbarium_content %}{% include collections/herbarium.md %}{% endcapture %}
{% assign herbarium_content = herbarium_content | strip %}

{% capture moments_content %}{% include collections/pressed-moments.md %}{% endcapture %}
{% assign moments_content = moments_content | strip %}

<div class="collection-panel" id="herbarium">{% if herbarium_content != "" %}{{ herbarium_content | markdownify }}{% endif %}</div>

<div class="collection-panel" id="pressed-moments" hidden>{% if moments_content != "" %}{{ moments_content | markdownify }}{% endif %}</div>

<script src="{{ '/assets/js/beyond.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>