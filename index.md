---
layout: default
title: home
permalink: /
---

<section class="hero">

    <div class="hero-text">

        <p class="eyebrow">[LOCATION]</p>

        <h1>meltem su.</h1>

        <p class="hero-tagline">[Personal tagline]</p>

        <p>[Short personal introduction]</p>

    </div>

    <div class="hero-art">
        <div class="illustration-placeholder">
            [Scientific illustration or portrait]
        </div>
    </div>

</section>

<section class="section">

    <p class="eyebrow">01 / CURRENTLY EXPLORING</p>

    <div class="exploring-list">
        <p>↳ [Interest 1]</p>
        <p>↳ [Interest 2]</p>
        <p>↳ [Interest 3]</p>
    </div>


<section class="section">

    <p class="eyebrow">02 / RECENTLY WATERED</p>

    {% assign recent_entries = site.garden
        | sort: "last_tended"
        | reverse %}

    {% for entry in recent_entries limit:3 %}

        <div class="entry-row">

            <div class="entry-info">

                {% include growth-icon.html stage=entry.growth %}

                <div>

                    <a class="recent-entry-title"
                       href="{{ entry.url | relative_url }}">
                        {{ entry.title | escape }}
                    </a>

                    <span class="growth-label">
                        {{ entry.growth }} · {{ entry.category }}
                    </span>

                </div>

            </div>

            <time class="entry-date">
                {{ entry.last_tended | date: "%b %d, %Y" }}
            </time>

        </div>

    {% else %}

        <p class="empty-state">
            No garden entries yet.
        </p>

    {% endfor %}

    <a class="section-link"
       href="{{ '/garden/' | relative_url }}">
        explore the garden ↗
    </a>

</section>