---
layout: garden-entry
title: "Protein stability prediction"
description: "Predicting the effects of amino acid mutations on protein folding stability."
category: projects
growth: seed
planted: 2026-12-06
last_tended: 2026-12-06
math: true
---

Predicting the effects of amino acid mutations on protein folding stability using statistical learning, machine learning, and protein language models.

*Project in progress.*

<p class="project-links">
    <a class="arrow-link" href="https://github.com/meltem-su/protein-stability-ml">github ↗</a>
    <span class="project-status">(currently private)</span>
</p>

<hr class="project-updates-divider">

<h2 class="project-updates-heading">Updates</h2>

{% assign updates = site.project_updates | where: "project", "protein-stability" | sort: "planted" | reverse %}

<div class="project-updates">
    {% for update in updates %}
    <div class="project-update-row">
        <a href="{{ update.url | relative_url }}">
            {{ update.title | escape }}
        </a>
        <time class="entry-date">
            {{ update.planted | date: "%b %d, %Y" }}
        </time>
    </div>
    {% endfor %}
</div>