---
title: "Your ERP Knows the Structure. It Doesn't Know the Planner."
description: 'Why the most critical layer of supply chain knowledge has never been captured — and what changes now.'
pubDate: 2026-03-01
author: 'Trevor Miles'
tags: ['technical']
draft: false
---

## Two Conversations That Should Be One

Pieter van Schalkwyk recently published a compelling piece — *"Your World Model Knows the Physics. It Doesn't Know the Plant"* — arguing that industrial AI needs a 3-layer world model: physical dynamics, operational/KPI dynamics, and socio-technical/organisational dynamics. His thesis: the physics layer is necessary but insufficient. Without the operational and organisational layers, AI systems produce recommendations that are technically correct and practically useless.

His argument resonates because supply chain planning has the exact same problem — and has had it for thirty years.

Replace "physics" with "structure" and "plant" with "planner," and you have the supply chain version:

> **Your ERP knows the structure. It doesn't know the planner.**

Every planning system ever built — MRP, APS, IBP, the latest AI-native platforms — captures structural knowledge: BOMs, lead times, safety stocks, reorder points, capacity constraints. This is van Schalkwyk's Layer 1. It's necessary. It's not remotely sufficient.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 480" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="480" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">VAN SCHALKWYK'S 3-LAYER STACK, MAPPED TO SUPPLY CHAIN PLANNING</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Same structure, same gap — for thirty years the top layer was a person, not a system.</text>
  <!-- Column headers -->
  <rect x="40" y="60" width="295" height="32" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="187" y="80" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">INDUSTRIAL OPERATIONS</text>
  <rect x="365" y="60" width="295" height="32" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="512" y="80" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">SUPPLY CHAIN PLANNING</text>
  <!-- Layer 3 -->
  <rect x="40" y="104" width="295" height="120" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
  <text x="187" y="124" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">LAYER 3 — Socio-Technical /</text>
  <text x="187" y="138" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">Organisational Dynamics</text>
  <text x="58" y="160" fill="#334155" font-size="11" font-style="italic">"Even if KPIs improve, will this cause</text>
  <text x="58" y="174" fill="#334155" font-size="11" font-style="italic">unacceptable human, safety, or</text>
  <text x="58" y="188" fill="#334155" font-size="11" font-style="italic">business side-effects?"</text>
  <text x="58" y="210" fill="#334155" font-size="11">— van Schalkwyk &amp; Green</text>
  <rect x="365" y="104" width="295" height="120" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
  <text x="512" y="124" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">EXPERIENTIAL KNOWLEDGE</text>
  <text x="383" y="146" fill="#334155" font-size="11">Why planners override. Behavioral</text>
  <text x="383" y="160" fill="#334155" font-size="11">patterns. Judgment under uncertainty.</text>
  <rect x="383" y="170" width="259" height="22" rx="6" fill="#fecaca" stroke="#ef4444" stroke-width="0.75"/>
  <text x="512" y="185" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">NEVER CAPTURED by any system</text>
  <text x="383" y="208" fill="#334155" font-size="11" font-style="italic">Alicke: "The Planner Was the System"</text>
  <!-- Connector arrows -->
  <line x1="335" y1="164" x2="365" y2="164" stroke="#cbd5e1" stroke-width="1.5"/>
  <polygon points="365,164 358,160 358,168" fill="#cbd5e1"/>
  <!-- Layer 2 -->
  <rect x="40" y="236" width="295" height="100" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="187" y="256" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">LAYER 2 — Operational /</text>
  <text x="187" y="270" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">KPI Dynamics</text>
  <text x="58" y="294" fill="#334155" font-size="11" font-style="italic">"What happens to throughput,</text>
  <text x="58" y="308" fill="#334155" font-size="11" font-style="italic">grade, recovery, energy?"</text>
  <text x="58" y="324" fill="#334155" font-size="11">— van Schalkwyk &amp; Green</text>
  <rect x="365" y="236" width="295" height="100" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="512" y="256" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">PLANNING LOGIC</text>
  <text x="383" y="278" fill="#334155" font-size="11">MRP netting, safety stock calculations,</text>
  <text x="383" y="292" fill="#334155" font-size="11">ATP allocation, capacity smoothing.</text>
  <text x="383" y="316" fill="#334155" font-size="11" font-weight="600">What APS systems add on top of the ERP.</text>
  <line x1="335" y1="286" x2="365" y2="286" stroke="#cbd5e1" stroke-width="1.5"/>
  <polygon points="365,286 358,282 358,290" fill="#cbd5e1"/>
  <!-- Layer 1 -->
  <rect x="40" y="348" width="295" height="100" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="187" y="368" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">LAYER 1 — Physical /</text>
  <text x="187" y="382" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">World Dynamics</text>
  <text x="58" y="406" fill="#334155" font-size="11" font-style="italic">"What happens next physically?"</text>
  <text x="58" y="436" fill="#334155" font-size="11">— van Schalkwyk &amp; Green</text>
  <rect x="365" y="348" width="295" height="100" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="512" y="368" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">STRUCTURAL KNOWLEDGE</text>
  <text x="383" y="390" fill="#334155" font-size="11">BOMs, routings, lead times, capacity</text>
  <text x="383" y="404" fill="#334155" font-size="11">constraints, bills of distribution.</text>
  <text x="383" y="428" fill="#334155" font-size="11" font-weight="600">What every ERP captures.</text>
  <line x1="335" y1="398" x2="365" y2="398" stroke="#cbd5e1" stroke-width="1.5"/>
  <polygon points="365,398 358,394 358,402" fill="#cbd5e1"/>
  <text x="350" y="468" text-anchor="middle" fill="#334155" font-size="11">Each layer is necessary. Without the top, technically optimal plans fail in practice.</text>
</svg>
<p class="text-center text-sm italic text-gray-500 mt-2">Adapted from van Schalkwyk &amp; Green, <a href="https://www.linkedin.com/pulse/your-world-model-knows-physics-doesnt-know-plant-pieter-van-schalkwyk-vy8kc/"><em>Your World Model Knows the Physics. It Doesn't Know the Plant</em></a> (March 2026).</p>
</div>

## The Layer That Was Never Built

Knut Alicke, McKinsey Partner Emeritus and professor at KIT Karlsruhe, identified this missing layer in his essay *"The Planner Was the System"*:

> "Planning systems have never had a complete knowledge model of the supply chain they were supposed to plan. The planner was the missing ontological layer — semantic intelligence turning data into understanding."

Alicke calls this the **experiential ontology** — the behavioral knowledge about how supply chains actually work in practice. Not what the BOM says. Not what the ERP stores. What experienced planners *know*:

- That Supplier X always delivers late in Q4 because their shift pattern changes
- That the forecast model systematically over-predicts for Product Category Y after promotions
- That DC North always needs extra buffer during peak because of a loading dock bottleneck that doesn't appear in any capacity model
- That when Customer Z places a rush order, three downstream disruptions follow within 48 hours

This is van Schalkwyk's Layer 3 — the socio-technical and organisational dynamics that determine whether a technically optimal plan actually works in practice. As he puts it:

> "Persistent operator overrides are data. They indicate unmodelled constraints that no physics model captures."

## The Invisible Crisis

Here is the part that should alarm every supply chain leader:

**No planning system has ever even recorded whether a planner changed a number, let alone why.**

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 460" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">THE VANISHING OVERRIDE</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Same planner. Same override. The substrate either remembers what just happened, or it doesn't.</text>
  <!-- LEFT PANEL: SAP today -->
  <rect x="30" y="62" width="320" height="384" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
  <rect x="30" y="62" width="320" height="32" rx="10" fill="#fecaca" stroke="#ef4444" stroke-width="1"/>
  <text x="190" y="83" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">What happens in SAP today</text>
  <text x="50" y="118" fill="#334155" font-size="11" font-weight="600">Safety Stock: Material 4711</text>
  <text x="50" y="134" fill="#334155" font-size="11">Plant: 1000</text>
  <rect x="50" y="148" width="280" height="60" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <text x="60" y="170" fill="#334155" font-size="11">System value:</text>
  <text x="155" y="170" fill="#334155" font-size="14" font-weight="700">500</text>
  <line x1="180" y1="166" x2="220" y2="166" stroke="#ef4444" stroke-width="1.5"/>
  <polygon points="220,166 213,162 213,170" fill="#ef4444"/>
  <text x="248" y="170" fill="#b91c1c" font-size="14" font-weight="700">750</text>
  <text x="190" y="195" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">Planner overrides</text>
  <text x="50" y="232" fill="#b91c1c" font-size="11" font-weight="700">All discarded:</text>
  <text x="60" y="256" fill="#b91c1c" font-size="11">✗</text>
  <text x="78" y="256" fill="#334155" font-size="11">No record of the old value</text>
  <text x="60" y="278" fill="#b91c1c" font-size="11">✗</text>
  <text x="78" y="278" fill="#334155" font-size="11">No record of who changed it</text>
  <text x="60" y="300" fill="#b91c1c" font-size="11">✗</text>
  <text x="78" y="300" fill="#334155" font-size="11">No record of why</text>
  <text x="60" y="322" fill="#b91c1c" font-size="11">✗</text>
  <text x="78" y="322" fill="#334155" font-size="11">No record of what happened next</text>
  <text x="60" y="344" fill="#b91c1c" font-size="11">✗</text>
  <text x="78" y="344" fill="#334155" font-size="11">No record of whether it helped</text>
  <rect x="50" y="364" width="280" height="60" rx="6" fill="#fecaca" stroke="#ef4444" stroke-width="0.75"/>
  <text x="190" y="385" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="700">Knowledge vanishes into the new number.</text>
  <text x="190" y="402" text-anchor="middle" fill="#334155" font-size="11">When the planner retires,</text>
  <text x="190" y="415" text-anchor="middle" fill="#334155" font-size="11">none of this exists in any system.</text>
  <!-- RIGHT PANEL: Autonomy captures -->
  <rect x="370" y="62" width="300" height="384" rx="10" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <rect x="370" y="62" width="300" height="32" rx="10" fill="#bbf7d0" stroke="#22c55e" stroke-width="1"/>
  <text x="520" y="83" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">What Autonomy captures</text>
  <text x="390" y="118" fill="#334155" font-size="11" font-weight="600">Override #4,217</text>
  <text x="390" y="134" fill="#334155" font-size="11">Agent: Inventory Buffer · SS 4711/1000</text>
  <text x="390" y="160" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="160" fill="#334155" font-size="11">Agent recommended: <tspan font-weight="600">500</tspan></text>
  <text x="390" y="182" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="182" fill="#334155" font-size="11">Planner chose: <tspan font-weight="600">750</tspan></text>
  <text x="390" y="204" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="204" fill="#334155" font-size="11">Reason: "Supplier shifts to reduced</text>
  <text x="408" y="216" fill="#334155" font-size="11">capacity in Q4"</text>
  <text x="390" y="238" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="238" fill="#334155" font-size="11">Context: demand spike + seasonal pattern</text>
  <text x="390" y="260" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="260" fill="#334155" font-size="11">Outcome: fill rate held at 98%</text>
  <text x="390" y="282" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="282" fill="#334155" font-size="11">Classification: <tspan font-weight="700" fill="#15803d">GENUINE</tspan></text>
  <text x="390" y="304" fill="#15803d" font-size="11">✓</text>
  <text x="408" y="304" fill="#334155" font-size="11">Fed into RL training pipeline</text>
  <rect x="390" y="328" width="260" height="96" rx="6" fill="#bbf7d0" stroke="#22c55e" stroke-width="0.75"/>
  <text x="520" y="350" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">The override is the data.</text>
  <text x="520" y="368" text-anchor="middle" fill="#334155" font-size="11">Recommendation, choice, reasoning,</text>
  <text x="520" y="382" text-anchor="middle" fill="#334155" font-size="11">context, and outcome — all preserved,</text>
  <text x="520" y="396" text-anchor="middle" fill="#334155" font-size="11">all routed to the agents that learn.</text>
  <text x="520" y="416" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Knowledge persists past the planner.</text>
</svg>
</div>

Think about that. A planner logs into SAP, overrides the safety stock from 500 to 750 for a specific material at a specific plant. The system stores 750. The old value — 500 — is gone. There is no record of:

- What the system recommended
- What the planner changed it to
- Why they changed it
- What happened as a result
- Whether the change improved outcomes

This happens thousands of times per week across every large manufacturing and distribution operation. Every override represents a planner applying experiential knowledge — making a judgment call based on behavioral patterns they've accumulated over years or decades. And every one of those decisions vanishes into the new number.

When that planner retires — and the demographic cliff is real, with the Bureau of Labor Statistics projecting 26,400 logistics job openings annually through 2034 and experienced planners leaving faster than organisations can replace them — their knowledge doesn't transfer. It doesn't exist in any system. It was never captured. It was never even *observed*.

Alicke's diagnosis is precise: for thirty years, the planner has been the system's missing semantic layer, silently compensating for what the technology couldn't model. We didn't notice because the system appeared to work. It worked because *they* made it work.

## From Override to Knowledge

Van Schalkwyk's framework gives us a vocabulary for what needs to change. His 3-layer stack maps directly to supply chain planning:

| Van Schalkwyk | Supply Chain Equivalent |
|---|---|
| **Layer 1: Physical Dynamics** | Structural knowledge — BOMs, routings, lead times, capacity. What every ERP captures. |
| **Layer 2: Operational/KPI Dynamics** | Planning logic — MRP netting, safety stock calculations, ATP allocation. What APS systems add. |
| **Layer 3: Socio-Technical/Organisational Dynamics** | Experiential knowledge — why planners override, what patterns they've learned, what the system doesn't model. What **no system has ever captured**. |

The breakthrough is not building a documentation system for planner knowledge. Interview-based knowledge capture has been tried. It doesn't scale, it doesn't stay current, and it doesn't connect to the systems that need it.

The breakthrough is capturing experiential knowledge **as a byproduct of normal work**.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <defs>
    <marker id="erp-flow-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <path d="M0,0 L8,3 L0,6Z" fill="#7c3aed"/>
    </marker>
    <marker id="erp-loop-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
      <path d="M0,0 L8,3 L0,6Z" fill="#22c55e"/>
    </marker>
  </defs>
  <rect width="700" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">OVERRIDE → KNOWLEDGE → AGENT TRAINING</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">A pipeline, not a knowledge base. Each cycle, the substrate gets measurably smarter.</text>
  <!-- Stage 1: CAPTURE -->
  <rect x="30" y="80" width="145" height="120" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="103" y="104" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">CAPTURE</text>
  <line x1="45" y1="114" x2="160" y2="114" stroke="#3b82f6" stroke-width="0.5" opacity="0.5"/>
  <text x="103" y="134" text-anchor="middle" fill="#334155" font-size="11">Override recorded</text>
  <text x="103" y="148" text-anchor="middle" fill="#334155" font-size="11">with full context:</text>
  <text x="103" y="166" text-anchor="middle" fill="#334155" font-size="11">recommendation,</text>
  <text x="103" y="178" text-anchor="middle" fill="#334155" font-size="11">choice, reasoning,</text>
  <text x="103" y="190" text-anchor="middle" fill="#334155" font-size="11">state, outcome.</text>
  <line x1="178" y1="140" x2="197" y2="140" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#erp-flow-arrow)"/>
  <!-- Stage 2: PATTERN DETECTION -->
  <rect x="200" y="80" width="145" height="120" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="272" y="104" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">PATTERN DETECTION</text>
  <line x1="215" y1="114" x2="330" y2="114" stroke="#7c3aed" stroke-width="0.5" opacity="0.5"/>
  <text x="272" y="134" text-anchor="middle" fill="#334155" font-size="11">3+ similar overrides</text>
  <text x="272" y="148" text-anchor="middle" fill="#334155" font-size="11">→ candidate entity.</text>
  <text x="272" y="166" text-anchor="middle" fill="#334155" font-size="11">Recurrent behaviour</text>
  <text x="272" y="178" text-anchor="middle" fill="#334155" font-size="11">across SKUs, lanes,</text>
  <text x="272" y="190" text-anchor="middle" fill="#334155" font-size="11">or time of year.</text>
  <line x1="348" y1="140" x2="367" y2="140" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#erp-flow-arrow)"/>
  <!-- Stage 3: CLASSIFY -->
  <rect x="370" y="80" width="145" height="120" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <text x="442" y="104" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">CLASSIFY</text>
  <line x1="385" y1="114" x2="500" y2="114" stroke="#f59e0b" stroke-width="0.5" opacity="0.5"/>
  <text x="442" y="134" text-anchor="middle" fill="#334155" font-size="11">GENUINE vs.</text>
  <text x="442" y="148" text-anchor="middle" fill="#334155" font-size="11">COMPENSATING</text>
  <text x="442" y="166" text-anchor="middle" fill="#334155" font-size="11">Causal AI on outcome</text>
  <text x="442" y="178" text-anchor="middle" fill="#334155" font-size="11">history under matched</text>
  <text x="442" y="190" text-anchor="middle" fill="#334155" font-size="11">conditions.</text>
  <line x1="518" y1="140" x2="537" y2="140" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#erp-flow-arrow)"/>
  <!-- Stage 4: RL TRAINING -->
  <rect x="540" y="80" width="145" height="120" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="612" y="104" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">RL TRAINING</text>
  <line x1="555" y1="114" x2="670" y2="114" stroke="#22c55e" stroke-width="0.5" opacity="0.5"/>
  <text x="612" y="134" text-anchor="middle" fill="#334155" font-size="11">State augmentation,</text>
  <text x="612" y="148" text-anchor="middle" fill="#334155" font-size="11">reward shaping,</text>
  <text x="612" y="166" text-anchor="middle" fill="#334155" font-size="11">conformal calibration,</text>
  <text x="612" y="178" text-anchor="middle" fill="#334155" font-size="11">simulator modifiers</text>
  <text x="612" y="190" text-anchor="middle" fill="#334155" font-size="11">in the digital twin.</text>
  <!-- Feedback loop -->
  <path d="M 612 200 L 612 248 L 103 248 L 103 200" fill="none" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#erp-loop-arrow)"/>
  <rect x="200" y="262" width="300" height="56" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="350" y="284" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Agent gets smarter with every cycle.</text>
  <text x="350" y="302" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Knowledge persists permanently.</text>
  <text x="350" y="342" text-anchor="middle" fill="#334155" font-size="11">Override → pattern → label → training signal — captured as a byproduct of normal work.</text>
</svg>
</div>

When an AI agent makes a decision and a planner overrides it, you now have:
- What the agent recommended (the system's best answer)
- What the planner chose instead (the human's judgment)
- The full context — inventory positions, demand signals, supplier status, upstream decisions
- The outcome — what actually happened

Do this systematically across every override, every coaching signal, every directive, and you build what Alicke describes: a structured knowledge layer that captures the behavioral reality of your supply chain. Not as documentation. As training data.

## GENUINE vs. COMPENSATING

Alicke draws a critical distinction that van Schalkwyk's framework also implies. Not all experiential knowledge is equal:

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">GENUINE vs COMPENSATING</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Two kinds of override. The substrate routes them differently.</text>
  <!-- LEFT card: GENUINE -->
  <rect x="30" y="62" width="320" height="332" rx="10" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <rect x="30" y="62" width="320" height="36" rx="10" fill="#bbf7d0" stroke="#22c55e" stroke-width="1"/>
  <text x="190" y="86" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">GENUINE</text>
  <text x="50" y="120" fill="#334155" font-size="11" font-weight="600">Real behavioural patterns that remain</text>
  <text x="50" y="134" fill="#334155" font-size="11" font-weight="600">true regardless of data quality.</text>
  <rect x="50" y="148" width="280" height="78" rx="6" fill="#ffffff" stroke="#22c55e" stroke-width="0.75"/>
  <text x="60" y="166" fill="#15803d" font-size="11" font-weight="700">Example</text>
  <text x="60" y="184" fill="#334155" font-size="11" font-style="italic">"Supplier X's lead time follows a</text>
  <text x="60" y="198" fill="#334155" font-size="11" font-style="italic">lognormal distribution with a heavy</text>
  <text x="60" y="212" fill="#334155" font-size="11" font-style="italic">right tail in winter."</text>
  <text x="50" y="252" fill="#15803d" font-size="11">→</text>
  <text x="68" y="252" fill="#334155" font-size="11" font-weight="600">Feeds into RL training</text>
  <text x="50" y="272" fill="#15803d" font-size="11">→</text>
  <text x="68" y="272" fill="#334155" font-size="11" font-weight="600">Agent learns permanently</text>
  <line x1="50" y1="300" x2="330" y2="300" stroke="#22c55e" stroke-width="0.5" opacity="0.5"/>
  <text x="50" y="324" fill="#334155" font-size="11" font-weight="600">Van Schalkwyk:</text>
  <text x="155" y="324" fill="#15803d" font-size="11" font-weight="700">Layer 3</text>
  <text x="50" y="344" fill="#334155" font-size="11" font-weight="600">Alicke:</text>
  <text x="100" y="344" fill="#15803d" font-size="11" font-weight="700">Experiential ontology</text>
  <rect x="50" y="358" width="280" height="26" rx="6" fill="#bbf7d0" stroke="#22c55e" stroke-width="0.75"/>
  <text x="190" y="375" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">The reality of your supply chain.</text>
  <!-- RIGHT card: COMPENSATING -->
  <rect x="370" y="62" width="300" height="332" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <rect x="370" y="62" width="300" height="36" rx="10" fill="#fde68a" stroke="#f59e0b" stroke-width="1"/>
  <text x="520" y="86" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">COMPENSATING</text>
  <text x="390" y="120" fill="#334155" font-size="11" font-weight="600">Workarounds for system or data</text>
  <text x="390" y="134" fill="#334155" font-size="11" font-weight="600">deficiencies. Fix the root cause</text>
  <text x="390" y="148" fill="#334155" font-size="11" font-weight="600">and the override vanishes.</text>
  <rect x="390" y="162" width="260" height="64" rx="6" fill="#ffffff" stroke="#f59e0b" stroke-width="0.75"/>
  <text x="400" y="180" fill="#b45309" font-size="11" font-weight="700">Example</text>
  <text x="400" y="198" fill="#334155" font-size="11" font-style="italic">"Forecast model is bad for this</text>
  <text x="400" y="212" fill="#334155" font-size="11" font-style="italic">category, so I always add 20%."</text>
  <text x="390" y="252" fill="#b45309" font-size="11">→</text>
  <text x="408" y="252" fill="#334155" font-size="11" font-weight="600">Triggers system improvement</text>
  <text x="390" y="272" fill="#b45309" font-size="11">→</text>
  <text x="408" y="272" fill="#334155" font-size="11" font-weight="600">Auto-superseded when fixed</text>
  <line x1="390" y1="300" x2="650" y2="300" stroke="#f59e0b" stroke-width="0.5" opacity="0.5"/>
  <text x="390" y="324" fill="#334155" font-size="11" font-weight="600">Van Schalkwyk:</text>
  <text x="495" y="324" fill="#b45309" font-size="11" font-weight="700">Layer 2 failure</text>
  <text x="390" y="344" fill="#334155" font-size="11" font-weight="600">Alicke:</text>
  <text x="440" y="344" fill="#b45309" font-size="11" font-weight="700">Compensating knowledge</text>
  <rect x="390" y="358" width="260" height="26" rx="6" fill="#fde68a" stroke="#f59e0b" stroke-width="0.75"/>
  <text x="520" y="375" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">A symptom, not a signal.</text>
</svg>
</div>

**GENUINE knowledge** reflects real behavioral patterns that remain true regardless of data quality. "This supplier's lead time follows a lognormal distribution with a heavy right tail in winter." This is van Schalkwyk's Layer 3 — organisational and environmental dynamics that first-principles models cannot capture.

**COMPENSATING knowledge** is a workaround for known system deficiencies. "The forecast model is terrible for this category, so I always add 20%." This looks like experiential knowledge but is actually a symptom of a Layer 2 failure. When you fix the forecast model, the compensating override should disappear.

The distinction matters because genuine knowledge should be learned by agents permanently — it represents the reality of your supply chain. Compensating knowledge should trigger system improvement — fix the root cause, and the workaround becomes unnecessary.

Causal AI can make this distinction automatically by tracking override outcomes over time. Overrides that consistently improve outcomes in the presence of specific contextual conditions are genuine. Overrides that correlate with known data quality issues are compensating.

## Progressive Autonomy

Van Schalkwyk describes a progression from Shadow Mode to Collaborative Autonomous — each phase generating the calibration data the next phase requires. This maps precisely to the agentic inversion that Jordi Visser describes:

1. **Decision Support** *(Copilot Mode)*: AI recommends, human decides. Every human decision is recorded. This is the training signal.
2. **Augmentation** *(Supervised Autonomous)*: AI decides within guardrails, human inspects. Guardrails tighten as confidence grows. Override patterns reveal where human judgment adds value.
3. **Automation** *(Fully Autonomous)*: AI decides within expanded guardrails. Humans focus on governance, exception inspection, and strategic decisions that require creativity and judgment.

The critical insight is that **overrides during the Decision Support phase are not friction, they are the most valuable data the system will ever receive.** Each override is a senior planner encoding decades of experiential knowledge into a format that agents can learn from. Van Schalkwyk says it perfectly:

> "Each override teaches the system about constraints it had not captured."

## The Window Is Closing

The planners who carry this knowledge are retiring. The knowledge exists only in their heads. No system has ever captured it — not because the technology wasn't available, but because no system was designed to observe it.

The combination of cognitive AI agents and structured experiential knowledge capture changes this. For the first time, we have systems that can:

1. **Observe** planner behavior in context — not through interviews, but through normal work
2. **Pattern-match** across thousands of overrides to detect recurring behavioral knowledge
3. **Classify** whether knowledge is genuine or compensating
4. **Operationalize** that knowledge by feeding it directly into agent training via reinforcement learning

The result is not a knowledge management system. It's a system that gets measurably smarter every time a planner exercises judgment — and retains that judgment permanently, even after the planner leaves.

Van Schalkwyk is right: you need all three layers for a deployable system. The physics (or structure) is necessary but not sufficient. The operations (or planning logic) adds value but misses the human layer. The socio-technical dynamics (or experiential knowledge) is what makes the difference between a system that produces recommendations and a system that makes trustworthy decisions.

For thirty years, the planner was the system. It's time to capture what they know — before it walks out the door.

---

*Trevor Miles is the founder of Azirella Ltd and creator of Autonomy, a Decision Intelligence platform for supply chain planning. He previously held leadership roles at Kinaxis and i2 Technologies.*

**References:**
- Pieter van Schalkwyk & Gavin Green, *"Your World Model Knows the Physics. It Doesn't Know the Plant"* (March 2026), [LinkedIn](https://www.linkedin.com/pulse/your-world-model-knows-physics-doesnt-know-plant-pieter-van-schalkwyk-vy8kc/) / [XMPro](https://xmpro.com/)
- Knut Alicke, *"The Planner Was the System"* (2026), [Substack](https://knutalicke.substack.com/p/the-planner-was-the-system)
- Jordi Visser, *"The Agentic Inversion"* (February 2026)
- Bureau of Labor Statistics, *Occupational Outlook: Logisticians 2024-2034*
- [Dataiku, *Supply Chain AI Trends 2026*](https://www.dataiku.com/stories/blog/supply-chain-ai-trends-2026)
- [*The Aging Supply Chains: Demographics Reshaping Global Logistics*](https://medium.com/@dixitjigar/the-aging-supply-chain-demographics-reshaping-global-logistics-ca594781fe46)

<!-- ═══════════════════════════════════════════════════════════
     DRAFT METADATA — does not render. Strip or move before publishing.
     ═══════════════════════════════════════════════════════════

**Suggested graphics (7 total):**
1. 3-Layer Stack: Industrial ↔ Supply Chain mapping (SVG, hero-width)
2. The Vanishing Override: SAP before vs Autonomy after (SVG, two-panel)
3. The Demographic Cliff: declining experienced planner curve (chart or SVG)
4. Override → Knowledge → RL Pipeline: 4-stage horizontal flow (SVG)
5. GENUINE vs COMPENSATING: side-by-side cards (SVG or styled HTML)
6. Progressive Autonomy: Copilot → Supervised → Autonomous (SVG)
7. The Knowledge Capture Window: urgency timeline (SVG)

═══════════════════════════════════════════════════════════ -->

