---
title: "Tacit Knowledge Is Your Moat. Here's How We Fill It."
description: "Why Berkeley's \"next competitive moat\" isn't a metaphor, and what it takes to actually fill it."
pubDate: 2026-05-01
author: 'Trevor Miles'
tags: ['strategy']
draft: false
---

## A short prior post first

Two months ago, *[Your ERP Knows the Structure. It Doesn't Know the Planner.](/blog/your-erp-knows-the-structure)* made the case that supply chain planners have spent thirty years quietly being the system's missing semantic layer, what Knut Alicke calls the experiential ontology and what Pieter van Schalkwyk's three-layer stack calls the socio-technical dynamics layer. The diagnosis: every override is a senior planner encoding tacit knowledge into a number, and every system in the industry throws that knowledge away the moment the new number is saved.

This post takes the next step. **If overrides are the visible tip of tacit knowledge, the part that surfaces when a planner disagrees with the system, what about the much larger part that never produces an override?** And how do we know, formally, that capturing this stuff actually compounds into a durable advantage rather than evaporating into another knowledge-management binder?

The answer comes from forty-year-old mathematics, by way of a Berkeley business journal article published in March.

## The moat thesis, made formal

Berkeley's California Management Review published *[Tacit Knowledge Is Your Next Competitive Moat](https://cmr.berkeley.edu/2026/03/tacit-knowledge-is-your-next-competitive-moat/)* this March. The argument is sharp: in a world where every public model has read the same internet, the durable difference between two operations teams is the experience that lives in the people who run them, and, increasingly, in the systems that have learned alongside those people.

This is not a metaphor. There is forty-year-old reinforcement-learning mathematics that says exactly when tacit knowledge constitutes a moat and when it is just folklore. The operative concept is the **value function**.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="-60 0 760 460" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect x="-60" y="0" width="760" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">TWO COMPANIES, ONE ERP, DIVERGENT FUTURES</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Same stack on day one. Eighteen months later, one of them has a moat.</text>
  <!-- Column headers -->
  <rect x="40" y="60" width="280" height="32" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="180" y="80" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">COMPANY A</text>
  <rect x="380" y="60" width="280" height="32" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="520" y="80" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">COMPANY B</text>
  <!-- t=0 row -->
  <text x="-50" y="118" fill="#334155" font-size="11" font-weight="600">t = 0</text>
  <rect x="40" y="104" width="280" height="40" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="180" y="120" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Same ERP, APS, AI agent</text>
  <text x="180" y="134" text-anchor="middle" fill="#334155" font-size="11">Identical starting state</text>
  <rect x="380" y="104" width="280" height="40" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="0.75"/>
  <text x="520" y="120" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Same ERP, APS, AI agent</text>
  <text x="520" y="134" text-anchor="middle" fill="#334155" font-size="11">Identical starting state</text>
  <!-- arrows down -->
  <line x1="180" y1="148" x2="180" y2="160" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="520" y1="148" x2="520" y2="160" stroke="#22c55e" stroke-width="1.5"/>
  <!-- t=6mo row -->
  <text x="-50" y="180" fill="#334155" font-size="11" font-weight="600">t = 6mo</text>
  <rect x="40" y="164" width="280" height="48" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="180" y="182" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Senior planner overrides system</text>
  <text x="180" y="196" text-anchor="middle" fill="#334155" font-size="11">Override saved as new number,</text>
  <text x="180" y="207" text-anchor="middle" fill="#334155" font-size="11">reasoning discarded</text>
  <rect x="380" y="164" width="280" height="48" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="0.75"/>
  <text x="520" y="182" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Override captured + reasoned</text>
  <text x="520" y="196" text-anchor="middle" fill="#334155" font-size="11">Training signal logged into</text>
  <text x="520" y="207" text-anchor="middle" fill="#334155" font-size="11">the substrate</text>
  <line x1="180" y1="216" x2="180" y2="228" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="520" y1="216" x2="520" y2="228" stroke="#22c55e" stroke-width="1.5"/>
  <!-- t=12mo row -->
  <text x="-50" y="248" fill="#334155" font-size="11" font-weight="600">t = 12mo</text>
  <rect x="40" y="232" width="280" height="48" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="180" y="250" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Planner retires</text>
  <text x="180" y="264" text-anchor="middle" fill="#334155" font-size="11">Knowledge walks out the</text>
  <text x="180" y="275" text-anchor="middle" fill="#334155" font-size="11">door with her</text>
  <rect x="380" y="232" width="280" height="48" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="0.75"/>
  <text x="520" y="250" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Planner retires</text>
  <text x="520" y="264" text-anchor="middle" fill="#334155" font-size="11">After EK interview +</text>
  <text x="520" y="275" text-anchor="middle" fill="#334155" font-size="11">trajectory shadow</text>
  <line x1="180" y1="284" x2="180" y2="296" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="520" y1="284" x2="520" y2="296" stroke="#22c55e" stroke-width="1.5"/>
  <!-- t=18mo row -->
  <text x="-50" y="316" fill="#334155" font-size="11" font-weight="600">t = 18mo</text>
  <rect x="40" y="300" width="280" height="60" rx="6" fill="#fee2e2" stroke="#ef4444" stroke-width="0.75"/>
  <text x="180" y="318" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="600">Agent has the same skill as day 1</text>
  <text x="180" y="333" text-anchor="middle" fill="#334155" font-size="11">Disruption hits, system has</text>
  <text x="180" y="344" text-anchor="middle" fill="#334155" font-size="11">no prior.</text>
  <text x="180" y="355" text-anchor="middle" fill="#b91c1c" font-size="11" font-weight="600">Costly recovery.</text>
  <rect x="380" y="300" width="280" height="60" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="520" y="318" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Agent has internalized 30y of judgment</text>
  <text x="520" y="333" text-anchor="middle" fill="#334155" font-size="11">Disruption hits, system has</text>
  <text x="520" y="344" text-anchor="middle" fill="#334155" font-size="11">prior.</text>
  <text x="520" y="355" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Quick recovery.</text>
  <!-- Centre callout -->
  <rect x="120" y="380" width="460" height="58" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="350" y="402" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">Same software. Different moat.</text>
  <text x="350" y="420" text-anchor="middle" fill="#334155" font-size="11">The difference is the experience the AI was allowed to inherit.</text>
</svg>
<p class="text-center text-sm italic text-gray-500 mt-2">Framing inspired by California Management Review (Berkeley), <a href="https://cmr.berkeley.edu/2026/03/tacit-knowledge-is-your-next-competitive-moat/"><em>Tacit Knowledge Is Your Next Competitive Moat</em></a> (March 2026).</p>
</div>

Imagine two manufacturers running the same ERP, the same APS, the same planning cadence. Tomorrow, both fire up the same off-the-shelf AI planning agent.

Company A treats every planner override as friction, a number on a dashboard to drive down. Tacit knowledge walks out the door at retirement.

Company B treats every override, every interview, every counterfactual walkthrough as training data for an operating substrate. Tacit knowledge gets externalized into the system that acts on it.

Eighteen months later, Company A's agent is exactly as smart as the day it was deployed. Company B's agent has internalized thirty years of *"I had a feeling about this lane in August."* The software is identical. The moat is the difference between the two.

This is what CMR means. The moat is not the AI. The moat is *the experience the AI has been allowed to inherit*.

## Why the moat has historically leaked

Management theory has had a blueprint for tacit-to-explicit knowledge conversion for thirty years. Ikujirō Nonaka's [SECI model](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02730/full), built on Michael Polanyi's foundational insight that *we know more than we can tell*, describes four modes of conversion:

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 520" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="520" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">NONAKA'S SECI SPIRAL, WITH AUTONOMY CHANNELS</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Each conversion mode mechanized by a concrete channel into the substrate.</text>
  <!-- Axis labels -->
  <text x="200" y="72" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">INDIVIDUAL</text>
  <text x="500" y="72" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">COLLECTIVE</text>
  <!-- Vertical axis label rotated -->
  <text x="40" y="180" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 40 180)">TACIT</text>
  <text x="40" y="380" fill="#334155" font-size="11" font-weight="600" transform="rotate(-90 40 380)">EXPLICIT</text>
  <!-- Top-left: Socialization (tacit -> tacit, individual) -->
  <rect x="70" y="84" width="295" height="180" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="217" y="106" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">SOCIALIZATION</text>
  <text x="217" y="122" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">tacit → tacit</text>
  <text x="217" y="146" text-anchor="middle" fill="#334155" font-size="11">Apprentice shadows master.</text>
  <text x="217" y="160" text-anchor="middle" fill="#334155" font-size="11">Learning by watching, no words.</text>
  <line x1="100" y1="180" x2="335" y2="180" stroke="#3b82f6" stroke-width="0.5" stroke-dasharray="2,2" opacity="0.5"/>
  <text x="217" y="202" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">AUTONOMY CHANNEL</text>
  <text x="217" y="222" text-anchor="middle" fill="#334155" font-size="11">Trajectory shadowing</text>
  <text x="217" y="236" text-anchor="middle" fill="#334155" font-size="11">(imitation learning over recorded</text>
  <text x="217" y="248" text-anchor="middle" fill="#334155" font-size="11">planner decisions, including non-actions)</text>
  <!-- Top-right: Externalization (tacit -> explicit, collective) -->
  <rect x="370" y="84" width="295" height="180" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="517" y="106" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="700">EXTERNALIZATION</text>
  <text x="517" y="122" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">tacit → explicit</text>
  <text x="517" y="146" text-anchor="middle" fill="#334155" font-size="11">Articulating expertise into</text>
  <text x="517" y="160" text-anchor="middle" fill="#334155" font-size="11">something a system can hold.</text>
  <line x1="400" y1="180" x2="635" y2="180" stroke="#7c3aed" stroke-width="0.5" stroke-dasharray="2,2" opacity="0.5"/>
  <text x="517" y="202" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">AUTONOMY CHANNELS</text>
  <text x="517" y="222" text-anchor="middle" fill="#334155" font-size="11">Override-with-reasoning</text>
  <text x="517" y="236" text-anchor="middle" fill="#334155" font-size="11">+ EK Interview Skill</text>
  <text x="517" y="250" text-anchor="middle" fill="#334155" font-size="11">(structured priors, BSC weights, guardrails)</text>
  <!-- Bottom-left: Internalization (explicit -> tacit, individual) -->
  <rect x="70" y="274" width="295" height="180" rx="10" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="217" y="296" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">INTERNALIZATION</text>
  <text x="217" y="312" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">explicit → tacit</text>
  <text x="217" y="336" text-anchor="middle" fill="#334155" font-size="11">Acting on explicit knowledge</text>
  <text x="217" y="350" text-anchor="middle" fill="#334155" font-size="11">until it becomes intuitive.</text>
  <line x1="100" y1="370" x2="335" y2="370" stroke="#22c55e" stroke-width="0.5" stroke-dasharray="2,2" opacity="0.5"/>
  <text x="217" y="392" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">AUTONOMY CHANNEL</text>
  <text x="217" y="412" text-anchor="middle" fill="#334155" font-size="11">Counterfactual walkthrough</text>
  <text x="217" y="426" text-anchor="middle" fill="#334155" font-size="11">→ agent training (RL)</text>
  <text x="217" y="440" text-anchor="middle" fill="#334155" font-size="11">(twin replays disruption, planner decides)</text>
  <!-- Bottom-right: Combination (explicit -> explicit, collective) -->
  <rect x="370" y="274" width="295" height="180" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <text x="517" y="296" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">COMBINATION</text>
  <text x="517" y="312" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">explicit → explicit</text>
  <text x="517" y="336" text-anchor="middle" fill="#334155" font-size="11">Recombining articulated</text>
  <text x="517" y="350" text-anchor="middle" fill="#334155" font-size="11">knowledge into higher-order structures.</text>
  <line x1="400" y1="370" x2="635" y2="370" stroke="#f59e0b" stroke-width="0.5" stroke-dasharray="2,2" opacity="0.5"/>
  <text x="517" y="392" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">AUTONOMY CHANNEL</text>
  <text x="517" y="412" text-anchor="middle" fill="#334155" font-size="11">Prior synthesis →</text>
  <text x="517" y="426" text-anchor="middle" fill="#334155" font-size="11">BSC weights + guardrail directives</text>
  <text x="517" y="440" text-anchor="middle" fill="#334155" font-size="11">(per-tenant operating priors)</text>
  <!-- Bottom annotation -->
  <rect x="70" y="468" width="595" height="42" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="367" y="486" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">The bottleneck has never been Nonaka's theory.</text>
  <text x="367" y="500" text-anchor="middle" fill="#334155" font-size="11">The bottleneck has been where the explicit knowledge lives, a binder nobody opens, or a substrate that acts on it.</text>
</svg>
<p class="text-center text-sm italic text-gray-500 mt-2">SECI framework: Nonaka &amp; Takeuchi (1995). Operationalization per <a href="https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02730/full">Frontiers in Psychology (2019), <em>Managing Knowledge in Organizations: A Nonaka's SECI Model Operationalization</em></a>.</p>
</div>

- **Socialization** (tacit → tacit): two people work side by side; one absorbs the other's judgment without it ever being written down.
- **Externalization** (tacit → explicit): expertise is articulated into something a system can hold, words, schemas, rules, weights.
- **Combination** (explicit → explicit): articulated knowledge is recombined into higher-order structures.
- **Internalization** (explicit → tacit): explicit knowledge is acted on enough times that it becomes intuitive again.

The bottleneck has never been the theory. The bottleneck has been that explicit knowledge had nowhere useful to live. A binder. A wiki. A SharePoint site. Things nobody opens.

What is new in 2026 is that the substrate finally exists. Externalized knowledge can now live inside a system that acts on it directly, in production, in milliseconds. Which brings us to the math.

## What's actually inside Autonomy

Strip away the marketing layer of any modern operations AI and you find the same formal object: a **Markov Decision Process**. A state space (the world), an action space (what the system can do), a transition rule (what happens next), and a reward (how good the outcome was). The system's job is to learn a *value function*, for each possible state, the expected long-run reward of being there if you keep acting well. From the value function, the right action falls out almost for free. This is what *value iteration* does. The canonical treatment is Chapter 4 of [Sutton & Barto's *Reinforcement Learning: An Introduction*](http://incompleteideas.net/book/the-book-2nd.html); [Berkeley's CS188 §4.3](https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/value-iteration.html) covers the same material in gentler form, with interactive visualizations.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 540" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="540" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">AUTONOMY AS A MARKOV DECISION PROCESS</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">The formal MDP elements, mapped to the actual substrate.</text>
  <!-- State (top-left) -->
  <rect x="40" y="64" width="295" height="180" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <text x="187" y="86" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">STATE (s)</text>
  <text x="187" y="103" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">Canonical state of the supply chain</text>
  <text x="58" y="128" fill="#334155" font-size="11">• Sites, products, transportation lanes</text>
  <text x="58" y="146" fill="#334155" font-size="11">• Inventory, capacity, commitments</text>
  <text x="58" y="164" fill="#334155" font-size="11">• Open orders, in-transit shipments</text>
  <text x="58" y="182" fill="#334155" font-size="11">• Refreshed continuously from the ERP</text>
  <rect x="58" y="198" width="259" height="36" rx="6" fill="#f8fafc" stroke="#3b82f6" stroke-width="0.5"/>
  <text x="187" y="215" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="600">What the senior planner has been</text>
  <text x="187" y="227" text-anchor="middle" fill="#334155" font-size="11">deciding against for thirty-one years.</text>
  <!-- Action (top-right) -->
  <rect x="365" y="64" width="295" height="180" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <text x="512" y="86" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="700">ACTION (a)</text>
  <text x="512" y="103" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">Decisions the platform emits</text>
  <text x="383" y="128" fill="#334155" font-size="11">• Buffer levels (safety stock, ROP)</text>
  <text x="383" y="146" fill="#334155" font-size="11">• Lane assignments &amp; carrier choices</text>
  <text x="383" y="164" fill="#334155" font-size="11">• Urgency adjustments at the site</text>
  <text x="383" y="182" fill="#334155" font-size="11">• Forecast adjustments, exception calls</text>
  <rect x="383" y="198" width="259" height="36" rx="6" fill="#f8fafc" stroke="#7c3aed" stroke-width="0.5"/>
  <text x="512" y="215" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="600">The same shape of action she</text>
  <text x="512" y="227" text-anchor="middle" fill="#334155" font-size="11">takes when she overrides a number.</text>
  <!-- Transition (bottom-left) -->
  <rect x="40" y="262" width="295" height="180" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <text x="187" y="284" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">TRANSITION  P(s' | s, a)</text>
  <text x="187" y="301" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">Digital twin simulates consequences</text>
  <text x="58" y="326" fill="#334155" font-size="11">• Honest uncertainty bands,</text>
  <text x="58" y="344" fill="#334155" font-size="11">  not fake point precision</text>
  <text x="58" y="362" fill="#334155" font-size="11">• Conformal prediction (P10 / P50 / P90)</text>
  <text x="58" y="380" fill="#334155" font-size="11">• Calibrated against real outcomes</text>
  <rect x="58" y="396" width="259" height="36" rx="6" fill="#f8fafc" stroke="#f59e0b" stroke-width="0.5"/>
  <text x="187" y="413" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">Where "what would have happened"</text>
  <text x="187" y="425" text-anchor="middle" fill="#334155" font-size="11">becomes a counterfactual she can walk through.</text>
  <!-- Reward (bottom-right) -->
  <rect x="365" y="262" width="295" height="180" rx="10" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <text x="512" y="284" text-anchor="middle" fill="#15803d" font-size="12" font-weight="700">REWARD  R(s, a, s')</text>
  <text x="512" y="301" text-anchor="middle" fill="#334155" font-size="11" font-style="italic">Balanced Scorecard attainment</text>
  <text x="383" y="326" fill="#334155" font-size="11">• Service</text>
  <text x="383" y="344" fill="#334155" font-size="11">• Cost</text>
  <text x="383" y="362" fill="#334155" font-size="11">• Working capital</text>
  <text x="383" y="380" fill="#334155" font-size="11">• Sustainability  •  Resilience</text>
  <rect x="383" y="396" width="259" height="36" rx="6" fill="#f8fafc" stroke="#22c55e" stroke-width="0.5"/>
  <text x="512" y="413" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Weighted to each tenant's strategy,</text>
  <text x="512" y="425" text-anchor="middle" fill="#334155" font-size="11">not a global, hard-coded objective.</text>
  <!-- Learned Judgment banner (below the 2x2, no overlap) -->
  <rect x="40" y="458" width="620" height="32" rx="8" fill="#ffffff" stroke="#6d28d9" stroke-width="1.5"/>
  <text x="350" y="478" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Across millions of episodes, synthetic and real, a value function V(s) is learned. <tspan fill="#6d28d9" font-style="italic">We call it Learned Judgment.</tspan></text>
  <!-- Reference banner -->
  <rect x="40" y="498" width="620" height="32" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="350" y="514" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Value iteration: the canonical algorithm for solving this object.</text>
  <text x="350" y="526" text-anchor="middle" fill="#334155" font-size="11">See Sutton &amp; Barto, <tspan font-style="italic">Reinforcement Learning: An Introduction</tspan>, Ch. 4, or Berkeley CS188 §4.3 for a gentler walkthrough.</text>
</svg>
<p class="text-center text-sm italic text-gray-500 mt-2">References: <a href="http://incompleteideas.net/book/the-book-2nd.html">Sutton &amp; Barto, <em>Reinforcement Learning: An Introduction</em></a>, Chapter 4. <a href="https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/value-iteration.html">UC Berkeley CS188 §4.3, Value Iteration</a>.</p>
</div>

Now consider what a senior planner has accumulated over thirty-one years. She has been observing states (your inventory positions, demand signals, supplier behaviour), taking actions (overrides, escalations, expedites), and getting feedback (what happened next). Each event has been a gradient update on a value function in her head. She does not think of it that way. But that is what it is. Her judgment *is* a value function. That is why it is hard to articulate. That is why a checklist of her practices does not reproduce her competence.

The Autonomy platform is built, at substrate level, as the same kind of object, operating over the same supply chain she has been operating over:

- **State** is the canonical state of the supply chain, sites, products, lanes, inventory, capacity, commitments, refreshed continuously from the ERP.
- **Actions** are the decisions the platform emits, buffer levels, lane assignments, urgency adjustments.
- **Transitions** are simulated by a digital twin, with honest uncertainty bands wrapped around every forecast instead of false single-point precision.
- **Reward** is the Balanced Scorecard, service, cost, working capital, sustainability, resilience, weighted to each tenant's strategy.

What emerges across millions of episodes, synthetic and real, is a value function we call **Learned Judgment**: the platform's accumulated, structured record of having lived through the supply chain it is asked to run.

This is the deeper claim CMR is making, restated formally: *experience is not a soft asset.* It is a mathematical object. Once you treat it that way, you can store it, version it, retrain on it, and, critically, you can extract it from a human and write it into the same store.

## Four channels into the substrate

If the platform's competence is a value function built from trajectories, then the senior planner's competence is a value function built from her trajectories. Transferring her knowledge is not a matter of writing a procedure manual she will never finish. It is a matter of getting her trajectories, and her judgment about them, into the substrate the agents already learn from.

Map the four SECI conversion modes to four concrete channels:

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 648" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="648" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">FOUR CHANNELS INTO THE SUBSTRATE</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Each SECI conversion mode mapped to a concrete capture mechanism, and what it feeds.</text>
  <!-- Header row -->
  <rect x="30" y="60" width="55" height="28" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="57" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">#</text>
  <rect x="90" y="60" width="295" height="28" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="237" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">CHANNEL</text>
  <rect x="390" y="60" width="155" height="28" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="467" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">SECI MODE</text>
  <rect x="550" y="60" width="120" height="28" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
  <text x="610" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">FEEDS</text>
  <!-- Row 1: Override-with-reasoning -->
  <rect x="30" y="96" width="640" height="120" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
  <circle cx="57" cy="156" r="16" fill="#7c3aed"/>
  <text x="57" y="161" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">1</text>
  <text x="100" y="118" fill="#6d28d9" font-size="11" font-weight="700">Override-with-reasoning</text>
  <text x="100" y="135" fill="#334155" font-size="11" font-style="italic">(covered in prior post)</text>
  <text x="100" y="154" fill="#334155" font-size="11">Agent acts. Planner overrides + reasons.</text>
  <text x="100" y="168" fill="#334155" font-size="11">Reasoning text becomes training signal,</text>
  <text x="100" y="182" fill="#334155" font-size="11">routed by an override classifier into the</text>
  <text x="100" y="196" fill="#334155" font-size="11">retraining loop.</text>
  <text x="467" y="161" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="600">Externalization</text>
  <text x="610" y="161" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="600">Agent retraining</text>
  <!-- Row 2: Trajectory shadowing -->
  <rect x="30" y="224" width="640" height="120" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
  <circle cx="57" cy="284" r="16" fill="#3b82f6"/>
  <text x="57" y="289" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">2</text>
  <text x="100" y="246" fill="#1d4ed8" font-size="11" font-weight="700">Trajectory shadowing</text>
  <text x="100" y="263" fill="#334155" font-size="11" font-style="italic">(socialization, mechanized)</text>
  <text x="100" y="282" fill="#334155" font-size="11">Recording planner decisions across months,</text>
  <text x="100" y="296" fill="#334155" font-size="11">including non-interventions ("watched, agreed,</text>
  <text x="100" y="310" fill="#334155" font-size="11">did nothing"). Apprentice-shadows-master,</text>
  <text x="100" y="324" fill="#334155" font-size="11">with perfect recall.</text>
  <text x="467" y="278" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="600">Socialization</text>
  <text x="467" y="292" text-anchor="middle" fill="#334155" font-size="11">(mechanized)</text>
  <text x="610" y="278" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="600">Agent learns from</text>
  <text x="610" y="292" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="600">demonstration</text>
  <!-- Row 3: Structured EK interviews -->
  <rect x="30" y="352" width="640" height="120" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
  <circle cx="57" cy="412" r="16" fill="#f59e0b"/>
  <text x="57" y="417" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">3</text>
  <text x="100" y="374" fill="#b45309" font-size="11" font-weight="700">Structured EK interviews</text>
  <text x="100" y="391" fill="#334155" font-size="11" font-style="italic">(externalization, deliberate)</text>
  <text x="100" y="410" fill="#334155" font-size="11">Long-context LLM, tenant-local. Asks scenarios,</text>
  <text x="100" y="424" fill="#334155" font-size="11">captures judgment, paraphrases into structured</text>
  <text x="100" y="438" fill="#334155" font-size="11">priors on BSC weights and guardrail directives.</text>
  <text x="100" y="452" fill="#334155" font-size="11">The planner talks; she doesn't write.</text>
  <text x="467" y="406" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">Externalization</text>
  <text x="467" y="420" text-anchor="middle" fill="#334155" font-size="11">(deliberate)</text>
  <text x="610" y="406" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">Operating priors</text>
  <text x="610" y="420" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">+ guardrails</text>
  <!-- Row 4: Counterfactual walkthroughs -->
  <rect x="30" y="480" width="640" height="120" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
  <circle cx="57" cy="540" r="16" fill="#22c55e"/>
  <text x="57" y="545" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="700">4</text>
  <text x="100" y="502" fill="#15803d" font-size="11" font-weight="700">Counterfactual walkthroughs</text>
  <text x="100" y="519" fill="#334155" font-size="11" font-style="italic">(externalization + internalization in one loop)</text>
  <text x="100" y="538" fill="#334155" font-size="11">Twin replays a historical disruption (or</text>
  <text x="100" y="552" fill="#334155" font-size="11">invents a plausible new one). The planner</text>
  <text x="100" y="566" fill="#334155" font-size="11">decides; her choices become labelled training</text>
  <text x="100" y="580" fill="#334155" font-size="11">examples for the disruptions agents miss most.</text>
  <text x="467" y="528" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Externalization</text>
  <text x="467" y="542" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">+ Internalization</text>
  <text x="467" y="556" text-anchor="middle" fill="#334155" font-size="11">(closes the loop)</text>
  <text x="610" y="535" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">Agent training</text>
  <text x="610" y="549" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">curriculum</text>
  <!-- Bottom callout -->
  <text x="350" y="622" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Each rotation through these four modes deposits more knowledge into the substrate.</text>
  <text x="350" y="637" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">The substrate compounds. The moat grows.</text>
</svg>
</div>

**1. Override-with-reasoning** *(externalization).* Covered in detail in the prior post. Every override carries a free-text reason; an override classifier routes the highest-signal corrections back into the retraining loop.

**2. Trajectory shadowing** *(socialization, mechanized).* Recording the planner's decisions during the months before retirement, including the times she watches the agent act and chooses *not* to intervene. That non-intervention is signal too. The agent learns to act like she did, in the situations she handled, the same way a junior planner learns by watching a senior one, just with perfect recall and no shifts off.

**3. Structured EK interviews** *(externalization, deliberate).* A long-context language model running locally, on the customer's tenant, sits with a retiring planner for a few hours. *Here is a scenario. What would you do? Why? What would change your mind? What are you watching for that the system isn't?* Transcripts are paraphrased, structured, and converted into priors on Balanced Scorecard weights and guardrail directives. The planner does not write, she talks, the way she would to a junior who is shadowing her.

**4. Counterfactual scenario walkthroughs** *(externalization + internalization in one loop).* The digital twin replays a historical disruption, or invents a plausible new one. The planner makes the calls. Her decisions become labelled training examples, particularly for the kinds of compound disruptions where her judgment is most valuable and a fresh agent is most lost.

Note what each channel does in Nonaka's terms. Channel 1 captures the tacit at the moment it surfaces against an agent's recommendation. Channel 2 mechanizes the apprentice-shadowing-master pattern that has been the dominant tacit-knowledge transfer mode in industry for centuries. Channel 3 is structured externalization, a job a long-context language model is unusually well-suited to. Channel 4 closes the loop: the planner externalizes by deciding; the agent internalizes by training on what she decided.

The combination is the operational version of SECI's spiral. Each rotation deposits more knowledge into the substrate. The substrate compounds. The moat grows.

## The window

CMR's framing is not just rhetoric. The Bureau of Labor Statistics projects 26,400 logistics openings annually through 2034, and the experienced cohort is retiring faster than organisations can backfill. Every quarter without a systematic capture mechanism is institutional knowledge lost permanently, not because there is not a market for it, but because the people who hold it are no longer in the building.

The optimistic version of the future is not that AI replaces those planners. It is that the math of value iteration finally gives us a way to *keep* them, not as a Slack channel of war stories, but as an operating prior, weighted into every decision the platform makes, indistinguishable in effect from their continued presence on the team.

That is what Learned Judgment means inside Autonomy. It is the formal claim that experience is something you can hold onto.

If your best planner is retiring this year, the question is not whether you can afford to capture her judgment. It is whether you can afford the eighteen months after, when the system she trained, by overriding it, by complaining about it, by occasionally being right about Dallas in August, is the one running without her.

---

*Trevor Miles is the founder of Azirella Ltd and creator of Autonomy, a Decision Intelligence platform for supply chain planning. He previously held leadership roles at Kinaxis and i2 Technologies.*

**References:**
- California Management Review (Berkeley), *Tacit Knowledge Is Your Next Competitive Moat* (March 2026), [cmr.berkeley.edu](https://cmr.berkeley.edu/2026/03/tacit-knowledge-is-your-next-competitive-moat/)
- Sutton, R. & Barto, A., *Reinforcement Learning: An Introduction* (2nd ed.), Chapter 4, Dynamic Programming, [incompleteideas.net/book/the-book-2nd.html](http://incompleteideas.net/book/the-book-2nd.html)
- UC Berkeley CS188, §4.3 *Value Iteration*, [inst.eecs.berkeley.edu/~cs188/textbook/mdp/value-iteration.html](https://inst.eecs.berkeley.edu/~cs188/textbook/mdp/value-iteration.html)
- Nonaka & Takeuchi SECI model, *Managing Knowledge in Organizations: A Nonaka's SECI Model Operationalization*, Frontiers in Psychology (2019), [frontiersin.org](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2019.02730/full)
- Bureau of Labor Statistics, *Occupational Outlook: Logisticians 2024-2034*
- Prior post: *[Your ERP Knows the Structure. It Doesn't Know the Planner.](/blog/your-erp-knows-the-structure)* (March 2026)

<!-- ═══════════════════════════════════════════════════════════
     DRAFT METADATA, does not render. Strip or move before publishing.
     ═══════════════════════════════════════════════════════════

**Suggested graphics (4 total):**
1. Hero, Two Companies, One ERP, Divergent Futures (timeline diagram)
2. Nonaka's SECI Spiral, with Autonomy Channels (2×2 framework)
3. Autonomy as a Markov Decision Process (substrate translation)
4. Four Channels into the Substrate (channel × SECI mode × what each feeds)

**LinkedIn excerpt (suggested ~150 words):**

> Berkeley's California Management Review called tacit knowledge the next competitive moat. They're right, and there is forty-year-old reinforcement-learning math that says exactly *why*.
>
> A senior planner with thirty years of judgment has built, in her head, a value function over your supply chain. Inside Autonomy, that's not a metaphor, the platform is literally a Markov Decision Process operating over the same canonical state she's been deciding against. Her value function and the platform's are the same kind of object.
>
> Which means the math says you can keep her, by writing her externalized expertise into the same substrate the agents already learn from. Four channels, mapped directly to Nonaka's SECI conversion modes. Three of them go beyond the override capture I wrote about in March.
>
> New post on Azirella.com.

═══════════════════════════════════════════════════════════ -->

