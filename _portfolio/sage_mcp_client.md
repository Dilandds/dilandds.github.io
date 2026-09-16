---
layout: page
title: SAGE MCP Client <br> <em>Protocol Layer for Agent Tool Use</em>
img: assets/img/portfolio/sage-mcp/sage-mcp-card.png
permalink: /sage-mcp-client/
importance: 1
category: Work Experience - AI Engineer
description: "Senior Software Engineer, Sysco Labs <br> Model Context Protocol client architecture for the SAGE platform"
_styles: >
  .post-header { display: none; }
  .post > article { margin-top: 0; padding-top: 0; }
---

{% include apple/hero.liquid
    eyebrow="Senior Software Engineer · Sysco Labs"
    title="SAGE MCP Client"
    subtitle="Architecture for introducing a Model Context Protocol (MCP) client into SAGE, Sysco Labs' internal agent platform: a single, reusable client that abstracts transport, authentication, and protocol handling so any workflow can consume external MCP tools through one consistent interface, fully decoupled from orchestration and business logic."
    meta="!Senior Software Engineer,Sysco Labs,Internal Platform (SAGE)"
    tech="Model Context Protocol,JSON-RPC 2.0,Stdio / HTTP+SSE Transports,Agent Orchestration"
%}

<div class="apple-overview">
  <p>
    <span class="lead-emphasis">SAGE</span> is Sysco Labs' internal agent platform. This work introduces a dedicated <strong>MCP client</strong> as the single component permitted to talk to external MCP servers; every other part of the platform (orchestrator, specialized agents, workflows) reaches MCP capabilities only through it. A client can connect to multiple servers, and a server can serve multiple clients, so the same client is reusable across every workflow that needs external tools rather than each one building its own integration.
  </p>
</div>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Design Goals"
      title="What the client is, and deliberately isn't"
      lead="The client owns protocol mechanics only. Deciding what to do with a tool result belongs to the agent, never to the client."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">✓</span>
      <h3>Responsibilities</h3>
      <p>Constructing MCP-compliant requests; listing and calling tools; listing and reading resources; managing transport-level communication; applying authentication; handling retries, timeouts, and error normalization; returning structured, protocol-valid responses to callers.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">✕</span>
      <h3>Non-Responsibilities</h3>
      <p>Deciding which MCP server or tool should be used; implementing workflow sequencing or branching; interpreting MCP responses semantically; storing or managing business context. Those stay with the orchestrator and the agents that call the client.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🔌</span>
      <h3>Single Integration Point</h3>
      <p>Filesystems, Git, Slack, or a custom internal service: any MCP server's capabilities become available through the same consistent protocol, instead of a bespoke integration per tool.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🧩</span>
      <h3>LLM Independence</h3>
      <p>The data/tool integration layer is separated from the LLM interaction layer, so switching model providers never requires touching how tools are discovered or called.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Architecture"
      title="From user query to humanized response"
      lead="Redrawn for clarity: the orchestrator routes to the MCP Agent, which discovers server capabilities, asks an LLM to pick a tool, executes it, and optionally reformats the result before it goes back to the user."
  %}

  <figure class="apple-shot">
    <svg viewBox="0 0 1010 900" role="img" aria-label="Diagram: a user sends a query to an orchestrator agent, which selects the MCP agent (or another specialized agent). Inside the MCP agent, an MCP client processor connects to MCP servers to discover tools, sends the query and tool list to an LLM, the LLM suggests a tool and parameters, the client processor calls that tool on the MCP server over JSON-RPC, and optionally sends the raw result back to the LLM to humanize before the MCP agent returns a response to the orchestrator, which sends the final humanized response back to the user." style="max-width:100%; height:auto; font-family: var(--apple-font, sans-serif);">
      <defs>
        <marker id="sage-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor"></path>
        </marker>
      </defs>

      <!-- User -->
      <rect x="400" y="20" width="120" height="50" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="460" y="50" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">User</text>

      <line x1="440" y1="70" x2="440" y2="128" stroke="currentColor" stroke-width="1.5" marker-end="url(#sage-arrow)"></line>
      <text x="330" y="95" text-anchor="middle" font-size="10.5" fill="currentColor">1. User</text>
      <text x="330" y="108" text-anchor="middle" font-size="10.5" fill="currentColor">Query</text>

      <line x1="500" y1="128" x2="500" y2="70" stroke="currentColor" stroke-width="1.5" marker-end="url(#sage-arrow)"></line>
      <text x="615" y="95" text-anchor="middle" font-size="10.5" fill="currentColor">9. Send Humanized</text>
      <text x="615" y="108" text-anchor="middle" font-size="10.5" fill="currentColor">Response</text>

      <!-- Orchestrator -->
      <rect x="370" y="128" width="180" height="55" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="460" y="160" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Orchestrator Agent</text>

      <!-- SAGE boundary -->
      <rect x="30" y="225" width="880" height="500" rx="18" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.35"></rect>
      <text x="50" y="248" font-size="11" font-style="italic" fill="var(--apple-text-sub, currentColor)">SAGE platform</text>

      <!-- MCP Agent container (New = blue) -->
      <rect x="60" y="265" width="580" height="400" rx="14" fill="rgba(59,130,246,0.10)" stroke="#3b82f6" stroke-width="1.75"></rect>
      <text x="350" y="292" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">MCP Agent</text>

      <!-- Other Specialized Agents (Existing = purple) -->
      <rect x="665" y="265" width="205" height="400" rx="14" fill="rgba(139,92,246,0.10)" stroke="#8b5cf6" stroke-width="1.75"></rect>
      <text x="767" y="292" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Other Specialized</text>
      <text x="767" y="308" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Agents</text>

      <!-- Orchestrator -> MCP Agent -->
      <line x1="425" y1="183" x2="425" y2="263" stroke="currentColor" stroke-width="1.5" marker-end="url(#sage-arrow)"></line>
      <text x="270" y="220" text-anchor="middle" font-size="10.5" fill="currentColor">2. Orchestrator Selects</text>
      <text x="270" y="233" text-anchor="middle" font-size="10.5" fill="currentColor">MCP Agent</text>

      <!-- MCP Agent -> Orchestrator -->
      <line x1="495" y1="263" x2="495" y2="183" stroke="currentColor" stroke-width="1.5" marker-end="url(#sage-arrow)"></line>
      <text x="600" y="220" text-anchor="middle" font-size="10.5" fill="currentColor">8. Send Response</text>

      <!-- Orchestrator -> Other Agents (contextual, unnumbered) -->
      <path d="M550,150 H 767 V 263" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="3,3" marker-end="url(#sage-arrow)"></path>
      <text x="700" y="145" text-anchor="middle" font-size="10" fill="var(--apple-text-sub, currentColor)">delegates to other agents</text>

      <!-- MCP Client Processor -->
      <rect x="90" y="330" width="140" height="290" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="160" y="465" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">MCP Client</text>
      <text x="160" y="481" text-anchor="middle" font-size="12.5" font-weight="600" fill="currentColor">Processor</text>

      <!-- LLM -->
      <rect x="280" y="415" width="110" height="120" rx="10" fill="none" stroke="currentColor" stroke-width="1.5"></rect>
      <text x="335" y="480" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">LLM</text>

      <!-- Config boxes inside MCP Agent (Internal Service = neutral) -->
      <rect x="430" y="330" width="180" height="50" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="520" y="360" text-anchor="middle" font-size="11.5" fill="currentColor">Prompt Configs</text>
      <rect x="430" y="395" width="180" height="50" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="520" y="425" text-anchor="middle" font-size="11.5" fill="currentColor">Model Configs</text>
      <rect x="430" y="460" width="180" height="50" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="520" y="490" text-anchor="middle" font-size="11.5" fill="currentColor">Workflows</text>

      <!-- Client Processor <-> LLM -->
      <line x1="230" y1="410" x2="278" y2="410" stroke="currentColor" stroke-width="1.5" marker-end="url(#sage-arrow)"></line>
      <text x="255" y="393" text-anchor="middle" font-size="9.5" fill="currentColor">4. Send Query &amp;</text>
      <text x="255" y="404" text-anchor="middle" font-size="9.5" fill="currentColor">Tool List</text>

      <line x1="278" y1="450" x2="230" y2="450" stroke="currentColor" stroke-width="1.5" marker-end="url(#sage-arrow)"></line>
      <text x="255" y="463" text-anchor="middle" font-size="9.5" fill="currentColor">5. Suggest Tool &amp;</text>
      <text x="255" y="474" text-anchor="middle" font-size="9.5" fill="currentColor">Parameters</text>

      <line x1="230" y1="500" x2="278" y2="500" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#sage-arrow)"></line>
      <text x="255" y="514" text-anchor="middle" font-size="9.5" fill="currentColor">7. Humanize</text>
      <text x="255" y="525" text-anchor="middle" font-size="9.5" fill="currentColor">(Optional)</text>

      <!-- Config boxes inside Other Specialized Agents -->
      <rect x="685" y="345" width="165" height="46" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="767" y="373" text-anchor="middle" font-size="11" fill="currentColor">Prompt Configs</text>
      <rect x="685" y="405" width="165" height="46" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="767" y="433" text-anchor="middle" font-size="11" fill="currentColor">Model Configs</text>
      <rect x="685" y="465" width="165" height="46" rx="8" fill="rgba(120,120,120,0.10)" stroke="currentColor" stroke-width="1.25"></rect>
      <text x="767" y="493" text-anchor="middle" font-size="11" fill="currentColor">Workflows</text>

      <!-- MCP Servers (External = red) -->
      <rect x="90" y="770" width="150" height="70" rx="10" fill="rgba(220,107,107,0.12)" stroke="#dc6b6b" stroke-width="1.5"></rect>
      <text x="165" y="810" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">MCP Server 1</text>
      <rect x="270" y="770" width="150" height="70" rx="10" fill="rgba(220,107,107,0.12)" stroke="#dc6b6b" stroke-width="1.5"></rect>
      <text x="345" y="810" text-anchor="middle" font-size="12" font-weight="600" fill="currentColor">MCP Server 2</text>

      <line x1="140" y1="620" x2="150" y2="768" stroke="currentColor" stroke-width="1.5" marker-start="url(#sage-arrow)" marker-end="url(#sage-arrow)"></line>
      <line x1="180" y1="620" x2="330" y2="768" stroke="currentColor" stroke-width="1.5" marker-start="url(#sage-arrow)" marker-end="url(#sage-arrow)"></line>
      <text x="70" y="700" font-size="10.5" fill="currentColor">3. Connect &amp; Get</text>
      <text x="70" y="712" font-size="10.5" fill="currentColor">Tools/Capabilities</text>
      <text x="235" y="740" font-size="10.5" fill="currentColor">6. Call Capabilities with</text>
      <text x="235" y="752" font-size="10.5" fill="currentColor">Input Parameters (JSON-RPC)</text>

      <!-- Legend -->
      <g transform="translate(660,760)">
        <rect x="0" y="0" width="16" height="16" rx="3" fill="rgba(139,92,246,0.15)" stroke="#8b5cf6" stroke-width="1.25"></rect>
        <text x="24" y="12" font-size="11" fill="currentColor">Existing Component</text>
        <rect x="0" y="26" width="16" height="16" rx="3" fill="rgba(59,130,246,0.15)" stroke="#3b82f6" stroke-width="1.25"></rect>
        <text x="24" y="38" font-size="11" fill="currentColor">New Component</text>
        <rect x="175" y="0" width="16" height="16" rx="3" fill="rgba(120,120,120,0.15)" stroke="currentColor" stroke-width="1.25"></rect>
        <text x="199" y="12" font-size="11" fill="currentColor">Internal Service (SAGE)</text>
        <rect x="175" y="26" width="16" height="16" rx="3" fill="rgba(220,107,107,0.15)" stroke="#dc6b6b" stroke-width="1.25"></rect>
        <text x="199" y="38" font-size="11" fill="currentColor">External Service</text>
      </g>
    </svg>
    <figcaption class="apple-shot-caption">The MCP client (blue) is the only component that talks to external MCP servers (red); the orchestrator and other agents (purple) reach it the same way any workflow does</figcaption>
  </figure>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Execution Flow"
      title="Six steps, one optional"
      lead="From the design document: the path a single request takes end to end."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">1</span>
      <h3>Request &amp; Routing</h3>
      <p>The user submits a query through the orchestrator agent, which routes it to the MCP client.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">2</span>
      <h3>Connect &amp; Discover</h3>
      <p>The MCP client connects to one or more MCP servers and requests their supported tools; each server returns its list of capabilities.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">3</span>
      <h3>Agent Processing</h3>
      <p>The user query and the discovered tool list are sent to an agent, which analyzes the request and suggests an appropriate tool and input parameters.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">4</span>
      <h3>Function Execution</h3>
      <p>The MCP client calls the selected function on the corresponding server with the suggested parameters; the server may itself hit databases, external APIs, or the filesystem to fulfil it.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">5</span>
      <h3>Optional Humanization</h3>
      <p>The server's response can optionally be forwarded back to the agent, which converts the technical result into natural language before it goes any further.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">6</span>
      <h3>Respond to User</h3>
      <p>The final processed response is returned to the user through the orchestrator agent.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Client Internals"
      title="Protocol layer, transport layer, capabilities"
      lead="Three layers, and a fixed three-stage connection lifecycle: every client behaves the same way regardless of which server it's talking to."
  %}

  <div class="apple-grid">
    <article class="apple-card">
      <span class="apple-icon">📡</span>
      <h3>Protocol Layer</h3>
      <p>Handles message framing, request/response linking, and notification handling via a <code>Client</code> class: the high-level communication patterns, independent of how bytes actually move.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🔗</span>
      <h3>Transport Layer</h3>
      <p>Manages the actual client-server communication. MCP supports Stdio and HTTP with Server-Sent Events (SSE); both carry JSON-RPC 2.0 messages, so the protocol layer above never needs to know which transport is in use.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🛠️</span>
      <h3>Capability Interfaces</h3>
      <p>The APIs a caller actually uses: listing/calling tools, listing/reading resources, and working with pre-defined prompt templates exposed by a server.</p>
    </article>
    <article class="apple-card">
      <span class="apple-icon">🔁</span>
      <h3>Connect → Exchange → Terminate</h3>
      <p>Every connection follows the same lifecycle: an <code>initialize</code> request/response exchanges protocol version and capabilities, an <code>initialized</code> notification confirms it, then request-response and one-way notification messages flow freely until a clean <code>close()</code>, a transport disconnect, or an error ends it.</p>
    </article>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Design Principles"
      title="Why a dedicated client, not another integration per tool"
  %}

  <div class="apple-overview">
    <p>
      The client is built to be <strong>reusable</strong> across every workflow on SAGE rather than owned by one, a single implementation, not one per agent. It keeps a hard <strong>separation of concerns</strong> between orchestration/business logic and raw protocol execution, so a workflow author never has to think about JSON-RPC, retries, or auth. It's <strong>extensible</strong> to new transports, servers, and protocol versions without touching the agents that consume it, <strong>consistent</strong> because protocol handling, authentication, retries, and validation are centralized in one place instead of duplicated per integration, and <strong>stateless</strong> at the execution level so it can be used concurrently across distributed workflow runs. One deliberate naming discipline called out in the design: tool names must stay unique across every connected MCP server, since collisions are exactly what push an LLM toward hallucinated or non-deterministic tool selection.
    </p>
  </div>
</section>

<section class="apple-section">
  {% include apple/section_head.liquid
      eyebrow="Tech Stack"
      title="Built with"
  %}

  <div class="apple-tag-grid">
    <span class="apple-tag">Model Context Protocol</span>
    <span class="apple-tag">JSON-RPC 2.0</span>
    <span class="apple-tag">Stdio Transport</span>
    <span class="apple-tag">HTTP + Server-Sent Events</span>
    <span class="apple-tag">Agent Orchestration</span>
    <span class="apple-tag">Tool / Resource / Prompt Capabilities</span>
  </div>
</section>
