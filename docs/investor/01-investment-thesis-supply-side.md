# The Supply-Side Decision Stack

## Azirella's Investment Thesis for Autonomous Supply Planning

*A working document for current and prospective investors. Companion to "Architecture Is the New Scale — Azirella's Operating Thesis." Sections 1–5 of 8. Draft, 2026-05-12. Investor-confidential.*

---

## Executive summary

"Architecture Is the New Scale" sets out the macro thesis: scale is no longer the cheapest path to capability, and the next decade of enterprise AI will be won at the architecture frontier. This companion document narrows that thesis to its sharpest commercial wedge — the supply side of supply chain planning — and sets out how Azirella's Four Pillars (AI Agents, Causal AI, Conformal Prediction, Digital Twin) compose into a decision-centric architecture that no incumbent planning vendor and no AI-native challenger has assembled.

The structural argument is simple. Demand-side AI has been the focus of every planning vendor for a decade. Supply-side AI is still handled by deterministic optimisers fed with stale master data. Forecast errors on demand are absorbed by safety stock; supply errors compound across echelons and break customer commitments. The first system to apply a coherent AI-native architecture to the supply side wins a structurally underserved problem with a larger blast radius than demand.

The technical argument is that four research threads matured between 2024 and 2026 in a way that makes the Four Pillars buildable as a single, coherent system rather than four separate tools bolted together. The composition is the contribution. The seven specific innovations in Section 3 describe how it composes.

The commercial argument follows: a category-defining position in supply-side AI for mid-market manufacturers, distributors, and retailers — not because the technology is incrementally better, but because no one is building the right shape.

---

## 1. The supply-side thesis

### 1.1 The asymmetric attention problem

The supply chain planning category has been demand-shaped for thirty years. The category-defining products — i2 Demand Planner, Manugistics, SAP APO, Kinaxis RapidResponse, o9, Anaplan — all positioned around demand forecasting as the lead capability. Every analyst report ranks vendors on forecast accuracy. Every RFP starts with statistical-vs-ML horse races on demand data. Every CFO conversation begins with "show me the MAPE improvement."

This is an artefact of measurement, not value. Demand-side errors are absorbed by safety stock; the cost is carrying capital and obsolescence, both quantifiable and bounded. Supply-side errors are not absorbed — they compound across echelons, break customer commitments, and propagate through bills of material with multiplicative effect. A 5% demand forecast error on a finished good is irritating. A 5% lead-time error on a sub-tier component shuts a line down.

Every manufacturer we have spoken to articulates this asymmetry the same way: their largest planning failures of the last three years were supply-side. Their largest software investments of the last ten years were demand-side. The market has been mispriced.

### 1.2 Why the supply side breaks demand-side architectures

Three properties of supply-side problems break the assumptions that demand-side planning architectures were built around:

**Sparse observation.** Most transactions in a multi-tier supply network are not observed by the buyer. A tier-1 supplier ships to a buyer; the buyer sees the inbound transaction. The tier-2 supplier's shipment to the tier-1 supplier is invisible. By tier-3, the buyer has only inference. Demand-side data is dense (every sale is recorded by the seller); supply-side data is sparse by construction. Models built for dense observation underperform on sparse data — the BUILDSYS '25 empirical study (ETH/USC, Nov 2025) makes this precise.

**Hard physical constraints.** Demand is elastic — promotion, pricing, and substitution adjust it. Supply is governed by physical laws: you cannot ship what you cannot make, you cannot make what you do not have inputs for, you cannot consume inputs you do not have inventory of. A planning model that does not respect these constraints will produce physically impossible plans. Most ML forecasters do not respect them, because their loss functions do not penalise infeasibility. The digital twin, with its enforced structural invariants, does.

**Heterogeneous time scales.** Strategic supply decisions (sourcing footprint, capacity build, supplier qualification) span years. Tactical supply decisions (allocation, contract volumes, safety stock positioning) span months. Operational supply decisions (replenishment, expediting, supplier scoring) span days. Execution supply decisions (dispatch, allocation across constrained inventory) span minutes. No single model architecture serves all four horizons well; demand-side architectures typically optimise for the tactical horizon and degrade at the extremes.

### 1.3 The wedge

These three properties are the architectural specification for a supply-side decision stack. They are not bugs to engineer around; they are the structural reasons why a supply-side-native system will outperform a demand-side architecture retrofitted to the problem.

Azirella's bet is that the first vendor to build a system natively shaped to those three properties — and to compose the Four Pillars around that shape — defines the category. Not because the technology is incrementally better than incumbent demand planning, but because incumbent demand planning is the wrong shape for the supply side and cannot be reshaped without rebuilding.

---

## 2. Why now — the technical convergence

Four research threads matured between 2024 and 2026 in a way that makes the Four Pillars buildable as a single system rather than four separate tools. Three of the threads are supply-side specific.

### 2.1 Time-series foundation models commoditise forecasting

The 2024 generation of TSFMs — Google's TimesFM (200M parameters, 100 billion training time points), Salesforce's Moirai (natively multivariate), Amazon's Chronos, Tsinghua's Timer-XL — achieves zero-shot accuracy on unseen domains that approaches supervised state-of-the-art. The implication for the planning category is decisive: forecasting accuracy is no longer a moat. A capability that defined Kinaxis demand sensing differentiation and o9's "Enterprise Knowledge Graph" pitch is becoming undifferentiated.

This matters as much for what it removes from the competitive frontier as for what it enables. The next basis of competition is not whose forecast is more accurate but whose system makes better decisions given an accurate forecast. That is the supply-side ground.

### 2.2 Production graphs become a learnable object

The Temporal Production Graph (TPG) paper (Chang, Zou et al., AAAI 2025) formalises supply chains as temporal graphs governed by production functions: firms receive inputs, transform them via a hidden production function, and ship outputs. Existing temporal GNNs are not designed to learn these production functions; TPG models inventory explicitly and uses a learned attention matrix as the production function, penalising "inventory debt" (consuming inputs you do not have).

This is the first published architecture that lets a learning system discover bill-of-materials structure from transaction data, without ever being told the BOM. For multi-tier supply networks where the BOM is the property of the supplier and not visible to the buyer, this is the only path to operational reasoning over the network.

### 2.3 Physics-informed propagation closes the inductive-bias gap

The Leontief-GNN paper (Zhang et al., *Frontiers in Energy Research* 2026) addresses a different half of the problem. Given a known production graph, how does signal propagate through it? The Leontief input-output framework (Wassily Leontief, 1930s, Nobel 1973) gives the closed form: total downstream effect equals the input plus the geometric series of upstream propagation, (I − A)⁻¹. The architectural move is to replace the standard residual connection in a GNN with an input-injection mechanism that adds the original node features at every layer, mathematically mirroring the Leontief expansion. The published ablation shows a 16% RMSE improvement over standard GraphSAGE on a Scope 3 emissions imputation benchmark.

For Azirella, this is the architectural pattern that makes the digital twin function as a structural causal model: the propagation physics of material flow is *baked into the architecture*, not learned from data. That is the key claim in Section 3.2.

### 2.4 The chess-engine training pattern crosses into operations research

The last decade's most consequential ML breakthroughs — AlphaZero on chess/shogi/Go, Wayve's autonomous-driving foundation model, the DeepMind × EPFL tokamak controller, JPMorgan's LOXM trade-execution agents — share a single training pattern: a teacher capable of competent play, a simulator that lets the student watch many games, a reward signal grounded in real outcomes, and a learned policy that surpasses the teacher by finding patterns the teacher's rules cannot encode. Until 2024, this pattern was confined to domains with a clean simulator (games, physics, markets); supply chain seemed too irregular.

What changed: the digital twin as discrete event simulator became a credible training environment, ERP-logic heuristics became the credible teacher (they encode decades of competent-if-not-optimal practice), and conformal prediction became the credible uncertainty-quantification primitive that replaces Monte Carlo at planning time. The chess-engine pattern finally fits supply chain. Section 3.1 details how Azirella implements it.

### 2.5 The convergence

Independently each thread is useful. Composed — TSFMs as commodity forecasting primitives, TPG learning the production function, Leontief-GNN propagating over it, the chess-engine training pattern producing agents that outperform their teachers, conformal prediction quantifying inference-time uncertainty — they are the technical basis for a single decision-centric supply planning system.

The load-bearing empirical finding is from the BUILDSYS '25 paper: STGNNs outperform TSFMs when sensor coverage is sparse (the supply-side condition); natively-multivariate TSFMs outperform STGNNs when coverage is dense (the demand-side condition). A single-model approach picks the wrong regime for half the supply chain. The right architecture routes between models based on data conditions and routes uncertainty to the appropriate decision-graduation posture. No commercial vendor and no academic system does this today.

---

## 3. The Four Pillars, and the compositions that constitute the contribution

Azirella's [Autonomy platform](https://azirella.com/autonomy) rests on four pillars: **AI Agents, Causal AI, Conformal Prediction, Digital Twin**. Each pillar is independently defensible. The contribution — what no incumbent vendor and no AI-native challenger has assembled — is the composition: each pillar is shaped to compose with the other three, and the compositions are where the architectural moat sits.

The seven innovations below describe the pillars and the load-bearing compositions between them.

### 3.1 Pillar — AI Agents trained the chess-engine way

The agent layer has two families that learn in categorically different ways.

**Tiny Recursive Models (TRMs)** — narrow per-decision agents (Inventory Buffer, PO Creation, ATP, Forecast Baseline, Demand Sensing, Order Tracking, Rebalancing, and others). Pre-trained on a synthetic generic corpus that the platform generates itself — no customer data involved. When a customer goes live, the right checkpoint is drawn from the registry and warm-started for the site. Inference latency: <10ms.

**Tier agents** — three graph-based agents that *cannot* be warm-started generically because their entire purpose is to learn the customer's network topology:

- **Strategic S&OP GraphSAGE** — operates over the customer's full supply chain DAG, retrains weekly on aggregated consensus.
- **Tactical domain tGNNs** — per-domain temporal GNNs for capacity allocation, inventory positioning, supplier risk, and lead-time prediction. Retrain daily on the previous day's transactions.
- **Operational Site Coordinator** — GATv2 + GRU for cross-TRM urgency modulation at each site. Retrains hourly.

**The training pattern is AlphaZero applied to supply chain.** Before go-live, the platform builds a digital twin of the customer's DAG and runs the tier agents through hundreds of thousands of simulated decision points across thousands of scenarios. Deterministic ERP-logic heuristics — base-stock ordering, safety-stock allocation, lead-time-aware lot sizing — act as the teacher. **The agents are never given the heuristics' rules; they only see the rules' output in each scenario.** This is the critical distinction. An agent that internalised the heuristic's rule could never beat the heuristic — at best, it would reproduce it. Because the agents learn by watching outcomes across many scenarios, they discover interactions the rule cannot encode: between lead-time, demand shape, supplier reliability and seasonal regime. The teacher sets the floor. Outcome optimisation lifts the agent above it.

The TRMs walk a three-phase curriculum at each customer site: Phase 1 (engine imitation — behavioural cloning on the ERP-logic engine, always available), Phase 2 (context learning — supervised on planner overrides as expert labels, activates at ~500+ expert decisions), Phase 3 (outcome optimisation — conservative offline RL on BSC reward, activates at ~1000+ outcome records). Earlier phases never stop being usable; later phases add capability when their data threshold is reached.

**The reward signal is the Balanced Scorecard (BSC) on actual business outcomes** — cost, service level, inventory efficiency, supply smoothness — minus penalties for capacity or SLA violations. Agents are not rewarded for matching what a human would have done; they are rewarded for outcomes the business cares about. This is what makes the learning decision-focused rather than imitation-focused.

**Why this pattern is structurally novel for the planning category.** Every incumbent planning vendor's "AI" is either a chat layer on top of legacy heuristics (Kinaxis Maestro Agent Studio, SAP Joule, Blue Yonder Cognitive Solutions) or generative-AI agents reasoning over a knowledge graph (o9 Digital Brain). Neither is the chess-engine pattern. Neither produces agents that surpass the underlying heuristic; they merely make the heuristic more accessible. Azirella's agents are trained on the heuristic and then trained past it.

### 3.2 Pillar — Causal AI, with the twin as the structural causal model

This is the strongest single architectural claim Azirella makes, and it is more defensible than it first appears.

**The claim.** The digital twin, in PLAN_PRODUCTION mode with structural invariants enforced at runtime, *is* a structural causal model in Pearl's sense. Counterfactual replay through it *is* causal inference, not statistical correlation. A well-calibrated twin lets you answer do-questions ("what happens if I intervene to do X?") rather than just observational questions ("what tends to happen when X is observed?").

**The justification.** The twin encodes the physics of how supply chain decisions propagate to outcomes: lead times, capacity constraints, BOM explosions, allocation rules, inventory dynamics, transit-time distributions. These are structural mechanisms in the Pearl sense, not learned correlations. The twin's causal validity derives from the physics it encodes, not from a learned attention mask. This is the same argument that legitimates electrical circuit simulators, finite-element analysis, and the EPFL tokamak controller as structural causal models without anyone calling them "causal washing." Twin replay literally executes the do-operation: swap a decision, replay forward from the swap point, diff the aggregate state. The difference is, by construction, the causal impact.

**The three-tier impact assessment architecture.** Each outcome class goes to the tier that can credibly measure it.

- **Tier 1 — Direct observation** (LIVE TODAY). Clean event-level outcomes with a single decision behind them: PO arrival, on-time delivery, line fill, ATP commitment honoured. Impact is the difference between promised and observed; attribution is unambiguous because no other agent decision could have changed this specific event's outcome. No twin replay, no statistical inference. Drives the per-decision BSC reward signal that feeds agent training.
- **Tier 2 — Twin-based counterfactual replay** (NAIVE TODAY, FULL TWIN REPLAY ON ROADMAP). Aggregate state outcomes where many decisions interact: inventory level at a site, capacity utilisation, fill-rate across a horizon. Today's implementation — the `agent_counterfactual_reward` channel — substitutes the agent's recommended action into the *observed* environment and re-scores; this is a useful per-decision delta but it is *not* a structural counterfactual because the twin is not re-simulated. The roadmap replaces this with twin-based replay (Pearl's do-operator), then extends to multi-decision blocks and multi-step horizons so a coherent policy change can be attributed as a single unit.
- **Tier 3 — Statistical causal estimators** (ROADMAP). Longitudinal outcomes the twin does not natively model: customer churn dynamics, cash conversion cycle, working-capital timing, supplier-portfolio risk shifts. Bayesian structural time-series in the style of Google's CausalImpact, conditional average treatment effect (CATE) estimators, X-learners, synthetic-control methods. The twin replay from Tier 2 acts as a validation oracle for these estimators on outcomes the twin does cover.

**Why three tiers, not one.** The three tiers fail in different ways. Tier 1 fails when the outcome isn't a clean event. Tier 2 fails when the twin's coverage is incomplete. Tier 3 fails when the observational data is too thin or too confounded. By routing each metric to the tier that can credibly measure it, the BSC reward function ends up consuming the most trustworthy number for every outcome. Skill is told from luck on every metric, not just on the ones the simplest method happens to handle.

**The honest today-vs-roadmap discipline.** Built today: Tier 1 direct attribution; the twin in PLAN_PRODUCTION (deterministic) and TRAINING (stochastic) modes with structural causal invariants enforced at runtime; the naive `agent_counterfactual_reward` channel for overridden decisions; Bayesian posterior over per-user override effectiveness fed by the naive counterfactual (used for governance dashboards and TRM training-weight calibration); conformal P10/P50/P90 bands so impact is measured against probabilistic ground truth. Near-term roadmap: full Tier 2 twin replay (multi-decision blocks, multi-step horizons); Tier 3 longitudinal causal estimators; the twin used as validation oracle for Tier 3.

### 3.3 Pillar — Conformal Prediction, never Monte Carlo at inference

Every agent decision in Autonomy carries a **distribution-free likelihood guarantee** via conformal prediction. Conformal P10/P50/P90 bands wrap every plan at inference time. The architectural commitment is explicit and enforced as a platform invariant: **the digital twin's PLAN_PRODUCTION mode raises an error if any stochasticity knob is left on.** Monte Carlo is used *only* for training data generation and for conformal calibration set construction. At planning time, uncertainty is conformal, not simulated.

This commitment matters operationally for three reasons.

**Cost economics.** Monte Carlo plan generation requires running the twin under many noise realisations per plan; conformal bands require a single deterministic forward pass plus a lookup against the pre-computed calibration set. Cost per plan is reduced by orders of magnitude.

**Auditability.** A conformal interval has a documented coverage guarantee derived from the calibration set used to construct it. Every interval is traceable to its calibration set and its conformity score — the audit trail that regulators and procurement reviewers can verify. Monte Carlo bands do not have this property; they are sensitive to the noise model assumed, which is typically unverified.

**Coverage drift detection as the retraining trigger.** Conformal coverage is independently monitored against realised outcomes. If the predictor promised 90% coverage and observed coverage falls materially below it, the bands are recalibrated and the upstream policy is retrained. Coverage drift becomes the platform's regime-shift detector — and the trigger that accelerates retraining cadences past their default daily/weekly schedule.

The foundational references are well-established: Lei, G'Sell, Rinaldo, Tibshirani & Wasserman (*JASA* 2018) for split-conformal regression; Barber, Candès, Ramdas & Tibshirani (*Annals of Statistics* 2023) for coverage bounds under shift; Huang, Jin, Candès & Leskovec (NeurIPS 2023) for conformal prediction on graphs; Gibbs & Candès (NeurIPS 2021) for adaptive conformal inference under distribution shift; Angelopoulos et al. (ICLR 2024) for conformal risk control. The composition — conformal bands at inference, conformal coverage drift as the retraining trigger, Mondrian group-conditional calibration for new SKUs / suppliers / regimes — is novel.

### 3.4 Pillar — Digital Twin as the substrate everything else depends on

The digital twin is the simulator on which the chess-engine training runs, the structural causal model on which Tier 2 counterfactual replay runs, the data source for conformal calibration set construction, and the deterministic planning engine in PLAN_PRODUCTION mode. Four jobs, one substrate.

The twin's architecture is shaped by two commitments. First, **structural invariants are enforced at runtime, not asserted at design time.** Flow conservation, capacity bounds, BOM consistency, lead-time non-negativity — these are enforced as platform invariants every time the twin steps forward. A twin step that would violate an invariant raises an error rather than producing a physically impossible state. This is what makes the causal claim in Section 3.2 defensible. Second, **TRAINING mode is stochastic, PLAN_PRODUCTION mode is deterministic.** The same underlying twin runs in two modes: stochastic (Monte Carlo across 1,000+ scenarios) for training data generation and conformal calibration; deterministic (no stochasticity, all invariants enforced) for planning inference and causal replay.

The twin is constructed from the customer's supply chain DAG (sites, products, BOMs, lanes, capacities) ingested from ERP, with stochastic distributions (demand CV, lead-time CV) calibrated to history during the provisioning pipeline. No customer's twin is generic; every twin is the customer's actual operating reality.

### 3.5 The composition — production-function-aware tier agents

The tier agents (S&OP GraphSAGE, tactical tGNNs, Site Coordinator) compose the TPG inventory module (Chang et al.) and the Leontief-GNN input-injection mechanism (Zhang et al.) inside their graph encoders. The TPG attention matrix learns the production function from observed transactions; the Leontief input injection propagates signal through the learned structure at every layer. This is the architectural composition that makes the tier agents physics-informed without being hand-coded — they discover the BOM-equivalent and use it as inductive bias in the same forward pass.

Neither paper alone makes this move. The combination — learn A via TPG, propagate via Leontief-GNN, inside the tier-agent encoders trained by the chess-engine pattern on the twin — is, to our knowledge, the only published or commercial system that closes this loop.

### 3.6 The composition — override classifier as the gating mechanism between humans and training

Most planning-vendor "human-in-the-loop" architectures train directly on planner overrides. This is wrong in two ways. It treats every override as evidence the system was wrong (when in reality overrides often *compensate* for missing context the system did not have), and it treats every planner as equally informative (when in reality planner effectiveness varies dramatically).

Azirella's [Experiential Knowledge](https://azirella.com/autonomy/experiential-knowledge) layer routes every override through an **override classifier** that produces two labels: GENUINE (the planner had information the system did not — feed the override as a context-learning example to the relevant TRM, and as a feature signal to the Site Coordinator if the pattern indicates a structural change) or COMPENSATING (the planner was working around a system limitation — escalate to the tactical tGNN for retraining, do not treat the override as a positive label).

A separate **Bayesian posterior over per-planner override effectiveness** runs continuously, fed by the naive Tier 2 counterfactual (today) and by the full twin replay (roadmap). This posterior is used for governance dashboards and TRM training-weight calibration — overrides from planners with stronger track records get more weight in the context-learning loss. The posterior **does not feed the training loop directly**. The separation between governance signal and training signal is architectural, not stylistic.

This composition is, again, absent from the published academic literature and from every commercial planning vendor's documented architecture.

### 3.7 The composition — coverage drift as the regime-shift detector

The default retraining cadences are TRMs daily, tactical tGNNs daily, Site Coordinator hourly, S&OP GraphSAGE weekly. These are defaults; per-tenant configuration adjusts them.

What overrides the cadence is **conformal coverage drift**. If the predictor promised 90% coverage and observed coverage on recent decisions falls below threshold, the retraining cadence accelerates and the relevant tier of agents recalibrates. Coverage drift becomes the platform's regime-shift detector, and the trigger ladder is structural: if retraining at one tier cannot close the drift (a structural change like a supplier permanently doubling lead times), the failure escalates upward — the TRM cannot fix policy, the tactical tGNN re-optimises buffer levels, the strategic GraphSAGE re-evaluates network design. The escalation chain runs automatically.

This composition — conformal coverage drift as the explicit, measurable, regime-shift-aware trigger for retraining and tier-escalation — is what makes the system stay calibrated as customer operations evolve. No vendor in the planning category has this mechanism.

---

## 4. What this replaces

The supply chain planning category in 2026 contains four vendor archetypes, distinguished by where in the stack their AI lives and how it relates to the underlying planning engine. Each archetype loses to the Four-Pillar composition on a different axis.

### 4.1 Archetype 1 — Legacy engine plus agent layer

**Exemplars:** Kinaxis Maestro Agent Studio (Feb 2026); SAP Joule for IBP (Q1 2026); Blue Yonder Cognitive Solutions (May 2025 launch).

**The pattern.** A legacy planning engine — Kinaxis RapidResponse's concurrent planner, SAP IBP's HANA-resident optimisation, Blue Yonder's post-i2 forecasting and APS modules — gains a generative-AI agent layer on top. Kinaxis Maestro Agent Studio offers a no-code agent composition surface working with OpenAI GPT and Google Gemini. SAP Joule has scaled to 40+ agents and 2,400+ skills across its product surface, with three new SCM agents (Production Planning, Supplier Onboarding) reaching general availability in H1 2026. Blue Yonder launched five generative-AI agents across inventory, warehouse, logistics, shelf, and network operations as the headline of its 2026 Gartner Magic Quadrant Leader positioning.

**The architectural critique.** The decision still lives outside the system. The agent reads from the legacy engine, summarises for the planner, suggests, and waits. There is no first-class decision object; there is no twin functioning as a structural causal model; there is no measured-quality graduation from Support to Automation governed by override effectiveness. The pattern that "Architecture Is the New Scale" identifies as the retrofit anatomy is exactly this — natural-language chat on top of pre-baked single-purpose helpers wrapping the unchanged solver. None of the Four Pillars is present: the agents are not chess-engine-trained, the engine is not a structural causal model, conformal bands are not the uncertainty primitive, and the twin (where it exists) is a simulation tool, not the runtime substrate.

**Where they win.** Distribution. Kinaxis, SAP, and Blue Yonder ship to thousands of enterprise customers; their AI features land on existing implementations without procurement friction.

**Where they lose.** Inference economics (every agent call is a chat-panel-wrapped synchronous LLM query), decision velocity (the cycle remains screen-reading and meeting-cadence), and the absence of any of the Four Pillars in the architectural sense. They are the wrong shape for the supply-side problem.

### 4.2 Archetype 2 — Graph-based platform with generative AI

**Exemplar:** o9 Solutions Digital Brain + Enterprise Knowledge Graph (EKG).

**The pattern.** o9 is the closest commercial archetype to a world-model architecture. The EKG is positioned as a "living Digital Twin of the Enterprise" connecting internal and external data into a graph of business relationships. The 2024 GenAI release added "composite agents" — sequences of atomic agents that retrieve and synthesise across the EKG. The platform's Sense → Model → Simulate → Decide → Execute → Learn cycle is operationally close to what an AIIO control plane describes.

**The architectural critique.** The EKG is a **semantic / knowledge graph** — a representation of *what is known* about the enterprise — not a **structural causal model** in the Pearl sense. There is no PLAN_PRODUCTION mode enforcing physical invariants; there is no learned production function with inventory debt; there is no Leontief-style propagation physics baked into the architecture. The graph is the input substrate for a generative LLM agent; it is not itself the locus of reasoning. Counterfactual queries ("what if we lose supplier X?") run as scripted simulation paths through the EKG, not as Pearl's do-operator on a structural model.

**Where they win.** They have built the data and relationship layer that most planning vendors lack. For customers whose primary pain is integration and visibility, o9's Digital Brain is the most credible offering in the category.

**Where they lose.** The composite-agent pattern is LLM-orchestration over a graph database, not chess-engine-trained agents reasoning over a structural causal model. The unit economics scale with LLM call volume; the moat is the data, not the architecture.

### 4.3 Archetype 3 — Vertical AI specialists

**Exemplars:** RELEX Solutions (retail, CPG); ToolsGroup SO99+ (service-driven supply planning, probabilistic-forecasting heritage).

**The pattern.** RELEX is the AI-native retail planning specialist, with AI Agents (F&R agents, AI-Assisted Diagnostics) launched at NRF 2026 and MCP-based external-agent connectivity. ToolsGroup has thirty years of probabilistic-forecasting heritage, the EvoAI integration following the Evo Pricing 2023 acquisition, and recognition in the inaugural 2026 Gartner MQ for Supply Chain Planning Solutions: Discrete Industries.

**The architectural critique.** Vertical depth limits horizontal architectural ambition. RELEX is excellent in retail-CPG F&R and weaker in manufacturing supply planning, multi-tier supplier reasoning, and the Strategic horizon. ToolsGroup's probabilistic-forecasting strength is genuinely differentiated for inventory positioning, but the underlying architecture is classical service-level optimisation with ML demand-sensing — not a digital twin functioning as a structural causal model.

**Where they win.** Vertical depth. For a retailer, RELEX is a defensible choice.

**Where they lose.** They are the wrong shape for a horizontal supply-side decision platform. A manufacturer with multi-tier visibility problems, production-function discovery needs, and strategic supply decisions does not buy RELEX or ToolsGroup — and the vendors are not trying to be that company.

### 4.4 Archetype 4 — AI-native challengers

**Exemplar:** Daybreak.ai (formerly Noodle.ai — Trevor's previous role as Chief Strategy Officer; relevant context for board reference).

**The pattern.** Daybreak completed its Series A in February 2026. The platform describes three pillars: an AI Prediction Platform (time-series forecasting), an AI Decision System (recommendation + human judgement), and Luma (agentic assistant). $103M raised across nine rounds; 155 employees as of Q1 2026. Architecturally, the closest commercial framing to Azirella's positioning vocabulary.

**The architectural critique.** Daybreak has the vocabulary right; the question is the underlying world model. The pillars as published are forecasting + recommendation + agent — three layers that do not, on the public evidence, constitute (a) a digital twin functioning as a structural causal model, (b) chess-engine-trained agents that surpass the underlying heuristic, or (c) conformal prediction as the uncertainty-quantification primitive replacing Monte Carlo at inference. Without these, the recommendation engine and the agent layer are operating on different representations of operational reality — the same integration problem that drives the retrofit pattern, displaced one level up.

**Where they win.** Brand permission. Daybreak has carried the "AI-native supply chain" message in the market for longer than any peer.

**Where they lose.** The Four Pillars are the specification. Daybreak's published architecture implements the first two layers (forecasting and recommendation) at high quality; the question is whether the digital twin, chess-engine training, conformal primitives, and causal-AI three-tier architecture are in place. We do not have direct visibility into their internals.

### 4.5 Adjacent specialists — complementary, not competitive

**Exemplar:** Altana AI. Federated learning for multi-tier supply chain visibility — the most technically interesting adjacent player. Altana maps the network; Azirella reasons over it. The two are complementary. The right framing is partnership and integration, not competition.

### 4.6 The architectural map

Plotted against two axes — **where AI lives** (bolted-on agent layer vs. architectural substrate) and **what the world model is** (semantic graph vs. structural causal model) — the category looks like this:

| | Bolted-on agent layer | Architectural substrate |
|---|---|---|
| **Semantic / knowledge graph** | Kinaxis Maestro, Blue Yonder Cognitive, SAP Joule, RELEX, ToolsGroup, Daybreak | o9 Digital Brain + EKG |
| **Structural causal model (physics-enforced)** | (empty) | **Azirella (Four Pillars)** |

The bottom-right cell is empty in the market today. That is the category we define.

---

## 5. The self-reinforcing loop — Experiential Knowledge as the moat

### 5.1 The structural claim

Most enterprise software moats decay. Switching costs erode with API standardisation; feature parity arrives within 18–36 months; integration breadth becomes a commodity once MCP-style interoperability matures. The only moats that compound are those where the system improves with use in a way that the next vendor cannot replicate by shipping a feature.

Azirella's compounding moat is **[Experiential Knowledge](https://azirella.com/autonomy/experiential-knowledge)** — the cumulative training signal extracted from the override classifier and the BSC outcome telemetry during the Decision Augmentation phase of AIIO. Two structurally different compounding mechanics are at work simultaneously.

### 5.2 What compounds, exactly

**Compounding mechanic 1: tier agent familiarity with the customer's DAG.** Every season the tier agents see, every disruption they recover from, every supplier behaviour they internalise makes the next decision better. The strategic S&OP GraphSAGE accumulates patterns from years of weekly consensus cycles. The tactical tGNNs accumulate patterns from daily transactions. The Site Coordinator accumulates patterns from hourly operational signals. A competitor adopting the same platform would arrive at Phase 1 of the curriculum: their tier agents trained on their DAG and seasons, competent on day one, but without the customer's years of seasonal cycles in their weights.

**Compounding mechanic 2: the override-derived corpus.** Every override that the override classifier labels GENUINE adds to the customer's context-learning corpus for the relevant TRM. Every override labelled COMPENSATING adds to the structural-change escalation log for the tactical tGNN. Over thousands of decisions across hundreds of customers, this becomes a corpus of judgement-grounded labels that no academic dataset and no public benchmark contains.

### 5.3 Why this is not replicable by feature parity

Three structural reasons:

**The corpus is private.** Every override is generated against a specific customer's operational reality, against the specific decision-output of the system at that moment, against measurable outcomes. The corpus cannot be purchased, scraped, or synthesised. A competitor shipping an "override capture" feature in 2027 starts with zero examples.

**The corpus is non-stationary in a productive way.** Supply chains change — new SKUs, new suppliers, regime shifts, decarbonisation pressure, geopolitical events. The override corpus reflects each new condition as it arrives. A static training set decays; the override corpus does not.

**The corpus is decision-focused, not predictive.** Every override carries a label on the *quality of a decision* — and, eventually under Tier 2 full twin replay, a structural counterfactual against the system's recommended decision. A vendor with a larger forecast-accuracy corpus does not have a substitute; their data trains a different objective.

### 5.4 The compounding mechanics across timescales

**Per-decision (seconds to minutes).** The conformal P10/P50/P90 bands measure uncertainty on every decision. The override classifier routes every override. Each override is an immediate signal in the system.

**Per-decision-class (weeks to months).** Decision graduation through AIIO — Support → Augmentation → Automation — is governed by measured override effectiveness and BSC outcome quality. A decision class with stable, non-negative override-effectiveness and consistent BSC performance graduates to Automation. The decision portfolio composition shifts toward greater autonomy over time, and the cost-per-decision falls accordingly.

**Per-customer (quarters to years).** As customers' decision portfolios mature, the system's operational footprint expands. Decisions that began as Decision Support become Decision Automation. The customer's expectations of the system rise, and the gap between Azirella's stack and a fresh implementation widens.

### 5.5 The defensibility implications

The moat composes with the architectural moats in Section 3 to produce four distinct sources of defensibility:

1. **Four-Pillar composition** (Section 3) — building the integrated architecture takes years and requires composing four pillars that each individually require multi-year engineering. A competitor cannot ship this as a feature.
2. **The chess-engine training pattern** (Section 3.1) — agents that surpass their teacher require the simulator + teacher + reward + curriculum combination, none of which can be retrofitted onto a legacy planning stack.
3. **Operating discipline** (Sections 3.6, 3.7) — the override classifier, the conformal-coverage-as-retraining-trigger, the AIIO governance loop are operational commitments, not just technical components.
4. **Compounding corpus** (this section) — the Experiential Knowledge corpus grows with every customer deployment and every override.

The defensibility argument is not that any one of these is unbreachable. It is that the composition compounds: a competitor must close all four gaps simultaneously to compete on equal terms, and the time required to close them lets us extend the lead further.

---

---

## 6. The commercial wedge

### 6.1 The target customer

The architecture in Section 3 is overkill for some buyers and underkill for others. Where it fits — and where Azirella will compete first — is **mid-market manufacturers, distributors, and retailers** ($500M–$5B revenue) who share three traits:

1. **They run on SAP or a SAP-adjacent ERP** (or have a credible SAP migration on the horizon). The provisioning pipeline ingests SC DAG from ERP, and SAP integration is the most common integration path. AWS Supply Chain data model compliance (built today) extends this to the AWS-hosted variant.
2. **They have multi-tier supply complexity** — at least one sub-tier supplier risk that has bitten them in the last 24 months. This is the buying trigger. The asymmetric-attention problem in Section 1.1 is felt most acutely by buyers who have had a supply-side incident with a Board-level cost.
3. **They have a planning organisation that is sophisticated enough to know the limits of their current tooling but not so large that an enterprise-software procurement cycle blocks adoption.** This is where Kinaxis, o9, and SAP IBP slow down — their procurement cycles are 12–18 months. The mid-market window is 3–6 months.

Three vertical adjacencies are particularly addressable: discrete manufacturers (automotive sub-tier, industrial equipment, electronics) with deep BOMs and capacity-constrained operations; distributors with multi-echelon networks and high SKU counts; mid-market specialty retailers with manufacturer-direct sourcing and supply-side complexity from private label.

### 6.2 The adoption path

**Modular by design.** Customers do not adopt the full Four-Pillar architecture in one cutover. The adoption path is:

1. **Decision Support deployment on a tier-one decision class** (typically Inventory Buffer, PO Creation, or ATP TRM) running in shadow alongside the customer's existing planner workflow. Twin runs in TRAINING mode against the customer's historical DAG; the chess-engine training generates the agent. Decision Support means the planner sees the agent's recommendation and the conformal interval; the planner still acts.
2. **Decision Augmentation expansion** as the override classifier accumulates labelled data and the BSC reward signal feeds Phase 3 outcome optimisation. The planner shifts from acting to inspecting and overriding.
3. **Decision Automation graduation** by decision class, governed by measured override-effectiveness and BSC outcome quality. Decisions that have stabilised at non-negative override-effectiveness graduate to Automation.

Adoption is staged across decision classes; the customer does not have to commit to Automation across the board. This matters commercially because it lowers the risk profile of the initial purchase decision — the customer can adopt Azirella as a Decision Support tool for one TRM, measure the outcome, and expand from there.

### 6.3 Displacement plays

The competitive teardown in Section 4 maps to four distinct displacement plays, each with a different sales motion:

**Against Kinaxis / SAP IBP / Blue Yonder (Archetype 1 — legacy engine plus agent layer).** The displacement story is: "your existing planning system has bolted on an agent layer; what you need is a system where the agent layer is the system." The sales motion is typically a side-by-side pilot — Azirella runs Decision Support on a tier-one decision class, the incumbent continues to run the same class. After two quarters, the customer can compare BSC outcomes directly. This is the most common displacement play and the slowest sales cycle (it requires customer willingness to run two systems in parallel).

**Against o9 (Archetype 2 — knowledge-graph platform).** The displacement story is sharper: "your graph is semantic; ours is structural-causal. Your composite agents orchestrate LLM calls over your graph; our chess-engine-trained agents reason over a learned production function." The technical sale lands well with o9's existing customers who have invested in the EKG and want more architectural depth than the composite-agent pattern provides. The sales motion is typically a technical-DD-led evaluation rather than a pilot.

**Against RELEX / ToolsGroup (Archetype 3 — vertical specialists).** The displacement story is: "you have vertical depth in retail-F&R or service-level optimisation; we have horizontal architecture across S/T/O/E. When your supply side starts to break, you need our shape." This is the easiest displacement play for manufacturers with mixed retail and supply complexity. The sales motion is direct against the supply-side capability gap.

**Against Daybreak.ai (Archetype 4 — AI-native challenger).** The displacement story is architectural depth: "you have the vocabulary; we have the architecture." Trevor's previous role as CSO at Daybreak (formerly Noodle.ai) is relevant context — the architectural conversation is informed and frank. The sales motion is unusual: Azirella does not need to be widely known to win this displacement, because the customer is already convinced of the AI-native frame.

### 6.4 Pricing structure

Pricing is structured around the **decision portfolio**, not the user count or the data volume. Each decision class the customer activates (TRM family, tactical tGNN domain, S&OP module) carries a fee that scales with the decision volume in that class. Decisions that have graduated to Automation carry a different (lower) per-decision fee than decisions running in Augmentation, which carry a lower fee than Decision Support.

This pricing structure does two things: it aligns Azirella's revenue with the AIIO graduation curve (we earn more as more decision classes graduate to Automation), and it makes the customer-side economics legible (the cost-per-decision is reportable, defensible, and trackable).

### 6.5 Why now is the right moment to enter

Three commercial conditions converge in 2026:

1. **Mid-market buyer disillusionment with retrofit AI.** Kinaxis Maestro Agent Studio, SAP Joule, and Blue Yonder Cognitive Solutions launched in 2025–2026 to substantial customer scepticism — the chat-on-planner demos are not driving the decision velocity improvements the AI marketing promised. Mid-market buyers have observed this and are receptive to AI-native challengers.
2. **The 2026 Gartner Magic Quadrant for Decision Intelligence Platforms** (published January 2026) and the inaugural MQ for Supply Chain Planning Solutions: Discrete Industries (April 2026) have legitimised "decision intelligence" as a category distinct from planning. The Decision Intelligence framing maps cleanly to Azirella's positioning.
3. **The SAP S/4HANA migration window** through 2027–2030 forces every mid-market SAP customer to re-evaluate their supply chain stack. The migration creates a procurement window for replacement or augmentation that does not exist in steady state.

---

## 7. Team and advisors

### 7.1 Leadership

**Trevor Miles, CEO & Founder.** Three decades at the frontier of supply chain planning technology. Most recently Chief Strategy Officer at **Daybreak** (formerly Noodle.ai); previously VP of Thought Leadership at **Kinaxis**, where he coined "Concurrent Planning" and "Network Planner" and shaped the company's market positioning for RapidResponse; before Kinaxis, sales, strategy, and consulting roles at **i2 Technologies** working with Continental, Volkswagen, Nokia, and Thomson. PhD (ABD) in Industrial Engineering & Management Science from Penn State with a research focus on Optimization Theory; MSc in Chemical Engineering from the University of the Witwatersrand. Has lived and worked across Canada, the United States, Europe, and Africa. At Azirella, sets the vision, strategy, and messaging — translating three decades of supply chain domain expertise into the architecture and go-to-market for Autonomy.

### 7.2 Advisory panel

The advisory panel composes around the four pillars: a simulation pioneer, a forecasting researcher, an enterprise software strategy executive, a global operations leader, and an enterprise AI pioneer.

**Dennis Pegden — Simulation & Operations Research.** One of the foremost authorities in discrete-event simulation and a pioneering figure in operations research. Founded Systems Modeling Corporation in 1982 (which became a global leader in simulation software), and co-founded Simio LLC, where he continues to serve as Chief Product Officer. Educated at Purdue University. Over four decades advancing the science and practice of simulation-based decision-making. Directly relevant to Pillar 4 (Digital Twin) and the chess-engine training pattern (Section 3.1) — the discrete-event simulator is the load-bearing substrate of the entire architecture.

**Enno Siemsen — Forecasting, S&OP & Supply Chain Strategy.** Patrick A. Thiele Distinguished Chair in Business at the University of Wisconsin–Madison's Wisconsin School of Business; formerly Associate Dean for MBA and Masters Programs. PhD in Operations Management from UNC Kenan-Flagler; previously on the faculty at Minnesota and Illinois at Urbana-Champaign. Expertise spans predictive analytics, demand forecasting, sales & operations planning, supply chain strategy, and Industry 4.0. Research published in *Management Science* and *Journal of Operations Management*, featured in *Harvard Business Review*. Author of *Demand Forecasting for Managers*. Directly relevant to the Tactical tGNN forecasting work and the BSC reward calibration (Sections 4.3 and 5.1 of the white paper).

**Hala Zeine — Enterprise Software Strategy & M&A.** Seasoned technology executive and investor with deep expertise in enterprise software strategy, M&A, and private equity. Most recently Chief Strategy Officer at ServiceNow, where she led the company's strategic repositioning as an AI orchestration platform and oversaw its most ambitious acquisition program. Previously Managing Director at Blackstone, focused on high-growth technology investments across Europe. Earlier, President of **SAP's Digital Supply Chain** business, with global responsibility for one of the largest enterprise supply chain software portfolios in the industry, spanning planning, manufacturing, logistics, and asset management. Directly relevant to the SAP-displacement commercial wedge (Section 6) and the enterprise-software M&A perspective on category formation.

**Harry Andersson Bettencourt — Global Finance, Operations & Supply Chain.** Global finance, operations and supply chain executive with over 30 years of experience. Most recently Chief Supply Chain & Operations Officer at HARMAN International, where he led the transformation of the company's global operations. Educated at Helsinki University of Technology. Proven track record of driving operational excellence, resilience, and innovation across complex, multinational manufacturing and technology businesses. Directly relevant to the customer voice — Harry has been the buyer for systems like Autonomy and brings the operator perspective on what the AIIO graduation curve has to look like for a CSCO to commit to autonomous execution.

**Stephen Pratt — Enterprise AI Pioneer.** Founder & CEO of Infosys Consulting; led IBM's global Watson AI implementations; founded Noodle AI (Daybreak.ai's predecessor — see Section 4.4). Board Member/Advisor to the Northwestern University AI program, SoftServe, Patriot Maritime, and Nemo Industries. Frequently lectures at Stanford GSB on Exploring the Frontiers of Enterprise AI. Brings deep AI expertise, operational experience at scale, and a passion for helping founders create meaningful impact. Directly relevant to the chess-engine training pattern (he has seen the analogous patterns in adjacent enterprise AI deployments) and to the architectural choices that distinguish Azirella from Daybreak.

### 7.3 Hiring priorities

Three roles gate the near-term roadmap:

1. **Principal ML Engineer — Causal AI implementation** to build out the Tier 2 full twin replay and the Tier 3 statistical estimators.
2. **Principal ML Engineer — Conformal Prediction infrastructure** to extend the P10/P50/P90 bands to the override classifier and to implement adaptive conformal inference under shift across all heads.
3. **VP Customer Success** to operate the AIIO governance loop and the override-classifier calibration cycle across the first 5–10 customer deployments.

---

## 8. Roadmap and capability maturity

### 8.1 What is built today

Across the Four Pillars and three compositions:

- **Pillar 1 — AI Agents.** TRMs warm-started from generic corpus, tier agents trained on customer DAG via DES with ERP-logic teachers, three-phase TRM curriculum, <10ms TRM inference latency, retraining cadences (TRM daily, tactical tGNN daily, Site Coordinator hourly, S&OP GraphSAGE weekly).
- **Pillar 2 — Causal AI.** Tier 1 direct attribution for clean event-level outcomes (PO arrival, on-time delivery, line fill, ATP commitment); twin in PLAN_PRODUCTION (deterministic) and TRAINING (stochastic) modes with structural invariants enforced at runtime; naive Tier 2 substitute (`agent_counterfactual_reward` channel — substitution into observed environment); Bayesian posterior over per-user override effectiveness fed by the naive counterfactual.
- **Pillar 3 — Conformal Prediction.** P10/P50/P90 bands at inference; Mondrian group-conditional calibration (supplier age, SKU lifecycle, regime classification); coverage-drift-as-retraining-trigger; conformal risk control on tier-one decisions.
- **Pillar 4 — Digital Twin.** DES on customer DAG; PLAN_PRODUCTION and TRAINING modes with explicit runtime invariants; stochastic distribution calibration during provisioning; AWS Supply Chain data-model compliance.
- **Composition 3.5 — Production-function-aware tier agents.** TPG inventory module + Leontief input injection inside tier-agent encoders; learned production function from observed transactions.
- **Composition 3.6 — Override classifier.** Three-label classifier (GENUINE / COMPENSATING / GOVERNANCE-ONLY) trained on customer-labelled sample with quarterly back-test update.
- **Composition 3.7 — Coverage drift as regime trigger.** Drift detection per Mondrian group; retraining cadence acceleration on drift; tier escalation chain.

### 8.2 Near-term roadmap (next 12 months)

In priority order:

1. **Full Tier 2 twin replay.** Multi-decision block counterfactual replay, multi-step horizon replay, integration with the BSC reward function so Phase 3 outcome optimisation trains on twin-replay-derived counterfactuals. This is the single highest-priority roadmap item — the Tier 2 implementation gap is the largest delta between today's capability and the architectural target.
2. **Tier 3 statistical causal estimators.** Bayesian structural time-series (CausalImpact style), CATE estimators, X-learners on the longitudinal outcomes the twin does not natively cover (customer churn dynamics, cash conversion cycle, working-capital timing, supplier-portfolio risk). Twin used as validation oracle.
3. **Online ACI / DtACI extension across all heads.** Adaptive conformal inference under regime shift implemented at every head, not just the operational ones.
4. **Per-tenant cadence auto-tuning.** Retraining cadences set per tenant based on observed drift patterns rather than as platform defaults.
5. **Cross-customer TRM warm-start corpus.** Generic-corpus pre-training extended to include synthetic-but-realistic-customer-DAG variants, improving day-1 TRM performance across customer types.

### 8.3 Research-stage (12–24 months)

- Causal-aware policy optimisation: training TRMs directly against Tier 2 twin replay rather than against Tier 1 observed outcomes.
- Network-causal-inference extensions for SUTVA / interference violations in the Tier 3 estimators.
- Recursive-reasoning extensions to TRMs for multi-step planning beyond the per-decision horizon.
- Federated twin construction across multi-customer deployments (compatible with Altana AI's federated-learning pattern; subject to customer permissions).
- Non-linear yield and substitution extensions to the learned production function.

### 8.4 Capability maturity by the Operating Thesis's four validation milestones

| Milestone | Status | Roadmap to full capability |
|---|---|---|
| Decision-portfolio coverage growth | Built for tier-one decision classes (TRMs and Site Coordinator); rollout per customer in progress | Expansion to all 11 TRM types and 5 tactical tGNN domains over next 12 months |
| World-model agent agreement under held-out shocks | Built; benchmarks in white paper §6 addendum | Cross-customer ablation studies to formalise the metric for board reporting |
| Override-effectiveness improvement quarter-over-quarter | Built via Tier 1 attribution; sharpens with Tier 2 twin replay | Full Tier 2 by mid-year unlocks per-class effectiveness curves on currently noisy outcomes |
| Decision-velocity reduction from days to minutes | Built for tier-one decision classes graduated to Augmentation/Automation | Expansion follows AIIO graduation curve; per-class velocity targets set per customer |

These four milestones are the actual KPIs of the company. Everything else is a leading indicator.

### 8.5 Honest assessment of where the architecture is incomplete

Three architectural items where today's capability does not yet match the target, surfaced explicitly:

1. **Tier 2 full twin replay** is the most consequential gap. Today's `agent_counterfactual_reward` channel is a naive substitution into the observed environment, not a structural counterfactual. This is on the roadmap and is the single highest-priority engineering project. The honest framing for investors: today's causal attribution covers Tier 1 outcomes cleanly and Tier 2 outcomes approximately; full Tier 2 capability arrives with the roadmap milestone.
2. **Cross-customer transfer learning** on the TRM warm-start corpus depends on customer permissions and a federated-learning legal structure that we have not yet executed. The architecture supports it; the contractual layer does not yet.
3. **Streaming inference at the Site Coordinator** runs today on the chosen-inference-stack but the production-grade observability for silent embedding drift (Section 4.4 failure mode) is still being matured. The mitigation — periodic full-batch revalidation — is in place; the drift-detection thresholds are being tuned.

These three gaps are not surprises; they are the next engineering priorities, and the today-vs-roadmap discipline articulated across the document is how we communicate them to customers, prospects, and investors.

---

*End of draft, Sections 1–8. The Technical White Paper (companion document) provides the architectural specification at full depth — per-pillar foundations and citations, head-by-head architecture, training objectives in detail, conformal calibration procedure, override classifier mechanics, Experiential Knowledge update rule, benchmarks, and references. Subsequent revisions of this document will incorporate the commercial-traction addendum (customer pilot metrics, signed contracts), the financial projections, and the deal structure once those are finalised.*
