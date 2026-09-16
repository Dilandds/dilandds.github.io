---
layout: page
title: Contact Tracing App <br> <em>ML-Driven Exposure &amp; Outbreak Prediction</em>
img: assets/img/portfolio/contacttracing/bluetooth-overview.png
permalink: /contact-tracing-app/
importance: 1
category: Projects - Machine Learning
description: "Mobile + web contact tracing platform using Bluetooth/GPS signals and ML to flag exposure risk and forecast disease spread."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Machine Learning · Team Project, University of Peradeniya"
    title="Contact Tracing App"
    subtitle="A mobile and web platform that traces close contacts of infected individuals using Bluetooth and GPS, then applies machine learning to identify high-risk zones and forecast the spread of both communicable disease (COVID-19) and a non-communicable one (Chronic Kidney Disease of unknown aetiology, CKDu)."
    meta="!Team Project,University of Peradeniya,Bluetooth + GPS + ML"
    tech="React Native,React,Node.js + Express,FastAPI,TensorFlow,MongoDB,AWS"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">Contact Tracing App</span> was built for a real gap the COVID-19 pandemic exposed: manual contact tracing doesn't scale, and there was no way for someone to know they'd crossed paths with an infected person or visited a place one had recently been. The same mobile-plus-ML approach was extended to CKDu, a non-communicable kidney disease with high prevalence in parts of Sri Lanka, where the missing piece isn't proximity tracing but spotting geographic and temporal hotspots in case data health officials already collect.
  </p>
  <p>
    Built with <a href="https://github.com/RishardAhamed" target="_blank">M.I. Rishard</a> and <a href="https://github.com/fshalha" target="_blank">A.M.F. Shalha</a>.
    <a href="https://cepdnaclk.github.io/e17-6sp-ContactTracingApp/" target="_blank">Project site</a> · <a href="https://github.com/Dilandds/e17-co328-ContactTracingApp" target="_blank">Repository</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Approach"
      title="Two diseases, two sensing strategies, one pipeline"
      lead="Communicable and non-communicable disease need different signals, but both resolve to the same gather-process-predict-serve flow."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">📶</span>
      <h3>Bluetooth Proximity Tracing</h3>
      <p>The mobile app anonymously exchanges Bluetooth identifiers with nearby devices running the app. If a user later reports a positive status, everyone whose anonymised ID appears in their close-contact history is cross-checked and alerted, without either party ever seeing who the other was.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">📍</span>
      <h3>GPS Location History</h3>
      <p>Location is sampled every 15 seconds in the foreground, building a movement history for infected users that's used both to warn others who passed through the same places and to feed the location-based hotspot model.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🏥</span>
      <h3>Health-Official-Sourced Data</h3>
      <p>For CKDu, there's no phone-to-phone signal to trace: the data comes from health officials uploading infection, recovery, and death counts per location. The same trend-forecasting approach applies, just against administrative rather than sensor data.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🔮</span>
      <h3>Binary Classification &amp; Forecasting</h3>
      <p>Infection risk is framed as binary classification (at-risk: yes/no), with Logistic Regression, k-Nearest Neighbours, Random Forest, SVM, and Naive Bayes evaluated against accuracy and a confusion matrix under 10-fold cross-validation, alongside trend forecasting from historical infection/recovery/death counts.</p>
    </article>
  </div>

  <div class="apple-overview">
    <p><strong>Data collected</strong></p>
    <ul>
      <li><strong>Bluetooth proximity IDs:</strong> the mobile app anonymously exchanges Bluetooth identifiers with nearby devices running the app, building a close-contact history per user.</li>
      <li><strong>GPS location:</strong> sampled every 15 seconds while the app is in the foreground, building a movement history for infected users.</li>
      <li><strong>Health-official case data:</strong> for CKDu (the non-communicable kidney disease), there's no phone signal to trace; instead health officials upload infection, recovery, and death counts per location.</li>
    </ul>
    <p><strong>What it's used to train</strong></p>
    <ul>
      <li><strong>Binary risk classification</strong> ("at-risk: yes/no"): trained on the Bluetooth/GPS exposure data using five algorithms (Logistic Regression, k-Nearest Neighbours, Random Forest, SVM, Naive Bayes), evaluated by accuracy and a confusion matrix under 10-fold cross-validation.</li>
      <li><strong>Trend forecasting:</strong> trained on historical infection/recovery/death counts (both COVID-19 and CKDu) to forecast disease spread over time, using the same administrative case data for CKDu and app-derived exposure data for COVID-19.</li>
    </ul>
  </div>

  <div class="apple-table-wrap">
    <table class="apple-table">
      <thead>
        <tr>
          <th></th>
          <th>Communicable: COVID-19</th>
          <th>Non-Communicable: CKDu</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Data collected</td>
          <td>Bluetooth proximity IDs, GPS location history</td>
          <td>Health-official case data (infection/recovery/death counts per location)</td>
        </tr>
        <tr>
          <td>Signal source</td>
          <td>App sensors (Bluetooth + GPS)</td>
          <td>Administrative records; no on-device sensor signal exists</td>
        </tr>
        <tr>
          <td>Model trained</td>
          <td>Binary risk classifier (at-risk: yes/no) + trend forecasting</td>
          <td>Trend forecasting only; there's no proximity/location signal to classify against</td>
        </tr>
        <tr>
          <td>Output</td>
          <td>Exposure warning to at-risk users, plus hotspot forecasts</td>
          <td>Hotspot/trend forecasts from case counts</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="ML Workflow"
      title="Gathering to deployment"
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/contacttracing/ml-workflow.png"
        thumb="/assets/img/portfolio/contacttracing/ml-workflow.png"
        loading="eager"
        category="ml workflow"
    %}
    <figcaption class="apple-shot-caption">Data gathering → processing → model development → evaluation/validation → deployment</figcaption>
  </figure>

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/ml-1.png"
          thumb="/assets/img/portfolio/contacttracing/ml-1.png"
          loading="lazy"
          category="ml workflow"
      %}
      <figcaption class="apple-shot-caption">Data gathering: GPS coordinates and Bluetooth UUIDs from the app, case data from health officials</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/ml-2.png"
          thumb="/assets/img/portfolio/contacttracing/ml-2.png"
          loading="lazy"
          category="ml workflow"
      %}
      <figcaption class="apple-shot-caption">Processed datasets: CKDu case counts, GPS traces, COVID-19 case counts, and anonymised Bluetooth proximity records</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/ml-3.png"
          thumb="/assets/img/portfolio/contacttracing/ml-3.png"
          loading="lazy"
          category="ml workflow"
      %}
      <figcaption class="apple-shot-caption">Model development: binary classifiers evaluated separately for communicable and non-communicable disease</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/ml-4.png"
          thumb="/assets/img/portfolio/contacttracing/ml-4.png"
          loading="lazy"
          category="ml workflow"
      %}
      <figcaption class="apple-shot-caption">Evaluation via accuracy and confusion matrix under 10-fold cross-validation, then served through both apps</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="System Architecture"
      title="Mobile and web on a shared ML-backed API"
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/solution-architecture.png"
          thumb="/assets/img/portfolio/contacttracing/solution-architecture.png"
          loading="eager"
          category="architecture"
      %}
      <figcaption class="apple-shot-caption">React Native mobile app and React web app talk to a Node/Express server and a FastAPI service fronting the TensorFlow model, backed by MongoDB on AWS</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/dataflow.png"
          thumb="/assets/img/portfolio/contacttracing/dataflow.png"
          loading="lazy"
          category="architecture"
      %}
      <figcaption class="apple-shot-caption">Two users exchange Bluetooth keys on the mobile app; both apps feed a shared database that drives the ML model, forecasts, and analytics dashboards</figcaption>
    </figure>
  </div>

  <div class="apple-overview">
    <p>
      The mobile app (React Native) handles Bluetooth key exchange and GPS sampling and talks to a Node.js/Express server; the web app (React) gives health authorities and the public access through a FastAPI service that fronts the TensorFlow model. Both paths converge on a shared MongoDB store, so predictions and outbreak analytics are computed once and served identically to both clients, deployed on AWS.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Gallery"
      title="Use cases"
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/gps-overview.png"
          thumb="/assets/img/portfolio/contacttracing/gps-overview.png"
          loading="eager"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">GPS-based location history tracing for infected users</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/ckdu-overview.png"
          thumb="/assets/img/portfolio/contacttracing/ckdu-overview.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">CKDu data flow: health officials upload case data for hotspot analysis</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/uc-app.png"
          thumb="/assets/img/portfolio/contacttracing/uc-app.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Mobile app use-case diagram</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/contacttracing/uc-web.png"
          thumb="/assets/img/portfolio/contacttracing/uc-web.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Web app use-case diagram</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section" id="demo">
  {% include apple/section_head.liquid
      eyebrow="Demo"
      title="See it in action"
  %}

  <div class="apple-video-grid cols-2">
    <div>
      <div class="apple-video-frame">
        {% include video.liquid
            path="assets/video/contacttracing/mobile-app-demo.mp4"
            class="apple-video"
            controls=true
            muted=true
            loop=false
            title="Contact Tracing mobile app demo"
        %}
      </div>
      <p class="apple-media-credit">Mobile app walkthrough</p>
    </div>
    <div>
      <div class="apple-video-frame">
        {% include video.liquid
            path="assets/video/contacttracing/bluetooth-gps-demo.mp4"
            class="apple-video"
            controls=true
            muted=true
            loop=false
            title="Contact Tracing Bluetooth and GPS tracking demo"
        %}
      </div>
      <p class="apple-media-credit">Bluetooth proximity &amp; GPS tracking</p>
    </div>
  </div>

  <div class="apple-video-frame" style="margin-top: 1.5rem;">
    {% include video.liquid
        path="assets/video/contacttracing/web-app-demo.mp4"
        class="apple-video"
        controls=true
        muted=true
        loop=false
        title="Contact Tracing web app demo"
    %}
  </div>
  <p class="apple-media-credit">Web app for health authorities and the public</p>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">React Native</span>
    <span class="apple-tag">React</span>
    <span class="apple-tag">Node.js + Express</span>
    <span class="apple-tag">FastAPI</span>
    <span class="apple-tag">TensorFlow</span>
    <span class="apple-tag">MongoDB</span>
    <span class="apple-tag">AWS</span>
    <span class="apple-tag">Bluetooth Proximity Sensing</span>
    <span class="apple-tag">GPS Geolocation</span>
    <span class="apple-tag">Binary Classification (LR, kNN, RF, SVM, Naive Bayes)</span>
  </div>
</section>
