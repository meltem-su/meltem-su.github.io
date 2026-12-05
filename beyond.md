---
layout: default
title: beyond
permalink: /beyond/
---

<h1>beyond.</h1>

<p class="garden-introduction">
    [Page introduction]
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

            <h3>herbarium</h3>

            <p class="collection-subtitle">
                Collected knowledge
            </p>

            <p class="collection-description">
                Papers, books, tools, and ideas I keep returning to.
            </p>

        </button>

        <button type="button"
                class="collection collection-tab"
                data-collection="pressed-moments"
                aria-controls="pressed-moments"
                aria-pressed="false">

            {% include collection-icon.html type="pressed-moments" %}

            <h3>pressed moments</h3>

            <p class="collection-subtitle">
                Things worth preserving
            </p>

            <p class="collection-description">
                Small memories, images, and moments I want to keep.
            </p>

        </button>

    </div>

</section>

<section class="section collection-panel" id="herbarium">

{% capture herbarium_content %}{% include collections/herbarium.md %}{% endcapture %}
{{ herbarium_content | strip | markdownify }}

</section>

<section class="section collection-panel" id="pressed-moments" hidden>

{% capture moments_content %}{% include collections/pressed-moments.md %}{% endcapture %}
{{ moments_content | strip | markdownify }}

</section>

<script src="{{ '/assets/js/beyond.js' | relative_url }}" defer></script>