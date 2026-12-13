---
layout: page
title: Contact Us
subtitle: Tell us what opportunity or challenge you would like to discuss.
description: Contact Advisory Way Europa in Barcelona or Legazpi City to discuss international advisory support.
---

<section class="section">
  <div class="container contact-grid">
    <aside class="contact-details">
      <p class="eyebrow light">Our offices</p>
      <h2>Let’s connect</h2>
      <div class="contact-item">
        <i class="bi bi-envelope"></i>
        <a href="mailto:{{ site.contact.email }}">{{ site.contact.email }}</a>
      </div>
      <div class="contact-item">
        <i class="bi bi-telephone"></i>
        <span>{{ site.contact.phone }}</span>
      </div>
      <div class="contact-item whatsapp-contact">
        <i class="bi bi-whatsapp"></i>
        <a href="https://wa.me/34613592932" target="_blank" rel="noopener noreferrer">
          <span>+34 613 59 29 32</span>
        </a>
      </div>
      {% for location in site.contact.locations %}
      <div class="contact-item office-location">
        <span class="country-flag">{{ location.flag }}</span>
        <span><strong>{{ location.country }}</strong><br>{{ location.address }}</span>
      </div>
      {% endfor %}
    </aside>
    <div>{% include contact-form.html %}</div>
  </div>
</section>
