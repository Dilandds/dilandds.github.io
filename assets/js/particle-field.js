// Ambient particle field drawn behind every page.
//
// Kept deliberately quiet: small dots drifting slowly, faint lines between near
// neighbours, and a gentle push away from the cursor. It sits on a fixed canvas
// under all content, so it never affects layout or catches clicks.
//
// Colours come from the theme's CSS variables and are re-read whenever the
// light/dark toggle changes data-theme, so the field always matches the page.
(function () {
  "use strict";

  const canvas = document.getElementById("particle-field");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // One particle per this many CSS pixels of viewport, capped so large screens
  // don't pay a quadratic cost for the neighbour lines.
  const AREA_PER_PARTICLE = 16000;
  const MAX_PARTICLES = 110;
  const MIN_PARTICLES = 28;
  const LINK_DISTANCE = 130;
  const CURSOR_RADIUS = 150;
  const SPEED = 0.18;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let colours = { dot: "rgba(10,132,255,0.5)", line: "10,132,255", lineAlpha: 0.16 };
  let frame = 0;
  const cursor = { x: -9999, y: -9999, active: false };

  function readColours() {
    const styles = getComputedStyle(document.documentElement);
    const accent = (styles.getPropertyValue("--apple-accent") || "").trim() || "#0a84ff";
    const rgb = toRgb(accent);
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    colours = {
      dot: `rgba(${rgb},${dark ? 0.55 : 0.4})`,
      line: rgb,
      lineAlpha: dark ? 0.18 : 0.12,
    };
  }

  // Accepts #rgb, #rrggbb or rgb(...) and returns "r,g,b".
  function toRgb(value) {
    if (value.startsWith("rgb")) {
      const parts = value.match(/[\d.]+/g) || [10, 132, 255];
      return parts.slice(0, 3).join(",");
    }
    let hex = value.replace("#", "");
    if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
    const n = parseInt(hex, 16);
    if (Number.isNaN(n)) return "10,132,255";
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const target = Math.max(
      MIN_PARTICLES,
      Math.min(MAX_PARTICLES, Math.round((width * height) / AREA_PER_PARTICLE))
    );

    // Keep existing particles where possible so a resize doesn't visibly reset.
    while (particles.length < target) particles.push(spawn());
    if (particles.length > target) particles.length = target;
    for (const p of particles) {
      if (p.x > width) p.x = Math.random() * width;
      if (p.y > height) p.y = Math.random() * height;
    }

    // Changing the canvas size wipes it. The animation loop would repaint on its
    // next frame, but it isn't running when motion is reduced or the tab is
    // hidden, so repaint here rather than leave a blank field.
    draw();
  }

  function spawn() {
    const angle = Math.random() * Math.PI * 2;
    const speed = SPEED * (0.4 + Math.random() * 0.6);
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 0.8 + Math.random() * 1.4,
    };
  }

  function step() {
    for (const p of particles) {
      if (cursor.active) {
        const dx = p.x - cursor.x;
        const dy = p.y - cursor.y;
        const dist = Math.hypot(dx, dy);
        if (dist < CURSOR_RADIUS && dist > 0.01) {
          // Soft push that fades to nothing at the edge of the radius.
          const force = (1 - dist / CURSOR_RADIUS) * 0.6;
          p.x += (dx / dist) * force;
          p.y += (dy / dist) * force;
        }
      }

      p.x += p.vx;
      p.y += p.vy;

      // Wrap rather than bounce, so the field reads as endless drift.
      if (p.x < -10) p.x = width + 10;
      else if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    const maxSq = LINK_DISTANCE * LINK_DISTANCE;
    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxSq) {
          const alpha = (1 - d2 / maxSq) * colours.lineAlpha;
          ctx.strokeStyle = `rgba(${colours.line},${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    ctx.fillStyle = colours.dot;
    for (const p of particles) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function loop() {
    step();
    draw();
    frame = requestAnimationFrame(loop);
  }

  function start() {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches || document.hidden) {
      draw();
      return;
    }
    frame = requestAnimationFrame(loop);
  }

  // --- wiring --------------------------------------------------------------

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  window.addEventListener(
    "pointermove",
    (e) => {
      cursor.x = e.clientX;
      cursor.y = e.clientY;
      cursor.active = e.pointerType === "mouse";
    },
    { passive: true }
  );
  document.addEventListener("pointerleave", () => (cursor.active = false));

  // No point animating a tab nobody can see.
  document.addEventListener("visibilitychange", start);

  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", start);

  new MutationObserver(() => {
    readColours();
    draw(); // repaint now; the loop may be paused
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  readColours();
  resize();
  start();
})();
