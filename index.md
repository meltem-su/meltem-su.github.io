---
layout: default
title: "meltem su | home"
description: "My digital garden exploring biology through experimentation and computation."
permalink: /
---

<section class="hero">

    <div class="hero-text">

        <p class="eyebrow">SAN FRANCISCO, CALIFORNIA</p>

        <h1>meltem su.</h1>

        <p class="hero-tagline">
            Understanding biology through experimentation and computation.
        </p>

        <p>
            Welcome to my digital garden! It's my little corner of the internet
            where I plant ideas, nurture my curiosities, and grow my knowledge
            through personal projects.
        </p>

        <p>
            Always looking to grow my roots and connect with curious minds.
        </p>

    </div>

    <div class="hero-art">
        <img class="profile-photo"
     src="{{ '/assets/images/profile.webp' | relative_url }}?v={{ site.time | date: '%s' }}"
     alt="Meltem Su in a garden"
     loading="eager"
     fetchpriority="high">
    </div>

</section>

<section class="section exploring-section">

    <p class="eyebrow">01 / CURRENTLY EXPLORING</p>

    <div class="exploring-list">

        <p>
            ↳ <a href="{{ '/garden/protein-stability/' | relative_url }}">Protein stability prediction</a>
            <span class="project-status">(project in progress)</span>
        </p>

        <p>↳ Machine learning</p>

        <p>↳ Biological mechanisms</p>

    </div>

</section>

<section class="section recent-section">

    <p class="eyebrow">02 / RECENTLY WATERED</p>

    {% assign recent_entries = site.garden | sort: "last_tended" | reverse %}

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

    <p class="empty-state">Nothing planted yet.</p>

    {% endfor %}

    <a class="section-link" href="{{ '/garden/' | relative_url }}">
        explore the garden ↗
    </a>

</section>