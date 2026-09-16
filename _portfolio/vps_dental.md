---
layout: page
title: Virtual Patient Simulator <br> <em>Web-Based 3D Dental Clinical Education</em>
description: "Under review, IEEE Access: a self-deployable, browser-based Virtual Patient Simulator for dental clinical education."
img: assets/img/portfolio/vps/student-intraoral-view.png
permalink: /virtual-patient-simulator/
importance: 1
category: Research
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
  .vps-pair { grid-template-columns: repeat(2, minmax(0, 1fr)); max-width: 900px; margin: 1rem auto 0; }
  .vps-row-head { max-width: 900px; margin: 2.25rem auto 0; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--apple-accent); }
  .vps-loop { display: block; width: 100%; height: auto; background: #000; }
  .vps-tall img { max-height: 420px; object-fit: contain; }
  @media (max-width: 760px) { .vps-pair { grid-template-columns: 1fr; } }
---

{% include apple/hero.liquid
    eyebrow="Under Review, IEEE Access · University of Peradeniya, Sri Lanka"
    title="Virtual Patient Simulator"
    subtitle="A lightweight, browser-based Virtual Patient Simulator for dental clinical education that lets tutors author their own interactive 3D case scenarios through a form (no 3D modelling or technical skill required) and evaluates its impact on student learning and its performance on low-end hardware."
    meta="!Under Review · IEEE Access,University of Peradeniya"
    tech="Unity WebGL,React,Firebase,Node.js + Express,Cloud Firestore,Apache JMeter"
%}

<div class="apple-overview">
  <p>
    <strong>Authors:</strong> Weerasinghe S.P.D.D.S, Madhusanka K.G.A.S., Abilash R., Gowsigan A., Rishard M.I., Shalha A.M.F., Upul Jayasinghe, Roshan G. Ragel (Dept. of Computer Engineering, University of Peradeniya) · Dhanushka Leuke Bandara (Dept. of Oral Medicine &amp; Periodontology, University of Peradeniya) · Dilrukshi Gamage (School of Computing, University of Colombo)
  </p>
  <p>
    <strong>Status:</strong> Extends a preliminary conference paper on the student interface, presented at iPURSE 2023, with a full tutor authoring portal and two new evaluations: a controlled learning-outcomes study (n=53) and a tutor usability study (n=8). Currently under review at IEEE Access.
  </p>
</div>

<div class="apple-overview">
  <p>
    Access to physical mannequins, diverse clinical cases, and experienced instructors is a real bottleneck in dental education, and existing Virtual Patient Simulators mostly make it worse by demanding VR hardware, haptic devices, or a technical team to build new cases. <span class="lead-emphasis">Virtual Patient Simulator</span> takes the opposite approach: a browser-accessible 3D simulator built on Unity WebGL, React, and Firebase, deliberately optimised to run on low-end devices, where tutors build new dental cases themselves through form-based inputs rather than depending on a developer.
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="System Architecture"
      title="A self-deployable, three-part system"
      lead="Tutor Interface, Backend Infrastructure, and Student Interface, connected through a GitHub–Firebase pipeline any institution can clone and host on its own."
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/vps/system-architecture.png"
        thumb="/assets/img/portfolio/vps/system-architecture.png"
        loading="eager"
        category="architecture"
    %}
    <figcaption class="apple-shot-caption">React tutor and student interfaces talk to a Firebase/Node.js backend and Cloud Firestore; the student interface renders the case as an interactive 3D model via Unity WebGL</figcaption>
  </figure>

  <div class="apple-overview">
    <p>
      A tutor builds a case in the React-based Tutor Interface; it's saved as structured JSON to Firestore under a case ID. The Student Interface, also React, fetches that JSON by case ID and passes it to a Unity WebGL renderer, which reconstructs the dental case as an interactive 3D model; the student never touches anything Unity-specific, and the tutor never touches anything 3D. Backend logic runs on Node.js and Firebase Cloud Functions, keeping both interfaces in real-time sync.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Case Authoring"
      title="13 chapters, no 3D modelling required"
      lead="Tutors build a case through the same stages as a real oral examination (history taking through diagnosis) and every annotation becomes part of the rendered 3D model automatically."
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/tutor-a-progress.png"
          thumb="/assets/img/portfolio/vps/tutor-a-progress.png"
          loading="eager"
          category="tutor portal"
      %}
      <figcaption class="apple-shot-caption">The 13-chapter case authoring flow, from Basic Details through Diagnosis</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/tutor-c-history.png"
          thumb="/assets/img/portfolio/vps/tutor-c-history.png"
          loading="lazy"
          category="tutor portal"
      %}
      <figcaption class="apple-shot-caption">History-taking question editor: tutors build a shared question bank reusable across cases</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/tutor-e-answers.png"
          thumb="/assets/img/portfolio/vps/tutor-e-answers.png"
          loading="lazy"
          category="tutor portal"
      %}
      <figcaption class="apple-shot-caption">Answer editor: every question uses multiple-selection with tutor-defined correct/incorrect answers, never free text, for consistent automated scoring</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/tutor-f-preview.png"
          thumb="/assets/img/portfolio/vps/tutor-f-preview.png"
          loading="lazy"
          category="tutor portal"
      %}
      <figcaption class="apple-shot-caption">Final preview before a case is published to students</figcaption>
    </figure>
  </div>

  <div class="apple-overview">
    <p>
      Tooth-level annotation runs through a dedicated dental chart tool: tutors click a tooth, choose a condition from a dropdown (cavity, cracked tooth, filling, veneer, discolouration...), and place it precisely on the tooth surface: mesial, occlusal, and so on. The result is a fully marked chart that's saved as JSON and interpreted directly by the student-side 3D renderer, so a tutor never has to model a single tooth by hand.
    </p>
  </div>

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/chart-empty.png"
          thumb="/assets/img/portfolio/vps/chart-empty.png"
          loading="lazy"
          category="dental chart"
      %}
      <figcaption class="apple-shot-caption">(a) Clickable dental chart with standard tooth numbering</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/chart-selections.png"
          thumb="/assets/img/portfolio/vps/chart-selections.png"
          loading="lazy"
          category="dental chart"
      %}
      <figcaption class="apple-shot-caption">(b) Tooth condition selector: cavity, amalgam/composite filling, cracked tooth, veneer, discolouration</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/chart-placement.png"
          thumb="/assets/img/portfolio/vps/chart-placement.png"
          loading="lazy"
          category="dental chart"
      %}
      <figcaption class="apple-shot-caption">(c) Defect placement selector: marking the exact site on the tooth surface</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/chart-marked.png"
          thumb="/assets/img/portfolio/vps/chart-marked.png"
          loading="lazy"
          category="dental chart"
      %}
      <figcaption class="apple-shot-caption">(d) A fully marked chart, ready to be converted into the student-facing 3D model</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="3D Assets"
      title="Modelled from the real thing"
      lead="The instruments and the patient's mouth were built from real reference material, so what students handle on screen matches what they'll pick up in clinic."
  %}

  <div class="vps-row-head">Instruments</div>
  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/instruments-reference.jpg"
          thumb="/assets/img/portfolio/vps/instruments-reference.jpg"
          loading="lazy"
          category="3d assets"
      %}
      <figcaption class="apple-shot-caption">The real examination kit used as reference: probes, tweezers and a mouth mirror</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/probes-annotated.jpg"
          thumb="/assets/img/portfolio/vps/probes-annotated.jpg"
          loading="lazy"
          category="3d assets"
      %}
      <figcaption class="apple-shot-caption">Each probe annotated with the details the model had to get right: sharp or blunt tip, the 90&deg; angle, calibration marks and the ball-ended tip</figcaption>
    </figure>
    <figure class="apple-shot">
      <video class="vps-loop" src="{{ '/assets/video/vps/instrument-tray.mp4' | relative_url }}" poster="{{ '/assets/img/portfolio/vps/instrument-tray-poster.jpg' | relative_url }}" autoplay muted loop playsinline preload="metadata" aria-label="Rotating 3D model of the dental instrument tray"></video>
      <figcaption class="apple-shot-caption">The resulting 3D instrument tray students choose from during the exam</figcaption>
    </figure>
  </div>

  <div class="vps-row-head">The patient&rsquo;s mouth</div>
  <div class="apple-gallery vps-pair">
    <figure class="apple-shot vps-tall">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/tooth-chart-reference.png"
          thumb="/assets/img/portfolio/vps/tooth-chart-reference.png"
          loading="lazy"
          category="3d assets"
      %}
      <figcaption class="apple-shot-caption">A hand-marked chart of the conditions to model: cavities, fillings, discolouration and dark staining</figcaption>
    </figure>
    <figure class="apple-shot">
      <video class="vps-loop" src="{{ '/assets/video/vps/mouth-model.mp4' | relative_url }}" poster="{{ '/assets/img/portfolio/vps/mouth-model-poster.jpg' | relative_url }}" autoplay muted loop playsinline preload="metadata" aria-label="Rotating 3D model of the patient's mouth showing decayed teeth"></video>
      <figcaption class="apple-shot-caption">The 3D mouth with those conditions on the teeth, the model the tutor&rsquo;s chart annotations drive</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Student Interface"
      title="The patient's chair, from the patient's side"
      lead="Students work through history taking, then the exam phase (extra-oral, intra-oral, and investigations) against a fully interactive 3D patient."
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/student-intraoral-view.png"
          thumb="/assets/img/portfolio/vps/student-intraoral-view.png"
          loading="eager"
          category="student view"
      %}
      <figcaption class="apple-shot-caption">Periodontal screening question alongside the intra-oral view of the 3D patient</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/student-toolselector-view.png"
          thumb="/assets/img/portfolio/vps/student-toolselector-view.png"
          loading="lazy"
          category="student view"
      %}
      <figcaption class="apple-shot-caption">Instrument-selection question next to the tool tray; students pick the right instrument before it can be used</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/student-mirror-view.png"
          thumb="/assets/img/portfolio/vps/student-mirror-view.png"
          loading="lazy"
          category="student view"
      %}
      <figcaption class="apple-shot-caption">Prognosis question with the dental mirror held up for a close-up intra-oral inspection</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/student-extraoral-view.png"
          thumb="/assets/img/portfolio/vps/student-extraoral-view.png"
          loading="lazy"
          category="student view"
      %}
      <figcaption class="apple-shot-caption">Radiograph question alongside the extra-oral view of the patient</figcaption>
    </figure>
  </div>

  <div class="apple-overview">
    <p>
      A student logs in, picks a case, and starts with history taking: choosing which questions to ask a patient who responds chatbot-style, with the wrong question costing marks. After an instruction page explaining the 3D controls, they move into the exam phase: extra-oral and intra-oral examination, and whatever investigations the tutor built into that case, all against the same interactive patient the tutor's chart annotations produced.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Evaluation"
      title="Does it actually help students learn?"
      lead="A controlled study with 53 fourth-year dental students, comparing simulator use against traditional presentation-based instruction."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">📊</span>
      <h3>Significant Learning Gain</h3>
      <p>Intervention group (n=28, used the VPS) had a mean gain score of <strong>16.79</strong> versus <strong>0.44</strong> for the control group (n=25, traditional presentation); both started from near-identical pre-test baselines (51.21 vs 51.04). Welch's t-test: t=3.25, <strong>p=0.0022</strong>, 95% CI [6.22, 26.47], Cohen's d=0.90 (large effect).</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">👩‍🎓</span>
      <h3>Consistent Across Backgrounds</h3>
      <p>One-way ANOVA found no significant effect of computer proficiency, gender, academic semester, or web-navigation familiarity on task completion time (all p≥0.208, ω²≤0.08); the simulator works comparably well regardless of a student's technical background.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">⭐</span>
      <h3>Usability: Students (n=10)</h3>
      <p>Clarity of instructions rated highest at 4.3/5, quality of graphics 4.0, ease of navigation and overall user-friendliness both 3.6, user-friendliness of controls 3.4. Cronbach's α=0.88 (excellent internal consistency). Three students specifically struggled with controlling the virtual dental mirror.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">👨‍🏫</span>
      <h3>Usability: Tutors (n=8)</h3>
      <p>All five measured aspects scored above 4.0/5: ease of screen navigation 4.38, system workflow satisfaction and overall portal experience both 4.25, intuitiveness of layout and dental-charting friendliness both 4.12; tutors rated the authoring portal more consistently positively than students rated the simulator itself.</p>
    </article>
  </div>

  <div class="apple-gallery vps-pair">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/study-classroom.jpg"
          thumb="/assets/img/portfolio/vps/study-classroom.jpg"
          loading="lazy"
          category="evaluation"
      %}
      <figcaption class="apple-shot-caption">A session in the computer lab, with each student at their own machine</figcaption>
    </figure>
    <figure class="apple-shot vps-tall">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/study-student-examination.jpg"
          thumb="/assets/img/portfolio/vps/study-student-examination.jpg"
          loading="lazy"
          category="evaluation"
      %}
      <figcaption class="apple-shot-caption">A student working through the Examination phase of a case in the browser</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Performance"
      title="Built for low-resource settings, tested like it"
      lead="Server-side load testing with Apache JMeter and client-side CPU-throttled testing in Chrome, since the whole point is that this has to run somewhere without a lab full of new hardware."
  %}

  <div class="apple-overview">
    <p>
      Server-side, the WebGL initialization endpoint (the most computationally intensive operation) was load-tested with Apache JMeter under varying concurrent-user configurations: response times and 95th-percentile latency stayed stable as thread count scaled up, with zero request errors across every configuration tested.
    </p>
    <p>
      Client-side, four CPU-throttling levels (no throttling, 4x, 6x, 20x slowdown) simulated progressively weaker devices in Chrome's incognito mode with cache cleared between runs. The simulator initialized in about 19 seconds at baseline, ~51 seconds at 6x slowdown, and over 140 seconds at 20x, but it completed loading successfully at every level, including a ~104 MB asset bundle at 20x slowdown, without ever entering an unresponsive state. Exploratory testing across Fast 4G, Slow 4G, and 3G network profiles confirmed the simulator still loads under constrained connectivity, though detailed network timing wasn't the focus.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Earlier Work"
      title="First presented at iPURSE 2023"
      lead="The student-side simulator was first published at the Peradeniya University International Research Sessions, which this work extends with the tutor portal and both evaluations."
  %}

  <div class="apple-gallery vps-pair">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/ipurse-proceedings.png"
          thumb="/assets/img/portfolio/vps/ipurse-proceedings.png"
          loading="lazy"
          category="ipurse"
      %}
      <figcaption class="apple-shot-caption">The paper in the iPURSE 2023 proceedings, Volume 24</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/vps/ipurse-exhibition.png"
          thumb="/assets/img/portfolio/vps/ipurse-exhibition.png"
          loading="lazy"
          category="ipurse"
      %}
      <figcaption class="apple-shot-caption">Demonstrating the simulator to visitors at the exhibition stand</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Unity WebGL</span>
    <span class="apple-tag">React</span>
    <span class="apple-tag">Firebase (Firestore + Cloud Functions)</span>
    <span class="apple-tag">Node.js + Express</span>
    <span class="apple-tag">Apache JMeter</span>
    <span class="apple-tag">Chrome CPU Throttling</span>
    <span class="apple-tag">Welch's t-test / ANOVA (Statistical Evaluation)</span>
  </div>
</section>

<script id="vps-loop-driver">
  // The short 3D clips should behave like GIFs. Autoplay alone isn't reliable:
  // browsers skip it for pages opened in the background, and Low Power Mode or
  // data saver can block it. So play each clip when it scrolls into view and
  // pause it when it leaves, which also stops off-screen video using battery.
  (function () {
    var clips = document.querySelectorAll("video.vps-loop");
    if (!clips.length || !("IntersectionObserver" in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          var attempt = video.play();
          if (attempt && attempt.catch) attempt.catch(function () {});
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.25 });
    clips.forEach(function (video) { observer.observe(video); });
  })();
</script>

