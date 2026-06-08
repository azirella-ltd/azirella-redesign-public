---
title: "McKinsey Sees the Agentic Organisation. SDAM Shows You How to Build One."
description: "A new McKinsey piece maps the contours of agentic enterprise transformation with genuine insight. But the destination it describes requires a mathematical foundation the consulting narrative does not provide."
pubDate: 2026-05-21
author: 'Trevor Miles'
tags: ['industry']
draft: false
---

McKinsey's [recent podcast and companion article](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/ai-is-everywhere-the-agentic-organization-isnt-yet) on the *agentic organisation* is worth reading. Alexis Krivkovich and her colleagues are pointing at something real: most companies have invested heavily in AI and are not seeing bottom-line impact, agentic systems raise the stakes, and the organisational response required goes far deeper than adding a chatbot to a workflow.

The piece gets a lot right. The distinction between humans *in* the loop versus humans *above* the loop is precisely the right framing. The emphasis on end-to-end workflow reimagination over point solutions is correct. The observation that judgement, oversight, and systems thinking will be the premium human skills in an agentic world is well-grounded.

What the article cannot offer, because consulting narratives are not designed to offer it, is a rigorous account of how any of this actually works. And that gap matters more than it might seem.

## The vocabulary problem

Throughout the piece, the word *judgement* does enormous work. Humans will exercise judgement above the loop. Senior leaders will provide judgement on agent outputs. Judgement is the thing AI cannot replace.

This is true. But it is also underspecified to the point of being operationally useless. What does it mean, precisely, for a human to exercise judgement over an agent's decision? Is it approval? Correction? A new instruction? Does the intervention pause execution or supersede it? Does it become part of the system's learning? Does it trigger re-planning across dependent decisions?

These are not philosophical questions. They are engineering requirements. And without answers, the *human above the loop* remains a reassuring concept rather than a designed capability.

<div class="my-10 rounded-2xl bg-primary-50 p-6 ring-1 ring-primary-200 shadow-soft-sm">
<p class="text-xl font-semibold leading-relaxed text-ink-900 text-center">The agentic organisation McKinsey describes is not primarily a cultural or structural challenge.</p>
<p class="mt-3 text-base leading-relaxed text-ink-700 text-center">It is a decision-architecture challenge. The cultural and structural changes are downstream.</p>
</div>

## What SDAM provides

Warren Powell's *Sequential Decision Analytics and Modeling* (SDAM) framework offers the mathematical substrate that agentic enterprise systems require. It decomposes any decision problem into five components: state variables, decision variables, exogenous information, a transition function, and an objective function. It then classifies the policies that can govern decisions into four families: policy function approximations (PFAs), cost function approximations (CFAs), value function approximations (VFAs), and direct lookahead policies (DLAs).

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 360" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <rect width="700" height="360" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="26" text-anchor="middle" fill="#334155" font-size="13" font-weight="700">SDAM: FIVE COMPONENTS, FOUR POLICY CLASSES</text>
  <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Powell's sequential-decision framework. Specify the five. Pick from the four.</text>
  <text x="40" y="78" fill="#1d4ed8" font-size="11" font-weight="700" letter-spacing="1.2">FIVE COMPONENTS</text>
  <rect x="40" y="90" width="280" height="40" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="55" y="108" fill="#1d4ed8" font-size="11" font-weight="700">STATE VARIABLES</text>
  <text x="55" y="122" fill="#334155" font-size="11">Everything the system needs to remember.</text>
  <rect x="40" y="138" width="280" height="40" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="55" y="156" fill="#1d4ed8" font-size="11" font-weight="700">DECISION VARIABLES</text>
  <text x="55" y="170" fill="#334155" font-size="11">The choices available at each step.</text>
  <rect x="40" y="186" width="280" height="40" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="55" y="204" fill="#1d4ed8" font-size="11" font-weight="700">EXOGENOUS INFORMATION</text>
  <text x="55" y="218" fill="#334155" font-size="11">What arrives from outside between decisions.</text>
  <rect x="40" y="234" width="280" height="40" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="55" y="252" fill="#1d4ed8" font-size="11" font-weight="700">TRANSITION FUNCTION</text>
  <text x="55" y="266" fill="#334155" font-size="11">How state evolves from one step to the next.</text>
  <rect x="40" y="282" width="280" height="40" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="55" y="300" fill="#1d4ed8" font-size="11" font-weight="700">OBJECTIVE FUNCTION</text>
  <text x="55" y="314" fill="#334155" font-size="11">What the system is trying to maximise.</text>
  <path d="M 330 200 L 364 200" stroke="#334155" stroke-width="1.5"/>
  <path d="M 360 196 L 368 200 L 360 204" stroke="#334155" stroke-width="1.5" fill="none"/>
  <text x="380" y="78" fill="#6d28d9" font-size="11" font-weight="700" letter-spacing="1.2">FOUR POLICY CLASSES</text>
  <rect x="380" y="90" width="280" height="55" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="395" y="108" fill="#6d28d9" font-size="11" font-weight="700">PFA · POLICY FUNCTION APPROXIMATION</text>
  <text x="395" y="124" fill="#334155" font-size="11">State to action, learned directly.</text>
  <text x="395" y="138" fill="#334155" font-size="11">Lookups, rules, RL policies.</text>
  <rect x="380" y="155" width="280" height="55" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="395" y="173" fill="#6d28d9" font-size="11" font-weight="700">CFA · COST FUNCTION APPROXIMATION</text>
  <text x="395" y="189" fill="#334155" font-size="11">Parametric optimisation with a cost</text>
  <text x="395" y="203" fill="#334155" font-size="11">approximation. Robust planning under noise.</text>
  <rect x="380" y="220" width="280" height="55" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="395" y="238" fill="#6d28d9" font-size="11" font-weight="700">VFA · VALUE FUNCTION APPROXIMATION</text>
  <text x="395" y="254" fill="#334155" font-size="11">Estimate long-run value of each state.</text>
  <text x="395" y="268" fill="#334155" font-size="11">Bellman, ADP, learned value heads.</text>
  <rect x="380" y="285" width="280" height="55" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="395" y="303" fill="#6d28d9" font-size="11" font-weight="700">DLA · DIRECT LOOKAHEAD</text>
  <text x="395" y="319" fill="#334155" font-size="11">Solve an approximate model of the future</text>
  <text x="395" y="333" fill="#334155" font-size="11">to choose now. MPC, scenario optimisation.</text>
</svg>
<p class="text-center text-sm italic text-gray-500 mt-2">The choice of policy class is an engineering decision driven by the structure of the problem, not by the technology fashion of the season. Real systems hybridise: a CFA wrapping a DLA, a PFA warm-started by a VFA, and so on.</p>
</div>

This is not academic overhead. It is the difference between a system that can reason about its decisions and one that merely executes them. When McKinsey describes agents *reviewing case files, assembling timelines, and arriving at a summary decision*, what they are describing, in SDAM terms, is a direct lookahead policy operating over a state space that includes the case record, prior outcomes, and contractual terms. The human review layer is not supervision in a vague sense. It is an *Override*: a new superseding decision that becomes training data for the transition function.

The distinction is consequential. A system designed around SDAM can learn from human overrides. It can quantify its own uncertainty. It can surface decisions for human review based on calibrated confidence rather than arbitrary rules. A system designed around the consulting narrative cannot, because the consulting narrative has no mechanism for any of this.

## The AI·IO·ML governance model

Azirella's [AI·IO·ML operating model](/ai-io-ml) operationalises the governance layer that McKinsey gestures toward. It is one model in three couplets: the agent acts (**AI**: Automate, Inform), the human engages (**IO**: Inspect, Override), and the system improves (**ML**: Measure, Learn). The first two couplets, AI and IO, the ones that map directly to McKinsey's *human above the loop* framing, split cleanly along two axes: agent versus human, and knowledge versus action.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
<svg viewBox="0 0 700 472" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
  <defs>
    <marker id="aiio-flow-arrow" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
      <path d="M0,0 L10,4 L0,8 Z" fill="#6d28d9"/>
    </marker>
    <marker id="aiio-loop-arrow" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
      <path d="M0,0 L10,4 L0,8 Z" fill="#10b981"/>
    </marker>
  </defs>
  <rect width="700" height="472" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="350" y="26" text-anchor="middle" fill="#334155" font-size="14" font-weight="700">AI &#183; IO &#183; ML, THE THREE COUPLETS</text>
  <text x="350" y="46" text-anchor="middle" fill="#334155" font-size="12">Agent versus human, action versus knowledge, then the system measures and learns.</text>
  <text x="40" y="120" fill="#334155" font-size="11" font-weight="700" letter-spacing="1.2">WHO</text>
  <text x="350" y="362" text-anchor="middle" fill="#334155" font-size="11" font-weight="700" letter-spacing="1.2">WHAT</text>
  <text x="275" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">ACTION</text>
  <text x="510" y="78" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">KNOWLEDGE</text>
  <text x="115" y="160" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">AGENT</text>
  <text x="115" y="290" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">HUMAN</text>
  <rect x="165" y="90" width="215" height="115" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="272" y="112" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">1. AUTOMATE</text>
  <text x="272" y="132" text-anchor="middle" fill="#334155" font-size="11">Agent decides and acts.</text>
  <text x="272" y="146" text-anchor="middle" fill="#334155" font-size="11">Calibrated confidence high.</text>
  <text x="272" y="160" text-anchor="middle" fill="#334155" font-size="11">Decision within policy scope.</text>
  <text x="272" y="182" text-anchor="middle" fill="#1d4ed8" font-size="11" font-style="italic" font-weight="600">Default posture.</text>
  <text x="272" y="196" text-anchor="middle" fill="#1d4ed8" font-size="11" font-style="italic" font-weight="600">Configurable per class.</text>
  <rect x="405" y="90" width="215" height="115" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="512" y="112" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">2. INFORM</text>
  <text x="512" y="132" text-anchor="middle" fill="#334155" font-size="11">Agent has already acted. Tells the</text>
  <text x="512" y="146" text-anchor="middle" fill="#334155" font-size="11">human when calibrated confidence is</text>
  <text x="512" y="160" text-anchor="middle" fill="#334155" font-size="11">low and stakes are high.</text>
  <text x="512" y="182" text-anchor="middle" fill="#1d4ed8" font-size="11" font-style="italic" font-weight="600">Not a request for approval.</text>
  <text x="512" y="196" text-anchor="middle" fill="#1d4ed8" font-size="11" font-style="italic" font-weight="600">Execution does not pause.</text>
  <rect x="165" y="225" width="215" height="115" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="272" y="247" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">4. OVERRIDE</text>
  <text x="272" y="267" text-anchor="middle" fill="#334155" font-size="11">Human issues a new, superseding</text>
  <text x="272" y="281" text-anchor="middle" fill="#334155" font-size="11">decision. Not an undo, not a</text>
  <text x="272" y="295" text-anchor="middle" fill="#334155" font-size="11">correction. A new decision.</text>
  <text x="272" y="317" text-anchor="middle" fill="#b45309" font-size="11" font-style="italic" font-weight="600">Captured with reasoning.</text>
  <text x="272" y="331" text-anchor="middle" fill="#b45309" font-size="11" font-style="italic" font-weight="600">Becomes training signal.</text>
  <rect x="405" y="225" width="215" height="115" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text x="512" y="247" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">3. INSPECT</text>
  <text x="512" y="267" text-anchor="middle" fill="#334155" font-size="11">Human reviews the agent's</text>
  <text x="512" y="281" text-anchor="middle" fill="#334155" font-size="11">reasoning, data, counterfactual,</text>
  <text x="512" y="295" text-anchor="middle" fill="#334155" font-size="11">and calibrated confidence.</text>
  <text x="512" y="317" text-anchor="middle" fill="#b45309" font-size="11" font-style="italic" font-weight="600">The oversight function</text>
  <text x="512" y="331" text-anchor="middle" fill="#b45309" font-size="11" font-style="italic" font-weight="600">McKinsey calls premium.</text>
  <line x1="384" y1="147" x2="401" y2="147" stroke="#6d28d9" stroke-width="2" marker-end="url(#aiio-flow-arrow)"/>
  <line x1="512" y1="207" x2="512" y2="221" stroke="#6d28d9" stroke-width="2" marker-end="url(#aiio-flow-arrow)"/>
  <line x1="401" y1="283" x2="384" y2="283" stroke="#6d28d9" stroke-width="2" marker-end="url(#aiio-flow-arrow)"/>
  <text x="115" y="408" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">SYSTEM</text>
  <rect x="165" y="378" width="455" height="58" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text x="392" y="402" text-anchor="middle" fill="#047857" font-size="13" font-weight="800">5. MEASURE &#183; 6. LEARN &#183; THE SYSTEM IMPROVES</text>
  <text x="392" y="422" text-anchor="middle" fill="#334155" font-size="12">Score every outcome against its counterfactual, then feed it back as training signal.</text>
  <path d="M 624 407 C 668 407, 668 130, 626 130" fill="none" stroke="#10b981" stroke-width="2" marker-end="url(#aiio-loop-arrow)"/>
  <text x="660" y="268" text-anchor="middle" fill="#047857" font-size="11" transform="rotate(90 660 268)">feeds the next cycle</text>
</svg>
<p class="text-center text-sm italic text-gray-500 mt-2">The purple arrows show the forward sequence A → I → I → O across the agent couplet (AI) and the human couplet (IO). The green band is the third couplet, ML - Measure (every outcome scored against its counterfactual) and Learn (every override fed back as training signal that tightens calibration) - and the green arrow shows it closing the loop back to a tighter, more confident Automate. Without that third couplet, the first four verbs are theatre.</p>
</div>

The structure is not arbitrary. Automate and Inform are the agent's couplet (AI); Inspect and Override are the human's couplet (IO). In the quadrant, the action verbs sit on one diagonal and the knowledge verbs sit on the other. The symmetry reflects the mirrored accountability of agent and human in a well-designed agentic system: the agent decides by default and informs when uncertain; the human inspects to understand and overrides only when they know more. Beneath the quadrant sits the third couplet, ML, the system's own role: it Measures every outcome and Learns from it, closing the loop back to a sharper Automate.

Automate is the system's **default posture, not a fixed setting**. AI·IO·ML thresholds are learned, but every decision class also accepts a tenant policy: a tenant new to autonomous operations can require Inspect-and-approval before any action commits, effectively pushing every decision through the Inform pathway until calibrated confidence and operational trust accumulate. As classes earn the right, they graduate to Automate per the [Decision Support → Augmentation → Automation](/autonomy/how-agents-learn) deployment stages. The steady-state shape is the full AI·IO·ML; the policy posture sets the pace at which a tenant gets there.

The agent and human couplets decide and engage; the third couplet is what closes the loop. That is the ML couplet of the [full AI·IO·ML model](/ai-io-ml): *Measure* and *Learn*. Every decision and every override is scored against its counterfactual outcome. Every (decision, outcome, override) triple flows back as training signal that tightens calibration. Without the ML couplet, the first four verbs are a static diagram. With it, the system gets sharper every cycle, and decisions migrate safely from Inform into Automate as their calibrated confidence earns the right.

## Why context belongs in the substrate, not the override

Matt Whetton, CTO at Acquired.com, [described an instructive moment from outside supply chain](https://medium.com/@mattwhetton/code-got-cheap-judgement-did-not-91dad13c9ddc) this week. His team was architecting a payment-authorisation service with AI in the loop, and the AI proposed Redis as the caching and coordination layer. A plausible answer that would have shipped and looked fine in review. The team overrode it back to the existing database, not because Redis was wrong in principle but because *"the AI was reasoning about the problem in front of it. We were reasoning about the problem in front of it plus the company around it."*

That phrase is exactly right, and it also points to a structural answer rather than just a governance one. Leaving the *company around it* context to leak in through human override every time is the human-in-the-loop trap McKinsey is trying to escape: you have built an architecture that depends on a human catching every contextual mismatch.

Autonomy's answer is the [Context Engine](/platform/context-engine). It is a substrate that ingests regulatory windows, customer commitments, contractual constraints, strategic intent, market signals, and supplier risk events, and feeds them into the agent's reasoning as guardrails, targets, and context **before** the agent decides. The "we have a fine database, we don't need Redis" piece of context is exactly the kind of thing the Context Engine carries. The agent's recommendation is no longer reasoning about only the problem in front of it; it is already reasoning about the company around it.

Override is still needed, but for a smaller and more important set of cases: novel situations the Context Engine cannot have anticipated, strategic variation against the convergence trap, and the residual tacit knowledge of the business that has not yet been deposited into the substrate. The structural goal is to push as much of the company-around-it context into the substrate as possible, so the override workload converges on the high-value cases rather than the long tail of *the AI didn't know X*.

## The federated policy problem

McKinsey's article briefly raises what it calls the *systems thinking* required to unlock agentic value at scale: multiple agents, multiple functions, reusable components, cross-functional coordination. It identifies this as the frontier of the problem without going further.

In SDAM terms, what enterprise agentic systems require is [a shared world model and transition function](/platform/world-model), with federated policy layers operating at different cadences and planning horizons. Supply planning, demand shaping, financial planning, product lifecycle, and sales planning are not independent problems. They share state. Their decisions create exogenous information for one another. Optimising each in isolation produces locally rational and globally incoherent outcomes.

This is why the *whole workflow* framing McKinsey advocates is directionally right but architecturally incomplete. The workflow is not the unit of design. The decision architecture is. And that architecture has to be coherent across functions, not just end-to-end within one of them. The [five-tier decision hierarchy](/autonomy/decision-architecture) we publish (Context Engine on top, then Strategic, Tactical, Operational, and Execution below) is the concrete expression of what *federated policy layers over a shared world model* actually looks like. Each tier runs its own policy class at its native cadence; context and guardrails cascade down; outcomes and overrides cascade up.

<div class="my-10 rounded-2xl bg-accent-50 p-6 ring-1 ring-accent-200 shadow-soft-sm">
<p class="text-base leading-relaxed text-ink-900">When cross-functional conflicts arise - between a demand plan that expects volume growth and a supply plan that has reduced buffer stock - the system needs a mechanism to surface that conflict explicitly rather than silently propagate one plan's assumptions into another.</p>
<p class="mt-3 text-base leading-relaxed text-ink-700">We call this the <a href="/blog/decision-flow-problem" class="text-accent-700 hover:text-accent-800 font-medium">Decision Stream</a>: the place where competing policies are rendered visible and resolvable, with the human's override captured as a first-class signal rather than as friction to drive down.</p>
</div>

## What the McKinsey piece is actually describing

Read carefully, the McKinsey article is not primarily about AI. It is about the organisational response to a new decision architecture. The five pillars it proposes (business model, team structures, workflows, leadership, culture) are all downstream consequences of one underlying shift: decisions that were previously made by humans, through processes that were slow, expensive, and fragmented, can now be made by agents, through processes that are fast, cheap, and integrated.

That shift is real and the organisational response it requires is genuinely deep. But the response has to be grounded in a coherent theory of how decisions get made, by whom, under what conditions, with what human oversight, and with what feedback mechanisms. Without that theory, the five pillars are a framework for managing change rather than a blueprint for building capability.

SDAM provides the theory. AI·IO·ML provides the governance model. The agentic organisation McKinsey describes is buildable. But it has to be built on a foundation that the consulting narrative, by design, does not lay.

---

**Further reading.**

*The McKinsey piece this post responds to.*

- McKinsey & Company (April 2026). *AI is everywhere. The agentic organization isn't yet.* Companion article and podcast featuring Alexis Krivkovich, McKinsey People & Organizational Performance: [mckinsey.com](https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/ai-is-everywhere-the-agentic-organization-isnt-yet).

*Adjacent thinking on the judgement layer.*

- Whetton, M. (May 2026). *[Code got cheap. Judgement did not.](https://medium.com/@mattwhetton/code-got-cheap-judgement-did-not-91dad13c9ddc)* Medium. The same inversion playing out in engineering: implementation cost has compressed, the judgement layer above it has not, and the structural goal is to make the judgement layer first-class rather than hope a human catches it on every commit.

*The SDAM canon.*

- Powell, W.B. (2022). *Reinforcement Learning and Stochastic Optimization: A Unified Framework for Sequential Decisions.* Wiley. The book-length treatment of the five-components / four-policy-classes framework. Free PDF available from the author's Princeton site.
- Powell, W.B. (2022). *Sequential Decision Analytics and Modeling: Modeling with Python.* Now Publishers. The teach-by-example monograph with the Python modules that accompany each chapter.
- [Sequential Decision Analytics and Modeling (CASTLE Lab, Princeton)](https://castle.princeton.edu/sdamodeling/): the official tutorial site, with lecture notes, examples, and the universal-framework articulation that this post leans on.
- Powell, W.B. (2023). *A Universal Framework for Sequential Decision Problems.* [ORMS Today](https://pubsonline.informs.org/do/10.1287/orms.2023.01.02/full/). The short-form version of the argument for a general audience.

*Azirella's expression of the framework.*

- [The Decision Flow Problem](/blog/decision-flow-problem): the velocity argument that motivates the whole design, with Stalk's 0.05-to-5 percent rule transposed from product flow to decision flow.
- [The world model](/platform/world-model): the shared state and transition function that every plane reads from and writes to, rather than each module building its own.
- [Decision architecture](/autonomy/decision-architecture): the five-tier federated policy hierarchy, with context cascading down and outcomes cascading up through the Decision Stream.
- [How agents learn](/autonomy/how-agents-learn): pre-deployment training, live-operations calibration, and continuous improvement, with every override routed back as training signal.
- [Operating Knowledge](/autonomy/experiential-knowledge): the four channels through which human judgement deposits into the substrate the agents reason against.
- [AI·IO·ML](/ai-io-ml): the full six-verb operating model in three couplets, AI (Automate, Inform), IO (Inspect, Override), ML (Measure, Learn), that closes the loop the 2x2 above only sketches.
