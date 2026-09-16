---
layout: page
title: MoodShift <br> <em>Affect-Adaptive 2D Platformer</em>
img: assets/img/portfolio/moodshift/moodshift-happy.png
permalink: /moodshift/
importance: 1
category: Projects - Game AI
description: "An affect-adaptive 2D platformer in which facial expression is the primary control input."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
  .ms-diagram-title { max-width: 880px; margin: 3rem auto 0.75rem; text-align: center; }
  .ms-diagram-title h3 { margin: 0; font-size: 1.35rem; font-weight: 600; }
  .ms-diagram-title p { margin: 0.35rem 0 0; color: var(--apple-text-sub); }
  .ms-steps { max-width: 880px; margin: 1.5rem auto 0; display: grid; gap: 1rem; }
  .ms-step { border: 1px solid var(--apple-border); border-radius: var(--apple-radius-lg); background: var(--apple-surface-alt); padding: 1.25rem 1.5rem; }
  .ms-step-head { display: flex; align-items: baseline; gap: 0.75rem; }
  .ms-step-num { flex-shrink: 0; width: 1.75rem; height: 1.75rem; border-radius: 50%; background: var(--apple-accent); color: #fff; font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; }
  .ms-step h3 { margin: 0; font-size: 1.05rem; font-weight: 600; }
  .ms-step-who { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--apple-text-sub); margin-left: auto; }
  .ms-step p { margin: 0.6rem 0 0 2.5rem; color: var(--apple-text-sub); line-height: 1.6; }
  .ms-step .apple-details { margin: 0.9rem 0 0 2.5rem; background: var(--apple-surface); }
  .ms-step .apple-details > summary { padding: 0.65rem 1rem; }
  .ms-step .apple-details-body { padding: 0 1rem 1rem; }
  .ms-data { margin: 0; padding: 0.9rem 1rem; border-radius: 8px; border: 1px solid var(--apple-border); background: var(--apple-surface-alt); font-family: var(--apple-mono); font-size: 0.8rem; line-height: 1.55; white-space: pre; overflow-x: auto; color: var(--apple-text); }
  .ms-data .ms-hl { color: var(--apple-accent); font-weight: 600; }
  .ms-data .ms-dim { color: var(--apple-text-sub); }
  .ms-data-label { font-size: 0.75rem; font-weight: 600; color: var(--apple-text-sub); margin: 0.75rem 0 0.35rem; }
  .ms-data-label:first-child { margin-top: 0; }
  .ms-compare { max-width: 880px; margin: 1.25rem auto 0; width: 100%; border-collapse: collapse; font-size: 0.925rem; }
  .ms-compare th, .ms-compare td { text-align: left; padding: 0.65rem 0.75rem; border-bottom: 1px solid var(--apple-border); vertical-align: top; }
  .ms-compare th { font-size: 0.75rem; letter-spacing: 0.04em; text-transform: uppercase; color: var(--apple-text-sub); }
  .ms-compare td:first-child { color: var(--apple-text-sub); white-space: nowrap; }
  .ms-formula { margin: 0.9rem 0 0 2.5rem; padding: 0.4rem 1rem; border-left: 3px solid var(--apple-accent); background: var(--apple-surface); border-radius: 0 8px 8px 0; overflow-x: auto; color: var(--apple-text); }
  .ms-formula mjx-container[display="true"] { margin: 0.5rem 0 !important; }
  .ms-subhead { max-width: 880px; margin: 2.5rem auto 0; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--apple-accent); }
  @media (max-width: 600px) { .ms-step p, .ms-step .apple-details, .ms-formula { margin-left: 0; } .ms-step-who { display: none; } }
---

{% include apple/hero.liquid
    eyebrow="Game AI · Research prototype"
    title="MoodShift"
    subtitle="An affect-adaptive 2D platformer in which facial expression is the primary control input. A webcam feed is processed client-side to infer the player's expressed emotion, and the game world (palette, weather, audio, hazards, and collectables) reconfigures continuously in response."
    meta="!Applied AI,Affective Computing,Unity WebGL,Client-Side Inference"
    tech="Unity WebGL,MediaPipe Tasks Vision,Python,C#,JavaScript,getUserMedia,UDP Bridge"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">MoodShift</span> inverts the usual relationship between affective computing and games. Rather than using emotion recognition passively (to log engagement or tune difficulty behind the scenes), it makes the affective channel the explicit control surface. Progression is only possible by deliberately producing and sustaining specific facial expressions, so the player is both the subject of the recognition system and a conscious participant in it.
  </p>
  <p>
    This is a small prototype built as a working testbed, not a finished game. Its purpose is to make a particular research question tangible: what happens when an inferred emotional state visibly and immediately drives the environment, and the user knows it.
    <a href="https://moodshift.pages.dev/" target="_blank">Play it live</a> · <a href="https://github.com/Dilandds/emotion-sensitive-game" target="_blank">Source</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Research Motivation"
      title="Two questions in a closed loop"
      lead="Affective computing overwhelmingly treats emotion recognition as a one-directional sensing problem. This prototype is built to expose the closed loop instead."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">1</span>
      <h3>Recognition under sustained expression</h3>
      <p>Most facial expression recognition benchmarks evaluate on posed still images or short spontaneous clips. This system instead demands expressions held continuously over tens of seconds, under cognitive load from concurrent platforming, the condition most real-time interactive applications actually operate in.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">2</span>
      <h3>Induction as a side effect of recognition</h3>
      <p>The facial feedback hypothesis holds that voluntarily adopting an expression influences felt affect. If a game requires a player to hold a smile for two minutes to progress, the system is plausibly producing affect, not only reading it. This prototype constructs a controlled setting in which that could be measured.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Mechanic"
      title="Three expressions, two driving quantities"
      lead="Happy, sad, and angry each unlock their own collectable and reshape the world around the player."
  %}

  <div class="apple-overview">
    <p>
      Each expressed state has its own world configuration and its own collectable, which can only be gathered while its matching state is active; completing the game requires cycling deliberately through all three.
    </p>
    <table>
      <thead>
        <tr><th></th><th>Happy</th><th>Sad</th><th>Angry</th></tr>
      </thead>
      <tbody>
        <tr><td>Collectable</td><td>Yellow diamonds</td><td>Black diamonds</td><td>Red diamonds</td></tr>
        <tr><td>Palette</td><td>Warm, bright</td><td>Dark, desaturated</td><td>Red-tinged, harsh</td></tr>
        <tr><td>Escalation</td><td>Sun → flowers → birds</td><td>Gloom → rain → thunder</td><td>Wind → storm → tornado</td></tr>
      </tbody>
    </table>
    <p>
      Two independent quantities drive the world: <strong>state</strong>, the currently recognised expression, and <strong>intensity</strong>, a normalised measure of how long the current state has been sustained; it rises while a state is held and decays when the player leaves it, rather than resetting instantly. Intensity, not state, controls escalation: the world does not become hostile because the player is sad, it becomes hostile because the player has been sad for too long. Each state must be held long enough to collect from, but abandoned before the environment turns against the player.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Architecture"
      title="Your face in, a changed world out"
      lead="Two separate stages. Calibration runs once, so the game learns what your expressions look like. The game loop then runs continuously, comparing your live face against what it learned. Shown here for the browser version; the desktop version is compared at the end."
  %}
  <div class="ms-diagram-title">
    <h3>1 &middot; Calibration &mdash; once, before playing</h3>
    <p>The player records four faces, and the page saves a fingerprint of each.</p>
  </div>
  <figure class="apple-shot">
    <svg viewBox="0 0 1060 250" role="img" aria-label="Diagram: calibration. The player makes four faces: relaxed, happy, sad and angry. The web page uses MediaPipe to read 52 face measurements from every camera frame, averages the frames for each face into one fingerprint, removes what all the faces share so only the differences remain, and saves the fingerprints in the browser for the game to use." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="ms-arrow-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>
      <rect x="20" y="70" width="160" height="110" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="100" y="108" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">PLAYER</text>
      <text x="100" y="130" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">makes four faces:</text>
      <text x="100" y="145" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">relaxed, happy,</text>
      <text x="100" y="160" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">sad, angry</text>
      <rect x="240" y="20" width="800" height="210" rx="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"></rect>
      <text x="260" y="46" font-size="15" font-weight="700" fill="currentColor">WEB PAGE</text>
      <text x="352" y="46" font-size="11" fill="var(--apple-text-sub, currentColor)">runs on the player&rsquo;s machine</text>
      <rect x="270" y="80" width="160" height="90" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="350" y="112" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Read the face</text>
      <text x="350" y="132" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">MediaPipe measures</text>
      <text x="350" y="147" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">52 numbers per frame</text>
      <rect x="470" y="80" width="160" height="90" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="550" y="112" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Average it</text>
      <text x="550" y="132" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">3 seconds of frames</text>
      <text x="550" y="147" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">&rarr; one fingerprint</text>
      <rect x="670" y="80" width="170" height="90" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="755" y="112" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Keep the differences</text>
      <text x="755" y="132" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">remove the relaxed face</text>
      <text x="755" y="147" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">and what faces share</text>
      <path d="M880,92 v66 a70,13 0 0 0 140,0 v-66" fill="none" stroke="currentColor" stroke-width="1.5"></path>
      <ellipse cx="950" cy="92" rx="70" ry="13" fill="none" stroke="currentColor" stroke-width="1.5"></ellipse>
      <text x="950" y="128" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Saved fingerprints</text>
      <text x="950" y="146" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">kept in this browser,</text>
      <text x="950" y="160" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">used by the game</text>
      <line x1="180" y1="125" x2="266" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-a)"></line>
      <text x="208" y="115" text-anchor="middle" font-size="11" fill="currentColor">webcam</text>
      <line x1="430" y1="125" x2="466" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-a)"></line>
      <line x1="630" y1="125" x2="666" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-a)"></line>
      <line x1="840" y1="125" x2="876" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-a)"></line>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <circle cx="100" cy="205" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="100" y="209" fill="#fff">1</text>
        <circle cx="350" cy="195" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="350" y="199" fill="#fff">2</text>
        <circle cx="550" cy="195" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="550" y="199" fill="#fff">3</text>
        <circle cx="755" cy="195" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="755" y="199" fill="#fff">4</text>
        <circle cx="950" cy="202" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="950" y="206" fill="#fff">5</text>
      </g>
    </svg>
    <figcaption class="apple-shot-caption">Recorded once and remembered by the browser, so returning players go straight to the game</figcaption>
  </figure>
  <div class="ms-steps">
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">1</span><h3>The player makes four faces</h3><span class="ms-step-who">Player</span></div>
      <p>Everyone&rsquo;s face is different, and some people look a little sad even when relaxed. So before playing, the game asks the player to show it their own faces: relaxed first, then happy, sad and angry. Each one gets a short countdown, then is held for three seconds.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="ms-data"><span class="ms-hl">relaxed</span>  &ldquo;Face relaxed. Look straight at the camera and do nothing.&rdquo;
<span class="ms-hl">happy</span>    &ldquo;Big smile. Show your teeth.&rdquo;
<span class="ms-hl">sad</span>      &ldquo;Mouth down, and look down. Let your eyelids get heavy.&rdquo;
<span class="ms-hl">angry</span>    &ldquo;Brows hard down and together. Keep your eyes level and stare.&rdquo;
<span class="ms-dim">each face:  3 s countdown  &rarr;  3 s recording</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">2</span><h3>MediaPipe measures the face</h3><span class="ms-step-who">Web page</span></div>
      <p>MediaPipe doesn&rsquo;t detect emotions. It only measures the face: for every camera frame it gives 52 numbers between 0 and 1, like how far each eyebrow is pulled down or how much the mouth is smiling. Turning those numbers into an emotion is the project&rsquo;s own work.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="ms-data-label">One camera frame while making the angry face (6 of the 52 numbers)</div>
<pre class="ms-data">browDownLeft     0.71    <span class="ms-dim">eyebrow pulled down</span>
browInnerUp      0.00
eyeSquintLeft    0.55    <span class="ms-dim">eye narrowed</span>
mouthSmileLeft   0.00
mouthFrownLeft   0.00
jawOpen          0.00
<span class="ms-dim">&hellip; 46 more</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">3</span><h3>Three seconds become one fingerprint</h3><span class="ms-step-who">Web page</span></div>
      <p>A single frame is noisy, so every frame recorded during those three seconds is averaged. Each of the four faces ends up as one steady list of 52 numbers: that face&rsquo;s fingerprint.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="ms-data-label">Averaged fingerprints, measured on the developer&rsquo;s face</div>
<pre class="ms-data">            browDown   eyeSquint   mouthSmile   mouthFrown
relaxed       0.25       0.22        0.00         0.00
happy         0.32       0.49        <span class="ms-hl">0.67</span>         0.00
sad           <span class="ms-hl">0.85</span>       <span class="ms-hl">0.84</span>        0.02         0.04
angry         <span class="ms-hl">0.71</span>       <span class="ms-hl">0.55</span>        0.00         0.00</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">4</span><h3>Keep only what makes each face different</h3><span class="ms-step-who">Web page</span></div>
      <p>First the relaxed face is subtracted, so only the change is measured. Then there&rsquo;s a real problem: sad and angry look very alike, because both pull the brows down and narrow the eyes. Compared as they are, the game can&rsquo;t choose between them and stops reacting. So whatever the faces have in common is removed, leaving each fingerprint with only what sets it apart. It&rsquo;s like telling two friends with the same haircut apart: you stop looking at the haircut.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="ms-data-label">Why sad and angry get confused (look at the brows and eyes)</div>
<pre class="ms-data">sad     browDown <span class="ms-hl">0.85</span>   eyeSquint <span class="ms-hl">0.84</span>
angry   browDown <span class="ms-hl">0.71</span>   eyeSquint <span class="ms-hl">0.55</span>
<span class="ms-dim">&rarr; about 54% identical on this face</span></pre>
<div class="ms-data-label">After removing what the faces share</div>
<pre class="ms-data">gap between the best match and the runner-up
before:  about 0.65    <span class="ms-dim">too close, so the game didn&rsquo;t react</span>
after:   <span class="ms-hl">0.80 &ndash; 0.88</span>      <span class="ms-dim">a clear winner</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">5</span><h3>The fingerprints are saved</h3><span class="ms-step-who">Web page</span></div>
      <p>The fingerprints are stored in the player&rsquo;s own browser, so next time they skip straight to the game. Nothing leaves the machine. If someone skips calibration, a simpler built-in set of rules is used instead &mdash; it works, just less evenly across different faces.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="ms-data"><span class="ms-dim">stored in:</span>   browser storage, key <span class="ms-hl">moodshift.calibration.v1</span>
<span class="ms-dim">contains:</span>    relaxed, happy, sad, angry  (52 numbers each)
<span class="ms-dim">next visit:</span>  &ldquo;using the calibration saved on this machine&rdquo;</pre>
        </div>
      </details>
    </div>
  </div>
  <div class="ms-diagram-title">
    <h3>2 &middot; The game &mdash; continuously, while playing</h3>
    <p>Every reading compares the live face with the saved fingerprints, and the world responds.</p>
  </div>
  <figure class="apple-shot">
    <svg viewBox="0 0 1060 440" role="img" aria-label="Diagram: the game loop. The webcam captures a frame; MediaPipe measures 52 face numbers; the page compares them with the saved fingerprints and produces a reading such as sad 0.870; the reading is handed into Unity, which ignores unsure readings, updates the mood and how long it has been held, and changes the world's colours, weather, music, hazards and diamonds. The player sees the world change and reacts with their face, which closes the loop." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="ms-arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>
      <rect x="20" y="30" width="640" height="270" rx="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"></rect>
      <text x="40" y="58" font-size="15" font-weight="700" fill="currentColor">WEB PAGE</text>
      <text x="132" y="58" font-size="11" fill="var(--apple-text-sub, currentColor)">reads the face</text>
      <rect x="740" y="30" width="300" height="380" rx="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"></rect>
      <text x="760" y="58" font-size="15" font-weight="700" fill="currentColor">UNITY</text>
      <text x="825" y="58" font-size="11" fill="var(--apple-text-sub, currentColor)">runs the game</text>
      <rect x="40" y="90" width="170" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="125" y="122" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Webcam</text>
      <text x="125" y="142" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">12 frames a second</text>
      <rect x="250" y="90" width="170" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="335" y="122" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Read the face</text>
      <text x="335" y="142" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">MediaPipe: 52 numbers</text>
      <rect x="460" y="90" width="180" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="550" y="122" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Which face is it?</text>
      <text x="550" y="142" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">closest fingerprint wins</text>
      <path d="M480,222 v48 a70,12 0 0 0 140,0 v-48" fill="none" stroke="currentColor" stroke-width="1.5"></path>
      <ellipse cx="550" cy="222" rx="70" ry="12" fill="none" stroke="currentColor" stroke-width="1.5"></ellipse>
      <text x="550" y="254" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Saved fingerprints</text>
      <text x="550" y="270" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">from calibration</text>
      <rect x="765" y="90" width="250" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="890" y="122" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Update the mood</text>
      <text x="890" y="142" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">ignore unsure readings,</text>
      <text x="890" y="157" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">track how long it&rsquo;s held</text>
      <rect x="765" y="300" width="250" height="90" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="890" y="332" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Change the world</text>
      <text x="890" y="352" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">colours, weather, music,</text>
      <text x="890" y="367" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">hazards, diamonds</text>
      <rect x="40" y="330" width="170" height="80" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="125" y="366" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">PLAYER</text>
      <text x="125" y="386" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">sees the world change</text>
      <line x1="210" y1="130" x2="246" y2="130" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-b)"></line>
      <line x1="420" y1="130" x2="456" y2="130" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-b)"></line>
      <line x1="550" y1="210" x2="550" y2="174" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-b)"></line>
      <line x1="640" y1="130" x2="761" y2="130" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-b)"></line>
      <text x="700" y="120" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">sad 0.870</text>
      <line x1="890" y1="170" x2="890" y2="296" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-b)"></line>
      <text x="900" y="228" font-size="11" fill="currentColor">mood + how long held</text>
      <line x1="765" y1="370" x2="214" y2="370" stroke="currentColor" stroke-width="1.5" marker-end="url(#ms-arrow-b)"></line>
      <text x="400" y="360" text-anchor="middle" font-size="11" fill="currentColor">the world on screen</text>
      <line x1="125" y1="330" x2="125" y2="174" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#ms-arrow-b)"></line>
      <text x="135" y="240" font-size="11" fill="currentColor">reacts with</text>
      <text x="135" y="254" font-size="11" fill="currentColor">their face</text>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <circle cx="228" cy="152" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="228" y="156" fill="#fff">1</text>
        <circle cx="438" cy="152" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="438" y="156" fill="#fff">2</text>
        <circle cx="700" cy="152" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="700" y="156" fill="#fff">3</text>
        <circle cx="878" cy="250" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="878" y="254" fill="#fff">4</text>
        <circle cx="400" cy="390" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="400" y="394" fill="#fff">5</text>
        <circle cx="105" cy="247" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="105" y="251" fill="#fff">6</text>
      </g>
    </svg>
    <figcaption class="apple-shot-caption">The only step that isn&rsquo;t code is the dashed one: the player reacting to what they see, which is what closes the loop</figcaption>
  </figure>
  <div class="ms-steps">
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">1</span><h3>The webcam captures the player</h3><span class="ms-step-who">Web page</span></div>
      <p>The web page opens the webcam and grabs a frame twelve times a second. More often would only waste work: the world changes gradually anyway, and the face reader shares the graphics card with the game.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="ms-data"><span class="ms-dim">camera:</span>  640 &times; 480, front-facing
<span class="ms-dim">rate:</span>    one frame every ~83 ms  (12 a second)
<span class="ms-dim">video:</span>   stays in the page, never uploaded</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">2</span><h3>MediaPipe measures the face</h3><span class="ms-step-who">Web page</span></div>
      <p>Exactly as in calibration: the frame becomes the same 52 face numbers. That&rsquo;s what makes the live face comparable with the saved fingerprints.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="ms-data-label">Live frame while the player looks sad</div>
<pre class="ms-data">browDownLeft     0.80
eyeSquintLeft    0.78
mouthSmileLeft   0.01
mouthFrownLeft   0.05
<span class="ms-dim">&hellip; 48 more</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">3</span><h3>The page decides which face it is</h3><span class="ms-step-who">Web page &rarr; Unity</span></div>
      <p>The live numbers go through the same steps as calibration &mdash; subtract the relaxed face, remove the shared part &mdash; then get compared with each saved fingerprint. The closest match wins, along with a confidence score. If the face has barely moved, it counts as relaxed, so small twitches don&rsquo;t trigger anything. The answer is a single short line of text handed to the game.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="ms-data-label">How closely the live face matches each fingerprint</div>
<pre class="ms-data">happy   0.05
sad     <span class="ms-hl">0.87</span>   &larr; closest
angry   0.21</pre>
<div class="ms-data-label">What is handed to Unity</div>
<pre class="ms-data"><span class="ms-hl">"sad 0.870"</span>   <span class="ms-dim">&rarr;  MoodSystem.ReceiveEmotion</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">4</span><h3>Unity updates the mood</h3><span class="ms-step-who">Unity</span></div>
      <p>Unity doesn&rsquo;t trust a single unsure reading: anything below 0.6 confidence is ignored and the current mood stays. It then tracks two things &mdash; which mood the player is in, and how long they&rsquo;ve held it. Holding a mood builds it up over about twelve seconds; switching drains it over about four.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="ms-data">"sad 0.870"   0.87 &ge; 0.6  &rarr;  <span class="ms-hl">accepted</span>, mood = sad
"angry 0.41"  0.41 &lt; 0.6  &rarr;  ignored, mood stays sad</pre>
<div class="ms-data-label">How long it&rsquo;s held turns into a stage</div>
<pre class="ms-data">held 0 s    &rarr; intensity 0.0  &rarr; calm
held 5 s    &rarr; intensity 0.4  &rarr; <span class="ms-hl">stage 1</span>
held 8.5 s  &rarr; intensity 0.7  &rarr; <span class="ms-hl">stage 2</span>
held 11 s   &rarr; intensity 0.9  &rarr; <span class="ms-hl">stage 3</span>  <span class="ms-dim">dangerous</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">5</span><h3>The world changes</h3><span class="ms-step-who">Unity &rarr; Player</span></div>
      <p>The mood decides how the world looks and sounds, and which diamonds can be collected. The stage decides how far it escalates. The world doesn&rsquo;t turn dangerous because the player is sad &mdash; it turns dangerous because they&rsquo;ve stayed sad too long.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="ms-data">            colours              diamonds   stage 1 &rarr; 2 &rarr; 3
happy       warm, bright         yellow     sun &rarr; flowers &rarr; birds
sad         dark, washed out     <span class="ms-hl">black</span>      <span class="ms-hl">gloom &rarr; rain &rarr; thunder</span>
angry       red, harsh           red        wind &rarr; storm &rarr; tornado</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">6</span><h3>The player reacts &mdash; and the loop continues</h3><span class="ms-step-who">Player</span></div>
      <p>The player sees the rain getting heavier and has to decide: stay sad a little longer to grab the black diamonds, or switch expression before the thunder arrives. Their face changes, the camera sees it, and the loop starts again. This is the one step no code performs.</p>
    </div>
  </div>
  <div class="ms-diagram-title">
    <h3>Desktop version: what&rsquo;s different</h3>
    <p>The same idea and the same maths. The face reading just moves out of the web page into a separate program.</p>
  </div>
  <table class="ms-compare">
    <thead><tr><th></th><th>Browser (above)</th><th>Desktop</th></tr></thead>
    <tbody>
      <tr><td>Reads the face</td><td>The web page, using MediaPipe for the web</td><td>A separate Python program, <code>emotion_sender.py</code></td></tr>
      <tr><td>How often</td><td>12 readings a second</td><td>2 readings a second, taking a vote over the last 3</td></tr>
      <tr><td>Calibration</td><td>On-screen steps, saved in the browser</td><td>Run once per face from the command line, saved to <code>calibration.json</code></td></tr>
      <tr><td>Reaching Unity</td><td>Handed straight into the game</td><td>Sent over the local network (UDP, port 5005)</td></tr>
      <tr><td>Message</td><td colspan="2" style="text-align:center">Identical: <code>sad 0.870</code> &mdash; so the game can&rsquo;t tell which one it&rsquo;s talking to</td></tr>
    </tbody>
  </table>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="The Maths"
      title="From 52 numbers to a changing world"
      lead="Every calculation in the pipeline, in the order it runs. The browser and desktop classifiers are identical line for line; worked examples use the real saved calibration unless marked otherwise."
  %}
  <div class="ms-subhead">Calibration &mdash; computed once</div>
  <div class="ms-steps">
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">1</span><h3>The face is a list of 52 numbers</h3><span class="ms-step-who">MediaPipe</span></div>
      <p>MediaPipe describes a face as 52 blendshape scores between 0 and 1, one per facial movement. Treating that list as a single point in 52-dimensional space is what lets every later step use ordinary vector maths. Each calibration fingerprint is the average of every frame recorded in its three seconds.</p>
      <div class="ms-formula">\[ \mathbf{f} \in [0,1]^{52} \qquad \mathbf{f}_e = \frac{1}{T}\sum_{t=1}^{T} \mathbf{f}^{(t)}_e \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<div class="ms-data-label">4 of the 52 averaged numbers, from the saved calibration</div>
<pre class="ms-data">             browDownLeft   eyeSquintLeft   mouthSmileLeft   mouthFrownLeft
f_neutral        0.25           0.22            0.00             0.00
f_happy          0.32           0.49            <span class="ms-hl">0.67</span>             0.00
f_sad            <span class="ms-hl">0.85</span>           <span class="ms-hl">0.84</span>            0.02             0.04
f_angry          <span class="ms-hl">0.71</span>           <span class="ms-hl">0.55</span>            0.00             0.00
<span class="ms-dim">T = every frame in which a face was seen during the 3-second hold</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">2</span><h3>Subtract the relaxed face</h3><span class="ms-step-who">Neutral reduction</span></div>
      <p>A person&rsquo;s resting face isn&rsquo;t an expression, so it is taken away from everything. What remains, the <em>delta</em>, is only the movement the expression added. The same subtraction is applied to every live frame, so live and recorded faces are measured from the same starting point.</p>
      <div class="ms-formula">\[ \mathbf{d}_e = \mathbf{f}_e - \mathbf{f}_{\text{neutral}} \qquad \mathbf{x} = \mathbf{f}_{\text{live}} - \mathbf{f}_{\text{neutral}} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">                browDownLeft          eyeSquintLeft
d_sad    =   0.85 - 0.25 = <span class="ms-hl">0.60</span>    0.84 - 0.22 = <span class="ms-hl">0.62</span>
d_angry  =   0.71 - 0.25 = <span class="ms-hl">0.46</span>    0.55 - 0.22 = <span class="ms-hl">0.33</span>
d_happy  =   0.32 - 0.25 = 0.07    0.49 - 0.22 = 0.27</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">3</span><h3>Find what all three expressions share</h3><span class="ms-step-who">Common removal</span></div>
      <p>Averaging the three deltas gives the movement they have in common &mdash; mostly the brows and eyes. Dividing by its length turns it into a pure <em>direction</em>, the &ldquo;shared pattern&rdquo;. Each fingerprint then has its share of that pattern projected out, leaving a <em>signature</em>: only what makes that expression different from the others.</p>
      <div class="ms-formula">\[ \mathbf{m} = \tfrac{1}{3}\left(\mathbf{d}_{\text{happy}} + \mathbf{d}_{\text{sad}} + \mathbf{d}_{\text{angry}}\right) \qquad \hat{\mathbf{m}} = \frac{\mathbf{m}}{\lVert \mathbf{m} \rVert} \] \[ \mathbf{s}_e = \mathbf{d}_e - \left(\mathbf{d}_e \cdot \hat{\mathbf{m}}\right)\hat{\mathbf{m}} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<div class="ms-data-label">From the saved calibration</div>
<pre class="ms-data">||m|| = 0.906        ||m&#770;|| = 1.000   <span class="ms-dim">(a unit direction)</span></pre>
<div class="ms-data-label">How alike the expressions are (cosine similarity, 1 = identical)</div>
<pre class="ms-data">                     deltas d_e     signatures s_e
sad   vs angry          <span class="ms-hl">0.77</span>            <span class="ms-hl">0.11</span>    <span class="ms-dim">&larr; the problem, solved</span>
happy vs sad            0.34           -0.82
happy vs angry          0.34           -0.66</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">4</span><h3>Measure how big a normal expression is</h3><span class="ms-step-who">Typical size</span></div>
      <p>The length of a delta says how hard the face is pulling. Averaging the three lengths gives a yardstick for this player&rsquo;s expressions, used later to tell a real expression from a twitch.</p>
      <div class="ms-formula">\[ \bar{s} = \tfrac{1}{3}\sum_{e} \lVert \mathbf{d}_e \rVert \qquad \lVert \mathbf{v} \rVert = \sqrt{\textstyle\sum_i v_i^2} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">||d_happy|| = 1.151    ||d_sad|| = 1.312    ||d_angry|| = 0.892
s&#772; = (1.151 + 1.312 + 0.892) / 3 = <span class="ms-hl">1.118</span></pre>
        </div>
      </details>
    </div>
  </div>
  <div class="ms-subhead">Every reading &mdash; the live face</div>
  <div class="ms-steps">
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">5</span><h3>Is the face actually doing anything?</h3><span class="ms-step-who">Effort gate</span></div>
      <p>The live delta&rsquo;s length is compared with the typical size. Below a quarter of a normal expression, the reading is simply called relaxed and nothing else is computed. Otherwise the ratio, capped at 1, becomes <em>effort</em> and later scales every score, so a half-hearted expression scores lower than a committed one.</p>
      <div class="ms-formula">\[ \epsilon = \min\!\left(1,\ \frac{\lVert \mathbf{x} \rVert}{\bar{s}}\right) \qquad \epsilon \lt 0.25 \;\Rightarrow\; \text{neutral} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">sad face at 70% strength:  ||x|| = 0.918   &epsilon; = 0.918 / 1.118 = <span class="ms-hl">0.82</span>   &rarr; continue
sad face at 20% strength:  ||x|| = 0.262   &epsilon; = 0.262 / 1.118 = <span class="ms-hl">0.23</span>   &rarr; below 0.25, neutral</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">6</span><h3>Remove the shared pattern from the live face</h3><span class="ms-step-who">Proportional removal</span></div>
      <p>The dot product with the shared direction measures <em>how much</em> of the common pattern the live face contains, and exactly that much is removed. It is proportional on purpose: subtracting a fixed amount would assume every expression is made at full strength, over-correcting a subtle one until it matched nothing.</p>
      <div class="ms-formula">\[ a = \mathbf{x} \cdot \hat{\mathbf{m}} \qquad \mathbf{x}' = \mathbf{x} - a\,\hat{\mathbf{m}} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">sad face at 70% strength:    a = <span class="ms-hl">0.808</span>   <span class="ms-dim">a lot of shared brow and eye movement</span>
angry face at 70% strength:  a = <span class="ms-hl">0.528</span>
<span class="ms-dim">a stronger expression contains more of the shared pattern, so more is removed</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">7</span><h3>Compare with each signature</h3><span class="ms-step-who">Cosine similarity</span></div>
      <p>Cosine similarity asks whether two vectors point the same way, ignoring how long they are: 1 is the same direction, 0 unrelated, &minus;1 opposite. That&rsquo;s why a small smile and a big smile both match happy. Negative matches are clipped to 0, the result is multiplied by effort, and relaxed gets a fixed floor that the other expressions must beat.</p>
      <div class="ms-formula">\[ \cos\theta_e = \frac{\mathbf{x}' \cdot \mathbf{s}_e}{\lVert \mathbf{x}' \rVert\,\lVert \mathbf{s}_e \rVert} \qquad S_e = \max(0,\ \cos\theta_e)\cdot\epsilon \qquad S_{\text{neutral}} = 0.12 \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<div class="ms-data-label">Sad face at 70% strength (&epsilon; = 0.82)</div>
<pre class="ms-data">            cos &theta;    S = max(0, cos &theta;) &times; &epsilon;
happy       -0.82          0.000
sad          1.00          <span class="ms-hl">0.821</span>
angry        0.11          0.086
neutral       &mdash;           0.120   <span class="ms-dim">(floor)</span>
<span class="ms-dim">This example is built by scaling the recorded sad face, so it matches its own
signature perfectly (1.00). A real live face scores lower, but the ordering holds.</span></pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">8</span><h3>Pick the winner and score the confidence</h3><span class="ms-step-who">Winner &amp; margin</span></div>
      <p>The highest score wins. Confidence isn&rsquo;t the score itself &mdash; it&rsquo;s how far the winner is ahead of the runner-up, relative to the winner. A narrow win means low confidence, which is exactly how the sad-and-angry confusion used to stop the game responding.</p>
      <div class="ms-formula">\[ \text{label} = \arg\max_e S_e \qquad c = \operatorname{clip}\!\left(\frac{S_{(1)} - S_{(2)}}{S_{(1)}},\ 0,\ 1\right) \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<div class="ms-data-label">With the shared pattern removed</div>
<pre class="ms-data">winner sad 0.821, runner-up neutral 0.120
c = (0.821 - 0.120) / 0.821 = <span class="ms-hl">0.854</span>        &rarr;  "sad 0.854"</pre>
<div class="ms-data-label">Same face without step 6 (comparing raw deltas)</div>
<pre class="ms-data">winner sad 1.00, runner-up angry 0.77
c = (1.00 - 0.77) / 1.00 = <span class="ms-hl">0.23</span>              &rarr;  below 0.6, the game would ignore it</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">9</span><h3>Vote over the last three readings</h3><span class="ms-step-who">Desktop only</span></div>
      <p>The desktop program keeps the last three readings, takes the most common label, and averages the confidence of only the readings that agree with it. One misread frame gets outvoted instead of flipping the world. The browser version sends every reading directly and relies on Unity&rsquo;s gate and gradual blending instead.</p>
      <div class="ms-formula">\[ \text{label} = \operatorname{mode}\left(\ell_{t-2},\ \ell_{t-1},\ \ell_t\right) \qquad c = \frac{1}{|A|}\sum_{i \in A} c_i \quad \text{where } A = \{\, i : \ell_i = \text{label} \,\} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">last three:   sad 0.82    angry 0.64    sad 0.90
votes:        sad = 2, angry = 1                 &rarr; <span class="ms-hl">sad</span>
confidence:   (0.82 + 0.90) / 2 = <span class="ms-hl">0.86</span>          <span class="ms-dim">angry's 0.64 is not included</span>
sent:         "sad 0.860"</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">10</span><h3>If the player skipped calibration</h3><span class="ms-step-who">Fallback rules</span></div>
      <p>Without fingerprints, hand-written rules are used. They ask two questions in turn: how negative is the face (brows down), and if so, is it sad or angry (sad looks down with heavy lids, angry stares level). Splitting one negative score between sad and angry, instead of scoring them as rivals, keeps the winner clear. The same winner-and-confidence step then follows.</p>
      <div class="ms-formula">\[ n = \text{browDown} \qquad g = \text{lookDown} + 0.15\,\text{heavyLids} + 0.5\,\text{frown} \] \[ r = \operatorname{clip}\!\left(\frac{g - 0.08}{0.22},\ 0,\ 1\right) \qquad S_{\text{happy}} = \text{smile} \quad S_{\text{sad}} = n\,r \quad S_{\text{angry}} = n\,(1 - r) \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">browDown 0.70, lookDown 0.25, heavyLids 0.40, frown 0.10, smile 0.02
g = 0.25 + 0.15&times;0.40 + 0.5&times;0.10 = 0.36
r = (0.36 - 0.08) / 0.22 = 1.27 &rarr; clipped to <span class="ms-hl">1.00</span>
S_sad = 0.70 &times; 1.00 = <span class="ms-hl">0.70</span>    S_angry = 0.70 &times; 0.00 = 0.00    S_happy = 0.02
c = (0.70 - 0.12) / 0.70 = 0.83   &rarr;  "sad 0.829"
<span class="ms-dim">example input values</span></pre>
        </div>
      </details>
    </div>
  </div>
  <div class="ms-subhead">In Unity &mdash; every frame</div>
  <div class="ms-steps">
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">11</span><h3>Ignore unsure readings</h3><span class="ms-step-who">Confidence gate</span></div>
      <p>Unity only changes the mood when a reading is confident enough. Anything below the threshold is dropped and the current mood stays, so the world never flaps on a doubtful reading.</p>
      <div class="ms-formula">\[ c \ge 0.6 \;\Rightarrow\; \text{state} \leftarrow \text{label} \qquad \text{otherwise the state is unchanged} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">"sad 0.854"    0.854 &ge; 0.6   &rarr;  <span class="ms-hl">state = sad</span>
"angry 0.410"  0.410 &lt; 0.6   &rarr;  ignored, state stays sad</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">12</span><h3>Build up and drain intensity</h3><span class="ms-step-who">Intensity</span></div>
      <p>Intensity moves at a fixed rate each frame. While the player stays in the same mood it climbs to 1 over twelve seconds. After a switch it first drains to 0 over four seconds, and only then starts building for the new mood &mdash; so flicking between expressions never escalates anything.</p>
      <div class="ms-formula">\[ I \leftarrow \begin{cases} \min\!\left(1,\ I + \dfrac{\Delta t}{12}\right) & \text{same mood} \\ \max\!\left(0,\ I - \dfrac{\Delta t}{4}\right) & \text{mood switched} \end{cases} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">hold sad from I = 0:    after 4.8 s  I = 0.40
                        after 8.4 s  I = 0.70
                        after 10.8 s I = <span class="ms-hl">0.90</span>
switch to happy:        drains 0.90 &rarr; 0 in 3.6 s, then happy starts climbing</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">13</span><h3>Turn intensity into a stage, without flicker</h3><span class="ms-step-who">Hysteresis</span></div>
      <p>Stages start at 0.4, 0.7 and 0.9. To <em>leave</em> a stage, intensity must drop 0.05 below its threshold. Without that dead band, intensity hovering right on 0.7 would strobe between stages every frame.</p>
      <div class="ms-formula">\[ \text{stage} = \max\{\, k : I \ge \tau_k - \delta_k \,\} \qquad \tau = (0.4,\ 0.7,\ 0.9) \qquad \delta_k = \begin{cases} 0.05 & \text{already at stage } k \text{ or above} \\ 0 & \text{otherwise} \end{cases} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">rising, at stage 1:    I = 0.69  &rarr; needs 0.70       &rarr; stays stage 1
rising, at stage 1:    I = 0.70  &rarr; reaches 0.70     &rarr; <span class="ms-hl">stage 2</span>
falling, at stage 2:   I = 0.67  &rarr; bar is 0.65      &rarr; <span class="ms-hl">stays stage 2</span>
falling, at stage 2:   I = 0.64  &rarr; below 0.65       &rarr; stage 1</pre>
        </div>
      </details>
    </div>
    <div class="ms-step">
      <div class="ms-step-head"><span class="ms-step-num">14</span><h3>Blend the world smoothly</h3><span class="ms-step-who">Crossfade weights</span></div>
      <p>Each mood has a weight that the world&rsquo;s colours and effects are mixed by. The active mood&rsquo;s weight moves towards 1 and the others towards 0 over one second, and the weights are renormalised to add up to 1, so a change is a smooth crossfade rather than a cut.</p>
      <div class="ms-formula">\[ w_i \leftarrow \operatorname{moveTowards}\!\left(w_i,\ [\,i = \text{state}\,],\ \Delta t\right) \qquad w_i \leftarrow \frac{w_i}{\sum_j w_j} \]</div>
      <details class="apple-details">
        <summary>Worked example</summary>
        <div class="apple-details-body">
<pre class="ms-data">switch happy &rarr; sad
t = 0.0 s   happy 1.00   sad 0.00   angry 0.00
t = 0.5 s   happy 0.50   sad <span class="ms-hl">0.50</span>   angry 0.00   <span class="ms-dim">half and half</span>
t = 1.0 s   happy 0.00   sad <span class="ms-hl">1.00</span>   angry 0.00</pre>
        </div>
      </details>
    </div>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Behind the Scenes"
      title="Challenges &amp; solutions"
      lead="Getting from raw blendshapes to a world that reacts convincingly to a real, moving face."
  %}

  <div class="apple-cs">
    {% include apple/cs_card.liquid
        label="Classification"
        challenge_title="Sad and angry are not separable on raw blendshapes alone."
        challenge_body="Both expressions depress the brow and narrow the eyes. Measured on a single subject, the two were roughly 54% identical, so a sad face scored almost as well against the anger signature as against the sad one; the margin between winner and runner-up collapsed and the world stopped responding."
        solution_body="Classification is prototype-based: the player calibrates four expressions (neutral, happy, sad, angry), each averaged into a signature vector. The mean of all recorded expressions is taken as a shared direction and its component is projected out of both the live vector and each signature before comparison: proportional removal rather than a fixed subtraction, so a subtle expression isn't over-corrected. This raised the winner-to-runner-up margin from about 0.65 to 0.80–0.88 across intensity levels."
    %}
    {% include apple/cs_card.liquid
        label="Stability"
        challenge_title="Raw per-frame classification is too noisy to drive a world directly."
        challenge_body="Without mediation the world flickers between states on single misclassified frames, which is both unplayable and a poor demonstration of the underlying model."
        solution_body="Two mechanisms mediate every reading: confidence gating, where readings below a threshold do not trigger a state change and the previous state persists, and temporal smoothing, where state is taken as the mode of a rolling window of recent readings rather than the latest frame."
    %}
    {% include apple/cs_card.liquid
        label="Web Deployment"
        challenge_title="A browser is not a desktop: three things had to be replaced."
        challenge_body="Python + MediaPipe reading the face, UDP packets to a local port, and a Unity WebcamView all assume a desktop process model that a browser tab does not have."
        solution_body="JavaScript + MediaPipe reads the face client-side; Unity's SendMessage() replaces the UDP socket; an HTML &lt;video&gt; element owns the camera and sits over the Unity canvas. The wire format stays identical (one line of text), so the game cannot tell which bridge it's talking to, and the desktop build still works exactly as before."
    %}
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Limitations"
      title="Stated plainly, because they define what follows"
  %}

  <div class="apple-overview">
    <p>
      The classifier is heuristic: hand-tuned thresholds, not a trained model, tuned on a single face. No validation has been performed against any labelled FER dataset, so reported confidence numbers are not accuracy claims. Robustness across skin tone, facial hair, eyewear, lighting, and head pose is untested, and the system recognises <em>expressed</em> emotion only; it makes no claim about felt emotion. No user study has been conducted; all design decisions to date rest on informal single-user testing.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Gallery"
      title="Screen captures"
  %}

  <div class="apple-gallery">
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/moodshift/moodshift-landing.png"
          thumb="/assets/img/portfolio/moodshift/moodshift-landing.png"
          loading="eager"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Landing screen: calibration and camera permission flow</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/moodshift/moodshift-happy.png"
          thumb="/assets/img/portfolio/moodshift/moodshift-happy.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Happy state: warm palette, yellow diamonds, sun and birds</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/moodshift/moodshift-sad.png"
          thumb="/assets/img/portfolio/moodshift/moodshift-sad.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Sad state: desaturated palette, rain, black diamonds</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/moodshift/moodshift-angry.png"
          thumb="/assets/img/portfolio/moodshift/moodshift-angry.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Angry state: red-tinged palette, harsh lighting, red diamonds</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section" id="demo">
  {% include apple/section_head.liquid
      eyebrow="Demo"
      title="See it in action"
      lead="A short recording of MoodShift running end to end: calibration through all three emotional states."
  %}

  <div class="apple-video-frame">
    {% include video.liquid
        path="assets/video/moodshift-demo.mp4"
        class="apple-video"
        poster="/assets/img/portfolio/moodshift/moodshift-happy.png"
        controls=true
        muted=true
        loop=false
        title="MoodShift demo: affect-adaptive platformer"
    %}
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Unity WebGL</span>
    <span class="apple-tag">MediaPipe Face Landmarker</span>
    <span class="apple-tag">MediaPipe Tasks Vision (WASM)</span>
    <span class="apple-tag">Python</span>
    <span class="apple-tag">C#</span>
    <span class="apple-tag">JavaScript</span>
    <span class="apple-tag">getUserMedia</span>
    <span class="apple-tag">UDP Bridge</span>
    <span class="apple-tag">Cosine Similarity Classification</span>
  </div>
</section>
