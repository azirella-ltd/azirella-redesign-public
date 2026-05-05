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

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 1: Van Schalkwyk's 3-Layer Stack → Supply Chain Mapping

     SVG diagram showing the 3-layer stack side by side:

     Left column: "Industrial Operations"          Right column: "Supply Chain Planning"
     (van Schalkwyk's original)                     (Autonomy's equivalent)

     ┌─────────────────────────────────┐    ┌─────────────────────────────────┐
     │  Layer 3: Socio-Technical /     │    │  Experiential Knowledge         │
     │  Organisational Dynamics        │    │  Why planners override.         │
     │  "Even if KPIs improve, will    │    │  Behavioral patterns. Judgment. │
     │  this cause unacceptable        │    │  NEVER CAPTURED by any system.  │
     │  human, safety, or business     │    │                                 │
     │  side-effects?"                 │    │  (Alicke: "The Planner Was      │
     │                                 │    │   the System")                  │
     └─────────────────────────────────┘    └─────────────────────────────────┘
     ┌─────────────────────────────────┐    ┌─────────────────────────────────┐
     │  Layer 2: Operational /         │    │  Planning Logic                 │
     │  KPI Dynamics                   │    │  MRP netting, safety stock      │
     │  "What happens to throughput,   │    │  calculations, ATP allocation.  │
     │  grade, recovery, energy?"      │    │  What APS systems add.          │
     └─────────────────────────────────┘    └─────────────────────────────────┘
     ┌─────────────────────────────────┐    ┌─────────────────────────────────┐
     │  Layer 1: Physical /            │    │  Structural Knowledge           │
     │  World Dynamics                 │    │  BOMs, routings, lead times,    │
     │  "What happens next             │    │  capacity. What every ERP       │
     │  physically?"                   │    │  captures.                      │
     └─────────────────────────────────┘    └─────────────────────────────────┘

     Source attribution: "Adapted from van Schalkwyk & Green,
     '3-Layer Industrial World Model Stack' (March 2026)"
     ═══════════════════════════════════════════════════════════ -->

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

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 2: "The Vanishing Override" — Before/After comparison

     Two-panel SVG:

     LEFT PANEL: "What happens in SAP today"
     ┌──────────────────────────────────────┐
     │  Safety Stock: Material 4711         │
     │  Plant: 1000                         │
     │                                      │
     │  System value:  500  ──→  750        │
     │                    ↑                 │
     │            Planner overrides          │
     │                                      │
     │  ❌ No record of old value           │
     │  ❌ No record of who changed it      │
     │  ❌ No record of why                 │
     │  ❌ No record of what happened next  │
     │  ❌ No record of whether it helped   │
     └──────────────────────────────────────┘

     RIGHT PANEL: "What Autonomy captures"
     ┌──────────────────────────────────────┐
     │  Override #4,217                     │
     │  Agent: Inventory Buffer             │
     │  Decision: Safety Stock 4711/1000    │
     │                                      │
     │  ✅ Agent recommended: 500           │
     │  ✅ Planner chose: 750              │
     │  ✅ Reason: "Supplier shifts to      │
     │     reduced capacity in Q4"          │
     │  ✅ Context: demand spike + season   │
     │  ✅ Outcome: fill rate held at 98%   │
     │  ✅ Classification: GENUINE          │
     │  ✅ Fed into RL training pipeline    │
     └──────────────────────────────────────┘
     ═══════════════════════════════════════════════════════════ -->

Think about that. A planner logs into SAP, overrides the safety stock from 500 to 750 for a specific material at a specific plant. The system stores 750. The old value — 500 — is gone. There is no record of:

- What the system recommended
- What the planner changed it to
- Why they changed it
- What happened as a result
- Whether the change improved outcomes

This happens thousands of times per week across every large manufacturing and distribution operation. Every override represents a planner applying experiential knowledge — making a judgment call based on behavioral patterns they've accumulated over years or decades. And every one of those decisions vanishes into the new number.

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 3: "The Demographic Cliff"

     Simple line chart or area chart showing:

     X-axis: Years (2020 → 2035)
     Y-axis: Experienced Planners (15+ years)

     A declining curve with annotations:
     - "Baby Boomer retirement wave"
     - "26,400 logistics openings/yr — BLS"
     - "17% employment growth needed 2024-2034"

     Key callout box: "The window to capture this
     knowledge is closing. Every year that passes,
     more experiential knowledge leaves permanently."

     Source: Bureau of Labor Statistics, 2024-2034 projections;
     Dataiku Supply Chain AI Trends 2026
     ═══════════════════════════════════════════════════════════ -->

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

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 4: "Override → Knowledge → Agent Training" Pipeline

     Horizontal flow diagram with 4 stages:

     ┌──────────┐    ┌──────────────┐    ┌──────────────┐    ┌───────────────┐
     │ CAPTURE  │───→│   PATTERN    │───→│  CLASSIFY    │───→│  RL TRAINING  │
     │          │    │  DETECTION   │    │              │    │               │
     │ Override │    │ 3+ similar   │    │ GENUINE vs   │    │ State augment │
     │ recorded │    │ overrides →  │    │ COMPENSATING │    │ Reward shape  │
     │ with full│    │ candidate    │    │ (Causal AI)  │    │ Conformal cal │
     │ context  │    │ entity       │    │              │    │ Sim modifiers │
     └──────────┘    └──────────────┘    └──────────────┘    └───────────────┘
         ↑                                                        │
         │              ┌─────────────────────────┐               │
         └──────────────│  Agent gets smarter with │←──────────────┘
                        │  every cycle. Knowledge  │
                        │  persists permanently.   │
                        └─────────────────────────┘
     ═══════════════════════════════════════════════════════════ -->

When an AI agent makes a decision and a planner overrides it, you now have:
- What the agent recommended (the system's best answer)
- What the planner chose instead (the human's judgment)
- The full context — inventory positions, demand signals, supplier status, upstream decisions
- The outcome — what actually happened

Do this systematically across every override, every coaching signal, every directive, and you build what Alicke describes: a structured knowledge layer that captures the behavioral reality of your supply chain. Not as documentation. As training data.

## GENUINE vs. COMPENSATING

Alicke draws a critical distinction that van Schalkwyk's framework also implies. Not all experiential knowledge is equal:

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 5: "GENUINE vs COMPENSATING" — side-by-side cards

     ┌─── GENUINE (emerald) ───────────────┐  ┌─── COMPENSATING (amber) ──────────┐
     │                                      │  │                                    │
     │  Real behavioral patterns that       │  │  Workarounds for system or data    │
     │  remain true regardless of data      │  │  deficiencies. Fix the root        │
     │  quality.                            │  │  cause and the override vanishes.  │
     │                                      │  │                                    │
     │  Example:                            │  │  Example:                          │
     │  "Supplier X's lead time follows     │  │  "Forecast model is bad for this   │
     │  a lognormal distribution with       │  │  category, so I always add 20%."   │
     │  heavy right tail in winter."        │  │                                    │
     │                                      │  │                                    │
     │  → Feeds into RL training            │  │  → Triggers system improvement     │
     │  → Agent learns permanently          │  │  → Auto-superseded when fixed      │
     │                                      │  │                                    │
     │  Van Schalkwyk: Layer 3              │  │  Van Schalkwyk: Layer 2 failure    │
     │  Alicke: Experiential Ontology       │  │  Alicke: Compensating Knowledge   │
     └──────────────────────────────────────┘  └────────────────────────────────────┘
     ═══════════════════════════════════════════════════════════ -->

**GENUINE knowledge** reflects real behavioral patterns that remain true regardless of data quality. "This supplier's lead time follows a lognormal distribution with a heavy right tail in winter." This is van Schalkwyk's Layer 3 — organisational and environmental dynamics that first-principles models cannot capture.

**COMPENSATING knowledge** is a workaround for known system deficiencies. "The forecast model is terrible for this category, so I always add 20%." This looks like experiential knowledge but is actually a symptom of a Layer 2 failure. When you fix the forecast model, the compensating override should disappear.

The distinction matters because genuine knowledge should be learned by agents permanently — it represents the reality of your supply chain. Compensating knowledge should trigger system improvement — fix the root cause, and the workaround becomes unnecessary.

Causal AI can make this distinction automatically by tracking override outcomes over time. Overrides that consistently improve outcomes in the presence of specific contextual conditions are genuine. Overrides that correlate with known data quality issues are compensating.

## Progressive Autonomy

Van Schalkwyk describes a progression from Shadow Mode to Collaborative Autonomous — each phase generating the calibration data the next phase requires. This maps precisely to the agentic inversion that Jordi Visser describes:

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 6: "Progressive Autonomy" — horizontal progression

     Van Schalkwyk:  Shadow → Advisory → Bounded Autonomous → Collaborative Autonomous
     Autonomy:       Copilot → Supervised → Fully Autonomous

     ┌────────────────┐    ┌────────────────┐    ┌────────────────┐
     │    COPILOT      │───→│   SUPERVISED   │───→│   AUTONOMOUS   │
     │                 │    │                │    │                │
     │ AI recommends   │    │ AI decides     │    │ AI decides     │
     │ Human decides   │    │ within         │    │ within         │
     │                 │    │ guardrails     │    │ expanded       │
     │ "Every human    │    │ Human inspects │    │ guardrails     │
     │  decision is    │    │                │    │                │
     │  recorded"      │    │ "Override      │    │ "Humans focus  │
     │                 │    │  patterns      │    │  on governance │
     │ THE TRAINING    │    │  reveal where  │    │  and strategy" │
     │ SIGNAL          │    │  judgment adds │    │                │
     │                 │    │  value"        │    │                │
     └────────────────┘    └────────────────┘    └────────────────┘
           ↑                      ↑                      ↑
     ┌────────────────────────────────────────────────────────────┐
     │  Each phase generates the calibration data the next       │
     │  phase requires. You cannot skip steps.                   │
     └────────────────────────────────────────────────────────────┘
     ═══════════════════════════════════════════════════════════ -->

1. **Copilot Mode**: AI recommends, human decides. Every human decision is recorded. This is the training signal.
2. **Supervised Autonomous**: AI decides within guardrails, human inspects. Guardrails tighten as confidence grows. Override patterns reveal where human judgment adds value.
3. **Fully Autonomous**: AI decides within expanded guardrails. Humans focus on governance, exception inspection, and strategic decisions that require creativity and judgment.

The critical insight is that **overrides during the copilot phase are not friction — they are the most valuable data the system will ever receive.** Each override is a senior planner encoding decades of experiential knowledge into a format that agents can learn from. Van Schalkwyk says it perfectly:

> "Each override teaches the system about constraints it had not captured."

## The Window Is Closing

<!-- ═══════════════════════════════════════════════════════════
     GRAPHIC 7: "The Knowledge Capture Window" — urgency visual

     Horizontal timeline bar:

     2020────────2025────────2030────────2035
     ████████████░░░░░░░░░░░░░░░░░░░░░░░░░
     ← Experienced planners still active →  ← Knowledge gone →

     Overlay annotations:
     - "Peak retirement wave: 2025-2032"
     - "Average planning tenure at risk: 22 years"
     - "Knowledge captured to date: ~0%"

     Bottom callout:
     "Every month without systematic knowledge capture
      is institutional knowledge lost permanently."
     ═══════════════════════════════════════════════════════════ -->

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

