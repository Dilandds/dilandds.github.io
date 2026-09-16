---
layout: page
title: Remote Billiard <br> <em>Vision-Driven Cross-Location Pool</em>
img: assets/img/portfolio/billiard/table.jpg
permalink: /remote-billiard/
importance: 1
category: Projects - Computer Vision
description: "Final-year IoT/CV project that lets two players shoot at their own physical pool tables while seeing each other's shots projected in real time."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Computer Vision · Final Year IoT Project, University of Peradeniya"
    title="Remote Billiard"
    subtitle="A two-table system that lets geographically separated players compete on real physical pool tables. Each table's ball layout is captured, tracked, and projected onto the opponent's table in real time, so a shot taken in one location plays out visibly on the other."
    meta="!Team Project,University of Peradeniya,Embedded + CV"
    tech="OpenCV,ArUco Markers,Raspberry Pi 3,MQTT,HSV Color Tracking,Camera Calibration"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">Remote Billiard</span> is a final-year project built around a simple premise: two players who can't be in the same room should still be able to play on real, physical pool tables against each other, not a simulated one. Each table has a camera and a projector; the camera reads the local table's state through a computer vision pipeline, and that state is projected onto the opponent's table so both players see the same balls in the same positions, wherever they actually are.
  </p>
  <p>
    Built with <a href="https://github.com/RishardAhamed" target="_blank">M.I. Rishard</a> and <a href="https://github.com/fshalha" target="_blank">A.M.F. Shalha</a>, supervised by Dr. Isuru Nawinne and Dr. Mahanama Wickramasinghe.
    <a href="https://cepdnaclk.github.io/e17-3yp-remote-billiard/" target="_blank">Project site</a> · <a href="https://github.com/Dilandds/e17-3yp-remote-billiard" target="_blank">Repository</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Computer Vision Pipeline"
      title="From a raw camera frame to a tracked, aligned table"
      lead="Five stages turn an overhead camera feed into ball positions the other table can reproduce."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">1</span>
      <h3>Height &amp; Camera Calibration</h3>
      <p>An adjustable overhead mount holds the camera at a fixed, known height above the table, with lens distortion corrected via a calibration matrix so measurements taken from the image map consistently onto real table coordinates.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">2</span>
      <h3>ArUco Marker Alignment</h3>
      <p>ArUco tags fixed at the table's corners give the system a stable coordinate reference. Detecting the four markers each frame lets the pipeline locate the table and projection area even if the camera or table shifts slightly between sessions.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">3</span>
      <h3>Board Isolation &amp; Warping</h3>
      <p>Canny edge detection finds the table's outline, <code>findContours</code> extracts the largest contour and its corners, and a perspective warp straightens the playing surface into a flat rectangle. This is repeated twice, once for the raw capture and once after cropping, so downstream tracking always works on an undistorted top-down view.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">4</span>
      <h3>HSV Ball Detection</h3>
      <p>Each ball colour is isolated with OpenCV trackbar-tuned HSV thresholds (hue, saturation, value bounds per ball), giving a per-ball mask that's tracked independently: solids, stripes, and the cue ball each get their own label and centre coordinate.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">5</span>
      <h3>Motion Detection</h3>
      <p>Frame-to-frame comparison flags when balls are actually moving versus settled, so the system knows when a shot has finished and it's safe to capture and transmit the new table state rather than a mid-motion blur.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="System Architecture"
      title="Two tables, one shared game state"
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/billiard/solarchitect.png"
        thumb="/assets/img/portfolio/billiard/solarchitect.png"
        loading="eager"
        category="architecture"
    %}
    <figcaption class="apple-shot-caption">Each table's Raspberry Pi links its camera and projector through a central web server; mobile apps handle matchmaking, toss, fouls, and chat</figcaption>
  </figure>

  <div class="apple-overview">
    <p>
      A Raspberry Pi 3 at each table drives the camera and projector locally and talks to a central web server over the internet; devices publish and subscribe to table-state updates over MQTT so a shot captured at one table reaches the other with minimal delay. A companion mobile app handles everything around the shot itself (signup and matchmaking, a random toss to decide who breaks, pocket-selection calls, foul disputes, and live chat between opponents), while a Bluetooth link and a distance sensor handle shorter-range device coordination at the table.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Gallery"
      title="From concept to detection"
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/solution.png"
          thumb="/assets/img/portfolio/billiard/solution.png"
          loading="eager"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">End-to-end concept: capture, QR/ArUco detection, projection-area isolation, and projecting the tracked ball arrangement onto the opposite table</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/tags.gif"
          thumb="/assets/img/portfolio/billiard/tags.gif"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">ArUco markers detected at each table corner for coordinate alignment</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/1.png"
          thumb="/assets/img/portfolio/billiard/1.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Height-adjustable camera mount paired with marker-based board detection for a consistent, accurately scaled capture</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/3.png"
          thumb="/assets/img/portfolio/billiard/3.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Board isolation pipeline: Canny edge detection, contour-based corner finding, and perspective warp to a flat top-down view</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/2.gif"
          thumb="/assets/img/portfolio/billiard/2.gif"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Tuning per-ball HSV thresholds live with OpenCV trackbars</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/2.png"
          thumb="/assets/img/portfolio/billiard/2.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Detected balls labelled by type and colour, with tracked centre points plotted on a clean output frame</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/values.png"
          thumb="/assets/img/portfolio/billiard/values.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">ArUco marker IDs and corner coordinates read from console output</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/billiard/CIRCUIT.png"
          thumb="/assets/img/portfolio/billiard/CIRCUIT.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Table-side circuit: Raspberry Pi, camera, distance sensor, and status LEDs</figcaption>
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
            path="assets/video/billiard/intro.mp4"
            class="apple-video"
            poster="/assets/img/portfolio/billiard/table.jpg"
            controls=true
            muted=true
            loop=false
            title="Remote Billiard project overview"
        %}
      </div>
      <p class="apple-media-credit">Project overview</p>
    </div>
    <div>
      <div class="apple-video-frame">
        {% include video.liquid
            path="assets/video/billiard/opencv-demo.mp4"
            class="apple-video"
            controls=true
            muted=true
            loop=false
            title="Remote Billiard OpenCV ball detection demo"
        %}
      </div>
      <p class="apple-media-credit">Live ball detection and tracking</p>
    </div>
  </div>

  <div class="apple-video-frame" style="margin-top: 1.5rem;">
    {% include video.liquid
        path="assets/video/billiard/front-testing.mp4"
        class="apple-video"
        controls=true
        muted=true
        loop=false
        title="Remote Billiard front-end testing"
    %}
  </div>
  <p class="apple-media-credit">Mobile app and table integration testing</p>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">OpenCV</span>
    <span class="apple-tag">Python</span>
    <span class="apple-tag">ArUco Markers</span>
    <span class="apple-tag">HSV Colour Tracking</span>
    <span class="apple-tag">Raspberry Pi 3</span>
    <span class="apple-tag">MQTT</span>
    <span class="apple-tag">Bluetooth</span>
    <span class="apple-tag">Mobile App (Client-Server)</span>
    <span class="apple-tag">Camera Calibration</span>
  </div>
</section>
