---
layout: page
title: Sysco Supplier Suite <br> <em>Enterprise Product &amp; Costing Platform</em>
img: assets/img/portfolio/supplier-suite/login-screen.png
permalink: /supplier-suite/
importance: 2
category: Work Experience - AI Engineer
description: "Senior Software Engineer, Sysco Labs <br> Microservices platform for product and costing data across Sysco's Canada operations"
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Senior Software Engineer · Sysco Labs"
    title="Sysco Supplier Suite"
    subtitle="An enterprise web application that manages product and costing details across Sysco's Canada operations, serving both vendors and internal Sysco colleagues. A production, business-critical system where availability, security, and correctness are the top priorities."
    meta="!Senior Software Engineer,Sysco Labs,Production &amp; Business-Critical"
    tech="Microservices,BFF (Backend-for-Frontend),REST APIs,Kafka Streams,AWS Lambda"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">Sysco Supplier Suite</span> is the system vendors and Sysco colleagues use to manage product and costing information for Sysco's Canada business: the kind of data that directly drives what gets ordered, stocked, and billed. Because pricing and product data feed downstream decisions across the business, correctness isn't a nice-to-have here: an incorrect cost or a missed update has real operational and financial consequences, which is why availability, security, and data correctness are treated as the platform's top engineering priorities rather than one of several competing concerns.
  </p>
  <p>
    <a href="https://suppliersuite.sysco.com/login" target="_blank">suppliersuite.sysco.com →</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Access"
      title="Vendor or Sysco Colleague"
      lead="The platform is scoped to two distinct user types from the login screen onward, each routed to a different experience."
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/supplier-suite/login-screen.png"
        thumb="/assets/img/portfolio/supplier-suite/login-screen.png"
        loading="eager"
        category="access"
    %}
    <figcaption class="apple-shot-caption">Live production login: vendors and internal Sysco colleagues sign in through separate paths into the same platform</figcaption>
  </figure>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Architecture"
      title="Six applications, one microservice platform"
      lead="A BFF-fronted microservices architecture, integrated with outsourced/third-party platforms through Kafka streams and Lambda functions."
  %}

  <figure class="apple-shot">
    <svg viewBox="0 0 980 620" role="img" aria-label="Diagram: vendors and Sysco colleagues access the platform through a backend-for-frontend layer, which routes to six major microservice applications behind a shared API layer; those services communicate with external outsourced platforms through Kafka streams and AWS Lambda functions." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="suite-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>

      <!-- Users -->
      <rect x="330" y="20" width="150" height="55" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="405" y="53" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Vendor</text>

      <rect x="500" y="20" width="150" height="55" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="575" y="53" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Sysco Colleague</text>

      <line x1="405" y1="75" x2="470" y2="118" stroke="currentColor" stroke-width="1.5" marker-end="url(#suite-arrow)"></line>
      <line x1="575" y1="75" x2="510" y2="118" stroke="currentColor" stroke-width="1.5" marker-end="url(#suite-arrow)"></line>

      <!-- BFF -->
      <rect x="340" y="120" width="300" height="60" rx="10" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.75"></rect>
      <text x="490" y="147" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">BFF</text>
      <text x="490" y="163" text-anchor="middle" font-size="10.5" fill="var(--apple-text-sub, currentColor)">Backend-for-Frontend</text>

      <line x1="490" y1="180" x2="490" y2="218" stroke="currentColor" stroke-width="1.5" marker-end="url(#suite-arrow)"></line>
      <text x="510" y="204" font-size="10.5" fill="currentColor">API layer</text>

      <!-- API layer + 6 services boundary -->
      <rect x="60" y="220" width="860" height="220" rx="16" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"></rect>
      <text x="80" y="242" font-size="11" font-style="italic" fill="var(--apple-text-sub, currentColor)">6 microservice applications, behind a shared API layer</text>

      <!-- 6 service boxes -->
      <rect x="90" y="260" width="130" height="90" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="155" y="310" text-anchor="middle" font-size="11" fill="currentColor">Service 1</text>
      <rect x="235" y="260" width="130" height="90" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="300" y="310" text-anchor="middle" font-size="11" fill="currentColor">Service 2</text>
      <rect x="380" y="260" width="130" height="90" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="445" y="310" text-anchor="middle" font-size="11" fill="currentColor">Service 3</text>
      <rect x="525" y="260" width="130" height="90" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="590" y="310" text-anchor="middle" font-size="11" fill="currentColor">Service 4</text>
      <rect x="670" y="260" width="130" height="90" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="735" y="310" text-anchor="middle" font-size="11" fill="currentColor">Service 5</text>
      <rect x="90" y="370" width="130" height="60" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="155" y="405" text-anchor="middle" font-size="11" fill="currentColor">Service 6</text>

      <!-- Kafka + Lambda integration -->
      <line x1="490" y1="440" x2="490" y2="478" stroke="currentColor" stroke-width="1.5" marker-end="url(#suite-arrow)"></line>

      <rect x="300" y="480" width="190" height="60" rx="10" fill="rgba(220,107,107,0.10)" stroke="#dc6b6b" stroke-width="1.5"></rect>
      <text x="395" y="507" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Kafka Streams</text>
      <text x="395" y="523" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">event streaming</text>

      <rect x="510" y="480" width="190" height="60" rx="10" fill="rgba(220,107,107,0.10)" stroke="#dc6b6b" stroke-width="1.5"></rect>
      <text x="605" y="507" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">AWS Lambda</text>
      <text x="605" y="523" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">async processing</text>

      <line x1="395" y1="540" x2="395" y2="568" stroke="currentColor" stroke-width="1.5" marker-end="url(#suite-arrow)"></line>
      <line x1="605" y1="540" x2="605" y2="568" stroke="currentColor" stroke-width="1.5" marker-end="url(#suite-arrow)"></line>

      <rect x="270" y="570" width="440" height="50" rx="10" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.5"></rect>
      <text x="490" y="600" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">External / Outsourced Platforms</text>
    </svg>
    <figcaption class="apple-shot-caption">Vendors and Sysco colleagues reach six microservice applications through a shared BFF and API layer; downstream integrations to outsourced platforms run through Kafka streams and Lambda functions</figcaption>
  </figure>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Engineering Priorities"
      title="Availability, security, correctness: in that order of non-negotiability"
      lead="A production platform handling live product and costing data doesn't get to treat any of these three as optional."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">🟢</span>
      <h3>Availability</h3>
      <p>Vendors and internal teams depend on the platform being reachable to manage costing and product data on their own schedule; downtime blocks real business operations, not just an internal tool.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🔒</span>
      <h3>Security</h3>
      <p>The platform sits at a sensitive boundary, external vendor access into systems that touch Sysco's internal product and pricing data, which makes access control and data protection a first-class concern, not an afterthought.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">✔️</span>
      <h3>Correctness</h3>
      <p>Costing and product data errors propagate downstream into ordering, stocking, and billing decisions across Sysco's Canada operations, so correctness is treated with the same seriousness as uptime.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Microservices Architecture</span>
    <span class="apple-tag">BFF (Backend-for-Frontend)</span>
    <span class="apple-tag">REST APIs</span>
    <span class="apple-tag">Kafka Streams</span>
    <span class="apple-tag">AWS Lambda</span>
  </div>
</section>
