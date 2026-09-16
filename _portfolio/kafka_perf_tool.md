---
layout: page
title: Kafka Consumer Performance Tester <br> <em>Internal QA Tooling</em>
img: assets/img/portfolio/kafka-perf/kafka-perf-card.png
permalink: /kafka-consumer-performance-tester/
importance: 3
category: Work Experience - AI Engineer
description: "Senior Software Engineer, Sysco Labs <br> Custom Kafka consumer performance testing tool, now used by QA"
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Senior Software Engineer · Sysco Labs"
    title="Kafka Consumer Performance Tester"
    subtitle="A custom-built tool for measuring consumer-side Kafka performance, built out of the Kafka streaming work behind Sysco Supplier Suite's integrations. Now actively used by the QA team as part of their regular testing process."
    meta="!Senior Software Engineer,Sysco Labs,Adopted by QA"
    tech="Kafka,Consumer Groups,Performance Testing,Grafana"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">Kafka Consumer Performance Tester</span> targets the consumer side of Sysco's Kafka streaming integrations (where a service reads events off a topic) rather than the producer side. Instead of QA having to reason about consumer performance indirectly through end-to-end symptoms, the tool measures it directly and emits the results in a format Grafana can visualize, so performance is something QA can watch on a dashboard rather than dig for. It has since been adopted into the QA team's own testing workflow rather than staying a one-off internal script.
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="What It Measures"
      title="Consumer-side performance, directly"
      lead="The core metrics any Kafka consumer's health comes down to: how fast it keeps up, and how far behind it falls under load."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">⚡</span>
      <h3>Throughput</h3>
      <p>How many messages the consumer processes per second, so a regression in processing speed shows up as a number rather than a vague complaint.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">📉</span>
      <h3>Consumer Lag</h3>
      <p>The gap between the latest message produced and the latest message the consumer has processed, the standard signal for whether a consumer is falling behind under real load.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">⏱️</span>
      <h3>Processing Latency</h3>
      <p>How long it takes the consumer to handle a message once received, isolating the consumer's own performance from upstream broker or network effects.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="How It Fits"
      title="From a one-off script to a QA-owned tool"
  %}

  <figure class="apple-shot">
    <svg viewBox="0 0 900 380" role="img" aria-label="Diagram: a Kafka topic feeds the consumer under test, the performance testing tool monitors that consumer's throughput, lag, and latency as it processes messages, and emits metrics in a Grafana-compatible format; Grafana renders those metrics as a dashboard, which the QA team uses as part of their regular testing process." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="kperf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>

      <!-- Kafka topic -->
      <rect x="40" y="170" width="160" height="80" rx="10" fill="rgba(220,107,107,0.10)" stroke="#dc6b6b" stroke-width="1.5"></rect>
      <text x="120" y="205" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Kafka Topic</text>
      <text x="120" y="222" text-anchor="middle" font-size="10.5" fill="var(--apple-text-sub, currentColor)">event stream</text>

      <line x1="200" y1="210" x2="298" y2="210" stroke="currentColor" stroke-width="1.5" marker-end="url(#kperf-arrow)"></line>
      <text x="250" y="198" text-anchor="middle" font-size="10" fill="currentColor">messages</text>

      <!-- Consumer under test -->
      <rect x="300" y="170" width="180" height="80" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="390" y="205" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Consumer</text>
      <text x="390" y="222" text-anchor="middle" font-size="10.5" fill="var(--apple-text-sub, currentColor)">under test</text>

      <!-- Perf tool monitors consumer -->
      <line x1="390" y1="170" x2="390" y2="118" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#kperf-arrow)"></line>
      <text x="410" y="145" font-size="10" fill="currentColor">monitors</text>

      <rect x="270" y="40" width="250" height="80" rx="10" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.75"></rect>
      <text x="395" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Kafka Consumer</text>
      <text x="395" y="87" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Performance Tester</text>
      <text x="395" y="104" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">throughput · lag · latency</text>

      <!-- to metrics output -->
      <line x1="520" y1="80" x2="618" y2="80" stroke="currentColor" stroke-width="1.5" marker-end="url(#kperf-arrow)"></line>

      <rect x="620" y="40" width="220" height="70" rx="10" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="730" y="66" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Metrics Output</text>
      <text x="730" y="83" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">Grafana-compatible format</text>

      <line x1="730" y1="110" x2="730" y2="148" stroke="currentColor" stroke-width="1.5" marker-end="url(#kperf-arrow)"></line>

      <!-- Grafana dashboard -->
      <rect x="620" y="150" width="220" height="70" rx="10" fill="rgba(220,150,60,0.12)" stroke="#e08b1d" stroke-width="1.5"></rect>
      <text x="730" y="176" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Grafana Dashboard</text>
      <text x="730" y="193" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">visualizes the metrics</text>

      <line x1="730" y1="220" x2="730" y2="258" stroke="currentColor" stroke-width="1.5" marker-end="url(#kperf-arrow)"></line>

      <!-- QA team -->
      <rect x="630" y="260" width="200" height="70" rx="10" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.5"></rect>
      <text x="730" y="290" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">QA Team</text>
      <text x="730" y="307" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">regular testing workflow</text>
    </svg>
    <figcaption class="apple-shot-caption">The tool sits alongside the consumer under test, measuring its performance directly rather than inferring it from downstream symptoms; its output feeds a Grafana dashboard that QA now uses as part of their regular testing process</figcaption>
  </figure>

  <div class="apple-overview">
    <p>
      What started as a tool built to answer a specific consumer-performance question during Sysco Supplier Suite's Kafka integration work has since been carried forward by the QA team as a standing part of how they test consumer-side changes, the kind of internal tooling that outlives the original task it was built for.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Kafka</span>
    <span class="apple-tag">Consumer Groups</span>
    <span class="apple-tag">Performance Testing</span>
    <span class="apple-tag">Grafana</span>
  </div>
</section>
