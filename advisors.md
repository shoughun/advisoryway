---
layout: page
title: Our Advisors
subtitle: Meet the professionals who bring local insight to an international network.
description: Browse Advisory Way Europa advisors by country and area of expertise.
---

<section class="section"><div class="container"><div class="filter-bar" aria-label="Filter advisors by country"><button class="filter-button active" data-filter="All">All</button>{% for country in site.data.countries %}<button class="filter-button" data-filter="{{ country.name }}">{{ country.name }}</button>{% endfor %}</div><div class="advisor-grid">{% for advisor in site.advisors %}<div data-country="{{ advisor.country }}">{% include advisor-card.html name=advisor.name country=advisor.country title=advisor.title bio=advisor.bio image=advisor.image url=advisor.url %}</div>{% endfor %}</div></div></section>
