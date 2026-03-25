# The Warm Start → Experiential Knowledge Pipeline

**INTERNAL — NOT FOR PUBLICATION**

*How Autonomy gets agents productive in weeks, not years — and why this is the competitive moat.*

**Trevor Miles** | Azirella Ltd | March 2026

---

## The Core Problem: Supply Chains Are Slow Systems

Reinforcement learning needs decision-outcome pairs. Lots of them. In domains like gaming or robotics, you can generate millions of training episodes per hour. Supply chains don't work that way:

- A purchase order cycle takes 4–12 weeks
- A demand signal takes weeks to propagate through the network
- Seasonal patterns require a full year to observe
- Capacity constraints reveal themselves only under load
- Supplier behavioral patterns emerge over quarters, not days

**You cannot train supply chain agents from scratch on live data.** By the time you've accumulated enough real-world experience, the business has lost patience, the competitive window has closed, and the planners you were trying to augment have retired.

This is the fundamental reason most "AI for supply chain" initiatives stall. They need data that doesn't exist yet, from a system that isn't running yet, about decisions that haven't been made yet.

---

## The Digital Twin: Compressing Years into Days

Autonomy's digital twin solves this by replicating the customer's actual planning environment:

### What the Digital Twin Captures

| Layer | What It Replicates | Source |
|-------|-------------------|--------|
| **ERP Structure** | BOMs, routings, work centers, storage locations, material masters | Extracted from SAP/D365/Odoo via integration layer |
| **Planning Parameters** | Safety stocks, reorder points, lot sizes, lead times, planning horizons, MRP controllers | Extracted from ERP — the actual values, not defaults |
| **Planning Algorithms** | MRP netting logic, safety stock calculations, ATP allocation, capacity leveling | Reimplemented to match ERP behavior |
| **Historical Transactions** | Purchase orders, production orders, sales orders, inventory movements, shipments | 12–24 months of transactional history |
| **Demand History** | Actual demand, forecast history, forecast accuracy, seasonal patterns | From ERP or external forecasting system |

### What the Digital Twin Does NOT Capture

This is the critical gap — and it's intentional:

- **Why** the planner set the safety stock to 750 instead of the system-calculated 500
- **Why** the planner always expedites POs from Supplier X in Q4
- **Why** the forecast override for Product Category Y is always +20% post-promotion
- **Why** the planner rebalances inventory from DC East to DC North every September

The digital twin replicates the **structure and logic** (van Schalkwyk's Layers 1 and 2). It cannot replicate the **experiential knowledge** (Layer 3). That's not a flaw — it's the design.

---

## The Three-Stage Learning Pipeline

### Stage 1: Warm Start via Digital Twin Simulation

**Duration: 1–2 weeks**
**Data source: Digital twin + historical transactions**

The digital twin runs thousands of simulated planning cycles against historical data. For each cycle:

1. The deterministic heuristics (MRP, safety stock calc, lot sizing) produce a baseline decision
2. The simulation engine generates the downstream consequences (fill rate, inventory cost, stockout risk, capacity utilization)
3. Each decision-outcome pair becomes a training episode

This is equivalent to a new planner arriving on day one and having access to the last 2 years of planning history — except the agent processes all of it in days, not months.

**What the agent learns at this stage:**
- The basic physics of the supply chain (lead times, BOM dependencies, capacity constraints)
- The planning logic (how MRP works, how safety stock calculations interact with demand variability)
- The baseline performance envelope (what "normal" looks like for this supply chain)

**What the agent does NOT learn at this stage:**
- Why experienced planners override certain decisions
- Behavioral patterns that aren't encoded in parameters
- Organisational dynamics (shift patterns, dock constraints, customer politics)
- The experiential ontology

**Analogy:** The agent is now a competent graduate engineer who knows the textbook but hasn't worked at this specific plant.

### Stage 2: Copilot Mode — Experiential Knowledge Capture

**Duration: 4–12 weeks (ongoing)**
**Data source: Real planner overrides in production**

The agent makes recommendations. Planners decide whether to accept or override. Every override is captured with full context:

- What the agent recommended
- What the planner chose instead
- The planner's reasoning (natural language)
- Full supply chain state at decision time
- The outcome (measured 1–4 weeks later)

**This is where Layer 3 is built.**

The Experiential Knowledge pipeline processes overrides:

1. **Capture**: Every override recorded with context
2. **Pattern Detection**: 3+ similar overrides → candidate knowledge entity
3. **Classification**: GENUINE (real behavioral pattern) vs COMPENSATING (system workaround)
4. **RL Integration**: Validated knowledge feeds into agent training via:
   - **State augmentation**: Agent can now "see" conditions it couldn't before
   - **Reward shaping**: Agent is incentivized toward outcomes the planner values
   - **Conformal prediction calibration**: Likelihood scores adjust for known patterns
   - **Simulation modifiers**: Digital twin updated to reflect behavioral reality

**Analogy:** The agent is now learning from the veteran operator who knows that *this* mill responds differently when the ore hardens on a Tuesday night shift.

### Stage 3: Supervised → Autonomous

**Duration: Ongoing**
**Data source: Outcome measurement + continued overrides**

As override rates decline and agent accuracy improves, guardrails expand. The progression is governed by:

- **Conformal prediction**: Calibrated likelihood scores with mathematical guarantees
- **Override effectiveness tracking**: Which overrides actually improve outcomes?
- **Balanced scorecard**: Multi-dimensional performance measurement

The agent doesn't just learn *what* to decide — it learns *whose judgment to trust on which decisions*. Override quality tracking means high-quality overrides get higher training weight, and overrides that consistently hurt outcomes are surfaced for coaching.

---

## Why This Is the Moat

### Speed to Value

| Approach | Time to Productive | Limitation |
|----------|-------------------|------------|
| Train on live data only | 12–24 months | Not enough decision-outcome pairs in slow supply chains |
| Pre-trained generic model | Never productive | Every supply chain is different; generic models don't transfer |
| Interview-based knowledge capture | 3–6 months, then stale | Doesn't scale, doesn't connect to systems, goes stale immediately |
| **Warm start + copilot EK capture** | **2–4 weeks to copilot, 8–12 weeks to supervised** | **Requires ERP integration (which we have)** |

### The Compounding Advantage

The warm start gets you in the door. But the real moat is the **compounding EK layer**:

1. **Week 1–2**: Digital twin simulation → agents understand the structural baseline
2. **Week 3–8**: Copilot mode → agents learn from the best planners
3. **Week 9–16**: Supervised mode → agents handle routine decisions, humans handle exceptions
4. **Month 4+**: Each override continues to build the EK layer. The system gets measurably better every week.

**The longer Autonomy runs, the harder it is to replace.** Not because of switching costs or lock-in — but because the EK layer represents the accumulated judgment of your best planners, encoded as structured knowledge that agents use every cycle. No competitor can replicate it because it's built from *your* overrides, *your* planners, *your* supply chain.

### The Demographic Cliff Accelerator

The warm start pipeline turns the retirement crisis from a threat into an opportunity:

- **Before Autonomy**: Planner retires → knowledge lost → new planner takes 2–5 years to become effective
- **With Autonomy**: Planner's overrides during copilot mode → captured as EK → persists in agent training forever → new planner inherits the EK layer from day one

You're not just replacing the planner with AI. You're capturing what they know, making agents smarter, and giving the *next* planner a head start their predecessor never had.

---

## The Van Schalkwyk / Alicke Connection

Pieter van Schalkwyk's 3-layer world model stack maps precisely to Autonomy's pipeline:

| Van Schalkwyk Layer | Autonomy Component | When It's Built |
|--------------------|--------------------|----------------|
| **Layer 1: Physical Dynamics** | ERP integration + data model | During integration (Week 0) |
| **Layer 2: Operational/KPI Dynamics** | Digital twin + planning algorithms | During warm start (Weeks 1–2) |
| **Layer 3: Socio-Technical/Organisational** | Experiential Knowledge layer | During copilot mode (Weeks 3+, ongoing) |

Van Schalkwyk says: *"Industrial autonomy requires understanding at three levels, not one."*

Alicke says: *"The planner was the missing ontological layer."*

Autonomy's warm start pipeline is the first system that builds all three layers — the first two automatically from ERP data, the third organically from planner behavior.

---

## The DeepMind Analogy: Why This Approach Works

DeepMind's progression from AlphaGo to MuZero provides the clearest precedent for Autonomy's learning pipeline — and explains why the warm start is essential for slow systems like supply chains.

### Three Generations of Game-Playing AI

**AlphaGo (2016)** learned Go by first studying millions of *human* games, then improving through self-play. It needed human expertise as a bootstrap — the system couldn't learn from scratch because the search space was too vast. The human games gave it a starting position from which self-play could refine.

**AlphaZero (2017)** eliminated the human games entirely. Given *only the rules* of chess, Go, and shogi, it learned through pure self-play. It mastered chess in 4 hours and beat the world's strongest engine (Stockfish) 28–0 with 72 draws. But it still required the rules to be explicitly provided — and it could play millions of games per hour because the environment was perfectly simulated.

**MuZero (2019)** went further: it wasn't even given the rules. It learned to master chess, Go, shogi, and 57 Atari games by building its own internal model of how the environment works — observing what happens when actions are taken, and learning to predict rewards, next states, and optimal policies simultaneously. No rules. No human examples. Just observation and interaction.

### The Supply Chain Mapping

| DeepMind Generation | Learning Approach | Autonomy Equivalent | What It Learns From |
|---|---|---|---|
| **AlphaGo** | Study human games → improve via self-play | **Warm start (digital twin)** | Historical ERP decisions — the "games" planners have already played over 12–24 months |
| **AlphaZero** | Self-play from rules only | **Copilot mode** | Agent decisions + planner overrides. Improve on the baseline through structured interaction |
| **MuZero** | Learn rules + strategy from observation alone | **Long-term vision** | Agents discover planning dynamics the ERP never explicitly modeled |

### Why Supply Chains Can't Self-Play

The critical difference: AlphaZero played **44 million games of chess in 4 hours**. A supply chain planning cycle takes weeks. A purchase order round-trip takes months. Seasonal patterns need a full year to observe. You cannot self-play a supply chain 44 million times.

This is why the digital twin exists. It compresses time:

- **AlphaGo needed human games** because Go's search space was too vast to explore from scratch → **Autonomy needs historical ERP data** because supply chain dynamics are too slow to learn from scratch
- **AlphaGo's human games bootstrapped the agent** to "competent" before self-play refined it → **The digital twin bootstraps Autonomy's agents** to "competent" before copilot mode refines them
- **AlphaZero improved through self-play against itself** → **Autonomy improves through copilot interaction with real planners** — each override is a training signal that self-play cannot generate

### The MuZero Insight: Learning What You Weren't Told

MuZero's breakthrough was building an internal model of the environment *without being told the rules*. It discovered game dynamics through observation.

This maps to the most powerful aspect of the EK layer: **agents discovering planning dynamics that no one explicitly modeled**. When the pattern detection pipeline identifies that a specific planner consistently overrides safety stocks for a specific supplier cluster every Q4, it has discovered a "rule" of the supply chain that:

- Isn't in any BOM or routing
- Isn't in any planning parameter
- Isn't documented anywhere
- Was never explicitly told to the system

The agent learned it the same way MuZero learned game rules — by observing what happens when actions are taken, and building an internal model of causality.

### The Compounding Effect

DeepMind showed that AlphaZero's chess knowledge *emerged* during training — concepts like king safety, pawn structure, and piece activity appeared in the network's internal representations without being taught. Similarly, Autonomy's agents develop emergent understanding of supply chain dynamics:

- Demand-supply coupling patterns that cross organizational boundaries
- Supplier reliability models that combine lead time variability with seasonal capacity
- Cross-site inventory balancing strategies that account for logistics constraints no one documented

The longer the system runs, the richer this emergent understanding becomes. Like AlphaZero discovering chess concepts no human taught it, Autonomy's agents discover supply chain dynamics no planner explicitly articulated.

### Key Talking Point

> *"AlphaGo needed human chess games to bootstrap because the search space was too vast. We need historical ERP decisions to bootstrap because supply chains are too slow. AlphaGo then improved through self-play. We improve through planner overrides — which capture the experiential knowledge that self-play can never generate. The digital twin is our self-play engine. The planner is our AlphaGo dataset. The EK layer is what emerges when you combine both."*

**References:**
- Silver, D. et al., *"Mastering the game of Go without human knowledge"*, Nature 550 (2017)
- Silver, D. et al., *"A general reinforcement learning algorithm that masters chess, shogi, and Go through self-play"*, Science 362 (2018)
- Schrittwieser, J. et al., *"Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model"*, Nature 588 (2020)
- McGrath, T. et al., *"Acquisition of chess knowledge in AlphaZero"*, PNAS 119 (2022)

---

## What NOT to Share Publicly

The following details are competitively sensitive:

1. **The digital twin replicates ERP planning algorithms** — competitors may claim AI replaces ERP logic, but our approach of *learning from* the existing logic and then improving on it is fundamentally different and harder to copy
2. **Warm start timeline** (2–4 weeks to copilot) — this is dramatically faster than competitors and sets expectations
3. **The three-stage pipeline mechanics** — the specific progression from simulation → copilot → supervised → autonomous
4. **RL integration channels** (state augmentation, reward shaping, conformal calibration, simulation modifiers) — these are implementation details
5. **The fact that we start from deterministic baselines** — some might see this as "not truly AI"; in reality it's the only approach that works for slow systems

**Safe to share publicly:**
- The EK concept (Alicke framing)
- The 3-layer mapping (van Schalkwyk)
- The "no system has ever recorded the change" argument
- GENUINE vs COMPENSATING distinction
- Progressive autonomy concept
- The demographic cliff urgency

---

## Key Talking Points for Investor / Partner Conversations

1. **"Supply chains are too slow for traditional RL."** This is why most AI-for-SC initiatives fail. We solved it with the digital twin warm start.

2. **"The digital twin replicates what the ERP does. The copilot captures what the planner does."** Two different knowledge layers, built at two different stages.

3. **"We get to productive in weeks, not months."** Warm start compresses years of experience into days. Copilot mode captures the experiential layer that simulation can't generate.

4. **"The EK layer is the moat."** It's built from your overrides, your planners, your supply chain. No competitor can replicate it. And it compounds over time.

5. **"We turn the retirement crisis into a knowledge asset."** Every override from a senior planner, captured before they leave, persists permanently in agent training.

6. **"We don't replace the ERP. We sit on top of it."** Bidirectional integration with SAP S/4HANA, SAP ECC, D365, and Odoo — via flat file exchange. Read master + transactional data, write back planned orders.

---

*This document is internal to Azirella Ltd. Do not distribute externally without approval.*
