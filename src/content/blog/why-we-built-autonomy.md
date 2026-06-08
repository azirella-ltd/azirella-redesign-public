---
title: 'Why We Built Autonomy'
description: "The supply chain planning industry is stuck. Here's our diagnosis, our guiding policy, and the coherent actions we're taking to fix it."
pubDate: 2026-03-01
author: 'Trevor Miles'
tags: ['company']
draft: false
---

## The Problem: Planning Hasn't Changed in 20 Years

Most supply chain organizations operate the same way they did a decade ago. Planners open spreadsheets or legacy screens every Monday, review thousands of SKU-level exceptions, make judgment calls under time pressure, and hope the plan holds until next week.

When disruptions hit mid-cycle, the response is reactive: phone calls, expedited shipments, and costly overtime. The institutional knowledge that makes this work lives in the heads of a few senior planners, and when they leave, it leaves with them.

## The Diagnosis

The planning function has three structural problems:

<div class="mt-6 grid gap-4 sm:grid-cols-3 not-prose">
  <div class="rounded-xl border-l-4 border-red-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-red-700">1. Periodic Cadence in a Continuous World</p>
    <p class="mt-2 text-sm text-ink-700">Supply chains don't wait for the Monday MPS run. A supplier delay on Tuesday, a demand spike on Wednesday, a quality hold on Thursday: each requires response, but the system only replans on schedule.</p>
  </div>
  <div class="rounded-xl border-l-4 border-amber-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-amber-700">2. Human Bandwidth as the Bottleneck</p>
    <p class="mt-2 text-sm text-ink-700">A planner reviewing 847 exceptions per week can't distinguish signal from noise fast enough. By Thursday, she's reviewed 400. The other 447 roll into next week. Three of them were urgent. One caused a stockout.</p>
  </div>
  <div class="rounded-xl border-l-4 border-primary-500 bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <p class="text-sm font-semibold text-primary-700">3. Knowledge That Walks Out the Door</p>
    <p class="mt-2 text-sm text-ink-700">The rules, heuristics, and judgment calls that make planning work are undocumented and non-transferable. When a senior planner retires, 20 years of pattern recognition leaves with them.</p>
  </div>
</div>

## Our Thesis

<blockquote class="mt-8 rounded-xl bg-white p-6 ring-1 ring-gray-200 shadow-soft-sm">
  <p class="text-base italic text-ink-700">
    "Gartner designated Decision Intelligence 'transformational' in the 2025 AI Hype Cycle and published the inaugural Magic Quadrant for Decision Intelligence Platforms in January 2026. The shift is clear: from 'data-driven' to 'decision-centric.'"
  </p>
  <footer class="mt-3 text-sm text-ink-500">
   , <span class="font-medium text-ink-900">Gartner</span>, AI Hype Cycle &amp; DIP Magic Quadrant
    <span class="ml-2 text-xs text-ink-500">(2025-2026)</span>
  </footer>
</blockquote>

Supply chain planning is ripe for what Jordi Visser calls the ["agentic inversion"](/blog/agentic-inversion): the structural shift from human labor to machine execution. Not automation (the same tasks, faster) but inversion: agents own decisions by default, humans provide governance.

We believe the transition happens through a deliberate, measured progression:

<div class="mt-6 space-y-3 not-prose">
  <div class="flex items-start gap-4 rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600/10 text-sm font-bold text-primary-700">1</span>
    <div>
      <p class="font-semibold text-ink-900">Decision Support</p>
      <p class="mt-1 text-sm text-ink-700">Human in the loop. AI recommends, human decides.</p>
    </div>
  </div>
  <div class="flex items-start gap-4 rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600/10 text-sm font-bold text-primary-700">2</span>
    <div>
      <p class="font-semibold text-ink-900">Decision Augmentation</p>
      <p class="mt-1 text-sm text-ink-700">Human on the loop. AI decides within guardrails, human inspects.</p>
    </div>
  </div>
  <div class="flex items-start gap-4 rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-600/10 text-sm font-bold text-primary-700">3</span>
    <div>
      <p class="font-semibold text-ink-900">Decision Automation</p>
      <p class="mt-1 text-sm text-ink-700">Human out of the loop. Overrides during augmentation are the training signal that enables automation.</p>
    </div>
  </div>
</div>

## The Guiding Policy: [AI·IO·ML](/ai-io-ml)

Autonomy doesn't replace planners. It restructures what they spend their time on:

<p class="mt-4 text-center text-sm italic text-ink-600">The planner becomes a manager of decisions, not a doer of tasks.</p>

<div class="mt-6 space-y-2 not-prose">
  <div class="grid grid-cols-[100px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-accent-700">Automate</span>
    <span class="text-sm text-ink-700">Routine decisions execute within guardrails without human involvement. Guardrails are business rules: max order value, max safety stock change, min service level floor.</span>
  </div>
  <div class="grid grid-cols-[100px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-accent-700">Inform</span>
    <span class="text-sm text-ink-700">Actions the system took that the planner should be aware of but doesn't need to act on.</span>
  </div>
  <div class="grid grid-cols-[100px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-accent-700">Inspect</span>
    <span class="text-sm text-ink-700">The agent has acted. The planner can examine any decision, reasoning, alternatives considered, calibrated confidence, at any time. The agent surfaces the ones most likely to need attention (high urgency, low confidence) at the top of the queue.</span>
  </div>
  <div class="grid grid-cols-[100px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-accent-700">Override</span>
    <span class="text-sm text-ink-700">Planners can always override any agent decision. The override is captured, reasoning recorded, and the system learns from the outcome.</span>
  </div>
</div>

These four verbs are the agent and human couplets, **AI** (the agent acts: Automate, Inform) and **IO** (the human engages: Inspect, Override). The third couplet, **ML**, is what the system does behind both: it *Measures* every decision and override against its outcome and *Learns* from the result, so calibration tightens and more decisions safely move into Automate every cycle.

## From 847 Exceptions to 14

What happens when an enterprise planner arrives Monday morning:

<div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 not-prose">
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-emerald-700">612</div>
    <p class="mt-1 text-sm font-semibold text-ink-900">Auto-Resolved</p>
    <p class="mt-1 text-xs text-ink-500">High likelihood, agent decided</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-ink-500">168</div>
    <p class="mt-1 text-sm font-semibold text-ink-900">Abandoned</p>
    <p class="mt-1 text-xs text-ink-500">Low urgency + low likelihood</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-blue-700">53</div>
    <p class="mt-1 text-sm font-semibold text-ink-900">Informational</p>
    <p class="mt-1 text-xs text-ink-500">Handled, flagged for awareness</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-amber-700">14</div>
    <p class="mt-1 text-sm font-semibold text-ink-900">Inspect &amp; Override</p>
    <p class="mt-1 text-xs text-ink-500">High urgency + low likelihood</p>
  </div>
</div>

All 847 decisions were handled by the agent overnight; none waited for her approval. The 14 at the top of her inspection queue are the ones the agent flagged for review, high urgency and low calibrated confidence. She spends her morning on those: she inspects each, examines the reasoning and the alternatives considered, and overrides where her judgment differs. **Every override teaches the system for next time.**

## The Self-Reinforcing Advantage

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 100" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif">
    <rect width="700" height="100" rx="12" fill="#F9FAFB" stroke="rgba(16,185,129,0.3)" stroke-width="1"/>
    <text x="350" y="35" text-anchor="middle" fill="#047857" font-size="13" font-weight="700">More decisions &rarr; Better AI &rarr; Less human effort &rarr; More decisions handled &rarr; ...</text>
    <text x="350" y="62" text-anchor="middle" fill="#b45309" font-size="11" font-style="italic">This loop is built on your data, your team's judgment, and your specific operating context.</text>
    <text x="350" y="82" text-anchor="middle" fill="#334155" font-size="11">The judgment layer becomes the moat.</text>
  </svg>
</div>

Every agent decision generates a decision-outcome pair. The agent observes the state (inventory levels, demand signals, capacity), takes an action (order, rebalance, defer), and then measures the outcome against a balanced scorecard. Actions that improved outcomes get reinforced. Actions that didn't get dampened.

Unlike human planners who work 40 hours a week, **agents work 168**. Every hour of the night, every weekend, every bank holiday: agents are observing, deciding, and learning. They handle the repetitive and the mundane so planners can focus on the decisions that truly need human creativity.

## Adoption Builds Trust Through Measurement

<div class="mt-6 space-y-2 not-prose">
  <div class="grid grid-cols-[120px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-ink-900">Week 1</span>
    <span class="text-sm text-ink-700">~45% auto-executed decisions</span>
  </div>
  <div class="grid grid-cols-[120px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-ink-900">Week 12</span>
    <span class="text-sm text-ink-700">~72% auto-executed decisions</span>
  </div>
  <div class="grid grid-cols-[120px_1fr] gap-4 rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-soft-sm">
    <span class="text-sm font-bold text-ink-900">Steady State</span>
    <span class="text-sm text-ink-700">~85% auto-executed (less than 10% overridden)</span>
  </div>
</div>

## Our Approach: What We're Building

We are not building another forecasting tool or dashboard. We are building a unified decision platform for supply chain, **one [shared world model](/platform/world-model) driving [six decision domains](/domains)** (portfolio, demand-shaping, supply, production, transport, warehouse), all surfaced through a single [Decision Stream](/#decision-stream).

- **Decisions as digital assets.** Every recurring decision is a trackable asset with defined inputs, logic, ownership, and measured outcomes.
- **Full decision lifecycle.** Model, orchestrate, monitor, and govern decisions end-to-end.
- **Research-grounded.** Every architectural decision maps to peer-reviewed research in [sequential decision-making](/learn/powell-framework), decision science, and [conformal prediction](/autonomy/conformal-prediction).
- **Enterprise-ready.** AWS Supply Chain data model compliance, SAP integration, RBAC, full audit trail.

<div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 not-prose">
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-accent-700">11</div>
    <p class="mt-2 text-sm text-ink-700">Autonomous Agents</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-accent-700">24/7</div>
    <p class="mt-2 text-sm text-ink-700">Continuous Operation</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-accent-700">&lt;10ms</div>
    <p class="mt-2 text-sm text-ink-700">Decision Latency</p>
  </div>
  <div class="rounded-xl bg-white p-5 ring-1 ring-gray-200 shadow-soft-sm text-center">
    <div class="text-3xl font-bold text-accent-700">35</div>
    <p class="mt-2 text-sm text-ink-700">AWS SC Entities</p>
  </div>
</div>

## References

- *Tacit Knowledge Is Your Next Competitive Moat*, [California Management Review](https://cmr.berkeley.edu/2026/03/tacit-knowledge-is-your-next-competitive-moat/) (Berkeley), March 2026. The judgment layer Autonomy captures, override-by-override, is what Berkeley names the next competitive moat.
- Agrawal, A., Gans, J., &amp; Goldfarb, A. (2018). *Prediction Machines: The Simple Economics of Artificial Intelligence*. Harvard Business Review Press. The economic case for treating decisions, not predictions, as the unit of value.
- Agrawal, A., Gans, J., &amp; Goldfarb, A. (2022). *Power and Prediction: The Disruptive Economics of Artificial Intelligence*. Harvard Business Review Press. Why decision systems, not point-solution AI, are the durable architecture.
- Visser, J. (2026). [*The Agentic Inversion*](https://jordivisser.substack.com/p/the-agentic-inversion). Substack, February 2026. The "overlap moment" framing.
- Gartner (2025-2026). *AI Hype Cycle* and inaugural *Magic Quadrant for Decision Intelligence Platforms*.
