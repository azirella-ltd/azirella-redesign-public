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

The supply-chain reader will recognise the third mechanism, information distortion, immediately. Information that softens at every layer until leadership sees a reassuring version of reality is the bullwhip effect, moved from inventory to decisions. It is a structural property of passing a signal through layers, each one smoothing a little to protect a relationship. No one lies. The signal degrades anyway, and the Hidden Cost lands on whoever decides at the top.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 820 470" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<defs>
<marker id="bAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#b45309"/></marker>
<marker id="bBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#1d4ed8"/></marker>
</defs>
<rect width="820" height="470" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<text x="410" y="24" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">INFORMATION DISTORTION: THE BULLWHIP, MOVED TO DECISIONS</text>
<text x="410" y="42" text-anchor="middle" fill="#334155" font-size="11">A real signal softens at each human layer. A calibrated signal does not.</text>
<text x="30" y="74" fill="#92400e" font-size="11" font-weight="700">THROUGH PEOPLE: each layer softens the signal to protect a relationship</text>
<rect x="30" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="42" y="106" fill="#92400e" font-size="12" font-weight="700">Frontline</text>
<text x="42" y="126" fill="#334155" font-size="11" font-style="italic">&#8220;This is severe.&#8221;</text>
<rect x="42" y="142" width="150" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="220" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="232" y="106" fill="#92400e" font-size="12" font-weight="700">First-line mgr</text>
<text x="232" y="126" fill="#334155" font-size="11" font-style="italic">&#8220;Some concern.&#8221;</text>
<rect x="232" y="142" width="110" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="410" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="422" y="106" fill="#92400e" font-size="12" font-weight="700">Mid-level</text>
<text x="422" y="126" fill="#334155" font-size="11" font-style="italic">&#8220;A few issues.&#8221;</text>
<rect x="422" y="142" width="70" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<rect x="600" y="84" width="170" height="92" rx="6" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="612" y="106" fill="#92400e" font-size="12" font-weight="700">Senior leadership</text>
<text x="612" y="126" fill="#334155" font-size="11" font-style="italic">&#8220;Under control.&#8221;</text>
<rect x="612" y="142" width="30" height="16" rx="3" fill="#fbbf24" stroke="#f59e0b" stroke-width="1"/>
<line x1="202" y1="130" x2="218" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#bAmber)"/>
<line x1="392" y1="130" x2="408" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#bAmber)"/>
<line x1="582" y1="130" x2="598" y2="130" stroke="#b45309" stroke-width="2" marker-end="url(#bAmber)"/>
<text x="30" y="276" fill="#1d4ed8" font-size="11" font-weight="700">THROUGH THE AGENT STACK: structured state and a calibrated likelihood, unchanged</text>
<rect x="30" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="42" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Execution</text>
<text x="42" y="336" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="42" y="352" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="220" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="232" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Operational</text>
<text x="232" y="336" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="232" y="352" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="410" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="422" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Tactical</text>
<text x="422" y="336" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="422" y="352" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<rect x="600" y="294" width="170" height="92" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/>
<text x="612" y="316" fill="#1d4ed8" font-size="12" font-weight="700">Strategic</text>
<text x="612" y="336" fill="#334155" font-size="11">likelihood 0.82</text>
<rect x="612" y="352" width="110" height="16" rx="3" fill="#60a5fa" stroke="#3b82f6" stroke-width="1"/>
<line x1="202" y1="340" x2="218" y2="340" stroke="#1d4ed8" stroke-width="2" marker-end="url(#bBlue)"/>
<line x1="392" y1="340" x2="408" y2="340" stroke="#1d4ed8" stroke-width="2" marker-end="url(#bBlue)"/>
<line x1="582" y1="340" x2="598" y2="340" stroke="#1d4ed8" stroke-width="2" marker-end="url(#bBlue)"/>
<rect x="30" y="408" width="760" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
<text x="410" y="428" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">No one lies. The signal degrades anyway. That is the accident the calibrated layer removes.</text>
</svg>
</div>

That is the tell for all five. They are not failures of character. They are what happens when you route decisions through people who are, quite reasonably, protecting a position, a metric, a relationship, or a reputation. So take each in turn, with no blame attached to anyone. On the left, the accidental drift and the hidden cost Ram names. On the right, the standard we hold an agent to instead.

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

Each drift, told as the small story it actually is, with the standard we hold the agent to underneath:

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 900 452" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<rect width="900" height="452" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="49" cy="45" r="21" fill="#0f172a"/><text x="49" y="52" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">1</text>
<text x="86" y="46" fill="#0f172a" font-size="22" font-weight="800">SELF-PRESERVATION</text>
<text x="86" y="68" fill="#64748b" font-size="11">how a good employee accidentally creates a hidden cost</text>
<circle cx="834" cy="46" r="25" fill="none" stroke="#1d4ed8" stroke-width="2"/><line x1="834" y1="46" x2="834" y2="31" stroke="#1d4ed8" stroke-width="2"/><line x1="834" y1="46" x2="847" y2="46" stroke="#1d4ed8" stroke-width="2"/>
<rect x="30" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="44" y="116" fill="#92400e" font-size="13" font-weight="700">THE SITUATION</text>
<text x="44" y="140" fill="#334155" font-size="12">A project manager sees a</text><text x="44" y="155" fill="#334155" font-size="12">critical project slipping</text><text x="44" y="170" fill="#334155" font-size="12">behind schedule.</text>
<rect x="322" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="336" y="116" fill="#92400e" font-size="13" font-weight="700">WHAT HAPPENS</text>
<text x="336" y="140" fill="#334155" font-size="12">They wait for the next</text><text x="336" y="155" fill="#334155" font-size="12">review meeting, hoping the</text><text x="336" y="170" fill="#334155" font-size="12">team recovers first.</text>
<rect x="614" y="92" width="255" height="176" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
<polygon points="638,102 648,120 628,120" fill="#fca5a5" stroke="#b91c1c" stroke-width="1"/><text x="638" y="119" text-anchor="middle" fill="#7f1d1d" font-size="12" font-weight="700">!</text>
<text x="658" y="116" fill="#b91c1c" font-size="13" font-weight="700">THE HIDDEN COST</text>
<text x="628" y="142" fill="#7f1d1d" font-size="12">By the time leadership</text><text x="628" y="157" fill="#7f1d1d" font-size="12">hears, the delay has</text><text x="628" y="172" fill="#7f1d1d" font-size="12">doubled.</text>
<text x="293" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<text x="585" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<rect x="30" y="288" width="840" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
<text x="48" y="312" fill="#1d4ed8" font-size="13" font-weight="700">THE HIGHER STANDARD WE HOLD THE AGENT TO</text>
<text x="48" y="338" fill="#334155" font-size="12">The agent acts and informs the moment a plan crosses its bound.</text><text x="48" y="354" fill="#334155" font-size="12">With no position to protect and a hash-chained Decision Trace,</text><text x="48" y="370" fill="#334155" font-size="12">there is no waiting, and nothing can be quietly forgotten.</text>
<text x="30" y="436" fill="#94a3b8" font-size="10">Azirella &#183; azirella.com/blog/agents-higher-standard</text>
</svg>
</div>

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 900 452" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<rect width="900" height="452" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="49" cy="45" r="21" fill="#0f172a"/><text x="49" y="52" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">2</text>
<text x="86" y="46" fill="#0f172a" font-size="22" font-weight="800">LOCAL OPTIMIZATION</text>
<text x="86" y="68" fill="#64748b" font-size="11">how a good employee accidentally creates a hidden cost</text>
<line x1="818" y1="68" x2="818" y2="34" stroke="#16a34a" stroke-width="3"/><polygon points="818,26 811,38 825,38" fill="#16a34a"/><line x1="850" y1="28 " x2="850" y2="62" stroke="#dc2626" stroke-width="3"/><polygon points="850,70 843,58 857,58" fill="#dc2626"/>
<rect x="30" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="44" y="116" fill="#92400e" font-size="13" font-weight="700">THE SITUATION</text>
<text x="44" y="140" fill="#334155" font-size="12">Procurement switches to</text><text x="44" y="155" fill="#334155" font-size="12">lower-cost suppliers to hit</text><text x="44" y="170" fill="#334155" font-size="12">its savings target.</text>
<rect x="322" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="336" y="116" fill="#92400e" font-size="13" font-weight="700">WHAT HAPPENS</text>
<text x="336" y="140" fill="#334155" font-size="12">The cheaper suppliers raise</text><text x="336" y="155" fill="#334155" font-size="12">quality issues and delivery</text><text x="336" y="170" fill="#334155" font-size="12">delays downstream.</text>
<rect x="614" y="92" width="255" height="176" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
<polygon points="638,102 648,120 628,120" fill="#fca5a5" stroke="#b91c1c" stroke-width="1"/><text x="638" y="119" text-anchor="middle" fill="#7f1d1d" font-size="12" font-weight="700">!</text>
<text x="658" y="116" fill="#b91c1c" font-size="13" font-weight="700">THE HIDDEN COST</text>
<text x="628" y="142" fill="#7f1d1d" font-size="12">A department's win becomes</text><text x="628" y="157" fill="#7f1d1d" font-size="12">an enterprise-wide loss.</text>
<text x="293" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<text x="585" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<rect x="30" y="288" width="840" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
<text x="48" y="312" fill="#1d4ed8" font-size="13" font-weight="700">THE HIGHER STANDARD WE HOLD THE AGENT TO</text>
<text x="48" y="338" fill="#334155" font-size="12">The agent optimises a Balanced Scorecard across the enterprise.</text><text x="48" y="354" fill="#334155" font-size="12">A change that touches another function must show a net</text><text x="48" y="370" fill="#334155" font-size="12">enterprise gain before it is allowed.</text>
<text x="30" y="436" fill="#94a3b8" font-size="10">Azirella &#183; azirella.com/blog/agents-higher-standard</text>
</svg>
</div>

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 900 452" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<rect width="900" height="452" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="49" cy="45" r="21" fill="#0f172a"/><text x="49" y="52" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">3</text>
<text x="86" y="46" fill="#0f172a" font-size="22" font-weight="800">INFORMATION DISTORTION</text>
<text x="86" y="68" fill="#64748b" font-size="11">how a good employee accidentally creates a hidden cost</text>
<polygon points="810,26 858,26 840,48 828,48" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/><line x1="834" y1="48" x2="834" y2="64" stroke="#1d4ed8" stroke-width="2"/><circle cx="834" cy="68" r="3.5" fill="#1d4ed8"/>
<rect x="30" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="44" y="116" fill="#92400e" font-size="13" font-weight="700">THE SITUATION</text>
<text x="44" y="140" fill="#334155" font-size="12">The frontline reports a</text><text x="44" y="155" fill="#334155" font-size="12">serious and rising customer</text><text x="44" y="170" fill="#334155" font-size="12">problem.</text>
<rect x="322" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="336" y="116" fill="#92400e" font-size="13" font-weight="700">WHAT HAPPENS</text>
<text x="336" y="140" fill="#334155" font-size="12">Each management layer</text><text x="336" y="155" fill="#334155" font-size="12">softens it a little to avoid</text><text x="336" y="170" fill="#334155" font-size="12">sounding the alarm.</text>
<rect x="614" y="92" width="255" height="176" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
<polygon points="638,102 648,120 628,120" fill="#fca5a5" stroke="#b91c1c" stroke-width="1"/><text x="638" y="119" text-anchor="middle" fill="#7f1d1d" font-size="12" font-weight="700">!</text>
<text x="658" y="116" fill="#b91c1c" font-size="13" font-weight="700">THE HIDDEN COST</text>
<text x="628" y="142" fill="#7f1d1d" font-size="12">Leadership decides on an</text><text x="628" y="157" fill="#7f1d1d" font-size="12">incomplete picture of</text><text x="628" y="172" fill="#7f1d1d" font-size="12">reality.</text>
<text x="293" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<text x="585" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<rect x="30" y="288" width="840" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
<text x="48" y="312" fill="#1d4ed8" font-size="13" font-weight="700">THE HIGHER STANDARD WE HOLD THE AGENT TO</text>
<text x="48" y="338" fill="#334155" font-size="12">Structured state passes between tiers unchanged, and a calibrated</text><text x="48" y="354" fill="#334155" font-size="12">likelihood travels with the signal, so a risk cannot quietly</text><text x="48" y="370" fill="#334155" font-size="12">look less urgent than it really is.</text>
<text x="30" y="436" fill="#94a3b8" font-size="10">Azirella &#183; azirella.com/blog/agents-higher-standard</text>
</svg>
</div>

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 900 452" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<rect width="900" height="452" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="49" cy="45" r="21" fill="#0f172a"/><text x="49" y="52" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">4</text>
<text x="86" y="46" fill="#0f172a" font-size="22" font-weight="800">DEPENDENCY CREATION</text>
<text x="86" y="68" fill="#64748b" font-size="11">how a good employee accidentally creates a hidden cost</text>
<circle cx="818" cy="32 " r="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/><polygon points="818,42 830,66 806,66" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/><rect x="838" y="24" width="22" height="44" rx="2" fill="#fffbeb" stroke="#92400e" stroke-width="1.5"/><circle cx="855" cy="46" r="2.5" fill="#92400e"/>
<rect x="30" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="44" y="116" fill="#92400e" font-size="13" font-weight="700">THE SITUATION</text>
<text x="44" y="140" fill="#334155" font-size="12">One senior expert holds a</text><text x="44" y="155" fill="#334155" font-size="12">key process entirely in</text><text x="44" y="170" fill="#334155" font-size="12">their head.</text>
<rect x="322" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="336" y="116" fill="#92400e" font-size="13" font-weight="700">WHAT HAPPENS</text>
<text x="336" y="140" fill="#334155" font-size="12">Nothing is documented, and</text><text x="336" y="155" fill="#334155" font-size="12">every approval routes</text><text x="336" y="170" fill="#334155" font-size="12">through that one person.</text>
<rect x="614" y="92" width="255" height="176" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
<polygon points="638,102 648,120 628,120" fill="#fca5a5" stroke="#b91c1c" stroke-width="1"/><text x="638" y="119" text-anchor="middle" fill="#7f1d1d" font-size="12" font-weight="700">!</text>
<text x="658" y="116" fill="#b91c1c" font-size="13" font-weight="700">THE HIDDEN COST</text>
<text x="628" y="142" fill="#7f1d1d" font-size="12">When they leave, the</text><text x="628" y="157" fill="#7f1d1d" font-size="12">knowledge walks out the</text><text x="628" y="172" fill="#7f1d1d" font-size="12">door with them.</text>
<text x="293" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<text x="585" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<rect x="30" y="288" width="840" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
<text x="48" y="312" fill="#1d4ed8" font-size="13" font-weight="700">THE HIGHER STANDARD WE HOLD THE AGENT TO</text>
<text x="48" y="338" fill="#334155" font-size="12">Operating Knowledge is elicited into a shared, lifecycle-managed</text><text x="48" y="354" fill="#334155" font-size="12">store, and a sole source is flagged for review before</text><text x="48" y="370" fill="#334155" font-size="12">institutional memory is lost.</text>
<text x="30" y="436" fill="#94a3b8" font-size="10">Azirella &#183; azirella.com/blog/agents-higher-standard</text>
</svg>
</div>

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 900 452" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
<rect width="900" height="452" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
<circle cx="49" cy="45" r="21" fill="#0f172a"/><text x="49" y="52" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="700">5</text>
<text x="86" y="46" fill="#0f172a" font-size="22" font-weight="800">RISK AVOIDANCE</text>
<text x="86" y="68" fill="#64748b" font-size="11">how a good employee accidentally creates a hidden cost</text>
<polygon points="814,24 854,24 834,46" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/><polygon points="834,46 854,68 814,68" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/><line x1="812" y1="24" x2="856" y2="24" stroke="#b45309" stroke-width="2"/><line x1="812" y1="68" x2="856" y2="68" stroke="#b45309" stroke-width="2"/>
<rect x="30" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="44" y="116" fill="#92400e" font-size="13" font-weight="700">THE SITUATION</text>
<text x="44" y="140" fill="#334155" font-size="12">A decision could be made</text><text x="44" y="155" fill="#334155" font-size="12">now, with good odds of</text><text x="44" y="170" fill="#334155" font-size="12">success.</text>
<rect x="322" y="92" width="255" height="176" rx="8" fill="#fffbeb" stroke="#fcd34d" stroke-width="1"/>
<text x="336" y="116" fill="#92400e" font-size="13" font-weight="700">WHAT HAPPENS</text>
<text x="336" y="140" fill="#334155" font-size="12">More reviews and approvals</text><text x="336" y="155" fill="#334155" font-size="12">are added in the name of</text><text x="336" y="170" fill="#334155" font-size="12">certainty.</text>
<rect x="614" y="92" width="255" height="176" rx="8" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
<polygon points="638,102 648,120 628,120" fill="#fca5a5" stroke="#b91c1c" stroke-width="1"/><text x="638" y="119" text-anchor="middle" fill="#7f1d1d" font-size="12" font-weight="700">!</text>
<text x="658" y="116" fill="#b91c1c" font-size="13" font-weight="700">THE HIDDEN COST</text>
<text x="628" y="142" fill="#7f1d1d" font-size="12">The opportunity passes;</text><text x="628" y="157" fill="#7f1d1d" font-size="12">caution becomes the larger</text><text x="628" y="172" fill="#7f1d1d" font-size="12">risk.</text>
<text x="293" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<text x="585" y="185.0" fill="#475569" font-size="20">&#8594;</text>
<rect x="30" y="288" width="840" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
<text x="48" y="312" fill="#1d4ed8" font-size="13" font-weight="700">THE HIGHER STANDARD WE HOLD THE AGENT TO</text>
<text x="48" y="338" fill="#334155" font-size="12">The agent acts under uncertainty within a declared envelope and</text><text x="48" y="354" fill="#334155" font-size="12">informs when the stakes are high. There is no approval</text><text x="48" y="370" fill="#334155" font-size="12">queue at any point in the system.</text>
<text x="30" y="436" fill="#94a3b8" font-size="10">Azirella &#183; azirella.com/blog/agents-higher-standard</text>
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
