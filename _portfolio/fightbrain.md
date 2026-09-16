---
layout: page
title: FightBrain <br> <em>Rule-Based AI vs PPO</em>
img: assets/img/portfolio/fightbrain/ppo-600k-poster.jpg
permalink: /fightbrain/
importance: 3
category: Projects - Game AI
description: "A 2D arena fighter where a hand-written rule-based AI fights a PPO agent trained with Unity ML-Agents."
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
  .mr-intro-shot { max-width: 560px; margin: 1.25rem auto 0; }
  .fb-diagram-title { max-width: 880px; margin: 3rem auto 0.75rem; text-align: center; }
  .fb-diagram-title h3 { margin: 0; font-size: 1.35rem; font-weight: 600; }
  .fb-diagram-title p { margin: 0.35rem 0 0; color: var(--apple-text-sub); }
  .fb-steps { max-width: 880px; margin: 1.5rem auto 0; display: grid; gap: 1rem; }
  .fb-step { border: 1px solid var(--apple-border); border-radius: var(--apple-radius-lg); background: var(--apple-surface-alt); padding: 1.25rem 1.5rem; }
  .fb-step-head { display: flex; align-items: baseline; gap: 0.75rem; }
  .fb-step-num { flex-shrink: 0; width: 1.75rem; height: 1.75rem; border-radius: 50%; background: var(--apple-accent); color: #fff; font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; }
  .fb-step h3 { margin: 0; font-size: 1.05rem; font-weight: 600; }
  .fb-step-who { font-size: 0.75rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--apple-text-sub); margin-left: auto; }
  .fb-step p { margin: 0.6rem 0 0 2.5rem; color: var(--apple-text-sub); line-height: 1.6; }
  .fb-step .apple-details { margin: 0.9rem 0 0 2.5rem; background: var(--apple-surface); }
  .fb-step .apple-details > summary { padding: 0.65rem 1rem; }
  .fb-step .apple-details-body { padding: 0 1rem 1rem; }
  .fb-data { margin: 0; padding: 0.9rem 1rem; border-radius: 8px; border: 1px solid var(--apple-border); background: var(--apple-surface-alt); font-family: var(--apple-mono); font-size: 0.8rem; line-height: 1.55; white-space: pre; overflow-x: auto; color: var(--apple-text); }
  .fb-data .fb-hl { color: var(--apple-accent); font-weight: 600; }
  .fb-data .fb-dim { color: var(--apple-text-sub); }
  .fb-data-label { font-size: 0.75rem; font-weight: 600; color: var(--apple-text-sub); margin: 0.75rem 0 0.35rem; }
  .fb-data-label:first-child { margin-top: 0; }
  @media (max-width: 600px) { .fb-step p, .fb-step .apple-details { margin-left: 0; } .fb-step-who { display: none; } }
---

{% include apple/hero.liquid
    eyebrow="Game AI · Reinforcement learning experiment"
    title="FightBrain"
    subtitle="A small 2D arena fighter built to compare two kinds of game AI on equal terms: a hand-written rule-based fighter and a Proximal Policy Optimisation (PPO) agent trained against it with Unity ML-Agents. Both press exactly the same four buttons."
    meta="!Deep Reinforcement Learning,Unity ML-Agents,PPO,Rule-Based AI"
    tech="Unity 6,C#,Unity ML-Agents 4.0,PyTorch,Inference Engine,Python"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">FightBrain</span> is a deliberately small 2D arena: one platform, two fighters, four buttons. The question it asks is simple: how far does a reinforcement learning agent get, with a small training budget, against an opponent that was designed by hand for exactly this game?
  </p>
  <p>
    The fighting code is shared by both sides. A human, the rule-based AI and the PPO agent all drive the character through the same input seam, so neither AI gets extra speed, reach or information the other can't use.
    <a href="https://github.com/Dilandds/FightBrain" target="_blank">Source on GitHub</a>
  </p>
</div>

<figure class="apple-shot mr-intro-shot">
  <a href="/assets/img/portfolio/fightbrain/ppo-600k-poster.jpg" data-fancybox="gameplay">
    <img
      src="/assets/img/portfolio/fightbrain/ppo-600k-poster.jpg"
      class="img-fluid rounded z-depth-1"
      alt="FightBrain arena: the blue rule-based fighter on the left and the red PPO fighter mid-swing, with health bars and round score in the top corners"
      loading="eager"
    />
  </a>
  <figcaption class="apple-shot-caption">The arena mid-round: the rule-based AI (blue, left) against PPO (red), which is swinging. Health and round score sit in the corners.</figcaption>
</figure>

<section class="apple-section">
  {% include apple/section_head.liquid
      title="Game Mechanics"
      lead="Four discrete actions, one platform, and a few rules that make every hit matter."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">1</span>
      <h3>Four actions</h3>
      <p>Move left, move right, jump, attack. Nothing else: no combos and no special moves. The small action space keeps the fight readable and makes the game a fair test for learning agents.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">2</span>
      <h3>Hitbox attack</h3>
      <p>An attack checks a small box in front of the fighter (0.7 × 0.5 units) on the frame it is pressed. A hit deals 10 of 100 HP. Attacks have a 0.35 s cooldown, and every swing draws a colored slash: blue for the rule-based AI, red for PPO.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">3</span>
      <h3>Knockback that grows</h3>
      <p>Hits shove the target away and pop them up. Knockback rises as health falls, from about 0.7 units at full health to about 5 units near zero, so a losing fighter is easily launched off the stage.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">4</span>
      <h3>Stun and invincibility</h3>
      <p>A fighter who is hit is stunned for 0.25 s and can't be hit again for 0.4 s, shown as a fading flash. Hits can't chain instantly, and the fighter who lands first wins the exchange.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">5</span>
      <h3>Rounds and ring-outs</h3>
      <p>A round ends on a knockout, either health reaching 0 or falling off the platform, or when the clock runs out, in which case more health wins. The demos play exactly five rounds and show the final score.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Rule-Based AI"
      title="A priority list, checked ten times a second"
      lead="No learning and no search. A short list of if-then rules, taken in priority order, plus an edge guard that runs every frame."
  %}

  <div class="apple-overview">
    <p>
      Every 0.12 s the rule-based fighter reads a few numbers: the distance to the opponent, its own health, when it was last hit, and whether its attack is ready. It then takes the first rule that matches:
    </p>
    <table>
      <thead>
        <tr><th>Priority</th><th>Condition</th><th>Action</th></tr>
      </thead>
      <tbody>
        <tr><td>Retreat</td><td>Hit in the last 0.6 s and at 30% health or less</td><td>Move away from the opponent</td></tr>
        <tr><td>Attack</td><td>Opponent within attack reach and at roughly the same height</td><td>Turn to face them; swing when the attack is ready and the opponent isn't invincible (70% chance per decision)</td></tr>
        <tr><td>Chase</td><td>Otherwise</td><td>Walk toward the opponent; jump if they are well above</td></tr>
        <tr><td>Edge guard</td><td>Every frame, regardless of the above</td><td>Stop 0.6 units short of an edge; steer back if knocked off</td></tr>
      </tbody>
    </table>
    <p>
      The 0.12 s decision interval and the 70% swing chance are there on purpose, so the AI reacts a moment late and doesn't hit on the exact frame an opponent steps into range.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="PPO Agent"
      title="Learning the same game from reward alone"
      lead="The PPO fighter starts knowing nothing. It sees a small vector describing both fighters and learns which buttons lead to won rounds."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">O</span>
      <h3>What it sees</h3>
      <p>18 numbers, normalised to −1…1: its own position, velocity and distance to each edge; the opponent's relative position; both fighters' health, facing and invincibility; whether it is grounded, stunned or on cooldown; and the time left in the round.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">A</span>
      <h3>What it can do</h3>
      <p>Three discrete action branches: move (none, left, right), jump (yes or no) and attack (yes or no). It decides 10 times per second of game time, and each press is held until the character reads it, so no input is lost at high simulation speeds.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">R</span>
      <h3>How it is rewarded</h3>
      <p>+1 for winning a round and −1 for losing it. +0.1 for every hit landed and −0.1 for every hit taken. An extra −0.5 for walking off the stage without being hit, and a tiny cost for each decision so stalling never pays.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">T</span>
      <h3>How it was trained</h3>
      <p>One episode is one round. Two headless copies of the game ran at 20× speed against the rule-based AI. PPO used a 2 × 128 network, batch 1,024, buffer 10,240, learning rate 3e-4 decaying linearly, γ 0.99 and λ 0.95. <strong>1M steps took 19 minutes</strong> on an 8 GB M3 MacBook.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">C</span>
      <h3>How far each update can move</h3>
      <p>PPO <strong>clips</strong> every update: an action&rsquo;s probability can change by at most 20% at a time (the ratio of new to old probability is held between 0.8 and 1.2, &epsilon; = 0.2). If attacking had a 30% chance and paid off, one update can raise it to about 36%, not 90%. ML-Agents applies the same limit to the value estimate, so one lucky round can&rsquo;t rewrite what the agent has learned.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Architecture"
      title="A fight, the training, and the trained model"
      lead="Three separate stages, shown one at a time: how a single decision plays out in a fight, how PPO was trained on thousands of those fights, and how the trained model is then used on its own."
  %}
  <div class="fb-diagram-title">
    <h3>1 &middot; The fight &mdash; every decision</h3>
    <p>What both AIs do, many times a second, in every match.</p>
  </div>
  <figure class="apple-shot">
    <svg viewBox="0 0 1060 430" role="img" aria-label="Diagram: one decision in a fight. The rule-based AI and the PPO agent each look at the arena, decide, and press the same four buttons. Both drive identical characters, which move, swing and apply knockback. The round tracks knockouts, ring-outs and the clock, and sends a reward back to the PPO agent only." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs><marker id="fb-a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path></marker></defs>
      <rect x="40" y="70" width="230" height="110" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="155" y="115" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">RULE-BASED AI</text>
      <text x="155" y="135" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">a short priority list,</text>
      <text x="155" y="150" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">checked every 0.12 s</text>
      <rect x="40" y="260" width="230" height="110" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="155" y="305" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">PPO AGENT</text>
      <text x="155" y="325" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">a neural network,</text>
      <text x="155" y="340" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">decides every 0.1 s</text>
      <rect x="360" y="165" width="190" height="110" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="455" y="210" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Same four buttons</text>
      <text x="455" y="230" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">left &middot; right</text>
      <text x="455" y="245" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">jump &middot; attack</text>
      <rect x="640" y="165" width="180" height="110" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="730" y="210" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">The character</text>
      <text x="730" y="230" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">movement, hitbox,</text>
      <text x="730" y="245" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">damage, knockback</text>
      <rect x="900" y="165" width="140" height="110" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="970" y="210" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">The round</text>
      <text x="970" y="230" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">knockout, ring-out,</text>
      <text x="970" y="245" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">or the clock</text>
      <polyline points="730,165 730,30 155,30 155,66" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#fb-a1)"></polyline>
      <text x="440" y="22" text-anchor="middle" font-size="11" fill="currentColor">what it sees: distance, health, cooldown</text>
      <polyline points="730,275 730,320 274,320" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#fb-a1)"></polyline>
      <text x="500" y="312" text-anchor="middle" font-size="11" fill="currentColor">what it sees: 18 numbers</text>
      <line x1="270" y1="125" x2="356" y2="205" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a1)"></line>
      <line x1="270" y1="315" x2="356" y2="235" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a1)"></line>
      <line x1="550" y1="220" x2="636" y2="220" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a1)"></line>
      <text x="593" y="210" text-anchor="middle" font-size="11" fill="currentColor">presses</text>
      <line x1="820" y1="220" x2="896" y2="220" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a1)"></line>
      <text x="858" y="210" text-anchor="middle" font-size="11" fill="currentColor">hits</text>
      <polyline points="970,275 970,400 155,400 155,374" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a1)"></polyline>
      <text x="560" y="392" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">reward: +1 win, &minus;1 loss, &plusmn;0.1 per hit &mdash; PPO only</text>
      <g font-size="11" font-weight="700" text-anchor="middle"><circle cx="155" cy="50" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="155" y="54" fill="#fff">1</text><circle cx="318" cy="180" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="318" y="184" fill="#fff">2</text><circle cx="593" cy="240" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="593" y="244" fill="#fff">3</text><circle cx="858" cy="240" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="858" y="244" fill="#fff">4</text><circle cx="970" cy="340" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="970" y="344" fill="#fff">5</text></g>
    </svg>
    <figcaption class="apple-shot-caption">Both AIs press the same buttons on identical characters. The only thing that differs is how the decision is made &mdash; and only PPO gets a reward back</figcaption>
  </figure>
  <div class="fb-steps">
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">1</span><h3>Each fighter looks at the arena</h3><span class="fb-step-who">Both AIs</span></div>
      <p>Neither AI sees the screen. The rule-based AI reads four facts about the fight. The PPO agent is given 18 numbers describing both fighters and the round, all scaled to a similar range so no single value dominates what the network learns.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="fb-data-label">Rule-based AI reads</div>
<pre class="fb-data">distance to the opponent      own health
when it was last hit          is its attack ready</pre>
<div class="fb-data-label">PPO agent receives 18 numbers</div>
<pre class="fb-data">own position (x, y)            own velocity (x, y)
distance to left edge          distance to right edge
opponent position, relative (x, y)
own health        opponent health
own facing        opponent facing
own invincible    opponent invincible
grounded          stunned           attack on cooldown
time left in the round</pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">2</span><h3>Each fighter decides what to do</h3><span class="fb-step-who">Both AIs</span></div>
      <p>The rule-based AI goes down a short list and takes the first rule that fits. The PPO network outputs three separate choices at once: which way to move, whether to jump and whether to attack. Nobody wrote PPO&rsquo;s choices &mdash; it learned them from rewards alone.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="fb-data-label">Rule-based AI: first matching rule wins</div>
<pre class="fb-data">1  <span class="fb-hl">Retreat</span>    hit in the last 0.6 s and health &le; 30%   &rarr; move away
2  <span class="fb-hl">Attack</span>     opponent in reach, similar height          &rarr; swing (70% chance)
3  <span class="fb-hl">Chase</span>      anything else                              &rarr; walk towards, jump if above
   <span class="fb-hl">Edge guard</span> every frame                                &rarr; stop 0.6 short of the edge</pre>
<div class="fb-data-label">PPO network: three choices in one output</div>
<pre class="fb-data">move     none / <span class="fb-hl">left</span> / right
jump     <span class="fb-hl">no</span> / yes
attack   no / <span class="fb-hl">yes</span></pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">3</span><h3>Both press exactly the same buttons</h3><span class="fb-step-who">Both AIs &rarr; Character</span></div>
      <p>This is what keeps the comparison fair. Both AIs send their decision through the same input a human player uses, into identical character code. Neither side gets extra speed, reach or information. PPO&rsquo;s presses are held until the character reads them, so no action is lost when training runs the game at 20&times; speed.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">rule-based AI  &rarr;  { move: left, jump: false, attack: true }  &rarr;  character
PPO agent      &rarr;  { move: left, jump: false, attack: true }  &rarr;  character
<span class="fb-dim">same shape, same character code, same rules of the game</span></pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">4</span><h3>The character resolves the swing</h3><span class="fb-step-who">Character</span></div>
      <p>A swing checks a small box in front of the fighter on the frame it&rsquo;s pressed. A hit takes health, briefly stuns and knocks the other fighter back. Knockback grows as health drops, so a fighter who falls behind gets pushed further &mdash; and a small lead can turn into a ring-out.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">hitbox        0.7 &times; 0.5 in front of the fighter
damage        10 of 100 health
cooldown      0.35 s between swings
stun          0.25 s after being hit
invincible    0.4 s after being hit
knockback     force 5 at full health  &rarr;  <span class="fb-hl">14</span> near zero</pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">5</span><h3>The round decides &mdash; and rewards PPO</h3><span class="fb-step-who">Round &rarr; PPO</span></div>
      <p>A round ends by knockout, by falling off the platform, or when the clock runs out, where more health wins. Only PPO is told how well it did, as a reward. The tiny cost per decision stops it learning to stall until the clock runs down.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">win the round          <span class="fb-hl">+1.0</span>
lose the round         &minus;1.0
land a hit             +0.1
take a hit             &minus;0.1
fall off by itself     &minus;0.5
every decision         &minus;0.0005   <span class="fb-dim">so stalling never pays</span></pre>
<div class="fb-data-label">Example: a round PPO wins</div>
<pre class="fb-data">5 hits landed (+0.5), 3 taken (&minus;0.3), won (+1.0), 200 decisions (&minus;0.1)
total reward = <span class="fb-hl">+1.1</span></pre>
        </div>
      </details>
    </div>
  </div>
  <div class="fb-diagram-title">
    <h3>2 &middot; Training &mdash; once, before the demo</h3>
    <p>The game and a Python trainer work together until the network has learned from a million steps.</p>
  </div>
  <figure class="apple-shot">
    <svg viewBox="0 0 1060 290" role="img" aria-label="Diagram: training. A training build of the game runs two copies with no graphics at 20 times speed. Every 0.1 seconds of game time each copy sends the PPO agent's observations and reward to the Python trainer and receives an action back. The trainer updates the network in batches, saves a snapshot every 100,000 steps, and a progress script compares the snapshots to pick the best one." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs><marker id="fb-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path></marker></defs>
      <rect x="30" y="80" width="230" height="130" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="145" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">UNITY GAME</text>
      <text x="145" y="148" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">training build, no graphics</text>
      <text x="145" y="163" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">2 copies at 20&times; speed</text>
      <text x="145" y="178" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">PPO vs the rule-based AI</text>
      <rect x="400" y="80" width="220" height="130" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="510" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">PYTHON TRAINER</text>
      <text x="510" y="148" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">Unity ML-Agents</text>
      <text x="510" y="163" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">PPO: learns from reward</text>
      <text x="510" y="178" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">updates in batches</text>
      <path d="M680,90 v100 a80,12 0 0 0 160,0 v-100" fill="none" stroke="currentColor" stroke-width="1.5"></path>
      <ellipse cx="760" cy="90" rx="80" ry="12" fill="none" stroke="currentColor" stroke-width="1.5"></ellipse>
      <text x="760" y="124" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Snapshots</text>
      <text x="760" y="142" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">one every 100k steps</text>
      <text x="760" y="156" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">saved as .onnx</text>
      <rect x="900" y="80" width="140" height="130" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="970" y="135" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Pick the best</text>
      <text x="970" y="155" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">compare win rate,</text>
      <text x="970" y="170" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">hits landed, taken</text>
      <line x1="260" y1="125" x2="396" y2="125" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a2)"></line>
      <text x="328" y="115" text-anchor="middle" font-size="11" fill="currentColor">what it saw + reward</text>
      <line x1="400" y1="170" x2="264" y2="170" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a2)"></line>
      <text x="332" y="190" text-anchor="middle" font-size="11" fill="currentColor">action to take</text>
      <line x1="620" y1="145" x2="676" y2="145" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a2)"></line>
      <line x1="840" y1="145" x2="896" y2="145" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a2)"></line>
      <g font-size="11" font-weight="700" text-anchor="middle"><circle cx="145" cy="240" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="145" y="244" fill="#fff">1</text><circle cx="328" cy="145" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="328" y="149" fill="#fff">2</text><circle cx="510" cy="240" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="510" y="244" fill="#fff">3</text><circle cx="648" cy="165" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="648" y="169" fill="#fff">4</text><circle cx="970" cy="240" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="970" y="244" fill="#fff">5</text></g>
    </svg>
    <figcaption class="apple-shot-caption">Done once, before any demo. 1 million steps took 19 minutes on an 8 GB M3</figcaption>
  </figure>
  <div class="fb-steps">
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">1</span><h3>Run the game fast, without graphics</h3><span class="fb-step-who">Unity</span></div>
      <p>Training needs millions of decisions, so a separate training build runs two copies of the arena at once, with no graphics, at twenty times normal speed. PPO fights the rule-based AI in every round.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">mlagents-learn Training/config/moodrival_ppo.yaml \
  --env=Builds/ArenaTraining.app \
  --num-envs=<span class="fb-hl">2</span> --no-graphics --time-scale=<span class="fb-hl">20</span>
<span class="fb-dim">about 860 steps a second</span></pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">2</span><h3>Unity and Python talk every 0.1 seconds</h3><span class="fb-step-who">Unity &harr; Python</span></div>
      <p>Every tenth of a second of game time, the PPO fighter sends the trainer what it saw and the reward it earned since the last decision. The trainer sends back the action to take. The game and the learning run as separate programs, connected by a local network link.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">Unity  &rarr;  Python   what it saw: [0.42, -0.10, 0.05, &hellip; 18 numbers]
                   reward since last decision: <span class="fb-hl">+0.0995</span>   <span class="fb-dim">(landed a hit)</span>
Python &rarr;  Unity    action: move <span class="fb-hl">right</span>, jump no, attack <span class="fb-hl">yes</span>
<span class="fb-dim">example values</span></pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">3</span><h3>The trainer learns in batches</h3><span class="fb-step-who">Python</span></div>
      <p>The trainer collects about ten thousand of these exchanges, then adjusts the network so that actions which led to more reward become more likely. PPO limits how much the network can change in one update, which keeps learning stable instead of swinging wildly.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">network         2 layers of 128 units
collect         10,240 steps before each update
batch size      1,024
passes          3 over each collection
learning rate   0.0003, decreasing over training
max change      <span class="fb-hl">20%</span> per update   <span class="fb-dim">(PPO's clip, epsilon = 0.2)</span></pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">4</span><h3>Save a snapshot every 100,000 steps</h3><span class="fb-step-who">Python</span></div>
      <p>Instead of keeping only the final network, a snapshot is saved every 100,000 steps and all of them are kept. That turned out to matter, because the final one wasn&rsquo;t the best.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">MoodRivalFighter-299952.onnx
MoodRivalFighter-599988.onnx    <span class="fb-hl">&larr; best</span>
MoodRivalFighter-1000025.onnx   <span class="fb-dim">final, but weaker</span>
<span class="fb-dim">20 kept in total</span></pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">5</span><h3>Pick the best snapshot, not the last</h3><span class="fb-step-who">Progress script</span></div>
      <p>A small script reads the training logs and lists how each snapshot performed. Win rate climbed until about 600,000 steps and then slipped, so the 600k snapshot was chosen for the demo and the evaluation.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">steps          round win rate   hits landed   hits taken
0 &ndash; 100k          0.6%             2.1           6.4
300k &ndash; 400k       7.8%             4.8           8.8
500k &ndash; 600k      <span class="fb-hl">12.5%</span>             5.5           8.6
900k &ndash; 1M        11.4%             5.1           8.7</pre>
        </div>
      </details>
    </div>
  </div>
  <div class="fb-diagram-title">
    <h3>3 &middot; Using the trained model &mdash; after training</h3>
    <p>The chosen snapshot plays on its own, with no Python, for the demo and the evaluation.</p>
  </div>
  <figure class="apple-shot">
    <svg viewBox="0 0 1060 290" role="img" aria-label="Diagram: using the trained model. The chosen 600k snapshot is copied back into the Unity project and runs inside the game with no Python. It is used in two scenes: a demo scene that records five rounds to video at normal speed, and an evaluation scene that plays 100 matches at 10 times speed and writes one spreadsheet row per match." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs><marker id="fb-a3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path></marker></defs>
      <path d="M30,95 v100 a100,12 0 0 0 200,0 v-100" fill="none" stroke="currentColor" stroke-width="1.5"></path>
      <ellipse cx="130" cy="95" rx="100" ry="12" fill="none" stroke="currentColor" stroke-width="1.5"></ellipse>
      <text x="130" y="129" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">Best snapshot</text>
      <text x="130" y="147" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">the 600k model</text>
      <text x="130" y="161" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">copied into the project</text>
      <rect x="330" y="90" width="230" height="130" rx="14" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="445" y="138" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">UNITY GAME</text>
      <text x="445" y="158" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">model runs inside the game</text>
      <text x="445" y="173" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">no Python needed</text>
      <text x="445" y="188" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">PPO vs the rule-based AI</text>
      <rect x="700" y="30" width="330" height="100" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="865" y="70" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Demo</text>
      <text x="865" y="90" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">5 rounds at normal speed</text>
      <text x="865" y="105" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">recorded to video</text>
      <rect x="700" y="170" width="330" height="100" rx="12" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="865" y="210" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Evaluation</text>
      <text x="865" y="230" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">100 matches at 10&times; speed</text>
      <text x="865" y="245" text-anchor="middle" font-size="11" fill="var(--apple-text-sub, currentColor)">one spreadsheet row per match</text>
      <line x1="230" y1="155" x2="326" y2="155" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a3)"></line>
      <text x="278" y="145" text-anchor="middle" font-size="11" fill="currentColor">load</text>
      <polyline points="560,130 630,130 630,80 696,80" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a3)"></polyline>
      <polyline points="560,180 630,180 630,220 696,220" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#fb-a3)"></polyline>
      <g font-size="11" font-weight="700" text-anchor="middle"><circle cx="278" cy="175" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="278" y="179" fill="#fff">1</text><circle cx="660" cy="60" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="660" y="64" fill="#fff">2</text><circle cx="660" cy="250" r="10" fill="var(--apple-accent, #0071e3)"></circle><text x="660" y="254" fill="#fff">3</text></g>
    </svg>
    <figcaption class="apple-shot-caption">After training, the network is just a file the game loads. The same model feeds both the recorded demo and the 100-match evaluation</figcaption>
  </figure>
  <div class="fb-steps">
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">1</span><h3>Load the model back into Unity</h3><span class="fb-step-who">Unity</span></div>
      <p>The chosen snapshot is copied into the project and attached to the PPO fighter. From here the trained network runs entirely inside the game &mdash; Python is only ever needed for training.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">file            Assets/Models/<span class="fb-hl">PPO_best_600k.onnx</span>
behavior type   Inference Only   <span class="fb-dim">(use the model, don't learn)</span>
also kept       PPO_half_300k.onnx, PPO_final_1M.onnx</pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">2</span><h3>Record a demo</h3><span class="fb-step-who">Demo scene</span></div>
      <p>A demo scene plays five rounds at normal speed and records the game view to video, so the fights can be watched. The demo videos on this page were made this way.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<pre class="fb-data">rounds       5
speed        normal (1&times;)
output       MP4 from Unity Recorder</pre>
        </div>
      </details>
    </div>
    <div class="fb-step">
      <div class="fb-step-head"><span class="fb-step-num">3</span><h3>Measure it properly over 100 matches</h3><span class="fb-step-who">Evaluation scene</span></div>
      <p>Training numbers come from an agent that is still exploring, so they aren&rsquo;t a fair final score. The evaluation scene plays 100 full matches at ten times speed, swapping which side PPO starts on each match, and writes one row per match. The results are in the Findings section below.</p>
      <details class="apple-details">
        <summary>Show the data</summary>
        <div class="apple-details-body">
<div class="fb-data-label">One row of the output (some columns)</div>
<pre class="fb-data">match 1   seed 12345   model PPO_best_600k   PPO side right
winner <span class="fb-hl">Rules</span>   score PPO 0 &ndash; 2 Rules   rounds 3
PPO    hits 16 of 231 swings   accuracy 0.069
Rules  hits 29 of 108 swings   accuracy 0.269</pre>
        </div>
      </details>
    </div>
  </div>
</section>

<section class="apple-section" id="demo">
  {% include apple/section_head.liquid
      eyebrow="Demo"
      title="Three stages of the same agent"
      lead="The same 5-round match against the same rule-based AI (blue). Only the PPO fighter (red) changes."
  %}

  <p class="apple-section-lead">
    A <strong>step</strong> is one decision by the agent (press left, right, jump or attack), not one match. It decides 10 times per second of game time, so a single round is roughly 130–240 steps.
  </p>

  <div class="apple-video-grid">
    <div>
      <div class="apple-video-frame">
        {% include video.liquid
            path="assets/video/fightbrain/untrained.mp4"
            class="apple-video"
            poster="/assets/img/portfolio/fightbrain/untrained-poster.jpg"
            controls=true
            muted=true
            loop=false
            title="FightBrain: untrained PPO vs rule-based AI"
        %}
      </div>
      <p class="apple-media-credit"><strong>Untrained</strong> (0 rounds of practice). Random buttons. It wanders, swings at nothing and loses all five rounds in about half a minute.</p>
    </div>
    <div>
      <div class="apple-video-frame">
        {% include video.liquid
            path="assets/video/fightbrain/ppo-300k.mp4"
            class="apple-video"
            poster="/assets/img/portfolio/fightbrain/ppo-300k-poster.jpg"
            controls=true
            muted=true
            loop=false
            title="FightBrain: PPO after 300k steps vs rule-based AI"
        %}
      </div>
      <p class="apple-media-credit"><strong>300k steps</strong> (~1,800 rounds of practice). It now chases, faces its opponent and lands hits, so rounds last much longer. It still doesn't take a round.</p>
    </div>
    <div>
      <div class="apple-video-frame">
        {% include video.liquid
            path="assets/video/fightbrain/ppo-600k.mp4"
            class="apple-video"
            poster="/assets/img/portfolio/fightbrain/ppo-600k-poster.jpg"
            controls=true
            muted=true
            loop=false
            title="FightBrain: PPO after 600k steps vs rule-based AI"
        %}
      </div>
      <p class="apple-media-credit"><strong>600k steps</strong> (~3,100 rounds of practice). It trades hits on equal terms and finally beats the rule-based AI in round 3.</p>
    </div>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Findings"
      title="How the model's performance developed"
      lead="Measured during training from every round PPO played against the rule-based AI. Round win rate is the headline metric."
  %}

  {% include fightbrain/training_chart.liquid %}

  <div class="apple-grid" style="margin-top: 1.5rem;">
    <article class="apple-card">
      <span class="apple-icon">↑</span>
      <h3>From 0% to real wins</h3>
      <p>Round win rate went from 0.6% in the first 100k steps to 12–14% from 500k onward, peaking at 25% in a single 10k-step window around 550k. That is roughly one round in seven, and the 600k demo shows it happening.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">⚔</span>
      <h3>Offence learned, defence didn't</h3>
      <p>Hits landed per round rose from 2.1 to about 5.5. Hits taken stayed flat at about 8.5 the whole time. PPO learned to attack but never learned to avoid being hit, so it still loses most exchanges.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">⏱</span>
      <h3>Longer rounds</h3>
      <p>Average round length grew from about 13 s to about 24 s. Early on PPO fell off the stage or was knocked out quickly; later it stayed on the platform and fought.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">↘</span>
      <h3>Late regression</h3>
      <p>Progress plateaued after about 600k steps and slipped near the end (11.4% in the last 100k, with some windows back at 2–6%). This is why the 600k checkpoint, not the final 1M model, was used for the trained demo.</p>
    </article>
  </div>

  <div class="apple-video-frame" style="margin-top: 1.5rem;">
    {% include video.liquid
        path="assets/video/fightbrain/evaluation-speedrun.mp4"
        class="apple-video"
        poster="/assets/img/portfolio/fightbrain/evaluation-speedrun-poster.jpg"
        controls=true
        muted=true
        loop=true
        title="FightBrain batch evaluation running at 10x speed"
    %}
  </div>
  <p class="apple-media-credit">The batch evaluation running at 10× speed: matches, knockouts and ring-outs fly past while one CSV row is written per match. The numbers below come from 100 of these.</p>

  <div class="apple-overview" style="margin-top: 1.25rem;">
    <p>
      <strong>Measured over 100 matches.</strong> The chart above comes from training, where the agent is still exploring. To get a firm number, the 600k model played <strong>100 matches</strong> against the rule-based AI in a batch evaluation scene, running deterministically at 10× speed with the starting sides swapped every match and one CSV row written per match.
    </p>
    <table>
      <thead>
        <tr><th></th><th>PPO (600k)</th><th>Rule-based AI</th></tr>
      </thead>
      <tbody>
        <tr><td>Matches won (best of 3)</td><td><strong>5 of 100</strong></td><td>95 of 100</td></tr>
        <tr><td>Rounds won (216 played)</td><td><strong>22 (10.2%)</strong></td><td>193 (89.4%)</td></tr>
        <tr><td>Hits landed per round</td><td>4.6</td><td>8.8</td></tr>
        <tr><td>Attack accuracy</td><td>9%</td><td>43%</td></tr>
        <tr><td>Rounds won by ring-out</td><td>5</td><td>77</td></tr>
      </tbody>
    </table>
    <p>
      <strong>Match wins and round wins are different measures.</strong> Taking a best-of-three match needs two good rounds, so a 10% round win rate works out to roughly 3–5% of matches; the 5% here agrees with the ~10–14% round rate rather than contradicting it.
    </p>
    <p>
      The evaluation also named the single biggest weakness: <strong>accuracy</strong>. PPO connects with 9% of its swings while the rule-based AI connects with 43%, because PPO attacks almost constantly and the rules only swing when the opponent is genuinely in reach. PPO's wins were not flukes: 11 rounds by knockout and 5 by ring-out, including one clean 2–0 match.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Remarks"
      title="Why the rule-based AI is so strong"
      lead="It plays the same game with the same buttons, yet PPO only wins around one round in seven. The advantage comes from design, not from cheating."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">1</span>
      <h3>It was written for this exact ruleset</h3>
      <p>Its attack range is the real hitbox size, its edge guard uses the real platform edges, and it knows to wait out the opponent's invincibility. Everything PPO has to discover by trial and error was written into the rules from day one.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">2</span>
      <h3>First hit wins the exchange</h3>
      <p>A hit stuns for 0.25 s and blocks return hits for 0.4 s. The rule-based AI only swings when the opponent is genuinely in reach, so it connects with <strong>43%</strong> of its attacks against PPO's <strong>9%</strong>, and usually lands first. PPO then has to escape, which the flat 8.5 hits taken per round shows it never learned.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">3</span>
      <h3>Consistent, not stochastic</h3>
      <p>The rules behave the same way every time. PPO's policy is a probability distribution, so even when it "knows" the right move it sometimes presses the wrong one, especially at the edge where one mistake ends the round.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">4</span>
      <h3>Knockback snowballs</h3>
      <p>Knockback grows as health drops, so whoever falls behind gets launched further and further. An opponent that reliably wins early exchanges turns a small lead into a ring-out.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">5</span>
      <h3>A small training budget</h3>
      <p>1M steps and 19 minutes is tiny by reinforcement learning standards, and the reward is sparse: only one round result per episode. More steps, reward shaping for defence, or curriculum training against a weakened rule AI would likely close the gap.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">6</span>
      <h3>Learning slowed down on its own</h3>
      <p>The learning rate was set to decay linearly, and ML-Agents quietly applies that same schedule to the clip and to the exploration bonus. Over the 1M steps the clip shrank from <strong>0.2 to 0.1</strong> (about 0.14 at the 600k model) and the exploration bonus from 0.005 to almost zero. Late in training, PPO could only make small changes and rarely tried anything new, so it stayed locked into its swing-often habit. This is a <em>likely</em> cause of the plateau after 600k, not a proven one: rerunning with <code>epsilon_schedule: constant</code> and <code>beta_schedule: constant</code> would test it.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Behind the Scenes"
      title="AI challenges &amp; solutions"
      lead="The hard parts were about getting a learning agent enough experience, rewarding the right behaviour, and knowing which model to trust."
  %}

  <div class="apple-cs">
    {% include apple/cs_card.liquid
        label="Scale"
        challenge_title="PPO needs thousands of rounds, and real time is far too slow."
        challenge_body="The agent makes 10 decisions per second of game time, so 1M training steps would take about 28 hours of fights played at normal speed. Each round also had intro banners, a round-over pause and celebration effects that add nothing to learning."
        solution_body="Training runs in parallel: two headless copies of the game (no graphics) at 20× speed, both feeding one PPO trainer. A fast mode skips banners, pauses, sounds and hit effects, and rematches automatically. The full 1M steps finished in 19 minutes on a laptop, about 860 steps per second."
    %}
    {% include apple/cs_card.liquid
        label="Late Regression"
        challenge_title="The model got worse near the end of training."
        challenge_body="Round win rate peaked around 550k–600k steps, then drifted down. The last windows fell to 2–6%, so the final 1M model was clearly weaker than an earlier one. With PPO, more training doesn't always mean a better policy."
        solution_body="The trainer config (Training/config/moodrival_ppo.yaml) sets checkpoint_interval: 100000 and keep_checkpoints: 20, so a snapshot is written every 100k steps and none are thrown away. A helper script, Training/watch_progress.py, reads the TensorBoard logs and prints win rate and hits per snapshot, so the model is chosen on measured results rather than on being last. Two were kept: MoodRivalFighter-299952.onnx as the half-trained demo and MoodRivalFighter-599988.onnx as the best. Next: train more, continuing from 600k with a lower learning rate."
    %}
    {% include apple/cs_card.liquid
        label="Sparse Reward"
        challenge_title="Winning a round is a rare, late signal."
        challenge_body="An untrained agent almost never wins, so a reward of +1 only for a won round gives it nearly nothing to learn from. It also has no idea which of hundreds of button presses caused the outcome."
        solution_body="The reward was shaped so progress shows up early: +0.1 for every hit landed and −0.1 for every hit taken, −0.5 for walking off the stage without being hit, and a tiny per-decision cost so stalling never pays. One episode is one round, so each result is tied to that round's actions."
    %}
    {% include apple/cs_card.liquid
        label="Measuring Progress"
        challenge_title="Reward alone doesn't say whether the agent can actually win."
        challenge_body="ML-Agents reports mean reward by default, which mixes hits, falls and step costs. That made it hard to tell whether PPO was improving at the thing that matters, or when training was good enough for a demo."
        solution_body="The agent reports custom stats to TensorBoard every round: round win rate, draw rate, and hits landed and taken. A watcher script read them during training and was set to stop automatically once PPO won 30% of rounds. The same stats exposed that defence was never learned."
    %}
    {% include apple/cs_card.liquid
        label="Fair Actions"
        challenge_title="At 20× speed, the agent's button presses could be lost."
        challenge_body="PPO decides during physics steps, but the character reads input once per rendered frame. At high simulation speed several physics steps can pass between two frames, so a jump or attack chosen for one step might never happen."
        solution_body="Both AIs go through the same input interface as a keyboard. For PPO, a press is held until the character reads it, so every chosen action is carried out exactly once, at any simulation speed, and neither AI gets inputs the other can't use."
    %}
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Next"
      title="Expanding the arena: DQN vs PPO and beyond"
      lead="The arena is built so any agent that outputs the same four buttons can be dropped in. That makes it a small, controlled testbed for comparing RL algorithms."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">1</span>
      <h3>DQN vs PPO</h3>
      <p>ML-Agents ships PPO, SAC and POCA but not DQN. The plan is to wrap the same build with ML-Agents' Gym interface and train Stable-Baselines3 DQN on the same 18 observations, with the three action branches flattened into 12 discrete actions. Same reward, same opponent.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">2</span>
      <h3>A fair comparison</h3>
      <p>Give every algorithm the same step budget (for example 2M) and several random seeds. Score each with the 100-match evaluation scene rather than training-time stats. Compare round win rate, hits landed and taken, ring-outs and self-falls, and learning speed.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">3</span>
      <h3>Agent vs agent</h3>
      <p>Put DQN and PPO against each other directly, or train both through self-play so they aren't just exploiting one scripted opponent. SAC and POCA can join the same bracket.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">4</span>
      <h3>Back to mood</h3>
      <p>FightBrain keeps MoodShift's mood system. A later version could let the player's expressed emotion change the arena or how aggressive the AI is, bringing the affective loop into an adversarial game.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Unity 6</span>
    <span class="apple-tag">C#</span>
    <span class="apple-tag">Unity ML-Agents 4.0.3</span>
    <span class="apple-tag">PPO</span>
    <span class="apple-tag">PyTorch 2.8</span>
    <span class="apple-tag">Unity Inference Engine (ONNX)</span>
    <span class="apple-tag">gRPC</span>
    <span class="apple-tag">TensorBoard</span>
    <span class="apple-tag">Unity Recorder</span>
    <span class="apple-tag">Python</span>
  </div>
</section>
