---
title: 'We Already Have the Graph'
description: 'Most AI-native risk products are solving the wrong problem — extracting a supply-chain graph from text. Autonomy starts from the other direction. The technique stack inverts.'
pubDate: 2026-04-01
author: 'Trevor Miles'
tags: ['technical']
draft: false
---

## The standard story

A risk-intelligence platform — pick any of the well-known names — does something hard, and does it well. It crawls news, regulatory filings, court records, customs data, financial disclosures, and a list of paid feeds. From that corpus it *extracts* a graph: nodes for suppliers, products, geographies, customers; edges for "supplies to," "located in," "subsidiary of," "exposed to."

Then it overlays risk on that graph. A factory fire in Shenzhen lights up the supplier node. A typhoon track lights up a region. A sanctions update lights up a corporate hierarchy. Customers subscribe and watch the dashboard.

This is the right thing to do **if you are a third-party intelligence provider with no privileged view of any one customer's supply chain**. You don't have the graph. You have to build it from text. So you build it from text. Resilinc, Everstream, Interos, Sphera, Sayari and the rest are doing this well; the work is real.

<blockquote class="mt-8 rounded-xl bg-surface-50 p-6 ring-1 ring-gray-200">
  <p class="text-base italic text-ink-700">
    The graph is the output. The risk is the overlay. The customer is on the outside.
  </p>
</blockquote>

## The Autonomy story

Autonomy starts from the other direction. The canonical supply-chain DAG — sites, lanes, BOMs, suppliers, commitments, capacities — **already exists** as the system of record inside the platform. Every customer's tenant carries it. It's not extracted from documents; it's the operational truth that drives planning.

So the problem inverts. We don't need to *build* the graph. We need to *derive which relationships in it are dangerous*.

<div class="my-8 mx-auto max-w-xl rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="26" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">THE TWO STACKS, INVERTED</text>
    <defs>
      <marker id="hg-arrow-slate" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6Z" fill="#cbd5e1"/>
      </marker>
      <marker id="hg-arrow-green" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6Z" fill="#22c55e"/>
      </marker>
      <marker id="hg-arrow-down" markerWidth="8" markerHeight="8" refX="4" refY="8" orient="auto">
        <path d="M0,0 L8,0 L4,8Z" fill="#475569"/>
      </marker>
    </defs>
    <!-- Top row label -->
    <text x="14" y="68" fill="#475569" font-size="9" font-weight="600">Third-party</text>
    <text x="14" y="80" fill="#475569" font-size="9" font-weight="600">intelligence</text>
    <text x="14" y="92" fill="#475569" font-size="9" font-weight="600">platform</text>
    <!-- Top row chips (slate) -->
    <rect x="105" y="58" width="95" height="40" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="152" y="76" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">News &middot; filings</text>
    <text x="152" y="88" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">customs</text>
    <line x1="202" y1="78" x2="222" y2="78" stroke="#cbd5e1" stroke-width="1.5" marker-end="url(#hg-arrow-slate)"/>
    <rect x="225" y="58" width="100" height="40" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="275" y="76" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">NER / NLP</text>
    <text x="275" y="88" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">extraction</text>
    <!-- red caret on NER -->
    <text x="318" y="68" fill="#b91c1c" font-size="11" font-weight="700">!</text>
    <line x1="327" y1="78" x2="347" y2="78" stroke="#cbd5e1" stroke-width="1.5" marker-end="url(#hg-arrow-slate)"/>
    <rect x="350" y="58" width="115" height="40" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="407" y="76" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">Generated graph</text>
    <text x="407" y="88" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">(probabilistic)</text>
    <line x1="467" y1="78" x2="487" y2="78" stroke="#cbd5e1" stroke-width="1.5" marker-end="url(#hg-arrow-slate)"/>
    <rect x="490" y="58" width="90" height="40" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="535" y="82" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">Risk overlay</text>
    <line x1="582" y1="78" x2="602" y2="78" stroke="#cbd5e1" stroke-width="1.5" marker-end="url(#hg-arrow-slate)"/>
    <rect x="605" y="58" width="85" height="40" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
    <text x="647" y="76" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">Dashboard</text>
    <text x="647" y="88" text-anchor="middle" fill="#475569" font-size="8.5" font-weight="600">alert</text>
    <!-- caption under NER chip -->
    <text x="275" y="116" text-anchor="middle" fill="#b91c1c" font-size="8" font-style="italic">fact errors enter here</text>
    <!-- Divider INVERSION -->
    <line x1="60" y1="155" x2="290" y2="155" stroke="#cbd5e1" stroke-width="0.75" stroke-dasharray="3,3"/>
    <text x="350" y="160" text-anchor="middle" fill="#334155" font-size="12" font-weight="700" letter-spacing="2">INVERSION</text>
    <line x1="410" y1="155" x2="640" y2="155" stroke="#cbd5e1" stroke-width="0.75" stroke-dasharray="3,3"/>
    <line x1="350" y1="170" x2="350" y2="195" stroke="#475569" stroke-width="1.5" marker-end="url(#hg-arrow-down)"/>
    <!-- Bottom row label -->
    <text x="14" y="232" fill="#15803d" font-size="9" font-weight="600">Autonomy</text>
    <text x="14" y="244" fill="#15803d" font-size="9" font-weight="600">Risk</text>
    <text x="14" y="256" fill="#15803d" font-size="9" font-weight="600">Engine</text>
    <!-- Bottom row chips (emerald) -->
    <rect x="80" y="218" width="120" height="44" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="140" y="237" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">Canonical DAG</text>
    <text x="140" y="250" text-anchor="middle" fill="#15803d" font-size="8" font-weight="500">(system of record)</text>
    <line x1="202" y1="240" x2="222" y2="240" stroke="#22c55e" stroke-width="1.5" marker-end="url(#hg-arrow-green)"/>
    <rect x="225" y="218" width="120" height="44" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="285" y="237" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">Graph algorithms</text>
    <text x="285" y="250" text-anchor="middle" fill="#15803d" font-size="8" font-weight="500">(deterministic)</text>
    <!-- green check on algorithms chip -->
    <text x="338" y="228" fill="#15803d" font-size="12" font-weight="700">&#10003;</text>
    <line x1="347" y1="240" x2="367" y2="240" stroke="#22c55e" stroke-width="1.5" marker-end="url(#hg-arrow-green)"/>
    <rect x="370" y="218" width="125" height="44" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="432" y="237" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">Typed risk edges</text>
    <text x="432" y="250" text-anchor="middle" fill="#15803d" font-size="8" font-weight="500">+ provenance</text>
    <line x1="497" y1="240" x2="517" y2="240" stroke="#22c55e" stroke-width="1.5" marker-end="url(#hg-arrow-green)"/>
    <rect x="520" y="218" width="100" height="44" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="570" y="237" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">Audience-tiered</text>
    <text x="570" y="250" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">narration</text>
    <line x1="622" y1="240" x2="635" y2="240" stroke="#22c55e" stroke-width="1.5" marker-end="url(#hg-arrow-green)"/>
    <rect x="635" y="218" width="60" height="44" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="665" y="237" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">Decision</text>
    <text x="665" y="250" text-anchor="middle" fill="#15803d" font-size="8.5" font-weight="600">Stream</text>
    <!-- caption under algorithms chip -->
    <text x="285" y="280" text-anchor="middle" fill="#15803d" font-size="8" font-style="italic">every edge verifiable</text>
    <!-- Footnote contrast -->
    <text x="350" y="320" text-anchor="middle" fill="#475569" font-size="9">Top: text becomes graph. Bottom: graph becomes typed risk.</text>
    <text x="350" y="336" text-anchor="middle" fill="#475569" font-size="9">Different starting condition. Different stack.</text>
  </svg>
</div>

<div class="mt-8 grid gap-4 sm:grid-cols-2 not-prose">
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200">
    <p class="text-xs font-semibold uppercase tracking-wider text-ink-500">Third-party platform</p>
    <p class="mt-2 text-sm font-semibold text-ink-900">Text → graph → risk overlay</p>
    <p class="mt-2 text-sm text-ink-700">Hard NLP problem first. Risk second. Customer watches a dashboard.</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-primary-200 ring-2">
    <p class="text-xs font-semibold uppercase tracking-wider text-primary-600">Autonomy Risk Engine</p>
    <p class="mt-2 text-sm font-semibold text-ink-900">Canonical graph → risk-edge derivation → narration</p>
    <p class="mt-2 text-sm text-ink-700">Graph is the operational truth. Risk is a typed edge. The agent acts on it.</p>
  </div>
</div>

## What changes when the graph is given

### The technique stack inverts

Building a graph from text means leaning on LLMs and named-entity recognition for the extraction itself. Errors there are *fact errors*: a wrong supplier name, a missed subsidiary relationship, a hallucinated edge. The architecture has to compensate downstream.

Starting from canonical state means classical graph algorithms — shortest path, betweenness, min-cut, k-edge-connectivity, topological cascade order, time-respecting paths — are the right *first* extractor. They're deterministic, explainable, training-free. They produce typed risk predicates over a graph whose entities you already know exist.

<div class="my-8 mx-auto max-w-xl rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">THE 4-LAYER EXTRACTOR STACK</text>
    <text x="350" y="44" text-anchor="middle" fill="#475569" font-size="9">Cheap and explainable at the bottom &middot; learned and opaque at the top</text>
    <!-- Layer 4 (top, amber) -->
    <rect x="40" y="60" width="580" height="56" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
    <text x="58" y="80" fill="#b45309" font-size="11" font-weight="700">Layer 4 &middot; LLM canonical-linker</text>
    <text x="58" y="96" fill="#334155" font-size="9">Entity resolution only. Maps coarse external-signal tags to canonical entity IDs.</text>
    <text x="58" y="109" fill="#334155" font-size="9" font-style="italic">Never asserts a fact.</text>
    <!-- Layer 3 (purple) -->
    <rect x="40" y="124" width="580" height="56" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
    <text x="58" y="144" fill="#6d28d9" font-size="11" font-weight="700">Layer 3 &middot; Neural network</text>
    <text x="58" y="160" fill="#334155" font-size="9">Captures correlated failure patterns no individual algorithm flags.</text>
    <text x="58" y="173" fill="#334155" font-size="9" font-style="italic">Supplements algorithms; does not replace them.</text>
    <!-- Layer 2 (emerald) -->
    <rect x="40" y="188" width="580" height="56" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="58" y="208" fill="#15803d" font-size="11" font-weight="700">Layer 2 &middot; Graph algorithms</text>
    <text x="58" y="224" fill="#334155" font-size="9">12 named algorithms over 5 canonical graph views, conformal-bounded.</text>
    <text x="58" y="237" fill="#334155" font-size="9" font-style="italic">Examples: edge_betweenness, k_edge_connectivity.</text>
    <!-- Layer 1 (bottom, blue) -->
    <rect x="40" y="252" width="580" height="56" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="58" y="272" fill="#1d4ed8" font-size="11" font-weight="700">Layer 1 &middot; Rules</text>
    <text x="58" y="288" fill="#334155" font-size="9">Threshold + pattern, deterministic, low compute.</text>
    <text x="58" y="301" fill="#334155" font-size="9" font-style="italic">Examples: singleSourcedFor, concentrationExceeds.</text>
    <!-- Right-edge gradient bar -->
    <defs>
      <linearGradient id="hg-stack-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f59e0b"/>
        <stop offset="33%" stop-color="#7c3aed"/>
        <stop offset="66%" stop-color="#22c55e"/>
        <stop offset="100%" stop-color="#3b82f6"/>
      </linearGradient>
    </defs>
    <rect x="640" y="60" width="10" height="248" rx="4" fill="url(#hg-stack-grad)" opacity="0.55"/>
    <text x="660" y="72" fill="#b45309" font-size="8" font-weight="600">Learned &amp;</text>
    <text x="660" y="83" fill="#b45309" font-size="8" font-weight="600">opaque</text>
    <text x="660" y="296" fill="#1d4ed8" font-size="8" font-weight="600">Cheap &amp;</text>
    <text x="660" y="307" fill="#1d4ed8" font-size="8" font-weight="600">explainable</text>
    <!-- Footer -->
    <text x="350" y="338" text-anchor="middle" fill="#475569" font-size="9">Most edges resolved by Layers 1 and 2. Layers 3 and 4 escalate; they never assert facts unverified by the canonical record.</text>
  </svg>
</div>

<blockquote class="mt-8 rounded-xl bg-surface-50 p-6 ring-1 ring-gray-200">
  <p class="text-base italic text-ink-700">
    When the graph is given, "edge betweenness 0.42 on lane LAN-447" is a precise statement about a specific edge in a specific snapshot — not a probabilistic guess from a language model.
  </p>
</blockquote>

NNs supplement algorithms at the tactical tier — capturing correlated failure patterns no individual algorithm flags. They don't replace algorithms. LLMs play exactly two narrow, structured roles: **linker** (mapping coarse external-signal tags to canonical entity IDs) and **narrator** (turning structured records into prose for human consumption). They never assert facts.

### The trust story is verifiable

When an LLM extracts "Supplier X depends on raw material Y from region Z" from a news article, you have a fact-shaped claim with no in-system grounding. The fact lives or dies on the LLM's output. There's no record to point to.

When the Risk Engine emits a structured edge — `criticalLaneFor(LAN-447, [customer-set])` with provenance, value score, evidence quote, and a versioned algorithm reference — and a narrator turns it into "Lane LAN-447 is your most fragile lane this week" — you have something verifiable. Every entity, number, and date in the prose must appear in the structured record. Post-hoc validation enforces this. Mismatch → narration regenerated.

<div class="mt-6 grid gap-4 sm:grid-cols-2 not-prose">
  <div class="rounded-xl border-l-4 border-red-500 bg-surface-50 p-5 ring-1 ring-gray-200">
    <p class="text-sm font-semibold text-red-600">LLM as fact source</p>
    <p class="mt-2 text-sm text-ink-600">"The model said it. We're showing it. Hope it's right."</p>
  </div>
  <div class="rounded-xl border-l-4 border-green-500 bg-surface-50 p-5 ring-1 ring-gray-200">
    <p class="text-sm font-semibold text-green-600">LLM as narrator</p>
    <p class="mt-2 text-sm text-ink-600">"Here's the structured record. The prose is bounded paraphrase, validated against it."</p>
  </div>
</div>

### The audit story is real

Every Risk Engine edge carries enough provenance to answer six questions:

1. Which source generated this?
2. When was it extracted?
3. By what method (which algorithm version, which prompt version, which rule)?
4. Verified by whom?
5. What evidence supports it?
6. Has the source changed since?

Implementation is JSONB on the risk-edge row, not a separate triple store, but the field shape is PROV-O-aligned so we can export RDF when consumers ask. This is what lets a regulated customer treat the engine as evidence in a SOC II audit, and it's what a third-party platform structurally cannot offer at the same fidelity — because it doesn't own the underlying graph.

<div class="my-8 mx-auto max-w-xl rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="320" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">SIX QUESTIONS, ONE PROVENANCE BLOCK</text>
    <!-- Cell 1: Which source? -->
    <rect x="30" y="50" width="205" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="52" cy="72" r="13" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="52" y="76" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">1</text>
    <text x="74" y="76" fill="#334155" font-size="10" font-weight="600">Which source?</text>
    <text x="42" y="108" fill="#334155" font-size="8">Origin of the underlying signal.</text>
    <rect x="42" y="118" width="100" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="92" y="132" text-anchor="middle" fill="#334155" font-size="9" font-family="ui-monospace,Menlo,monospace">source_id</text>
    <!-- Cell 2: When extracted? -->
    <rect x="245" y="50" width="210" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="267" cy="72" r="13" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="267" y="76" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">2</text>
    <text x="289" y="76" fill="#334155" font-size="10" font-weight="600">When extracted?</text>
    <text x="257" y="108" fill="#334155" font-size="8">Timestamp the edge was emitted.</text>
    <rect x="257" y="118" width="110" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="312" y="132" text-anchor="middle" fill="#334155" font-size="9" font-family="ui-monospace,Menlo,monospace">extracted_at</text>
    <!-- Cell 3: By what method? -->
    <rect x="465" y="50" width="205" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="487" cy="72" r="13" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="487" y="76" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">3</text>
    <text x="509" y="76" fill="#334155" font-size="10" font-weight="600">By what method?</text>
    <text x="477" y="108" fill="#334155" font-size="8">Algorithm or prompt version.</text>
    <rect x="477" y="118" width="120" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="537" y="132" text-anchor="middle" fill="#334155" font-size="8.5" font-family="ui-monospace,Menlo,monospace">algorithm.version</text>
    <!-- Cell 4: Verified by whom? -->
    <rect x="30" y="160" width="205" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="52" cy="182" r="13" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="52" y="186" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">4</text>
    <text x="74" y="186" fill="#334155" font-size="10" font-weight="600">Verified by whom?</text>
    <text x="42" y="218" fill="#334155" font-size="8">Reviewer identity, if any.</text>
    <rect x="42" y="228" width="100" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="92" y="242" text-anchor="middle" fill="#334155" font-size="9" font-family="ui-monospace,Menlo,monospace">verified_by</text>
    <!-- Cell 5: What evidence? -->
    <rect x="245" y="160" width="210" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="267" cy="182" r="13" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="267" y="186" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">5</text>
    <text x="289" y="186" fill="#334155" font-size="10" font-weight="600">What evidence?</text>
    <text x="257" y="218" fill="#334155" font-size="8">Quoted snippet from source.</text>
    <rect x="257" y="228" width="115" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="314" y="242" text-anchor="middle" fill="#334155" font-size="9" font-family="ui-monospace,Menlo,monospace">evidence_quote</text>
    <!-- Cell 6: Has the source changed? -->
    <rect x="465" y="160" width="205" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="487" cy="182" r="13" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="487" y="186" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">6</text>
    <text x="509" y="186" fill="#334155" font-size="10" font-weight="600">Source changed?</text>
    <text x="477" y="218" fill="#334155" font-size="8">Hash + last re-check stamp.</text>
    <rect x="477" y="228" width="170" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="562" y="242" text-anchor="middle" fill="#334155" font-size="8.5" font-family="ui-monospace,Menlo,monospace">source_hash, last_checked</text>
    <!-- Bottom strip -->
    <line x1="30" y1="280" x2="670" y2="280" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="350" y="300" text-anchor="middle" fill="#475569" font-size="10" font-weight="600">PROV-O-aligned &middot; exportable as RDF on request</text>
  </svg>
</div>

## The failure mode this avoids

<blockquote class="mt-8 rounded-xl bg-surface-50 p-6 ring-1 ring-gray-200">
  <p class="text-base italic text-ink-700">
    The dominant failure mode of LLM-backed knowledge graphs is letting the model assert a fact, then post-hoc justifying it. The Risk Engine treats that as a regression, not a feature.
  </p>
</blockquote>

The architectural posture is simple: **the structured record is always the source of truth**. Algorithms produce records. Rules produce records. The NN produces records. The LLM linker produces *candidate* records that go through validation, scoring, and human review before they reach the Decision Stream. The narrator produces prose *from* records.

At no point is the LLM's output the unbacked source of a fact a planner sees. That separation is what makes the system inspectable, debuggable, and — when the inevitable model-version change comes — measurably better or worse against a fixed benchmark.

## What this means for buyers

If you already have a third-party risk-intelligence subscription, this is not an either/or. The Risk Engine consumes structured risk feeds — your existing intelligence vendor becomes a high-authority source flowing through the [Context Engine](/platform/context-engine) into the value-scoring formula. Their work is amplified, not replaced.

What changes is the *action* side. Instead of a dashboard your planners watch, you get:

<div class="mt-6 space-y-3 not-prose">
  <div class="flex items-start gap-4 rounded-xl bg-surface-50 p-5 ring-1 ring-gray-200">
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-sm font-bold text-primary-600">1</span>
    <div>
      <p class="font-semibold text-accent-600">Structured risk edges over your canonical state</p>
      <p class="mt-1 text-sm text-ink-600">Not "there's a risk in your supply chain." Specifically: "<em>this</em> lane, <em>these</em> commitments, <em>this</em> dollar exposure."</p>
    </div>
  </div>
  <div class="flex items-start gap-4 rounded-xl bg-surface-50 p-5 ring-1 ring-gray-200">
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-sm font-bold text-primary-600">2</span>
    <div>
      <p class="font-semibold text-accent-600">Audience-tiered narration</p>
      <p class="mt-1 text-sm text-ink-600">Same edge, four narrations. Executive: dollar-anchored. Planner: action-anchored. Analyst: structural. Auditor: full provenance.</p>
    </div>
  </div>
  <div class="flex items-start gap-4 rounded-xl bg-surface-50 p-5 ring-1 ring-gray-200">
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/20 text-sm font-bold text-primary-600">3</span>
    <div>
      <p class="font-semibold text-accent-600">Decision Stream routing, not dashboard alerts</p>
      <p class="mt-1 text-sm text-ink-600">High-value edges with full provenance can act under guardrails. Mid-value edges go to inspect. Everything sorted by <em>value</em>, not confidence.</p>
    </div>
  </div>
</div>

<div class="my-8 mx-auto max-w-xl rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 460" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">ONE RISK EDGE, FOUR NARRATIONS</text>
    <defs>
      <marker id="hg-fan-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
        <path d="M0,0 L8,3 L0,6Z" fill="#94a3b8"/>
      </marker>
    </defs>
    <!-- Center record card -->
    <rect x="230" y="170" width="240" height="130" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.25"/>
    <text x="350" y="188" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">RiskEdge</text>
    <line x1="244" y1="194" x2="456" y2="194" stroke="#cbd5e1" stroke-width="0.75"/>
    <text x="244" y="210" fill="#475569" font-size="8.5" font-family="ui-monospace,Menlo,monospace">predicate: criticalLaneFor</text>
    <text x="244" y="225" fill="#475569" font-size="8.5" font-family="ui-monospace,Menlo,monospace">subject: LAN-447</text>
    <text x="244" y="240" fill="#475569" font-size="8.5" font-family="ui-monospace,Menlo,monospace">value_score: 0.87</text>
    <text x="244" y="255" fill="#475569" font-size="7.5" font-family="ui-monospace,Menlo,monospace">algo: edge_betweenness:</text>
    <text x="244" y="266" fill="#475569" font-size="7.5" font-family="ui-monospace,Menlo,monospace">      lane_graph:cost_weighted:v1.3</text>
    <text x="244" y="282" fill="#475569" font-size="8.5" font-family="ui-monospace,Menlo,monospace">evidence: "..."</text>
    <!-- Fan arrows from record card to each corner -->
    <line x1="240" y1="190" x2="170" y2="120" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#hg-fan-arrow)"/>
    <line x1="460" y1="190" x2="535" y2="120" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#hg-fan-arrow)"/>
    <line x1="240" y1="280" x2="170" y2="350" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#hg-fan-arrow)"/>
    <line x1="460" y1="280" x2="535" y2="350" stroke="#94a3b8" stroke-width="1.5" marker-end="url(#hg-fan-arrow)"/>
    <!-- Top-left: Executive (blue) -->
    <rect x="30" y="60" width="225" height="78" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
    <text x="42" y="78" fill="#1d4ed8" font-size="10" font-weight="700">EXECUTIVE</text>
    <text x="42" y="96" fill="#334155" font-size="8.5">"$4.2M of committed revenue exposed</text>
    <text x="42" y="108" fill="#334155" font-size="8.5">via a single-carrier dependency on</text>
    <text x="42" y="120" fill="#334155" font-size="8.5">LAN-447 over the next 14 days."</text>
    <!-- Top-right: Planner (purple) -->
    <rect x="445" y="60" width="225" height="78" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
    <text x="457" y="78" fill="#6d28d9" font-size="10" font-weight="700">PLANNER</text>
    <text x="457" y="96" fill="#334155" font-size="8.5">"Lane LAN-447 is your most fragile</text>
    <text x="457" y="108" fill="#334155" font-size="8.5">lane this week. 14 commitments worth</text>
    <text x="457" y="120" fill="#334155" font-size="8.5">$4.2M would reroute through paths</text>
    <text x="457" y="132" fill="#334155" font-size="8.5">2.3 days longer than today."</text>
    <!-- Bottom-left: Analyst (emerald) -->
    <rect x="30" y="332" width="225" height="78" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
    <text x="42" y="350" fill="#15803d" font-size="10" font-weight="700">ANALYST</text>
    <text x="42" y="368" fill="#334155" font-size="8.5">"LAN-447 edge-betweenness 0.42</text>
    <text x="42" y="380" fill="#334155" font-size="8.5">(top 1%; next-highest 0.31). k-edge-</text>
    <text x="42" y="392" fill="#334155" font-size="8.5">connectivity to 6 customers drops to</text>
    <text x="42" y="404" fill="#334155" font-size="8.5">1 without alternates."</text>
    <!-- Bottom-right: Auditor (amber) -->
    <rect x="445" y="332" width="225" height="78" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
    <text x="457" y="350" fill="#b45309" font-size="10" font-weight="700">AUDITOR</text>
    <text x="457" y="368" fill="#334155" font-size="8">"criticalLaneFor produced by</text>
    <text x="457" y="378" fill="#334155" font-size="8">algo:edge_betweenness:lane_graph:</text>
    <text x="457" y="388" fill="#334155" font-size="8">cost_weighted:v1.3 against snapshot</text>
    <text x="457" y="398" fill="#334155" font-size="8">2026-04-30T05:00Z. Reviewed by</text>
    <text x="457" y="408" fill="#334155" font-size="8">planner@tenant. Override: none."</text>
    <!-- Bottom caption -->
    <text x="350" y="438" text-anchor="middle" fill="#475569" font-size="9" font-style="italic">Same record. Bounded paraphrase per audience.</text>
    <text x="350" y="452" text-anchor="middle" fill="#475569" font-size="9" font-style="italic">Every entity, number and date in prose validated against the structured record.</text>
  </svg>
</div>

## Closing thought

The AI-native risk story everyone is telling right now is centred on language models extracting graphs from text. That story is true for vendors without the graph.

It's the wrong story for a planning platform that already has it.

The [Risk Engine](/platform/risk-engine) is in beta today, sequenced behind the Context Engine event-awareness upgrade. We'll write more as it lands.
