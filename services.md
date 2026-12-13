---
layout: page
title: Our Services
subtitle: Personalized guidance for education, career, immigration and international relocation decisions.
description: Explore Advisory Way Europa education, career, immigration, application and relocation advisory services.
---

<section class="section">
  <div class="container">
    <div class="section-heading">
      <p class="eyebrow">What we can help with</p>
      <h2>Connected support across nine areas</h2>
    </div>
    <div class="service-grid">
      {% for service in site.data.services %}
        {% assign service_doc = site.services | where: 'slug', service.slug | first %}
        {% include service-card.html title=service.title description=service.description icon=service.icon url=service_doc.url %}
      {% endfor %}
    </div>

    <div class="differentiators">
      <div class="section-heading">
        <p class="eyebrow">Why clients choose us</p>
        <h2>What Makes Us Different?</h2>
      </div>
      <div class="differentiator-grid">
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Independent advice, not institution-driven recommendations</span></div>
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Realistic assessment of study and immigration plans</span></div>
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Transparent discussion of costs, risks, and alternatives</span></div>
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Advisors who actually live in Europe</span></div>
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Value-based progressive service pricing</span></div>
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Country-specific insights on education, employment, housing, and integration</span></div>
        <div class="differentiator-item"><i class="bi bi-check-circle-fill"></i><span>Honest feedback, even when a client's plan may not be the best option</span></div>
      </div>
    </div>
  </div>
</section>
