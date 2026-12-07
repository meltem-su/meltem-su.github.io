---
layout: default
title: garden
permalink: /garden/
---

<h1>the garden.</h1>

<p class="garden-introduction">
    My growing collection of ideas, personal projects, and learning notes.
</p>

<div class="growth-legend">

    <div class="legend-item">
        {% include growth-icon.html stage="seed" %}
        <span class="legend-title">seed</span>
        <span class="legend-description">An emerging idea</span>
    </div>

    <div class="legend-item">
        {% include growth-icon.html stage="budding" %}
        <span class="legend-title">budding</span>
        <span class="legend-description">A developing exploration</span>
    </div>

    <div class="legend-item">
        {% include growth-icon.html stage="tree" %}
        <span class="legend-title">tree</span>
        <span class="legend-description">A developed understanding</span>
    </div>

</div>

<section class="section" id="entries">

    <p class="eyebrow">GARDEN ENTRIES</p>

    <div class="garden-filters"
         role="group"
         aria-label="Filter garden entries">

        <button type="button"
                class="garden-filter active"
                data-filter="all"
                aria-pressed="true">
            all
        </button>

        <button type="button"
                class="garden-filter"
                data-filter="projects"
                aria-pressed="false">
            projects
        </button>

        <button type="button"
                class="garden-filter"
                data-filter="papers"
                aria-pressed="false">
            papers
        </button>

        <button type="button"
                class="garden-filter"
                data-filter="learning"
                aria-pressed="false">
            learning
        </button>

    </div>

    <div id="garden-entries">

        {% assign entries = site.garden | sort: "last_tended" | reverse %}

        {% for entry in entries %}
            {% include garden-entry-row.html entry=entry %}
        {% endfor %}

    </div>

    <p id="garden-empty"
       class="empty-state"
       {% if entries.size > 0 %}hidden{% endif %}>
        Nothing planted here yet.
    </p>

</section>

<script src="{{ '/assets/js/garden.js' | relative_url }}?v={{ site.time | date: '%s' }}" defer></script>