---
title: |
  From Prediction Machine
  to Decision Machine
description: |
  LLMs are still just Prediction Machines.
  Supply Chain Planning needs Decision Machines.
pubDate: 2026-05-25
author: 'Trevor Miles'
tags: ['strategy', 'architecture']
draft: false
---

Ajay Agrawal, Joshua Gans, and Avi Goldfarb published *Prediction Machines* in 2018. The thesis was elegant: AI makes prediction cheap, and complements to prediction — data, judgment, action — become valuable as a result. Their AI Canvas decomposes any task into seven slots: Prediction, Judgment, Action, Outcome (the top row), and Input, Training, Feedback (the bottom row). **In their framing, AI sits only in the Prediction slot.** Humans (and deterministic systems) do everything else.

Autonomy provides full-scope coverage of the canvas. Each slot has a substrate behind it, by design.

| AI Canvas slot | Autonomy substrate |
|---|---|
| **Prediction** | NN forecasting agents wrapped in a conformal layer that emits P10 / P50 / P90 intervals on every prediction. |
| **Judgment** | BSC weights, governance pipeline thresholds, the Automate envelope, plus elicited Operating Knowledge priors. |
| **Action** | A trained decision policy emits an action; AI·IO·ML routes it to Automate, Inform, or Inspect; canonical state is written. |
| **Outcome** | The Decision Trace ledger captures Prompt, Decision, Expected, Likelihood; the BSC reward function scores realised outcomes. |
| **Input** | Canonical state via the AWS SC Data Model; the Context Engine routes external signals to the right tier. |
| **Training** | RL on the digital twin against a BSC reward, plus conformal recalibration and causal posterior updates on cadence. |
| **Feedback** | Operating Knowledge interviews elicit planner priors; the override classifier and causal layer score each override. |

That is what makes a decision machine cheap to operate. The complements Agrawal, Gans, and Goldfarb correctly identified as the bottleneck on cheap prediction become part of the substrate when the goal is cheap decisions.

In 2022 they published *Power and Prediction*, extending the framework to system-level redesign. In November 2024 they returned to HBR with [a piece titled "Generative AI Is Still Just a Prediction Machine."](https://hbr.org/2024/11/generative-ai-is-still-just-a-prediction-machine) The word *still* is doing a lot of work. Their position is that even genAI's writing, drawing, coding, and summarising are reframed prediction tasks. Judgment stays with humans. Action stays with humans (or deterministic systems). Their boundary has not moved.

The boundary is correct, as far as it goes. The economic argument they pioneered is one of the clearest pieces of thinking about AI's impact in the public canon. But the framework was named for what AI could do well in 2018, and the answer was prediction. **The question for 2026 is what gets cheap next, and what its complements become.**

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 340" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="340" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">THE FRAMEWORK LINEAGE, EIGHTEEN YEARS</text>
    <text x="350" y="44" text-anchor="middle" fill="#64748b" font-size="11">Each step names what gets cheap and what its complements become</text>
    <line x1="60" y1="80" x2="640" y2="80" stroke="#cbd5e1" stroke-width="1.5"/>
    <circle cx="115" cy="80" r="6" fill="#94a3b8"/>
    <circle cx="265" cy="80" r="6" fill="#94a3b8"/>
    <circle cx="415" cy="80" r="6" fill="#94a3b8"/>
    <circle cx="585" cy="80" r="7" fill="#7c3aed"/>
    <text x="115" y="64" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">2018</text>
    <text x="265" y="64" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">2022</text>
    <text x="415" y="64" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">2024</text>
    <text x="585" y="64" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">2026</text>
    <rect x="35" y="98" width="160" height="200" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    <text x="115" y="118" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">PREDICTION MACHINES</text>
    <text x="115" y="132" text-anchor="middle" fill="#64748b" font-size="9">Agrawal / Gans / Goldfarb</text>
    <line x1="55" y1="142" x2="175" y2="142" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="115" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">What gets cheap</text>
    <text x="115" y="172" text-anchor="middle" fill="#334155" font-size="11">Prediction</text>
    <text x="115" y="198" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Complements</text>
    <text x="115" y="212" text-anchor="middle" fill="#334155" font-size="10">Data</text>
    <text x="115" y="224" text-anchor="middle" fill="#334155" font-size="10">Judgment</text>
    <text x="115" y="236" text-anchor="middle" fill="#334155" font-size="10">Action</text>
    <text x="115" y="270" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">AI sits in the</text>
    <text x="115" y="282" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">prediction slot</text>
    <rect x="185" y="98" width="160" height="200" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    <text x="265" y="118" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">POWER AND PREDICTION</text>
    <text x="265" y="132" text-anchor="middle" fill="#64748b" font-size="9">Agrawal / Gans / Goldfarb</text>
    <line x1="205" y1="142" x2="325" y2="142" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="265" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">What gets cheap</text>
    <text x="265" y="172" text-anchor="middle" fill="#334155" font-size="11">Prediction at scale</text>
    <text x="265" y="198" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">What this enables</text>
    <text x="265" y="212" text-anchor="middle" fill="#334155" font-size="10">System-level</text>
    <text x="265" y="224" text-anchor="middle" fill="#334155" font-size="10">decision redesign</text>
    <text x="265" y="270" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">Judgment stays</text>
    <text x="265" y="282" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">with humans</text>
    <rect x="335" y="98" width="160" height="200" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    <text x="415" y="118" text-anchor="middle" fill="#334155" font-size="10" font-weight="700">STILL A PREDICTION MACHINE</text>
    <text x="415" y="132" text-anchor="middle" fill="#64748b" font-size="9">HBR, November 2024</text>
    <line x1="355" y1="142" x2="475" y2="142" stroke="#cbd5e1" stroke-width="0.5"/>
    <text x="415" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">What gets cheap</text>
    <text x="415" y="172" text-anchor="middle" fill="#334155" font-size="11">Generation (still prediction)</text>
    <text x="415" y="198" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Position</text>
    <text x="415" y="212" text-anchor="middle" fill="#334155" font-size="10">Boundary</text>
    <text x="415" y="224" text-anchor="middle" fill="#334155" font-size="10">has not moved</text>
    <text x="415" y="270" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">Judgment + action</text>
    <text x="415" y="282" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">still with humans</text>
    <rect x="505" y="98" width="160" height="200" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="585" y="118" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="700">DECISION MACHINES</text>
    <text x="585" y="132" text-anchor="middle" fill="#7c3aed" font-size="9">Autonomy</text>
    <line x1="525" y1="142" x2="645" y2="142" stroke="#c4b5fd" stroke-width="0.5"/>
    <text x="585" y="158" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">What gets cheap</text>
    <text x="585" y="172" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">Decisions</text>
    <text x="585" y="198" text-anchor="middle" fill="#334155" font-size="10" font-weight="600">Complements</text>
    <text x="585" y="212" text-anchor="middle" fill="#334155" font-size="10">Decision Trace</text>
    <text x="585" y="224" text-anchor="middle" fill="#334155" font-size="10">Operating Knowledge</text>
    <text x="585" y="236" text-anchor="middle" fill="#334155" font-size="10">Learned Judgment</text>
    <text x="585" y="270" text-anchor="middle" fill="#7c3aed" font-size="9" font-style="italic">Judgment moves to</text>
    <text x="585" y="282" text-anchor="middle" fill="#7c3aed" font-size="9" font-style="italic">envelope + Inspect</text>
    <text x="350" y="322" text-anchor="middle" fill="#64748b" font-size="10">The complement structure Agrawal identified for prediction holds for decisions too, with the names changed.</text>
  </svg>
</div>

## What gets cheap next

In industrial supply chains, the answer is decisions.

Not predictions over decisions. Not recommendations dressed up as decisions. **Calibrated, traceable, inspectable, certifiable decisions** that the substrate can produce at the cadence the operation demands, with the audit surface the regulator and the insurer require.

That is not a vendor claim. It is what the four pillars of a working industrial AI substrate compose into when you put them next to one another:

- A **trained decision policy** (NN or solver) that maps state to action without an LLM in the path. Engineered, not generated.
- A **conformal layer** that puts a calibrated likelihood on every prediction the policy reads from, so the decision the policy emits carries a calibrated likelihood too.
- A **digital twin** that the policy was trained against, under RL on a Balanced Scorecard reward, before it ever touched canonical state.
- A **causal layer** that scores realised overrides against the substrate's own recommendations, attributes outcome to decision, and feeds the next training pass.

Put those four together and the decision is no longer a high-cost artefact requiring scarce human judgment for every emission. It is something the substrate produces with the same economic property prediction had in 2018: cheap, and reliable enough to redesign the workflow around.

## Cheaper, faster, better, the standard test for tech adoption

The Creative Destruction Lab's Prediction Machines argument rested on the standard test for whether a technology actually displaces the prior way of doing things: it has to be **cheaper**, **faster**, or **better**, and ideally all three. Cheap prediction passed the test for one slot of the workflow. Cheap decisions have to pass it for the whole workflow.

Autonomy hits all three for the full decision, with one important caveat.

- **Cheaper.** A decision produced by the substrate costs a fraction of a decision produced by a senior planner. The marginal cost of running one more cycle is compute, not headcount. Continuous optimisation that previously cost too much engineering time to run more than quarterly becomes a continuous default.
- **Faster.** A decision lands in seconds, not in the planning meeting two days from now. The two operational quantities that matter most, **time to detect** (when an exception surfaces) and **time to correct** (when the substrate has acted on it), both compress from days to seconds.
- **Better, with a caveat.** We do **not** claim that every atomic decision the substrate makes is better than what a senior planner would have made on her best day. We do claim that *on aggregate*, the combination of cheaper and faster on detection and correction makes the overall outcome materially better. The failure mode of most supply chains is not "the wrong decision on a clean signal." It is "the right decision after the signal sat in someone's inbox for three days." A substrate that detects in seconds and corrects in seconds avoids the major problems that compound while humans are scarce, and over hundreds or thousands of decisions a week, the aggregate of detect-and-correct is what moves the BSC.

This is the practical sense in which cheap decisions matter. Atomic-decision quality is contested case-by-case; aggregate outcome is not. Cheaper plus faster on detection and correction is the mechanism that delivers the better.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 640" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="640" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <defs>
      <marker id="pm-arrow-slate" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto">
        <path d="M0,0 L9,3.5 L0,7 Z" fill="#475569"/>
      </marker>
      <marker id="pm-arrow-purple" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
        <path d="M0,0 L10,4 L0,8 Z" fill="#7c3aed"/>
      </marker>
    </defs>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="13" font-weight="700">PREDICTION MACHINE → DECISION MACHINE</text>
    <text x="350" y="46" text-anchor="middle" fill="#64748b" font-size="10">Cheap prediction (2018) → cheap decisions (2026). Same economic shape, one level up.</text>
    <rect x="100" y="65" width="500" height="125" rx="8" fill="none" stroke="#94a3b8" stroke-width="1.25"/>
    <text x="115" y="83" fill="#64748b" font-size="10" font-weight="700">PREDICTION MACHINE · 2018</text>
    <ellipse cx="170" cy="135" rx="48" ry="30" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
    <text x="170" y="133" text-anchor="middle" fill="#475569" font-size="10">data ·</text>
    <text x="170" y="146" text-anchor="middle" fill="#475569" font-size="10">features</text>
    <line x1="218" y1="135" x2="263" y2="135" stroke="#475569" stroke-width="1.5" marker-end="url(#pm-arrow-slate)"/>
    <rect x="265" y="110" width="140" height="50" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.25"/>
    <text x="335" y="130" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">ML model</text>
    <text x="335" y="145" text-anchor="middle" fill="#475569" font-size="10">Predictor</text>
    <line x1="405" y1="135" x2="455" y2="135" stroke="#475569" stroke-width="1.5" marker-end="url(#pm-arrow-slate)"/>
    <text x="525" y="139" text-anchor="middle" fill="#334155" font-size="12" font-weight="600">→ Prediction</text>
    <text x="350" y="178" text-anchor="middle" fill="#64748b" font-size="10" font-style="italic">Agrawal · Gans · Goldfarb · AI fills 1 of 7 AI Canvas slots · Judgment + Action stay with humans</text>
    <line x1="350" y1="200" x2="350" y2="252" stroke="#7c3aed" stroke-width="3" marker-end="url(#pm-arrow-purple)"/>
    <text x="365" y="230" fill="#6d28d9" font-size="11" font-weight="600" font-style="italic">what AI got cheap next →</text>
    <rect x="20" y="265" width="660" height="300" rx="10" fill="none" stroke="#7c3aed" stroke-width="1.75"/>
    <text x="350" y="285" text-anchor="middle" fill="#6d28d9" font-size="13" font-weight="700">AUTONOMY · DECISION MACHINE · 2026</text>
    <text x="660" y="300" text-anchor="end" fill="#7c3aed" font-size="9" font-style="italic">Judgment moves to envelope + Inspect</text>
    <ellipse cx="80" cy="405" rx="50" ry="40" fill="#f1f5f9" stroke="#475569" stroke-width="1"/>
    <text x="80" y="396" text-anchor="middle" fill="#475569" font-size="9">canonical state</text>
    <text x="80" y="409" text-anchor="middle" fill="#475569" font-size="9">signals</text>
    <text x="80" y="422" text-anchor="middle" fill="#475569" font-size="9">overrides</text>
    <rect x="160" y="325" width="140" height="65" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="1.25"/>
    <text x="230" y="343" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">TRAINED POLICY</text>
    <text x="230" y="359" text-anchor="middle" fill="#334155" font-size="10">NN or solver</text>
    <text x="230" y="374" text-anchor="middle" fill="#334155" font-size="10">state → action</text>
    <rect x="310" y="325" width="140" height="65" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.25"/>
    <text x="380" y="343" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">CONFORMAL LAYER</text>
    <text x="380" y="359" text-anchor="middle" fill="#334155" font-size="10">P10 / P50 / P90</text>
    <text x="380" y="374" text-anchor="middle" fill="#334155" font-size="10">calibrated likelihood</text>
    <rect x="160" y="400" width="140" height="65" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.25"/>
    <text x="230" y="418" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700">DIGITAL TWIN</text>
    <text x="230" y="434" text-anchor="middle" fill="#334155" font-size="10">RL on BSC reward</text>
    <text x="230" y="449" text-anchor="middle" fill="#334155" font-size="10">on YOUR network</text>
    <rect x="310" y="400" width="140" height="65" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.25"/>
    <text x="380" y="418" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="700">CAUSAL LAYER</text>
    <text x="380" y="434" text-anchor="middle" fill="#334155" font-size="10">override-effect</text>
    <text x="380" y="449" text-anchor="middle" fill="#334155" font-size="10">outcome attribution</text>
    <line x1="130" y1="395" x2="158" y2="355" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="130" y1="415" x2="158" y2="432" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
    <line x1="455" y1="343" x2="555" y2="343" stroke="#7c3aed" stroke-width="2" marker-end="url(#pm-arrow-purple)"/>
    <text x="560" y="338" fill="#6d28d9" font-size="11" font-weight="700">CHEAPER</text>
    <text x="560" y="350" fill="#64748b" font-size="9">compute, not headcount</text>
    <line x1="455" y1="395" x2="555" y2="395" stroke="#7c3aed" stroke-width="2" marker-end="url(#pm-arrow-purple)"/>
    <text x="560" y="390" fill="#6d28d9" font-size="11" font-weight="700">FASTER</text>
    <text x="560" y="402" fill="#64748b" font-size="9">detect + correct in seconds</text>
    <line x1="455" y1="447" x2="555" y2="447" stroke="#7c3aed" stroke-width="2" marker-end="url(#pm-arrow-purple)"/>
    <text x="560" y="442" fill="#6d28d9" font-size="11" font-weight="700">BETTER</text>
    <text x="560" y="454" fill="#64748b" font-size="9">in aggregate</text>
    <rect x="40" y="485" width="620" height="70" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.25" stroke-dasharray="6,3"/>
    <text x="350" y="505" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">Decision Trace · Operating Knowledge · Learned Judgment</text>
    <text x="350" y="522" text-anchor="middle" fill="#64748b" font-size="9" font-style="italic">the three compounding complements · none can be transplanted · all three compound only through operation</text>
    <text x="350" y="540" text-anchor="middle" fill="#475569" font-size="9">audit row per emission · elicited planner priors · compiled operating policy</text>
    <text x="350" y="600" text-anchor="middle" fill="#334155" font-size="14" font-weight="600" font-style="italic">The model is the commodity. The substrate is the differentiator.</text>
    <line x1="180" y1="615" x2="520" y2="615" stroke="#94a3b8" stroke-width="1"/>
  </svg>
</div>

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 420" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="420" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">FOUR PILLARS COMPOSE INTO A DECISION MACHINE</text>
    <text x="350" y="44" text-anchor="middle" fill="#64748b" font-size="11">The four pillars + their composition is what makes a decision cheap, calibrated, and auditable</text>
    <rect x="30" y="68" width="150" height="92" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="1"/>
    <text x="105" y="86" text-anchor="middle" fill="#15803d" font-size="10" font-weight="700">TRAINED DECISION POLICY</text>
    <text x="105" y="104" text-anchor="middle" fill="#334155" font-size="10">NN / solver</text>
    <text x="105" y="118" text-anchor="middle" fill="#334155" font-size="10">state &rarr; action</text>
    <text x="105" y="140" text-anchor="middle" fill="#15803d" font-size="9" font-style="italic">Engineered,</text>
    <text x="105" y="152" text-anchor="middle" fill="#15803d" font-size="9" font-style="italic">not generated</text>
    <rect x="195" y="68" width="150" height="92" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1"/>
    <text x="270" y="86" text-anchor="middle" fill="#1d4ed8" font-size="10" font-weight="700">CONFORMAL LAYER</text>
    <text x="270" y="104" text-anchor="middle" fill="#334155" font-size="10">P10 / P50 / P90 bands</text>
    <text x="270" y="118" text-anchor="middle" fill="#334155" font-size="10">calibrated likelihood</text>
    <text x="270" y="140" text-anchor="middle" fill="#1d4ed8" font-size="9" font-style="italic">Per-decision</text>
    <text x="270" y="152" text-anchor="middle" fill="#1d4ed8" font-size="9" font-style="italic">confidence</text>
    <rect x="360" y="68" width="150" height="92" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
    <text x="435" y="86" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700">DIGITAL TWIN</text>
    <text x="435" y="104" text-anchor="middle" fill="#334155" font-size="10">RL training environment</text>
    <text x="435" y="118" text-anchor="middle" fill="#334155" font-size="10">BSC reward</text>
    <text x="435" y="140" text-anchor="middle" fill="#b45309" font-size="9" font-style="italic">Trained on your DAG,</text>
    <text x="435" y="152" text-anchor="middle" fill="#b45309" font-size="9" font-style="italic">your seasons</text>
    <rect x="525" y="68" width="150" height="92" rx="8" fill="#ede9fe" stroke="#6d28d9" stroke-width="1"/>
    <text x="600" y="86" text-anchor="middle" fill="#6d28d9" font-size="10" font-weight="700">CAUSAL LAYER</text>
    <text x="600" y="104" text-anchor="middle" fill="#334155" font-size="10">override effectiveness</text>
    <text x="600" y="118" text-anchor="middle" fill="#334155" font-size="10">counterfactual scoring</text>
    <text x="600" y="140" text-anchor="middle" fill="#6d28d9" font-size="9" font-style="italic">Outcome attribution</text>
    <text x="600" y="152" text-anchor="middle" fill="#6d28d9" font-size="9" font-style="italic">feeds next training</text>
    <line x1="105" y1="160" x2="280" y2="200" stroke="#94a3b8" stroke-width="1.25"/>
    <line x1="270" y1="160" x2="320" y2="200" stroke="#94a3b8" stroke-width="1.25"/>
    <line x1="435" y1="160" x2="380" y2="200" stroke="#94a3b8" stroke-width="1.25"/>
    <line x1="600" y1="160" x2="420" y2="200" stroke="#94a3b8" stroke-width="1.25"/>
    <rect x="250" y="200" width="200" height="56" rx="10" fill="#7c3aed" stroke="#5b21b6" stroke-width="1.5"/>
    <text x="350" y="222" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">DECISION MACHINE</text>
    <text x="350" y="240" text-anchor="middle" fill="#e9d5ff" font-size="10">cheap, calibrated, traceable, auditable</text>
    <line x1="350" y1="256" x2="350" y2="280" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#arrow-dm)"/>
    <defs>
      <marker id="arrow-dm" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
        <path d="M0,0 L10,4 L0,8 Z" fill="#7c3aed"/>
      </marker>
    </defs>
    <text x="350" y="298" text-anchor="middle" fill="#334155" font-size="11" font-weight="700">Complements that compound through operation</text>
    <rect x="50" y="312" width="180" height="62" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1"/>
    <text x="140" y="332" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">DECISION TRACE</text>
    <text x="140" y="348" text-anchor="middle" fill="#334155" font-size="10">per-decision audit row</text>
    <text x="140" y="362" text-anchor="middle" fill="#334155" font-size="10">hash-chained ledger</text>
    <rect x="260" y="312" width="180" height="62" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1"/>
    <text x="350" y="332" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">OPERATING KNOWLEDGE</text>
    <text x="350" y="348" text-anchor="middle" fill="#334155" font-size="10">elicited tacit assertions</text>
    <text x="350" y="362" text-anchor="middle" fill="#334155" font-size="10">curated, attributed</text>
    <rect x="470" y="312" width="180" height="62" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1"/>
    <text x="560" y="332" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">LEARNED JUDGMENT</text>
    <text x="560" y="348" text-anchor="middle" fill="#334155" font-size="10">compiled operating policy</text>
    <text x="560" y="362" text-anchor="middle" fill="#334155" font-size="10">trained on your business</text>
    <text x="350" y="398" text-anchor="middle" fill="#64748b" font-size="10" font-style="italic">None can be transplanted. All three compound only through operation.</text>
  </svg>
</div>

## What the complements become

Agrawal, Gans, and Goldfarb's economic argument said cheap prediction makes its complements valuable. The same shape applies one level up.

When decisions get cheap, the complements to decisions become valuable:

- The **Decision Trace**, the per-decision audit row, hash-chained into a verifiable ledger. The aviation, pharma, and nuclear industries already use *trace* as the noun for an immutable per-event record. The supply chain industry will too.
- **Operating Knowledge**, the tacit assertions experienced planners carry, captured before they retire, structured with provenance, curated under the two-person rule, surfaced to the substrate as active priors. The knowledge that took a senior planner thirty years to internalise no longer walks out the door at retirement.
- **Learned Judgment**, the substrate's compiled operating policy. Trained model weights that have seen every season your business goes through. Calibrated conformal intervals that know your lead-time and demand distributions. Causal estimands that have scored every override your planners have made.

None of these can be transplanted. All three compound only through operation. *You cannot buy three years of decision traces. You cannot buy thirty years of operating knowledge. You cannot buy a learned policy trained on every season your network has run through.* Each one is the trained-on-your-business specificity that a competitor on the same platform does not get for free.

## The certification flywheel

There is one more thing that becomes valuable when decisions get cheap, and it is the property that turns Autonomy from a software vendor into something else.

Hash-chained decision traces produce actuarial-quality data. Actuarial-quality data lets a parametric insurer underwrite autonomous decisions. Insurable autonomous decisions get certified by independent bodies. Certified deployments produce more decision traces. The flywheel turns.

<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 460" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
    <rect width="700" height="460" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="12" font-weight="700">THE CERTIFICATION FLYWHEEL</text>
    <text x="350" y="44" text-anchor="middle" fill="#64748b" font-size="11">Each turn produces more of the inputs the next turn requires</text>
    <defs>
      <marker id="arrow-fw" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
        <path d="M0,0 L10,4 L0,8 Z" fill="#7c3aed"/>
      </marker>
    </defs>
    <rect x="270" y="76" width="160" height="76" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="350" y="96" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">DECISION TRACES</text>
    <text x="350" y="113" text-anchor="middle" fill="#334155" font-size="10">hash-chained ledger</text>
    <text x="350" y="127" text-anchor="middle" fill="#334155" font-size="10">per-decision audit row</text>
    <text x="350" y="141" text-anchor="middle" fill="#334155" font-size="10">verifiable end-to-end</text>
    <rect x="500" y="220" width="160" height="76" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="580" y="240" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">ACTUARIAL DATA</text>
    <text x="580" y="257" text-anchor="middle" fill="#334155" font-size="10">cross-tenant frequencies</text>
    <text x="580" y="271" text-anchor="middle" fill="#334155" font-size="10">outcome distributions</text>
    <text x="580" y="285" text-anchor="middle" fill="#334155" font-size="10">claim-grade evidence</text>
    <rect x="270" y="356" width="160" height="76" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="350" y="376" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">PARAMETRIC INSURANCE</text>
    <text x="350" y="393" text-anchor="middle" fill="#334155" font-size="10">underwriters price the risk</text>
    <text x="350" y="407" text-anchor="middle" fill="#334155" font-size="10">tenant pays a premium</text>
    <text x="350" y="421" text-anchor="middle" fill="#334155" font-size="10">decisions become bonded</text>
    <rect x="40" y="220" width="160" height="76" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="120" y="240" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">CERTIFIED DEPLOYMENTS</text>
    <text x="120" y="257" text-anchor="middle" fill="#334155" font-size="10">independent certification</text>
    <text x="120" y="271" text-anchor="middle" fill="#334155" font-size="10">regulator-admissible</text>
    <text x="120" y="285" text-anchor="middle" fill="#334155" font-size="10">audited governance</text>
    <path d="M 430 110 Q 540 130 555 218" fill="none" stroke="#7c3aed" stroke-width="1.75" marker-end="url(#arrow-fw)"/>
    <text x="525" y="170" text-anchor="middle" fill="#6d28d9" font-size="10" font-style="italic">aggregated into</text>
    <path d="M 555 298 Q 520 360 432 380" fill="none" stroke="#7c3aed" stroke-width="1.75" marker-end="url(#arrow-fw)"/>
    <text x="510" y="350" text-anchor="middle" fill="#6d28d9" font-size="10" font-style="italic">priced as</text>
    <path d="M 270 380 Q 180 360 145 298" fill="none" stroke="#7c3aed" stroke-width="1.75" marker-end="url(#arrow-fw)"/>
    <text x="190" y="350" text-anchor="middle" fill="#6d28d9" font-size="10" font-style="italic">unlocks</text>
    <path d="M 145 218 Q 160 130 268 110" fill="none" stroke="#7c3aed" stroke-width="1.75" marker-end="url(#arrow-fw)"/>
    <text x="175" y="170" text-anchor="middle" fill="#6d28d9" font-size="10" font-style="italic">produce more</text>
    <circle cx="350" cy="254" r="48" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="350" y="248" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">COMPOUNDING</text>
    <text x="350" y="264" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">MOAT</text>
    <text x="350" y="282" text-anchor="middle" fill="#7c3aed" font-size="9" font-style="italic">cannot be bought</text>
    <text x="350" y="452" text-anchor="middle" fill="#64748b" font-size="10">The runtime infrastructure that produces the traces is the differentiator. The model is the commodity.</text>
  </svg>
</div>

This is the property the [XMPro CEO Pieter van Schalkwyk](https://www.linkedin.com/pulse/industrial-ai-moonshot-nobody-talking-pieter-van-schalkwyk-nc9rc/) calls the industrial AI moonshot. He is right that it matters. He is also right that the runtime infrastructure that produces those traces is what differentiates. The substrate is the differentiator. The model is the commodity.

## Where this leaves the framework

Agrawal, Gans, and Goldfarb's framework is not wrong. It is the cleanest description of where AI's economic contribution sat between 2018 and 2024. Their refusal to extend the framework themselves into 2026, holding the prediction line even as genAI's writing and reasoning capabilities have surged, is intellectually honest. They are economists, not industrial AI architects.

The extension is the supply chain industry's to make:

- **2018** (Agrawal / Gans / Goldfarb): AI makes prediction cheap. Complements to prediction become valuable.
- **2022** (Agrawal / Gans / Goldfarb): Cheap prediction enables system-level decision redesign. Judgment stays with humans.
- **2024** (Agrawal / Gans / Goldfarb): Even generative AI is still just prediction. Judgment still stays with humans.
- **2026**: Cheap decisions, in industrial supply chains. Complements to decisions, the trace, the operating knowledge, the learned judgment, become valuable. Judgment moves from making each decision to specifying the envelope and inspecting the trace.

The framework deserves the respect of being extended, not contradicted. Cheap decisions are the next economic step in the same lineage Agrawal, Gans, and Goldfarb drew. The complement structure they identified for prediction holds for decisions too, with the names changed.

Industrial supply chains are where the next step has to happen first, because they are where the cost of getting a decision wrong is highest and where the architectural infrastructure to produce calibrated decisions at scale is closest to in place.

The model is replaceable on a six-month cycle. The substrate is licensable to every operator who wants it. The moat is the three-bucket compound of your operation's decisions, your planners' heuristics, and the substrate's compiled judgment.

Generative AI is still just a prediction machine. Industrial supply chains need decision machines. We are building one.

*For the architectural depth behind this post, see the [How Agents Learn whitepaper](/papers/how-agents-learn).*
