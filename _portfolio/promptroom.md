---
layout: page
title: PromptRoom <br> <em>Prompt-Driven Isometric Room Generation</em>
img: assets/img/portfolio/pcg/pcg-play.png
permalink: /promptroom/
importance: 2
category: Projects - Game AI
description: "Prompt-driven isometric room generation in Unity, with Claude as the layout designer."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
  .pr-steps { max-width: 880px; margin: 2.5rem auto 0; display: grid; gap: 1rem; }
  .pr-step { border: 1px solid var(--apple-border); border-radius: var(--apple-radius-lg); background: var(--apple-surface-alt); padding: 1.25rem 1.5rem; }
  .pr-step-head { display: flex; align-items: baseline; gap: 0.75rem; }
  .pr-step-num { flex-shrink: 0; width: 1.75rem; height: 1.75rem; border-radius: 50%; background: var(--apple-accent); color: #fff; font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; }
  .pr-step h3 { margin: 0; font-size: 1.05rem; font-weight: 600; }
  .pr-step-who { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--apple-text-sub); margin-left: auto; }
  .pr-step p { margin: 0.6rem 0 0 2.5rem; color: var(--apple-text-sub); line-height: 1.6; }
  .pr-step .apple-details { margin: 0.9rem 0 0 2.5rem; background: var(--apple-surface); }
  .pr-step .apple-details > summary { padding: 0.65rem 1rem; }
  .pr-step .apple-details-body { padding: 0 1rem 1rem; }
  .pr-data { margin: 0; padding: 0.9rem 1rem; border-radius: 8px; border: 1px solid var(--apple-border); background: var(--apple-surface-alt); font-family: var(--apple-mono); font-size: 0.8rem; line-height: 1.55; white-space: pre; overflow-x: auto; color: var(--apple-text); }
  .pr-data .pr-hl { color: var(--apple-accent); font-weight: 600; }
  .pr-data .pr-dim { color: var(--apple-text-sub); }
  .pr-data-label { font-size: 0.75rem; font-weight: 600; color: var(--apple-text-sub); margin: 0.75rem 0 0.35rem; }
  .pr-data-label:first-child { margin-top: 0; }
  @media (max-width: 600px) { .pr-step p, .pr-step .apple-details { margin-left: 0; } .pr-step-who { display: none; } }
---

{% include apple/hero.liquid
    eyebrow="Game AI · Procedural content generation"
    title="PromptRoom"
    subtitle="A prompt-driven room generator for a 2D isometric escape-room game. A natural-language request goes to Claude, which returns a complete, schema-validated RoomSpec (layout, lighting, audio, and reactive mood) that a deterministic builder turns into the scene."
    meta="!Applied AI,Procedural Generation,LLM Structured Output,Unity Editor Tooling"
    tech="Unity URP 2D,C#,Claude API (Messages),Anthropic Prompt Caching,JsonUtility,Custom Editor Windows"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">PromptRoom</span> explores using an LLM as a room designer rather than a chatbot bolted onto a game. The model never touches the scene directly; every request is turned into a <strong>RoomSpec</strong>, a plain, declarative JSON description of a room, which a validator checks and a deterministic builder assembles. The same spec always rebuilds the same room, so the LLM is a generator of intent, not a source of runtime behaviour.
  </p>
  <p>
    <a href="https://github.com/Dilandds/PCG-research" target="_blank">Source</a>
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Design"
      title="A spec in the middle, not a model in the loop"
      lead="Nothing places content except by way of a RoomSpec, the contract between the generator and the scene builder."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">JSON</span>
      <h3>Declarative RoomSpec</h3>
      <p>Grid size, floor and wall sprites, per-cell floor and wall overrides, interior dividing walls, props, lighting and lamps, ambience, colour tint, and reactive moods, all plain fields, arrays, and nested <code>[Serializable]</code> classes so Unity's built-in <code>JsonUtility</code> can round-trip the whole thing with no JSON package and no dictionaries or polymorphism to fight.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">✓</span>
      <h3>Independent Validator</h3>
      <p>Every generated spec is checked before it is allowed to become a scene: grid bounds, sprite names against the real catalogue, no two solid props sharing a cell, the doorway never blocked, and every walkable cell reachable from the door by orthogonal steps. The validator runs with no Unity Editor dependency, so it also runs at runtime or from tests; it is what guarantees a buildable room, not the model.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">↺</span>
      <h3>Reactive Mood, Not a Rebuild</h3>
      <p>A request like "more tense as the player nears the bed" becomes a <code>ReactionSpec</code>: distance to a named prop (or the doorway) maps to a 0–1 strength, and lighting, ambience volume/pitch, and a heartbeat pulse rate blend continuously toward a target mood as the player approaches. Nothing is rebuilt; only presentation values move every frame, so it stays smooth and cheap regardless of room size.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🎨</span>
      <h3>Multiply-Tint Recolouring</h3>
      <p>The art is flat-shaded in warm sandy tones with no recoloured sprite variants, so all recolouring goes through a multiply tint over the base sprite. The system prompt teaches the model the base colours and the divide-by-base arithmetic needed to hit a target colour, including that a multiply can only darken, so a lighter floor has to come from raising scene lighting instead of the tint.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Architecture"
      title="Words in, a room out"
      lead="Unity can't understand a sentence like &ldquo;make it more tense near the door&rdquo;. The LLM's only job is to translate it into a description Unity can read. Unity checks that description and does all of the building."
  %}
  <figure class="apple-shot">
    <svg viewBox="0 0 1060 520" role="img" aria-label="Diagram: the user types a request in the game; Unity packs the request together with the current room description and the list of assets it owns and sends it to the LLM; the LLM returns a rewritten room description; Unity checks the description, and if it is invalid nothing changes and the user is told why; if valid, Unity rebuilds the room using pictures and sounds from its own asset library, and the user sees the updated room." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="pr-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>
      <rect x="30" y="80" width="160" height="390" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="110" y="262" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">USER</text>
      <text x="110" y="284" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">types what they want,</text>
      <text x="110" y="299" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">then plays the room</text>
      <rect x="290" y="30" width="490" height="460" rx="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="6 5"></rect>
      <text x="310" y="58" font-size="16" font-weight="700" fill="currentColor">UNITY</text>
      <text x="376" y="58" font-size="11" fill="var(--apple-text-sub, currentColor)">the game &mdash; does all the building</text>
      <rect x="320" y="80" width="210" height="76" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="425" y="112" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Pack the message</text>
      <text x="425" y="132" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">request + current room</text>
      <text x="425" y="146" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">+ list of owned assets</text>
      <rect x="570" y="210" width="180" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="660" y="243" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Check the answer</text>
      <text x="660" y="263" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">real assets? fits the room?</text>
      <text x="660" y="277" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">door still reachable?</text>
      <rect x="570" y="350" width="180" height="80" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="660" y="384" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Build the room</text>
      <text x="660" y="404" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">clear the old one, place</text>
      <text x="660" y="418" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">each piece from the text</text>
      <path d="M330,352 v68 a55,12 0 0 0 110,0 v-68" fill="none" stroke="currentColor" stroke-width="1.5"></path>
      <ellipse cx="385" cy="352" rx="55" ry="12" fill="none" stroke="currentColor" stroke-width="1.5"></ellipse>
      <text x="385" y="387" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Asset library</text>
      <text x="385" y="405" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">furniture, sounds,</text>
      <text x="385" y="419" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">character</text>
      <rect x="860" y="80" width="170" height="210" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="945" y="160" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">LLM</text>
      <text x="945" y="182" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">translates words into</text>
      <text x="945" y="197" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">a room description</text>
      <text x="945" y="220" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">never builds anything</text>
      <line x1="190" y1="118" x2="316" y2="118" stroke="currentColor" stroke-width="1.5" marker-end="url(#pr-arrow)"></line>
      <text x="253" y="94" text-anchor="middle" font-size="11" fill="currentColor">&ldquo;more tense</text>
      <text x="253" y="108" text-anchor="middle" font-size="11" fill="currentColor">near the door&rdquo;</text>
      <line x1="530" y1="118" x2="856" y2="118" stroke="currentColor" stroke-width="1.5" marker-end="url(#pr-arrow)"></line>
      <text x="693" y="108" text-anchor="middle" font-size="11" fill="currentColor">plain text over the internet</text>
      <line x1="860" y1="250" x2="754" y2="250" stroke="currentColor" stroke-width="1.5" marker-end="url(#pr-arrow)"></line>
      <text x="807" y="228" text-anchor="middle" font-size="11" fill="currentColor">the whole room,</text><text x="807" y="242" text-anchor="middle" font-size="11" fill="currentColor">rewritten</text>
      <line x1="660" y1="290" x2="660" y2="346" stroke="currentColor" stroke-width="1.5" marker-end="url(#pr-arrow)"></line>
      <text x="670" y="323" font-size="11" fill="currentColor">valid</text>
      <line x1="570" y1="250" x2="194" y2="250" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#pr-arrow)"></line>
      <text x="392" y="240" text-anchor="middle" font-size="11" fill="currentColor">invalid: nothing changes</text>
      <line x1="440" y1="390" x2="566" y2="390" stroke="currentColor" stroke-width="1.5" marker-end="url(#pr-arrow)"></line>
      <text x="503" y="380" text-anchor="middle" font-size="11" fill="currentColor">picture for a name</text>
      <polyline points="660,430 660,462 194,462" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#pr-arrow)"></polyline>
      <text x="470" y="455" text-anchor="middle" font-size="11" fill="currentColor">the updated room</text>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <circle cx="253" cy="138" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="253" y="142" fill="#fff">1</text>
        <circle cx="693" cy="138" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="693" y="142" fill="#fff">2</text>
        <circle cx="807" cy="268" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="807" y="272" fill="#fff">3</text>
        <circle cx="712" cy="318" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="712" y="322" fill="#fff">4</text>
        <circle cx="503" cy="410" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="503" y="414" fill="#fff">5</text>
        <circle cx="560" cy="480" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="560" y="484" fill="#fff">6</text>
      </g>
    </svg>
    <figcaption class="apple-shot-caption">The LLM only ever reads and writes text. Unity checks every answer and does all of the building, using art it already owns.</figcaption>
  </figure>
  <div class="pr-steps">
    <div class="pr-step">
      <div class="pr-step-head"><span class="pr-step-num">1</span><h3>The player types a request</h3><span class="pr-step-who">User &rarr; Unity</span></div>
      <p>In edit mode the player types what they want in plain English &mdash; a thing to add, or, as here, how the room should <em>feel</em>. Unity can't act on that sentence directly. It always sends the cursor position too, so a request that says &ldquo;here&rdquo; still has a real meaning.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="pr-data">request: <span class="pr-hl">"make it more tense near the door"</span>
cursor:  floor cell (5, 4)  <span class="pr-dim">(sent anyway, unused by this request)</span></pre>
        </div>
      </details>
    </div>
    <div class="pr-step">
      <div class="pr-step-head"><span class="pr-step-num">2</span><h3>Unity packs a message for the LLM</h3><span class="pr-step-who">Unity &rarr; LLM</span></div>
      <p>The LLM has no access to the game, so everything it needs travels in the message: the rules and the exact format to reply in, the full list of assets the game owns, and the room as it stands right now. The room itself doubles as a worked example of the format.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="pr-data-label">Fixed part (the same every request, so it is cached)</div>
<pre class="pr-data"><span class="pr-dim">Rules:</span>   reply with ONE JSON object in this format &hellip;
         never block the doorway, keep every cell reachable &hellip;
<span class="pr-dim">Format:</span>  { gridSize, walls, props[], lighting, reactions[] &hellip; }
<span class="pr-dim">Assets:</span>  bedSingle_NE, bookcaseOpen_NW, chair_NE, chairDesk_NE,
         desk_NW, tableCross_NE &hellip; <span class="pr-dim">(560 furniture names)</span>
<span class="pr-dim">Audio:</span>   normal (228s), <span class="pr-hl">tense</span> (190s), laugh (1.4s), cry (12s) &hellip;</pre>
<div class="pr-data-label">Changing part (this request)</div>
<pre class="pr-data"><span class="pr-dim">Current room:</span>
{ "gridSize": 8,
  "walls": { "doorIndex": 6 },
  "props": [
    { "name": "Bed",   "sprite": "bedSingle_NE",  "gx": 0.5, "gy": 0.5 },
    { "name": "Table", "sprite": "tableCross_NE", "gx": 4.5, "gy": 4.5 }
  ],
  "lighting": { "globalIntensity": 0.95, "globalColor": "#D9E0FF" },
  "reactions": [] }
<span class="pr-dim">Cursor:</span>  the user's cursor is on floor cell (5, 4)
<span class="pr-dim">Request:</span> make it more tense near the door</pre>
        </div>
      </details>
    </div>
    <div class="pr-step">
      <div class="pr-step-head"><span class="pr-step-num">3</span><h3>The LLM rewrites the whole room</h3><span class="pr-step-who">LLM &rarr; Unity</span></div>
      <p>This is the translation step. The LLM doesn't send a picture or an instruction like &ldquo;turn the lights down&rdquo;; it sends the entire room description back with the change applied. Here the change is a <em>rule</em>, not an object: it turns a feeling into numbers &mdash; how close counts as near, how dark, which track, how fast the heartbeat &mdash; and copies everything else through untouched.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="pr-data">{ "gridSize": 8,
  "walls": { "doorIndex": 6 },
  "props": [
    { "name": "Bed",   "sprite": "bedSingle_NE",  "gx": 0.5, "gy": 0.5 },
    { "name": "Table", "sprite": "tableCross_NE", "gx": 4.5, "gy": 4.5 }
  ],
  "lighting": { "globalIntensity": 0.95, "globalColor": "#D9E0FF" },
  "reactions": [                                   <span class="pr-dim">&larr; all that is new</span>
    <span class="pr-hl">{ "name": "DoorTension", "targetProp": "Door",</span>
    <span class="pr-hl">  "farDistance": 6, "nearDistance": 1.5,</span>
    <span class="pr-hl">  "nearMood": { "globalIntensity": 0.25, "globalColor": "#5A6B99",</span>
    <span class="pr-hl">                "ambienceClip": "tense", "audioPitch": 0.85,</span>
    <span class="pr-hl">                "pulseRate": 2.4 } }</span>
  ] }</pre>
        </div>
      </details>
    </div>
    <div class="pr-step">
      <div class="pr-step-head"><span class="pr-step-num">4</span><h3>Unity checks the answer before using it</h3><span class="pr-step-who">Unity</span></div>
      <p>The LLM is never trusted blindly. Unity confirms every asset name is one it actually owns, every number is inside its allowed range, and a reaction points at something that really exists &mdash; a rule aimed at a missing target would sit silently dead, which is worse than being rejected. If anything fails, the room is left exactly as it was and the player is told why.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="pr-data-label">Valid answer</div>
<pre class="pr-data"><span class="pr-hl">&#10003;</span> "Door" is a target the room understands, and this room has a doorway
<span class="pr-hl">&#10003;</span> farDistance 6 is greater than nearDistance 1.5
<span class="pr-hl">&#10003;</span> "tense" is a real clip in the audio folder
<span class="pr-hl">&#10003;</span> intensity 0.25 is within 0&ndash;4, pulse 2.4 within 0&ndash;8, pitch 0.85 within 0.5&ndash;2
<span class="pr-hl">&#10003;</span> every floor cell can still reach the door
&rarr; approved, build it</pre>
<div class="pr-data-label">Rejected answer (room stays unchanged)</div>
<pre class="pr-data">Rejected (2); room unchanged:
- reactions[0] 'DoorTension' targets prop 'Doorframe', which is not in props.
  Use "Door" to target the exit.
- reactions[0] 'DoorTension'.nearMood.ambienceClip 'suspense' is not in the
  audio folder.</pre>
        </div>
      </details>
    </div>
    <div class="pr-step">
      <div class="pr-step-head"><span class="pr-step-num">5</span><h3>Unity builds the room from its own assets</h3><span class="pr-step-who">Unity</span></div>
      <p>Unity clears the old room and rebuilds it line by line from the new description. Every name is looked up in the library that ships with the game, so the track that plays is Unity's own file &mdash; the LLM only chose which one. The reaction is wired to the doorway cell and handed to the driver that runs each frame. The description is also saved, so the exact same room can be rebuilt later.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="pr-data"><span class="pr-dim">description says</span>           <span class="pr-dim">Unity looks it up</span>          <span class="pr-dim">and uses it</span>
"sprite": "bedSingle_NE"  &rarr;  bedSingle_NE.png        &rarr;  floor cell (0.5, 0.5)
"ambienceClip": "normal"  &rarr;  normal.mp3              &rarr;  looping background
<span class="pr-hl">"ambienceClip": "tense"</span>   &rarr;  <span class="pr-hl">tense.mp3</span>               &rarr;  held ready to fade in
<span class="pr-hl">"targetProp": "Door"</span>      &rarr;  <span class="pr-hl">doorway on wall 6</span>       &rarr;  the cell to measure from
<span class="pr-dim">saved to</span> Specs/DefaultRoom.json</pre>
        </div>
      </details>
    </div>
    <div class="pr-step">
      <div class="pr-step-head"><span class="pr-step-num">6</span><h3>The room reacts as the player moves</h3><span class="pr-step-who">Unity &rarr; User</span></div>
      <p>Nothing visible changed on the screen, because a mood request isn't a one-off edit &mdash; it's a rule that lives on. Every frame, Unity measures how far the player is from the doorway, turns that into a strength between 0 and 1, and blends the lights, the music and a heartbeat toward the tense mood as they get closer. Nothing is rebuilt; only those values move, so it stays smooth however big the room is.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="pr-data-label">What Unity does with the rule, every frame</div>
<pre class="pr-data"><span class="pr-dim">distance to the door &rarr; strength &rarr; what the player gets</span>
6.0 cells or more  &rarr; strength 0.0 &rarr; normal lighting, "normal" music
3.8 cells          &rarr; strength 0.5 &rarr; dimmer and cooler, music crossfading
1.5 cells or less  &rarr; strength <span class="pr-hl">1.0</span> &rarr; dark blue, "tense" music, heartbeat 2.4/s</pre>
<div class="pr-data-label">The same rule the other way round</div>
<pre class="pr-data">walking away from the door runs the blend backwards, so the room
relaxes as smoothly as it tightened &mdash; no rebuild either way.</pre>
        </div>
      </details>
    </div>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Behind the Scenes"
      title="Challenges &amp; solutions"
      lead="The engineering decisions that keep a language model's output buildable, coherent, and cheap to iterate on."
  %}

  <div class="apple-cs">
    {% include apple/cs_card.liquid
        label="Structured Output"
        challenge_title="The RoomSpec schema is too large to force through a tool call."
        challenge_body="Forcing a tool_choice makes the Claude API compile the schema into a decoding grammar, which guarantees valid JSON shape, but RoomSpec, with its nested wall, prop, lighting, audio and reaction arrays, is too large for that to fit."
        solution_body="The schema is given to the model as text in the system prompt instead, and the reply is scanned for the first complete JSON object with a brace-depth counter that tracks string state so quoted braces can't end the scan early, tolerating a stray sentence or markdown fence around the JSON. Nothing about correctness is assumed from this step: it only extracts text. RoomSpecValidator, run independently afterwards, is what actually guarantees a buildable room."
    %}
    {% include apple/cs_card.liquid
        label="Room Integrity"
        challenge_title="A generated edit could wall off part of the room or seal the exit."
        challenge_body="Asking the model to add interior walls or swap wall panels for windows creates an easy failure mode: a row of interior walls with no gap, or an override that happens to land on the doorway panel, produces a room the player cannot fully reach or leave."
        solution_body="The system prompt states the rule explicitly: always leave at least one gap, never cover the doorway. But the guarantee doesn't rest on the model following instructions. RoomSpecValidator independently walks the grid and rejects any spec where a walkable cell is not reachable from the doorway by orthogonal steps, or where an override targets the door panel, before the spec is ever allowed to become a scene."
    %}
    {% include apple/cs_card.liquid
        label="Colour"
        challenge_title="A multiply tint can only darken, so 'make it grey' or 'make it brighter' isn't solvable by tint alone."
        challenge_body="The art is flat-shaded in warm sandy base tones with no recoloured sprite variants, and every colour change goes through tint = result / base multiplication. A request for a neutral grey floor or a brighter room has no tint value that reaches it if approached naively."
        solution_body="The system prompt teaches the model the exact base hex colours for floor, walls and trim, and the divide-by-base arithmetic to reach a target colour, including the reminder that a warm base needs a blue-heavy tint to read as neutral grey. For anything brighter than the base, the model is pointed at lighting.globalIntensity instead of tint, since multiplication alone can never lighten."
    %}
    {% include apple/cs_card.liquid
        label="Token Cost"
        challenge_title="The schema, placement rules, and full sprite/audio catalogues are a lot of fixed overhead per request."
        challenge_body="An authoring session is iterative (dozens of small requests against the same room), and resending the full schema and catalogue as plain text on every single one would make each iteration slow and expensive for no reason, since none of it changes between requests."
        solution_body="The system block (schema, rules, catalogues) is marked for Anthropic's ephemeral prompt caching, since it's byte-identical across requests within a session. Only the user prompt (the current spec as JSON, the cursor position, and the new request) changes turn to turn, so each iteration after the first only pays for what's actually new."
    %}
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
          full="/assets/img/portfolio/pcg/pcg-play.png"
          thumb="/assets/img/portfolio/pcg/pcg-play.png"
          loading="eager"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Play mode: a generated room built from a RoomSpec</figcaption>
    </figure>
    <figure class="apple-shot">
      {% include image_fancybox.liquid
          full="/assets/img/portfolio/pcg/pcg-edit.png"
          thumb="/assets/img/portfolio/pcg/pcg-edit.png"
          loading="lazy"
          category="screen captures"
      %}
      <figcaption class="apple-shot-caption">Edit mode: cursor-targeted prompt panel for requesting changes to the room</figcaption>
    </figure>
  </div>
</section>

<section class="apple-section" id="demo">
  {% include apple/section_head.liquid
      eyebrow="Demo"
      title="See it in action"
      lead="A short recording of prompt-driven room generation and editing end to end."
  %}

  <div class="apple-video-frame">
    {% include video.liquid
        path="assets/video/pcg-demo.mp4"
        class="apple-video"
        poster="/assets/img/portfolio/pcg/pcg-play.png"
        controls=true
        muted=true
        loop=false
        title="PromptRoom demo: prompt-driven isometric room generation"
    %}
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Unity URP 2D</span>
    <span class="apple-tag">C#</span>
    <span class="apple-tag">Claude API (Messages)</span>
    <span class="apple-tag">Anthropic Prompt Caching</span>
    <span class="apple-tag">JsonUtility</span>
    <span class="apple-tag">Custom Editor Windows</span>
    <span class="apple-tag">UnityWebRequest</span>
    <span class="apple-tag">Schema Validation</span>
  </div>
</section>
