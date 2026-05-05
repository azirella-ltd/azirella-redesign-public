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

## Closing thought

The AI-native risk story everyone is telling right now is centred on language models extracting graphs from text. That story is true for vendors without the graph.

It's the wrong story for a planning platform that already has it.

The [Risk Engine](/platform/risk-engine) is in beta today, sequenced behind the Context Engine event-awareness upgrade. We'll write more as it lands.
