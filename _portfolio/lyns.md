---
layout: page
title: LYNS <br> <em>3D File Viewer &amp; Product Lifecycle Manager</em>
img: assets/img/portfolio/lyns/lyns-3d-viewer.png
permalink: /lyns/
importance: 1
category: Projects - CAD & Product Lifecycle
description: "A commercial desktop app for viewing, annotating, and managing 3D engineering files across a product's full review-and-approval lifecycle."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Commercial Desktop Software · Solo Product"
    title="LYNS"
    subtitle="A cross-platform desktop application that centralises 3D file viewing, annotation, and project management for engineers, designers, and manufacturing teams, from opening a STEP file to tracking its quality-control sign-off."
    meta="!Solo Product,Windows + macOS,Commercial License"
    tech="Python,PyQt5,PyVista / VTK,React,TypeScript,rhino3dm"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">LYNS</span> (published under the ECTOFORM brand) grew out of a simple frustration: engineering teams pass 3D files around constantly (STEP from CAD, STL for printing, DXF for drawings) and end up with a different viewer, a different annotation tool, and a different spreadsheet for every stage of a part's life. LYNS puts viewing, measuring, annotating, converting, and quality-control tracking into one desktop app that runs the same on Windows and macOS.
  </p>
  <p>
    <a href="https://ectoform.studio/" target="_blank">Visit ectoform.studio →</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="3D Viewer"
      title="Every common format, one workspace"
      lead="STL, STEP, OBJ, IGES, DXF, and Rhino's .3DM all open in the same tabbed viewer, alongside LYNS's own project format."
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/lyns/lyns-3d-viewer.png"
        thumb="/assets/img/portfolio/lyns/lyns-3d-viewer.png"
        loading="eager"
        category="3d viewer"
    %}
    <figcaption class="apple-shot-caption">Multi-format 3D viewer with live dimensions, volume, surface area, a material-density weight calculator, and per-part colour/material rendering</figcaption>
  </figure>

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">📐</span>
      <h3>Instant Mesh Analysis</h3>
      <p>Bounding-box dimensions, volume, and total surface area are computed directly from the loaded mesh via PyVista/VTK the moment a file opens, no separate CAD license or export step needed just to check a measurement.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">⚖️</span>
      <h3>Material Weight Calculator</h3>
      <p>Pick a material from a density library (the gold example shown here is 19.32 g/cm³) and the estimated part weight updates live from the computed volume, with a reverse mode to solve for the scale factor needed to hit a target weight.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🎨</span>
      <h3>Render &amp; Convert</h3>
      <p>A material/colour palette (solid colours, leather finishes, textured stones) recolours the model for presentation, custom textures can be uploaded, and the same file can be converted between supported formats without leaving the app.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">✏️</span>
      <h3>Annotation &amp; Drawing</h3>
      <p>Ruler, annotation, and freehand draw tools mark up the model directly in 3D space, with 2D view presets and a 360° capture mode for producing reference imagery straight from the viewer.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Project Management"
      title="From first draft to signed-off part"
      lead="A single project bundles the 3D files, technical drawings, costs, timeline, and, critically, a formal quality-control inspection workflow."
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/lyns/lyns-quality-control.png"
        thumb="/assets/img/portfolio/lyns/lyns-quality-control.png"
        loading="lazy"
        category="project management"
    %}
    <figcaption class="apple-shot-caption">Quality control workspace: numbered control points plotted directly on the 3D model, each tracked through to an approve/reject decision</figcaption>
  </figure>

  <div class="apple-overview">
    <p>
      The project sidebar covers the full lifecycle a physical part goes through: Timeline, R&amp;D, Estimated Cost, Traceability, Report, Files &amp; Versions, Validation, Prototype, and Version Comparison, alongside the Quality Control view shown above. Inspectors place numbered control points directly on the 3D model, attach inspection images and comments, and record a final Approved / Rejected / Waived status per part, turning a physical QC checklist into something that lives next to the model it's describing instead of in a separate spreadsheet.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Website"
      title="ectoform.studio"
      lead="Where LYNS is sold, downloaded, and licensed from."
  %}

  <figure class="apple-shot">
    {% include image_fancybox.liquid
        full="/assets/img/portfolio/lyns/ectoform-website.png"
        thumb="/assets/img/portfolio/lyns/ectoform-website.png"
        loading="lazy"
        category="website"
    %}
    <figcaption class="apple-shot-caption"><a href="https://ectoform.studio/" target="_blank">ectoform.studio</a>: the ECTOFORM/LYNS marketing site, download, and pricing pages</figcaption>
  </figure>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Licensing Architecture"
      title="How a license key gets sold and checked"
      lead="Reconstructed from the app's own license_validator.py and _keystore.py: the app never talks to the payment provider directly; a proxy worker sits in between."
  %}

  <figure class="apple-shot">
    <svg viewBox="0 0 1060 560" role="img" aria-label="Diagram: a customer buys a subscription from Lemon Squeezy, which emails a license key; the customer enters that key into the LYNS desktop app, which validates it by calling a Cloudflare Worker rather than Lemon Squeezy directly; the Worker holds the secret API key and calls Lemon Squeezy server-side, returning subscription status to the app; the app caches the result locally for 7 days with a 7-day offline grace period, and falls back to a legacy GitHub Gist key list only if no validation API URL is configured." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="lyns-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>

      <!-- Customer -->
      <rect x="40" y="50" width="200" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="140" y="84" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Customer</text>
      <text x="140" y="104" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">buys a seat-based</text>
      <text x="140" y="118" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">subscription</text>

      <!-- Lemon Squeezy (tall, spans purchase + validation rows) -->
      <rect x="800" y="50" width="220" height="270" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="910" y="80" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Lemon Squeezy</text>
      <text x="910" y="100" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">merchant of record</text>
      <text x="910" y="118" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">issues license keys,</text>
      <text x="910" y="132" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">holds subscription state</text>
      <text x="910" y="160" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">status: active / trialing /</text>
      <text x="910" y="174" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">past_due / canceled /</text>
      <text x="910" y="188" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">seat_limit_reached</text>

      <!-- purchase arrows -->
      <line x1="240" y1="78" x2="796" y2="78" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="520" y="70" text-anchor="middle" font-size="11" fill="currentColor">buys subscription (checkout)</text>

      <line x1="796" y1="106" x2="240" y2="106" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="520" y="124" text-anchor="middle" font-size="11" fill="currentColor">emails license key</text>

      <!-- Customer down to LYNS app -->
      <line x1="140" y1="130" x2="140" y2="228" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="152" y="182" font-size="11" fill="currentColor">enters key</text>

      <!-- LYNS Desktop App -->
      <rect x="40" y="230" width="220" height="90" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="150" y="262" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">LYNS Desktop App</text>
      <text x="150" y="282" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">license_validator.py</text>
      <text x="150" y="298" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">on the customer's machine</text>

      <!-- Cloudflare Worker (highlighted) -->
      <rect x="430" y="230" width="260" height="90" rx="12" fill="none" stroke="var(--apple-accent, currentColor)" stroke-width="2.5"></rect>
      <text x="560" y="258" text-anchor="middle" font-size="13" font-weight="700" fill="var(--apple-accent, currentColor)">Cloudflare Worker</text>
      <text x="560" y="278" text-anchor="middle" font-size="10.5" fill="var(--apple-text-sub, currentColor)">license-validator.ectoform</text>
      <text x="560" y="292" text-anchor="middle" font-size="10.5" fill="var(--apple-text-sub, currentColor)">.workers.dev</text>
      <text x="560" y="310" text-anchor="middle" font-size="10.5" fill="var(--apple-text-sub, currentColor)">only place the real secret key lives</text>

      <!-- LYNS <-> Worker -->
      <line x1="260" y1="260" x2="426" y2="260" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="343" y="252" text-anchor="middle" font-size="11" fill="currentColor">POST /validate-license</text>

      <line x1="426" y1="294" x2="260" y2="294" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="343" y="310" text-anchor="middle" font-size="11" fill="currentColor">status · seats · expires_at</text>

      <!-- Worker <-> Lemon Squeezy -->
      <line x1="690" y1="260" x2="796" y2="260" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="743" y="240" text-anchor="middle" font-size="10.5" fill="currentColor">validate (secret key,</text>
      <text x="743" y="248" text-anchor="middle" font-size="10.5" fill="currentColor">server-side)</text>

      <line x1="796" y1="294" x2="690" y2="294" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="743" y="310" text-anchor="middle" font-size="10.5" fill="currentColor">subscription state</text>

      <!-- Local cache -->
      <rect x="40" y="430" width="260" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="170" y="460" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Local Cache</text>
      <text x="170" y="480" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">license.json</text>
      <text x="170" y="496" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">7-day cache · 7-day offline grace</text>

      <line x1="150" y1="320" x2="170" y2="428" stroke="currentColor" stroke-width="1.5" marker-end="url(#lyns-arrow)"></line>
      <text x="182" y="380" font-size="11" fill="currentColor">writes</text>

      <!-- Legacy fallback -->
      <rect x="430" y="430" width="300" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4"></rect>
      <text x="580" y="460" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Legacy Fallback</text>
      <text x="580" y="480" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">GitHub Gist</text>
      <text x="580" y="496" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">valid_licenses.json</text>

      <line x1="260" y1="320" x2="480" y2="428" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#lyns-arrow)"></line>
      <text x="345" y="390" font-size="10.5" fill="currentColor">only if no API URL is</text>
      <text x="345" y="403" font-size="10.5" fill="currentColor">configured</text>
    </svg>
    <figcaption class="apple-shot-caption">The app never calls Lemon Squeezy directly; every check goes through the Cloudflare Worker, which is the only place the real API secret is ever held</figcaption>
  </figure>

  <div class="apple-overview">
    <p>
      A customer buys a subscription through Lemon Squeezy (a merchant-of-record platform, so LYNS never has to handle payment/tax compliance itself) and gets a license key by email. Entering that key into the desktop app triggers a call to a Cloudflare Worker, never to Lemon Squeezy directly, so the real Lemon Squeezy API secret never ships inside the desktop binary. The Worker validates server-side and returns a normalised status (<code>active</code>, <code>trialing</code>, <code>past_due</code>, <code>canceled</code>, <code>seat_limit_reached</code>, and others) along with seat limits and expiry, which the app caches locally for 7 days and will keep honouring for a further 7 days of offline grace if it can't reach the Worker. A legacy GitHub Gist key list still exists purely as a fallback path for when no validation API URL is configured at all.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Behind the Scenes"
      title="Product design details"
      lead="A few things that only show up once you look at how files actually move between people."
  %}

  <div class="apple-cs">
    {% include apple/cs_card.liquid
        label="Supplier Review"
        challenge_title="Sending a full project to an external supplier for feedback overshares and requires them to own a full license."
        challenge_body="A manufacturing partner reviewing one part doesn't need the whole project history, every viewer tab, or an editor-grade license, but they still need to see the real 3D model, technical overview, and drawing scale to give useful feedback."
        solution_body="Built a companion 'LYNS Lite' reader and a .lyns.review export format: a flat, single-file JSON envelope (base64-embedded model bundles) containing only the sections a project manager chooses to share (one or more viewer tabs, the technical overview, the drawing scale), openable by Lite without a full license. A per-project supplier registry with stable IDs (not just free-text names) means a returned review file resolves back to the correct supplier even if their company name changes later."
    %}
    {% include apple/cs_card.liquid
        label="File Provenance"
        challenge_title="A shared .ecto/.lyns file looks identical whether you created it or just received it."
        challenge_body="Without knowing which files originated on this machine, the app can't tell a project owner (who should get full edit rights) from someone who just received a copy (who should get a safer, view-only mode)."
        solution_body="A local creator registry records which files were created on this machine. Opening a file the machine created switches the app into editor mode; opening a file received from elsewhere switches it into a distinct reader mode, communicated visually through different marker colours on annotations and control points."
    %}
    {% include apple/cs_card.liquid
        label="Cross-Platform Rendering"
        challenge_title="VTK/PyVista's hardware rendering doesn't behave the same on macOS and Windows."
        challenge_body="OpenGL context handling differs enough between platforms that the same rendering code can produce a black screen on Windows resize/maximize, or fail to initialize hardware acceleration on macOS: the kind of bug that only appears on one platform and is invisible in development on the other."
        solution_body="Set platform-specific VTK/OpenGL environment overrides at startup, forcing a known-good GL version on macOS and disabling VTK's MSAA on Windows specifically because it conflicts with Qt's own surface format, with an explicit, documented fallback to software rendering (OSMesa) if hardware rendering still fails."
    %}
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Python</span>
    <span class="apple-tag">PyQt5</span>
    <span class="apple-tag">PyVista / VTK</span>
    <span class="apple-tag">React + TypeScript</span>
    <span class="apple-tag">rhino3dm</span>
    <span class="apple-tag">PyInstaller (Windows + macOS builds)</span>
    <span class="apple-tag">Custom Project File Format (.lyns / .ecto)</span>
    <span class="apple-tag">i18n (Multi-language UI)</span>
  </div>
</section>
