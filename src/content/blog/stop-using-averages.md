---
title: 'Stop Using Averages for Safety Stock'
description: 'A supplier with a 10-day average lead time that varies from 5 to 25 days is not the same as one that consistently delivers in 9-11 days. Distribution fitting changes everything.'
pubDate: 2026-03-01
author: 'Trevor Miles'
tags: ['technical']
draft: false
---

## The Lie of Averages

Consider two suppliers, both with a **10-day average lead time**:

<div class="mt-6 grid gap-4 sm:grid-cols-2 not-prose">
  <div class="rounded-xl bg-white p-5 ring-1 ring-emerald-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-emerald-700">Supplier A: Consistent</p>
    <div class="mt-3 text-center">
      <div class="text-3xl font-bold text-emerald-700">9-11</div>
      <p class="text-sm text-ink-600">days delivery range</p>
    </div>
    <p class="mt-3 text-sm text-ink-700">Normal distribution, &sigma; = 0.5 days</p>
    <p class="mt-1 text-xs font-semibold text-emerald-700">Minimal buffer needed</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-red-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-red-700">Supplier B: Volatile</p>
    <div class="mt-3 text-center">
      <div class="text-3xl font-bold text-red-700">5-25</div>
      <p class="text-sm text-ink-600">days delivery range</p>
    </div>
    <p class="mt-3 text-sm text-ink-700">Lognormal distribution, heavy right tail</p>
    <p class="mt-1 text-xs font-semibold text-red-700">Large buffer required</p>
  </div>
</div>

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 200" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <rect width="700" height="200" rx="12" fill="#F9FAFB" stroke="rgba(15,23,42,0.12)" stroke-width="1"/>
    <text x="350" y="22" text-anchor="middle" fill="#b45309" font-size="12" font-weight="600">Same average: 10 days. Very different risk.</text>
    <line x1="350" y1="30" x2="350" y2="190" stroke="rgba(124,58,237,0.5)" stroke-width="1" stroke-dasharray="4,3"/>
    <text x="175" y="44" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="600">Supplier A: Normal</text>
    <path d="M115,145 C115,145 130,143 140,135 C150,125 158,80 165,58 C170,45 173,40 175,38 C177,40 180,45 185,58 C192,80 200,125 210,135 C220,143 235,145 235,145" fill="rgba(59,130,246,0.25)" stroke="rgba(59,130,246,0.9)" stroke-width="1.5"/>
    <path d="M115,145 C115,145 130,143 140,135 C150,125 158,80 165,58 C170,45 173,40 175,38 C177,40 180,45 185,58 C192,80 200,125 210,135 C220,143 235,145 235,145 L235,145 L115,145 Z" fill="rgba(59,130,246,0.15)"/>
    <line x1="100" y1="145" x2="250" y2="145" stroke="rgba(15,23,42,0.2)" stroke-width="1"/>
    <text x="125" y="158" text-anchor="middle" fill="#334155" font-size="11">9</text>
    <text x="175" y="158" text-anchor="middle" fill="#334155" font-size="11">10</text>
    <text x="225" y="158" text-anchor="middle" fill="#334155" font-size="11">11 days</text>
    <text x="175" y="173" text-anchor="middle" fill="#334155" font-size="11">Minimal buffer needed</text>
    <rect x="155" y="180" width="40" height="6" rx="3" fill="rgba(16,185,129,0.5)" stroke="rgba(16,185,129,0.7)" stroke-width="0.5"/>
    <text x="200" y="188" fill="#047857" font-size="11">safety stock</text>
    <text x="525" y="44" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="600">Supplier B: Lognormal</text>
    <path d="M400,145 C400,145 410,142 420,130 C428,118 435,70 442,48 C446,38 450,35 453,34 C457,38 465,60 475,85 C490,115 510,130 530,137 C550,141 575,143 600,144 C620,144.5 640,145 650,145" fill="rgba(239,68,68,0.25)" stroke="rgba(239,68,68,0.9)" stroke-width="1.5"/>
    <path d="M400,145 C400,145 410,142 420,130 C428,118 435,70 442,48 C446,38 450,35 453,34 C457,38 465,60 475,85 C490,115 510,130 530,137 C550,141 575,143 600,144 C620,144.5 640,145 650,145 L650,145 L400,145 Z" fill="rgba(239,68,68,0.1)"/>
    <line x1="390" y1="145" x2="660" y2="145" stroke="rgba(15,23,42,0.2)" stroke-width="1"/>
    <text x="410" y="158" text-anchor="middle" fill="#334155" font-size="11">7</text>
    <text x="460" y="158" text-anchor="middle" fill="#334155" font-size="11">10</text>
    <text x="510" y="158" text-anchor="middle" fill="#334155" font-size="11">15</text>
    <text x="565" y="158" text-anchor="middle" fill="#334155" font-size="11">20</text>
    <text x="625" y="158" text-anchor="middle" fill="#334155" font-size="11">25 days</text>
    <text x="525" y="173" text-anchor="middle" fill="#334155" font-size="11">Large buffer needed</text>
    <rect x="460" y="180" width="130" height="6" rx="3" fill="rgba(239,68,68,0.4)" stroke="rgba(239,68,68,0.7)" stroke-width="0.5"/>
    <text x="595" y="188" fill="#b91c1c" font-size="11">safety stock</text>
  </svg>
</div>

A traditional planning system treats them identically: average lead time, 10 days. But the safety stock required for 95% service level is dramatically different.

Using the average for both means you're either **over-investing in buffer for Supplier A** or **under-protecting against Supplier B**. Both waste money.

## The Problem with "Safety Stock"

In traditional MRP, safety stock is treated as a **hard demand target**:

<div class="mt-6 mb-8 not-prose rounded-xl bg-white p-6 ring-1 ring-amber-200 shadow-soft-sm">
  <p class="text-sm font-semibold text-amber-700">The MRP Safety Stock Trap</p>
  <ol class="mt-3 space-y-2 text-sm text-ink-700">
    <li>1. System generates planned orders to maintain safety stock level</li>
    <li>2. These planned orders <strong class="text-ink-900">compete with real customer demand</strong> for upstream capacity</li>
    <li>3. When capacity is constrained, you choose between serving customers and maintaining safety stock</li>
    <li>4. <strong class="text-ink-900">This defeats the entire purpose of having safety stock</strong></li>
  </ol>
</div>

## Inventory Buffers: A Different Concept

What we actually need is an **uncertainty absorber**: a buffer that provides protection against demand and supply variability without generating hard demand signals that distort the planning system.

<div class="mt-6 grid gap-4 sm:grid-cols-2 not-prose">
  <div class="rounded-xl bg-white p-5 ring-1 ring-red-200 shadow-soft-sm text-center">
    <p class="text-sm font-semibold text-red-700">Safety Stock (Traditional)</p>
    <p class="mt-3 text-sm text-ink-700">Hard demand target &rarr; generates planned orders &rarr; competes with real demand &rarr; distorts system</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-emerald-200 shadow-soft-sm text-center">
    <p class="text-sm font-semibold text-emerald-700">Inventory Buffers (Autonomy)</p>
    <p class="mt-3 text-sm text-ink-700">Uncertainty absorber &rarr; soft netting &rarr; replenishes when capacity allows &rarr; protects real demand</p>
  </div>
</div>

The key difference: buffer-replenishment planned orders get **lower priority** than demand-driven orders. Soft-buffer netting means the system replenishes buffers when capacity is available, not at the expense of real demand. Learn more about [inventory buffers](/learn/inventory-buffers).

## Distribution Fitting: The Technical Foundation

Autonomy fits actual distributions to operational variables automatically. Instead of assuming one distribution shape fits all, the system identifies the **best-fit distribution** for each variable from your historical data.

<div class="mt-6 mb-8 not-prose rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-soft-sm">
  <p class="text-sm font-semibold text-accent-700">Why Distribution Shape Matters</p>
  <p class="mt-2 text-sm text-ink-700">If lead times follow a <strong class="text-ink-900">Weibull distribution</strong> rather than a <strong class="text-ink-900">Normal distribution</strong>, the buffer calculation changes significantly. Using the wrong distribution leads to either excess inventory or unacceptable stockout risk.</p>
  <div class="mt-4 grid grid-cols-3 gap-3 text-center">
    <div>
      <p class="text-sm font-bold text-blue-700">Normal</p>
      <p class="text-xs text-ink-500">Symmetric, thin tails</p>
    </div>
    <div>
      <p class="text-sm font-bold text-red-700">Lognormal</p>
      <p class="text-xs text-ink-500">Right-skewed, heavy tail</p>
    </div>
    <div>
      <p class="text-sm font-bold text-primary-700">Weibull</p>
      <p class="text-xs text-ink-500">Flexible shape parameter</p>
    </div>
  </div>
</div>

This changes **every downstream calculation**: safety stock, reorder points, ATP availability, and capacity requirements all become more accurate when they use the right distribution instead of a Normal approximation. See [stochastic planning](/learn/stochastic-planning) for the full technical treatment.

## Dynamic Buffer Management

Rather than a fixed safety stock quantity, the Inventory Buffer agent continuously adjusts buffer parameters based on:

<div class="mt-6 grid gap-4 sm:grid-cols-2 not-prose">
  <div class="rounded-xl border-l-4 border-blue-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-blue-700">Actual Demand Variability</p>
    <p class="mt-2 text-sm text-ink-700">Not assumptions: real observed patterns from your data</p>
  </div>
  <div class="rounded-xl border-l-4 border-primary-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-primary-700">Realized Lead Time Distributions</p>
    <p class="mt-2 text-sm text-ink-700">Fitted, not averaged: capturing the true shape of variability</p>
  </div>
  <div class="rounded-xl border-l-4 border-emerald-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-emerald-700">Service Level Targets by Segment</p>
    <p class="mt-2 text-sm text-ink-700">Different customer segments get different service commitments</p>
  </div>
  <div class="rounded-xl border-l-4 border-amber-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-amber-700">Current Inventory Position</p>
    <p class="mt-2 text-sm text-ink-700">Relative to the demand pipeline, not a static target</p>
  </div>
</div>

## From "What's the Plan?" to "What's the Probability?"

### Monte Carlo Simulation

Monte Carlo simulation propagates uncertainty through the entire planning engine, generating the scenario data on which agents train and the calibration sets that power [conformal prediction](/autonomy/conformal-prediction).

### Conformal Prediction: Distribution-Free Guarantees

Conformal prediction wraps the simulation output in **distribution-free coverage guarantees**. Instead of raw percentiles, every statement carries a mathematical guarantee:

<div class="mt-6 space-y-3 not-prose">
  <div class="rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-bold text-emerald-700">P50 cost: $2.4M, P90 cost: $2.8M</p>
    <p class="mt-1 text-xs text-ink-500">with guaranteed 90% coverage</p>
  </div>
  <div class="rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-bold text-amber-700">85% probability OTIF exceeds 95%</p>
    <p class="mt-1 text-xs text-ink-500">a calibrated bound, not an estimate</p>
  </div>
  <div class="rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-bold text-red-700">Service level risk: 12% chance of dropping below 90% in Q3</p>
    <p class="mt-1 text-xs text-ink-500">holds regardless of distribution</p>
  </div>
</div>

This transforms the planning conversation. Instead of debating whether the plan is "right," you discuss whether the **guaranteed probability distribution of outcomes** is acceptable, and every agent's likelihood score is trustworthy by construction.

## The Bottom Line

<div class="mt-6 grid gap-4 sm:grid-cols-2 not-prose">
  <div class="rounded-xl bg-white p-5 ring-1 ring-red-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-red-700">Stop doing this:</p>
    <ul class="mt-3 space-y-1 text-sm text-ink-700">
      <li>&bull; Using averages for lead time calculations</li>
      <li>&bull; Treating safety stock as a hard demand target</li>
      <li>&bull; Assuming Normal distributions everywhere</li>
      <li>&bull; Debating whether the plan is "right"</li>
    </ul>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-emerald-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-emerald-700">Start doing this:</p>
    <ul class="mt-3 space-y-1 text-sm text-ink-700">
      <li>&bull; Fitting actual distributions to your data</li>
      <li>&bull; Using inventory buffers as uncertainty absorbers</li>
      <li>&bull; Applying Monte Carlo simulation for scenarios</li>
      <li>&bull; Asking "what's the probability the plan works?"</li>
    </ul>
  </div>
</div>

<p class="mt-10 text-sm text-ink-600 not-prose">
  Related reading:
  <a href="/ai-io-ml" class="text-primary-600 hover:text-primary-700 font-medium">the AI·IO·ML operating model</a> &middot;
  <a href="/platform/world-model" class="text-primary-600 hover:text-primary-700 font-medium">the shared world model</a> &middot;
  <a href="/#decision-stream" class="text-primary-600 hover:text-primary-700 font-medium">the Decision Stream</a>.
</p>
