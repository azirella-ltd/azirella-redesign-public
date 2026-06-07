---
title: "We Hold Agents to a Higher Standard Than Ourselves. Good."
description: "Ram M catalogues five ways good employees accidentally weaken their organizations, each with a hidden cost. We hold AI agents to a higher standard than we hold ourselves, and there are four reasons that is exactly right."
pubDate: 2026-06-06
author: 'Trevor Miles'
tags: ['industry']
draft: false
---

This week Ram M published a clear-eyed piece, [*How Employees Accidentally Cripple Organizations*](https://www.linkedin.com/pulse/how-employees-accidentally-cripple-organizations-ram-m-fx6qc/). Its argument is careful and humane. Companies are rarely brought down by a few bad people or one catastrophic decision. They are worn down by thousands of small, reasonable actions taken by good employees trying to do their jobs. The word that carries the whole piece is *accidentally*. Nobody intends the harm. It emerges from incentives and structure and the ordinary wish to avoid risk and protect a relationship.

He names five mechanisms: self-preservation, local optimization, information distortion, dependency creation, and risk avoidance. Against each one he sets a column he calls the *Hidden Cost*: the project slip that doubles before anyone admits it, the departmental win that becomes an enterprise loss, the decision leadership makes on an incomplete picture, the knowledge that walks out the door, the opportunity that passes while everyone waits for certainty. The harm is real and quantifiable. It is just never invoiced to anyone.

I read the list a second time and noticed something. Every one of those five behaviours is something we have already decided is unacceptable in an AI agent. We write requirements against them. We refuse to deploy systems that do them. We hold agents to a standard of conduct that the organisations deploying them have never been held to.

We hold agents to a higher standard than we hold ourselves.

<div class="my-10 rounded-2xl bg-primary-50 p-6 ring-1 ring-primary-200 shadow-soft-sm">
<p class="text-xl font-semibold leading-relaxed text-ink-900 text-center">We hold agents to a higher standard than we hold ourselves. That is not a double standard to apologise for.</p>
<p class="mt-3 text-base leading-relaxed text-ink-700 text-center">It is the right standard, and keeping it is the entire point.</p>
</div>

This post is about why that is a good thing, and worth defending.

## The higher bar, drift by drift

The five are not failures of character. They are what happens when you route decisions through people who are, quite reasonably, protecting a position, a metric, a relationship, or a reputation. The third one, information distortion, is the sharpest case: it is the bullwhip effect turned vertical, and it gets its own section below. So take each in turn, with no blame attached to anyone. On the left, the accidental drift and the hidden cost Ram names. On the right, the standard we hold an agent to instead.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 760 524" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="760" height="524" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="380" y="28" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">THE HIGHER BAR, DRIFT BY DRIFT</text>
  <text x="380" y="46" text-anchor="middle" fill="#334155" font-size="11">Five hidden costs good employees create by accident. Five standards we hold an agent to instead.</text>
  <rect x="30" y="62" width="345" height="30" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="202" y="81" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">THE HIDDEN COST (the accidental drift)</text>
  <rect x="385" y="62" width="345" height="30" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="557" y="81" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">THE HIGHER STANDARD WE HOLD AGENTS TO</text>
  <!-- Row 1 -->
  <rect x="30" y="98" width="345" height="68" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
  <text x="44" y="118" fill="#92400e" font-size="11" font-weight="700">A problem surfaces late</text>
  <text x="44" y="136" fill="#334155" font-size="10">Failure is visible; waiting and hoping is not.</text>
  <text x="44" y="152" fill="#b45309" font-size="10" font-style="italic">Hidden cost: a manageable slip doubles into a setback.</text>
  <rect x="385" y="98" width="345" height="68" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="399" y="118" fill="#1d4ed8" font-size="11" font-weight="700">Acts and informs the moment it matters</text>
  <text x="399" y="136" fill="#334155" font-size="10">No position to protect, and the hash-chained</text>
  <text x="399" y="152" fill="#334155" font-size="10">Decision Trace cannot quietly forget.</text>
  <!-- Row 2 -->
  <rect x="30" y="174" width="345" height="68" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
  <text x="44" y="194" fill="#92400e" font-size="11" font-weight="700">The local metric is met</text>
  <text x="44" y="212" fill="#334155" font-size="10">You are measured on your function, not the whole.</text>
  <text x="44" y="228" fill="#b45309" font-size="10" font-style="italic">Hidden cost: a department's win becomes enterprise loss.</text>
  <rect x="385" y="174" width="345" height="68" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="399" y="194" fill="#1d4ed8" font-size="11" font-weight="700">Scored against the enterprise, not the part</text>
  <text x="399" y="212" fill="#334155" font-size="10">A change that touches another function must</text>
  <text x="399" y="228" fill="#334155" font-size="10">show a net enterprise gain before it is allowed.</text>
  <!-- Row 3 -->
  <rect x="30" y="250" width="345" height="68" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
  <text x="44" y="270" fill="#92400e" font-size="11" font-weight="700">The news softens on the way up</text>
  <text x="44" y="288" fill="#334155" font-size="10">You protect relationships and avoid the alarm.</text>
  <text x="44" y="304" fill="#b45309" font-size="10" font-style="italic">Hidden cost: leadership decides on an incomplete picture.</text>
  <rect x="385" y="250" width="345" height="68" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="399" y="270" fill="#1d4ed8" font-size="11" font-weight="700">Passes calibrated state, not a summary</text>
  <text x="399" y="288" fill="#334155" font-size="10">A calibrated likelihood travels with the signal,</text>
  <text x="399" y="304" fill="#334155" font-size="10">so risk cannot quietly look less urgent than it is.</text>
  <!-- Row 4 -->
  <rect x="30" y="326" width="345" height="68" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
  <text x="44" y="346" fill="#92400e" font-size="11" font-weight="700">Knowledge stays in one head</text>
  <text x="44" y="364" fill="#334155" font-size="10">Being the indispensable expert is how you add value.</text>
  <text x="44" y="380" fill="#b45309" font-size="10" font-style="italic">Hidden cost: it walks out the door when they leave.</text>
  <rect x="385" y="326" width="345" height="68" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="399" y="346" fill="#1d4ed8" font-size="11" font-weight="700">Elicited into a shared, managed store</text>
  <text x="399" y="364" fill="#334155" font-size="10">Operating Knowledge is lifecycle-managed and</text>
  <text x="399" y="380" fill="#334155" font-size="10">flags a sole source before it is lost.</text>
  <!-- Row 5 -->
  <rect x="30" y="402" width="345" height="68" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
  <text x="44" y="422" fill="#92400e" font-size="11" font-weight="700">Decisions wait for certainty</text>
  <text x="44" y="440" fill="#334155" font-size="10">Caution is never blamed; action sometimes is.</text>
  <text x="44" y="456" fill="#b45309" font-size="10" font-style="italic">Hidden cost: the opportunity passes; caution is the risk.</text>
  <rect x="385" y="402" width="345" height="68" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
  <text x="399" y="422" fill="#1d4ed8" font-size="11" font-weight="700">Acts under uncertainty, within bounds</text>
  <text x="399" y="440" fill="#334155" font-size="10">No approval queue. The agent acts inside a declared</text>
  <text x="399" y="456" fill="#334155" font-size="10">envelope and informs when stakes are high.</text>
  <!-- footer -->
  <rect x="30" y="486" width="700" height="26" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="380" y="503" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Held to the lower bar, the cost stays hidden. Held to the higher bar, it is engineered out.</text>
</svg>
</div>

Note what the right column is not. It is not "agents are honest and people are not." Each standard is something we insisted on when we built the agent, and never insisted on when we built the organisation. The agent does not surface the bad news because it is virtuous. It surfaces it because it has no career to protect and no review meeting to survive, and because the [Decision Trace](/autonomy/how-agents-learn) it writes to is append-only. We engineered the absence of the pressure that makes a good person wait.

## Two bullwhips, one human cause

We have known about the horizontal bullwhip since the 1960s. Jay Forrester described the dynamic in *Industrial Dynamics* in 1961, having sketched it in a 1958 *Harvard Business Review* article, and he built the MIT Beer Game to teach it. Peter Senge made that game famous in *The Fifth Discipline*; Lee, Padmanabhan and Whang gave the effect its name in 1997. But the part that matters most is the part the Beer Game was built to prove, and that John Sterman measured in 1989: the amplification is *behavioural*. The players are not short of data. They panic, they hoard, they over-order to protect themselves, they optimise their own link and misread the feedback from everyone else's. The bullwhip is simply what a chain of people does under local incentives and partial visibility.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 820 470" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<defs>
<marker id="hRt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"/></marker>
<marker id="hBl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"/></marker>
</defs>
<rect width="820" height="470" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<text x="410" y="24" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">THE HORIZONTAL BULLWHIP: VARIANCE AMPLIFYING ACROSS ECHELONS</text>
<text x="410" y="42" text-anchor="middle" fill="#334155" font-size="11">The classic effect. Radical visibility, one shared world model, is what damps it.</text>
<text x="30" y="74" fill="#92400e" font-size="11" font-weight="700">WITHOUT SHARED VISIBILITY: each echelon reacts to its neighbour, blind to true demand</text>
<rect x="30" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="42" y="106" fill="#92400e" font-size="12" font-weight="700">Retailer</text>
<text x="42" y="126" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="42" y="142" width="30" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="220" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="232" y="106" fill="#92400e" font-size="12" font-weight="700">Wholesaler</text>
<text x="232" y="126" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="232" y="142" width="70" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="410" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="422" y="106" fill="#92400e" font-size="12" font-weight="700">Distributor</text>
<text x="422" y="126" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="422" y="142" width="110" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="600" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="612" y="106" fill="#92400e" font-size="12" font-weight="700">Factory</text>
<text x="612" y="126" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="612" y="142" width="150" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<line x1="202" y1="130" x2="218" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#hRt)"/>
<line x1="392" y1="130" x2="408" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#hRt)"/>
<line x1="582" y1="130" x2="598" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#hRt)"/>
<text x="640" y="200" fill="#b45309" font-size="10" font-style="italic">amplifies upstream &#8594;</text>
<text x="30" y="276" fill="#1d4ed8" font-size="11" font-weight="700">WITH RADICAL VISIBILITY: one shared world model, true demand seen by every echelon</text>
<rect x="30" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="42" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Retailer</text>
<text x="42" y="336" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="42" y="352" width="46" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="220" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="232" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Wholesaler</text>
<text x="232" y="336" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="232" y="352" width="46" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="410" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="422" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Distributor</text>
<text x="422" y="336" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="422" y="352" width="46" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="600" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="612" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Factory</text>
<text x="612" y="336" fill="#334155" font-size="10" font-style="italic">order swing</text>
<rect x="612" y="352" width="46" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<line x1="202" y1="340" x2="218" y2="340" stroke="#1d4ed8" stroke-width="2" marker-end="url(#hBl)"/>
<line x1="392" y1="340" x2="408" y2="340" stroke="#1d4ed8" stroke-width="2" marker-end="url(#hBl)"/>
<line x1="582" y1="340" x2="598" y2="340" stroke="#1d4ed8" stroke-width="2" marker-end="url(#hBl)"/>
<rect x="30" y="408" width="760" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
<text x="410" y="428" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Forrester 1961 &#183; the MIT Beer Game &#183; the win condition made structural: one shared signal.</text>
</svg>
</div>

So we spent sixty years building process around it (S&OP, collaborative planning, vendor-managed inventory, demand-driven replenishment, control towers, shared forecasts) and we still have not cured it. Every one of those is a structural workaround for a human reflex, and the reflex is still there: we hold the line on a good week and watch the oscillation come back on a bad one.

Now read Ram M's five mechanisms again. Self-preservation, local optimization, information distortion, risk avoidance: that is the same set of human reflexes that drives the horizontal bullwhip, simply pointed in a different direction. The signal that softens as it climbs the management hierarchy is the *vertical* bullwhip, the identical disease running up the org chart instead of up the supply chain. Same cause, a different axis. The only real difference is that we gave the horizontal one sixty years and a research literature, and the vertical one got a name in a LinkedIn post this week.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 760 600" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<defs><marker id="vbUp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker></defs>
<rect width="760" height="600" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<text x="380" y="26" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">THE VERTICAL BULLWHIP: A SIGNAL SOFTENING UP THE MANAGEMENT LAYERS</text>
<text x="380" y="46" text-anchor="middle" fill="#334155" font-size="11">The same signal climbing the layers. Current state on the left; with Autonomy on the right.</text>
<rect x="40" y="64" width="320" height="28" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><text x="200" y="83" text-anchor="middle" fill="#92400e" font-size="11" font-weight="700">CURRENT STATE: each layer softens it</text>
<rect x="400" y="64" width="320" height="28" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/><text x="560" y="83" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">WITH AUTONOMY: calibrated state, unchanged</text>
<rect x="40" y="104" width="320" height="86" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="56" y="130" fill="#92400e" font-size="13" font-weight="700">Senior leadership</text>
<text x="56" y="151" fill="#334155" font-size="11">“Under control.”</text>
<rect x="56" y="162" width="30" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="40" y="216" width="320" height="86" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="56" y="242" fill="#92400e" font-size="13" font-weight="700">Mid-level</text>
<text x="56" y="263" fill="#334155" font-size="11">“A few issues.”</text>
<rect x="56" y="274" width="70" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="40" y="328" width="320" height="86" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="56" y="354" fill="#92400e" font-size="13" font-weight="700">First-line mgr</text>
<text x="56" y="375" fill="#334155" font-size="11">“Some concern.”</text>
<rect x="56" y="386" width="110" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="40" y="440" width="320" height="86" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="56" y="466" fill="#92400e" font-size="13" font-weight="700">Frontline</text>
<text x="56" y="487" fill="#334155" font-size="11">“This is severe.”</text>
<rect x="56" y="498" width="150" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<line x1="200" y1="216" x2="200" y2="192" stroke="#64748b" stroke-width="2" marker-end="url(#vbUp)"/>
<line x1="200" y1="328" x2="200" y2="304" stroke="#64748b" stroke-width="2" marker-end="url(#vbUp)"/>
<line x1="200" y1="440" x2="200" y2="416" stroke="#64748b" stroke-width="2" marker-end="url(#vbUp)"/>
<rect x="400" y="104" width="320" height="86" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="416" y="130" fill="#1d4ed8" font-size="13" font-weight="700">Strategic</text>
<text x="416" y="151" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="416" y="162" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="400" y="216" width="320" height="86" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="416" y="242" fill="#1d4ed8" font-size="13" font-weight="700">Tactical</text>
<text x="416" y="263" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="416" y="274" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="400" y="328" width="320" height="86" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="416" y="354" fill="#1d4ed8" font-size="13" font-weight="700">Operational</text>
<text x="416" y="375" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="416" y="386" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="400" y="440" width="320" height="86" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="416" y="466" fill="#1d4ed8" font-size="13" font-weight="700">Execution</text>
<text x="416" y="487" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="416" y="498" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<line x1="560" y1="216" x2="560" y2="192" stroke="#64748b" stroke-width="2" marker-end="url(#vbUp)"/>
<line x1="560" y1="328" x2="560" y2="304" stroke="#64748b" stroke-width="2" marker-end="url(#vbUp)"/>
<line x1="560" y1="440" x2="560" y2="416" stroke="#64748b" stroke-width="2" marker-end="url(#vbUp)"/>
<text x="200" y="548" text-anchor="middle" fill="#b45309" font-size="10" font-style="italic">true at the frontline, softened on the way up</text>
<text x="560" y="548" text-anchor="middle" fill="#1d4ed8" font-size="10" font-style="italic">one calibrated signal at every tier</text>
<rect x="40" y="560" width="680" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="380" y="580" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">No one lies. The signal degrades as it climbs. Autonomy passes calibrated state between tiers, unchanged.</text>
</svg>
</div>

The asymmetry is almost comic when you hold the two side by side. A 2x amplification across four supply-chain echelons triggers a cross-functional task force; the identical 2x amplification across four management layers gets a fond name, "managing up", and a shrug. We would never deploy an agent that quietly rewrote a number softer each time it passed it along: that is the fabrication failure we screen agents for before they go anywhere near production. We have tolerated exactly that behaviour in our own org charts for a century, because it wears a tie and means well.

Because the cause is human, the only real cure is one that takes the human reflex out of the loop, not one more process laid on top of it. That is what an agentic substrate does, on both axes at once. The agent has no position to protect, no local metric to panic over, and no relationship to keep sweet, so it does not amplify. Radical visibility gives it one shared world model and calibrated state that passes between tiers unchanged, horizontally across the echelons and vertically up the decision stack. And the goal is shared by design, not only the signal: when one agent's decision would touch a parameter another owns, it must first play the change out in a parallel scenario (the network's DAG and the other agents simulating it) and may only propose it if the candidate plan improves the *enterprise* scorecard rather than its own local cost. Sixty years of process never reached the cause. The substrate starts there.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 860 520" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<defs>
<marker id="rvSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#94a3b8"/></marker>
<marker id="rvBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#2563eb"/></marker>
</defs>
<rect width="860" height="520" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<text x="430" y="26" text-anchor="middle" fill="#334155" font-size="15" font-weight="700">RADICAL VISIBILITY ACROSS THE HORIZONTAL CHAIN</text>
<text x="430" y="45" text-anchor="middle" fill="#334155" font-size="11">Replace neighbour-to-neighbour handoffs with one shared world model every echelon reads and writes.</text>
<text x="30" y="80" fill="#92400e" font-size="12" font-weight="700">SILOED: each echelon sees only its neighbour&#8217;s orders</text>
<rect x="30" y="92" width="180" height="64" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
<text x="120" y="130" text-anchor="middle" fill="#92400e" font-size="13" font-weight="700">Retailer</text>
<rect x="243" y="92" width="180" height="64" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
<text x="333" y="130" text-anchor="middle" fill="#92400e" font-size="13" font-weight="700">Wholesaler</text>
<rect x="456" y="92" width="180" height="64" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
<text x="546" y="130" text-anchor="middle" fill="#92400e" font-size="13" font-weight="700">Distributor</text>
<rect x="669" y="92" width="180" height="64" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5"/>
<text x="759" y="130" text-anchor="middle" fill="#92400e" font-size="13" font-weight="700">Factory</text>
<line x1="212" y1="124" x2="241" y2="124" stroke="#94a3b8" stroke-width="2" marker-end="url(#rvSlate)"/>
<line x1="425" y1="124" x2="454" y2="124" stroke="#94a3b8" stroke-width="2" marker-end="url(#rvSlate)"/>
<line x1="638" y1="124" x2="667" y2="124" stroke="#94a3b8" stroke-width="2" marker-end="url(#rvSlate)"/>
<text x="430" y="186" text-anchor="middle" fill="#b45309" font-size="11" font-style="italic">the signal is relayed, delayed, and distorted one hop at a time</text>
<text x="30" y="232" fill="#1d4ed8" font-size="12" font-weight="700">RADICAL VISIBILITY: one shared world model, one signal, read and written by all</text>
<rect x="30" y="248" width="180" height="64" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
<text x="120" y="286" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="700">Retailer</text>
<rect x="243" y="248" width="180" height="64" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
<text x="333" y="286" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="700">Wholesaler</text>
<rect x="456" y="248" width="180" height="64" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
<text x="546" y="286" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="700">Distributor</text>
<rect x="669" y="248" width="180" height="64" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
<text x="759" y="286" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="700">Factory</text>
<line x1="120" y1="316" x2="120" y2="404" stroke="#2563eb" stroke-width="2" marker-start="url(#rvBlue)" marker-end="url(#rvBlue)"/>
<line x1="333" y1="316" x2="333" y2="404" stroke="#2563eb" stroke-width="2" marker-start="url(#rvBlue)" marker-end="url(#rvBlue)"/>
<line x1="546" y1="316" x2="546" y2="404" stroke="#2563eb" stroke-width="2" marker-start="url(#rvBlue)" marker-end="url(#rvBlue)"/>
<line x1="759" y1="316" x2="759" y2="404" stroke="#2563eb" stroke-width="2" marker-start="url(#rvBlue)" marker-end="url(#rvBlue)"/>
<rect x="30" y="408" width="819" height="74" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<text x="439" y="438" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="800">SHARED WORLD MODEL &#183; ONE CANONICAL STATE</text>
<text x="439" y="462" text-anchor="middle" fill="#1e40af" font-size="11">true end demand &#183; commitments &#183; capacity &#183; the enterprise scorecard, seen by every echelon</text>
<text x="430" y="506" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">Not a dashboard bolted on top of the silos. One shared signal underneath them.</text>
</svg>
</div>

## Why the higher standard is a good thing

It would be easy to read all this as a complaint: that we are unfair to agents and ought to relax. That is exactly backwards. The higher bar is not a burden we have unfairly placed on agents. It is the right bar, for four reasons.

**1. It is the only bar a built thing can actually meet.** You cannot engineer self-preservation out of a person. You can ask them to rise above their own incentives, every day, unsupported, and the best people often will. But you are asking, not guaranteeing. You *can* engineer it out of an agent. The higher standard is not unfair to the agent. It is the standard that only becomes *available* once a thing is made of code instead of career. We hold a suspension bridge to a higher load than a rope bridge, and no one calls it prejudice against rope.

**2. The higher standard is the entire reason to deploy them.** If you held an agent only to the standard you hold yourselves, locally optimal, self-protective, the message softened on the way up, it would be no improvement on the organisation you already have. The whole case for the agent is that it clears a bar the organisation structurally cannot. Lower it to the human bar and you have spent the budget to reproduce the Hidden Cost column, only faster.

**3. The high bar is the first yardstick the organisation has ever had.** This is the one that matters most. The five drifts are tolerated because they are invisible. There is no reference standard to measure them against, which is exactly why the costs stay hidden. Stand an instrumented agent next to the organisation, every decision traced, every estimate carrying a [calibrated likelihood](/blog/stop-using-averages), every choice scored against the enterprise, and for the first time people can *see* what undistorted flow and enterprise-optimal actually look like. Holding agents to the high bar does not leave humans at the low bar. It hands the organisation the measuring stick it never had, and the Hidden Cost column stops being hidden.

**4. It is what earns the right to free the human.** You can only take a person out of the bottleneck and hand a decision to an agent if you have held that agent to a standard worth trusting. The high bar is precisely what lets a person stop being the approval-relay and become the [Override](/aiio) authority, the one role that genuinely needs a human. The standard we demand of the agent is what buys back the human's time for judgement. Hold the agent low and you are back to a human checking every decision, which is the bottleneck Ram's whole article is about.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 880 500" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<defs>
<marker id="aSlate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#475569"/></marker>
<marker id="aGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981"/></marker>
</defs>
<rect width="880" height="500" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<text x="440" y="26" text-anchor="middle" fill="#334155" font-size="15" font-weight="700">AIIO &#183; ONE OPERATING MODEL, THREE COUPLETS</text>
<text x="440" y="44" text-anchor="middle" fill="#334155" font-size="11">Each couplet is also the tech acronym that names what it does: the agent (AI), the human (IO), the system (ML).</text>
<rect x="30" y="80" width="240" height="320" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
<text x="150" y="128" text-anchor="middle" fill="#1d4ed8" font-size="36" font-weight="800">AI</text>
<text x="150" y="150" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="600">Artificial Intelligence</text>
<text x="150" y="176" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">THE AGENT ACTS</text>
<rect x="46" y="188" width="208" height="52" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
<text x="58" y="208" fill="#1d4ed8" font-size="13" font-weight="700">Automate</text>
<text x="58" y="226" fill="#334155" font-size="10">Decides and acts within bounds.</text>
<rect x="46" y="250" width="208" height="52" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
<text x="58" y="270" fill="#1d4ed8" font-size="13" font-weight="700">Inform</text>
<text x="58" y="288" fill="#334155" font-size="10">Surfaces the decision when it matters.</text>
<text x="150" y="332" text-anchor="middle" fill="#334155" font-size="10" font-style="italic">The agent decides by default and says so.</text>
<rect x="320" y="80" width="240" height="320" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/>
<text x="440" y="128" text-anchor="middle" fill="#6d28d9" font-size="36" font-weight="800">IO</text>
<text x="440" y="150" text-anchor="middle" fill="#6d28d9" font-size="12" font-weight="600">Input / Output</text>
<text x="440" y="176" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">THE HUMAN ENGAGES</text>
<rect x="336" y="188" width="208" height="52" rx="6" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1"/>
<text x="348" y="208" fill="#6d28d9" font-size="13" font-weight="700">Inspect</text>
<text x="348" y="226" fill="#334155" font-size="10">Reads decision, reasoning, likelihood.</text>
<rect x="336" y="250" width="208" height="52" rx="6" fill="#ede9fe" stroke="#8b5cf6" stroke-width="1"/>
<text x="348" y="270" fill="#6d28d9" font-size="13" font-weight="700">Override</text>
<text x="348" y="288" fill="#334155" font-size="10">Writes a better-informed decision.</text>
<text x="440" y="332" text-anchor="middle" fill="#334155" font-size="10" font-style="italic">The human reads in, and writes back.</text>
<rect x="610" y="80" width="240" height="320" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/>
<text x="730" y="128" text-anchor="middle" fill="#047857" font-size="36" font-weight="800">ML</text>
<text x="730" y="150" text-anchor="middle" fill="#047857" font-size="12" font-weight="600">Machine Learning</text>
<text x="730" y="176" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">THE SYSTEM IMPROVES</text>
<rect x="626" y="188" width="208" height="52" rx="6" fill="#d1fae5" stroke="#10b981" stroke-width="1"/>
<text x="638" y="208" fill="#047857" font-size="13" font-weight="700">Measure</text>
<text x="638" y="226" fill="#334155" font-size="10">Scores each decision against outcome.</text>
<rect x="626" y="250" width="208" height="52" rx="6" fill="#d1fae5" stroke="#10b981" stroke-width="1"/>
<text x="638" y="270" fill="#047857" font-size="13" font-weight="700">Learn</text>
<text x="638" y="288" fill="#334155" font-size="10">Feeds it back as training signal.</text>
<text x="730" y="332" text-anchor="middle" fill="#334155" font-size="10" font-style="italic">Every cycle the policy gets sharper.</text>
<line x1="272" y1="238" x2="316" y2="238" stroke="#475569" stroke-width="2" marker-end="url(#aSlate)"/>
<line x1="562" y1="238" x2="606" y2="238" stroke="#475569" stroke-width="2" marker-end="url(#aSlate)"/>
<line x1="730" y1="430" x2="170" y2="430" stroke="#10b981" stroke-width="2" marker-end="url(#aGreen)"/>
<text x="440" y="452" text-anchor="middle" fill="#047857" font-size="11">the loop: every decision and override is measured, and feeds the next AI cycle</text>
</svg>
</div>

## Agents have their own accidents

None of this means agents are clean. They can miscalibrate. They can act outside the scope you intended. On the narration layer, a language model can say something that is simply not so. If I stopped at "agents do not have the five flaws," I would be making a boast, not an argument.

The point is the opposite. We hold the agent's *own* failure modes to the same engineered standard: a [conformally calibrated](/blog/stop-using-averages) band on every estimate instead of a false point of confidence, a guardrail that holds any decision crossing a bound, a standing human [Override](/aiio), and a hard rule that the language model is never on the decision axis. Same standard, applied to the agent's accidents and the human ones alike. The difference is not honest versus dishonest. It is *instrumented versus invisible*. An agent's accident leaves a calibrated, audited trace and trips an alarm. The five human accidents are, by their nature, the ones no one sees until the Hidden Cost has compounded into a crisis.

## The standard was always the right one

Ram M closes by naming the work for leaders: design systems that reward transparency over self-protection, enterprise thinking over departmental optimization, truth over comfort, knowledge sharing over dependency, and informed action over excessive caution. Read that again as an engineer rather than a manager. It is a specification. It is, almost line for line, the specification we hold our agents to. He wrote it as the standard human organisations *should* meet and mostly cannot. We took the same standard and made it executable.

So yes, we ask more of our agents than we ask of ourselves. Keep doing it. The higher bar is the only one worth building to, the only one that justifies the build, and, once an agent is meeting it in plain sight, the first honest yardstick an organisation has ever had to measure its own accidental drift against. The Hidden Cost column was always there. We just never had anything that refused to pay it.

---

**Further reading.**

*The piece this post responds to.*

- Ram M (June 2026). *How Employees Accidentally Cripple Organizations.* LinkedIn: [How Employees Accidentally Cripple Organizations](https://www.linkedin.com/pulse/how-employees-accidentally-cripple-organizations-ram-m-fx6qc/). The five-mechanism framing, and the *Hidden Cost* column, this post takes as its starting point, and whose insistence on the word *accidentally* it tries to honour.

*Azirella's expression of the standard.*

- [AIIO](/aiio): the operating model that lets an agent act by default and keeps the human's override first-class, so neither self-protection nor approval-paralysis is the resting state.
- [The Decision Flow Problem](/blog/decision-flow-problem): why decision velocity, not headcount, is the constraint, and why local optimization is the tax on it.
- [Stop Using Averages](/blog/stop-using-averages): the conformal layer that puts a calibrated band on every estimate instead of a comfortable point.
- [Operating Knowledge](/autonomy/experiential-knowledge): the substrate that elicits tacit expertise into a shared, lifecycle-managed store rather than leaving it in one person's head.
- [How agents learn](/autonomy/how-agents-learn): the hash-chained Decision Trace and the override-to-training loop that keep the record honest and the system improving.
