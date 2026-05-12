# Temporal Graphs for Manufacturing Supply Planning

## Technical Foundation for Azirella's Supply-Side Decision Stack

*A technical companion to "The Supply-Side Decision Stack" (Investment Thesis) and "Architecture Is the New Scale" (Operating Thesis). Aimed at technical due-diligence readers — CTO advisors, technical investment partners, principal engineers evaluating the architecture. Sections 1–5 of 8. Draft, 2026-05-12. Investor-confidential.*

---

## Abstract

We describe the architectural foundation for Azirella's supply-side decision stack. The system is organised around four pillars — **AI Agents, Causal AI, Conformal Prediction, Digital Twin** — and the load-bearing compositions between them. The digital twin, in PLAN_PRODUCTION mode with physical invariants enforced at runtime, is a structural causal model in Pearl's sense; counterfactual replay through the twin is causal inference, not statistical correlation. The agents — three graph-based tier agents (Strategic S&OP GraphSAGE, Tactical domain tGNNs, Operational Site Coordinator GATv2+GRU) and per-decision Tiny Recursive Models — are trained by the AlphaZero / chess-engine pattern: a discrete event simulator runs the customer's supply chain DAG under thousands of scenarios, deterministic ERP-logic heuristics act as the teacher, and a Balanced Scorecard reward grounded in actual business outcomes lifts the agents above the teacher's rule-based floor. Every agent decision carries a distribution-free conformal coverage guarantee; Monte Carlo is used only for training data generation and conformal calibration, never at planning inference. The four pillars compose with three load-bearing innovations: production-function-aware tier agents (TPG + Leontief-GNN inside the graph encoders), an override classifier that routes planner overrides to context learning vs. structural escalation vs. governance, and conformal coverage drift as the explicit regime-shift trigger for retraining cadences. Each component has published foundations; the composition is novel as of mid-2026.

This document covers Sections 1–3: the framing (why the temporal-GNN literature does not yet serve supply planning), the technical convergence (the research threads that make the architecture buildable), and the Four Pillars plus their compositions in detail. Sections 4–8 (head-by-head architectural specification, training objectives, benchmarks, references, roadmap) follow in subsequent revisions.

---

## 1. The mismatch between temporal-GNN research and supply planning

### 1.1 Why the published literature does not transfer cleanly

The temporal-GNN literature has been shaped by adjacent problems — traffic forecasting, social network dynamics, recommender systems, transaction fraud — none of which has the structural features that distinguish supply planning. Specifically:

- **Traffic networks** have stable topology, dense observations, and prediction horizons of minutes to hours.
- **Social networks** have noisy edges, no physical constraints, and prediction is mostly about link existence.
- **Recommendation graphs** have implicit feedback, no temporal causality, and a single-horizon objective (next click).
- **Fraud / transaction graphs** are anomaly-detection problems where the ground truth is binary and the temporal scale is uniform.

Supply chains have a different shape: sparse observations (most multi-tier transactions are unobserved by the buyer); hard physical constraints (you cannot ship what you cannot make); heterogeneous time scales (capacity decisions span years, replenishment spans days); and a prediction task that is **decision support**, not forecasting.

Most published TGN architectures — TGN (Rossi et al., 2020), TGAT (Xu et al., 2020), GraphMixer (Cong et al., 2023), DyRep (Trivedi et al., 2019), TGL (Zhou et al., 2022), ROLAND (You et al., 2022) — were designed for the first four contexts. When supply chain papers benchmark them, the results are typically mediocre, and the authors interpret this as "supply chains need better TGNs." The more honest read is that supply chains need *different* TGNs at each planning layer, embedded in an architecture that respects the physical-constraint and time-scale structure of the problem.

### 1.2 The Strategic / Tactical / Operational / Execution layering

The architectural specification follows from the S/T/O/E layering of supply planning, and from the recognition that each layer has categorically different requirements:

| Layer | Horizon | Data condition | Architectural fit |
|---|---|---|---|
| Strategic | Years to decade | Sparse, regime shifts dominate | Graph-based agent serving an explicit optimisation layer; oracle, not planner |
| Tactical | Months to ~18mo | Moderate density (weekly), stable topology | Graph-based agent producing distributional forecasts; physics-informed prior from the production-function module |
| Operational | Days to weeks | Dense (daily, event-driven) | Coordinator agent maintaining belief state across per-decision agents; explicit inventory module |
| Execution | Minutes to hours | Event stream | Per-decision agents producing committed decisions; anomaly detection on the transaction stream |

The layering is not a UX organisation principle. It is an architectural one. The four layers have categorically different data conditions, different retraining cadences, and different acceptable inference latencies — and therefore require categorically different agent architectures over a shared substrate (the digital twin).

### 1.3 What this implies for an architecture

A coherent supply-side decision stack must have:

1. A substrate that respects physical constraints by construction (the digital twin in PLAN_PRODUCTION mode).
2. A training environment that can generate the data the layers need (the discrete event simulator on the twin, with deterministic ERP-logic heuristics as the teacher).
3. A family of agents specialised to each layer, sharing the substrate's representation of operational reality.
4. An uncertainty primitive that scales sub-linearly with compute (conformal prediction, not Monte Carlo).
5. A causal inference mechanism that lets the system tell skill from luck on the outcomes that matter (the three-tier impact assessment built on the twin).

These five commitments are the Four Pillars plus the compositions. Section 3 makes them precise.

---

## 2. The supply-side technical convergence

Five research threads matured between 2024 and 2026 in a way that makes the Four Pillars architecture buildable as a single, coherent system rather than five separate tools.

### 2.1 Time-series foundation models commoditise forecasting

The 2024–2025 generation of TSFMs — Google's TimesFM (200M parameters, 100 billion training time points; Das et al., 2024), Tsinghua's Timer-XL (decoder-only with exogenous variables; Liu et al., 2025), Salesforce's Moirai (natively multivariate; Woo et al., 2024), Amazon's Chronos (Ansari et al., 2024) — achieves zero-shot accuracy on unseen domains that approaches supervised state-of-the-art.

For the planning category, this means: forecasting accuracy is no longer a competitive moat. A capability that defined a decade of demand-planning differentiation is becoming undifferentiated. Inside the Azirella architecture, TSFMs serve as a commodity primitive for the demand-forecasting TRM, with the supply-side intelligence concentrated where TSFMs do not help — in the graph-structured reasoning about supply networks, production functions, and disruption propagation.

### 2.2 Production graphs become a learnable object

The Temporal Production Graph (TPG) paper (Chang, Zou et al., AAAI 2025; arXiv 2407.18772) formalises supply chains as temporal graphs governed by **production functions**: firms receive input products, internally transform those inputs into outputs via a hidden production function, then ship outputs onward. Existing temporal GNNs treat time and structure as separable — you have a graph and time series on its nodes and edges. TPG inverts this: the temporal dynamics *are* the production function, and the production function determines which edges exist at each timestep.

The technical core (TPG §3.2, "inventory module") is the load-bearing innovation. Each firm has an explicit, time-varying inventory vector. Observed input transactions add to it; a learned attention matrix — the production function — subtracts from it. The loss penalises "inventory debt" (consuming inputs you don't have) and rewards consumption (avoiding the trivial all-zeros solution).

This is, to our knowledge, the first published architecture that allows a learning system to discover bill-of-materials structure from observed transaction data without ever being given the BOM. For multi-tier networks where the BOM is a property of the supplier and not visible to the buyer, this is the only published path to operational reasoning over the network.

### 2.3 Physics-informed propagation closes the inductive-bias gap

The Leontief-GNN paper (Zhang et al., *Frontiers in Energy Research* 2026) addresses the complementary problem. Given a known production graph, how does material (or any conserved quantity) propagate through it? The Leontief input-output framework (Leontief, 1936; Nobel Prize 1973) gives a closed form: if A is the input-output coefficient matrix, the total downstream effect of an input shock is

```
(I − A)⁻¹ = I + A + A² + A³ + ...
```

i.e., the input itself plus the geometric series of upstream propagation through the production graph.

The architectural move is to replace the standard residual connection in a GNN with an **input-injection mechanism** that adds the original node features at every layer through a learned linear transformation. This mathematically mirrors the Leontief expansion: the model accumulates upstream propagation while preserving the original input signal. The ablation result (paper Table 1) shows a 16% RMSE improvement over standard GraphSAGE on a Scope 3 emissions imputation benchmark.

**Composition with TPG.** TPG learns the production function (the A matrix in Leontief notation) from observed transactions. Leontief-GNN assumes A is known and uses it as architectural prior. The composition closes the loop: we learn A via TPG and apply it via Leontief-GNN inside the tier agents' encoders. Neither paper alone makes this move; the composition is Azirella's contribution (Section 3.5).

### 2.4 The chess-engine training pattern crosses into operations research

The last decade's most consequential ML breakthroughs share a single training pattern:

- **AlphaZero** (Silver et al., *Science* 2018) on chess, shogi, Go — no opening books, no piece-value tables, no hand-coded position evaluators. Within hours of self-play, AlphaZero defeated the strongest classical chess engines that encoded decades of grandmaster knowledge as rules.
- **DeepMind × EPFL Tokamak** (Degrave et al., *Nature* 2022) — a fusion-reactor controller for the TCV tokamak at EPFL Lausanne, learned from a plasma simulator and deployed onto a real reactor. No hand-coded control law.
- **Wayve** — autonomous-driving foundation models trained end-to-end from camera input by watching human drivers and simulator rollouts, not given the rules of the road.
- **JPMorgan LOXM** and quant trading desks (Renaissance, Two Sigma, DE Shaw) — RL execution agents that watch market simulators and historical order books, learning when to split, accelerate, or pause a trade.

The pattern is consistent: a teacher capable of competent (not necessarily optimal) play, a simulator that lets the student watch many games, a reward signal grounded in real outcomes, and a learned policy that surpasses the teacher by finding interactions the teacher's rules cannot encode. Until 2024, the pattern was confined to domains with a clean simulator. What changed for supply chain: the digital twin became a credible discrete event simulator; ERP-logic heuristics became the credible teacher (they encode decades of competent practice); conformal prediction became the credible inference-time uncertainty primitive that replaces Monte Carlo. Section 3.1 specifies the implementation.

### 2.5 Conformal prediction matures as the inference-time uncertainty primitive

Conformal prediction provides distribution-free coverage guarantees on prediction intervals. The foundational chain runs:

- **Lei, G'Sell, Rinaldo, Tibshirani & Wasserman (*JASA* 2018)** — canonical split-conformal regression.
- **Barber, Candès, Ramdas & Tibshirani (*Annals of Statistics* 2023)**, "Conformal Prediction Beyond Exchangeability" — coverage bounds under distribution shift via a total-variation term. This is the single most important paper for supply-chain deployments where exchangeability is not given.
- **Huang, Jin, Candès & Leskovec (NeurIPS 2023)**, "Uncertainty Quantification over Graph with Conformalized GNNs" (CF-GNN) — the foundation for CP on graph-structured outputs.
- **Gibbs & Candès (NeurIPS 2021)**, "Adaptive Conformal Inference Under Distribution Shift" (ACI), with **Bhatnagar et al. (ICML 2023)** DtACI for multi-rate adaptation — online α updating that guarantees long-run average coverage regardless of shift severity.
- **Angelopoulos, Bates, Fisch, Lei & Schuster (ICLR 2024)**, "Conformal Risk Control" — the formal machinery for setting a threshold that guarantees a bounded loss (not just bounded coverage), which is the right primitive for routing decisions to AIIO posture.

For Azirella, the consequence is that **conformal prediction replaces Monte Carlo as the inference-time uncertainty primitive**. This is enforced as a platform invariant: the digital twin's PLAN_PRODUCTION mode raises an error if any stochasticity knob is left on. Monte Carlo is used only for training data generation (Section 3.4) and for conformal calibration set construction (Section 3.3). Section 3.7 details coverage drift as the regime-shift trigger.

### 2.6 The convergence: a single architecture from five threads

Independently, each thread is useful. Composed — TSFMs as the commodity per-node forecaster, TPG learning the production function, Leontief-GNN propagating over it, the chess-engine training pattern producing tier agents that outperform the ERP-logic teacher, conformal prediction quantifying inference-time uncertainty — they are the technical basis for a single decision-centric supply planning system.

**The load-bearing empirical finding** comes from the BUILDSYS '25 paper (ETH/USC, Nov 2025), which benchmarks VAR, GRU, Transformer, two STGNNs (GRUGCN, TGCN), and three TSFMs (Chronos, Moirai, TimesFM) across varying spatial density and sampling frequencies. Two findings shape the architecture directly:

1. STGNNs outperform TSFMs when sensor deployments are sparse and sampling rate is moderate — they leverage spatial correlations via the encoded graph structure to compensate for limited coverage. *This is the supply-side condition.*
2. Natively-multivariate TSFMs (Moirai) outperform STGNNs in the high-density regime. Univariate TSFMs (TimesFM, Chronos) with naive aggregation do not. *This is the demand-side and operational-execution condition.*

The architectural implication is decisive: a single-model approach picks the wrong regime for at least half the supply chain. The right architecture routes between models based on data conditions, and routes decisions to the appropriate AIIO posture based on conformal coverage. Sections 3.5 and 3.7 detail how Azirella implements both.

---

## 3. The Four Pillars and their compositions

The [Autonomy platform](https://azirella.com/autonomy) is organised around four pillars. Each pillar has independent technical content; the contribution is the **composition** — each pillar is shaped to compose with the other three, and the compositions are where the architectural moat sits.

This section specifies the four pillars and the three load-bearing compositions, in technical detail. Each subsection covers (a) the technical claim, (b) the published foundation, (c) the composition with adjacent pillars, (d) what it enables operationally, and (e) the failure mode.

### 3.1 Pillar — AI Agents (chess-engine-trained)

**Technical claim.** Two agent families with categorically different learning patterns. **Tiny Recursive Models (TRMs)** — narrow per-decision agents (Inventory Buffer, PO Creation, ATP, Forecast Baseline, Demand Sensing, Order Tracking, Rebalancing, and others) — are pre-trained on a synthetic generic corpus generated by the platform itself, then warm-started per-site at go-live and walked through a three-phase curriculum. Inference latency target: <10ms. **Tier agents** — Strategic S&OP GraphSAGE, Tactical domain tGNNs, Operational Site Coordinator (GATv2 + GRU) — cannot be warm-started generically because their purpose is to learn the customer's network topology; they are trained per-customer on a discrete event simulator running the customer's actual supply chain DAG.

**The chess-engine training pattern.** Before any customer agent makes a live decision, the platform builds a digital twin of the customer's DAG, configures deterministic ERP-logic heuristics (base-stock-like ordering, lead-time-aware lot sizing, safety-stock allocation by percentage of on-hand, supplier-reliability-weighted re-order) as Phase-1 teachers, calibrates stochastic distributions (demand CV, lead-time CV) to history, and runs a curriculum-driven scenario sweep across the twin in TRAINING mode (stochastic). The tier agents learn from the (state, action, outcome) trajectories — they see the heuristics' **output** but never the heuristics' **rules**. This is the load-bearing distinction. An agent that internalised the heuristic's rule could never beat the heuristic; by learning only from observed play across thousands of scenarios, the agent discovers interactions the rule cannot encode (lead-time × demand shape × supplier reliability × seasonal regime).

The scenario sweep stratifies across three difficulty tiers and four seasonal regimes:

- **Baseline** — real history replayed with small stochastic perturbations.
- **Single-event** — one disruption: supplier outage, capacity shock, lane collapse, lead-time inflation, NPI ramp, EOL wind-down, carrier strike, weather.
- **Compound** — two or three simultaneous adversarial events; tests cross-domain coordination.
- **Seasonal regimes** — peak / ramp-up / ramp-down / trough.

The curriculum shifts the mix over training, weighting heavier on baseline early (so the agent learns dominant dynamics first) and tilting toward single-event and compound disruption later (so it learns to recover). By go-live, the tier agents have observed hundreds of thousands of simulated decision points across thousands of scenarios on the customer's actual network.

**The TRM three-phase curriculum.** Each TRM walks the same three-phase progression at its own site, in order. Earlier phases never stop being usable; later phases add capability when their data threshold is reached.

| Phase | Method | Data threshold | Always available |
|---|---|---|---|
| 1 — Engine imitation | Behavioural cloning on ERP-logic engine | None (uses synthetic corpus pre-train) | Yes |
| 2 — Context learning | Supervised on planner overrides labelled GENUINE by the override classifier | ~500+ expert decisions | Activates when data permits |
| 3 — Outcome optimisation | Conservative offline RL on BSC reward | ~1000+ outcome records | Activates when data permits |

**The reward signal.** The Phase 3 reward is **Balanced Scorecard (BSC) utility on actual business outcomes** — cost, service level, inventory efficiency, supply smoothness — minus penalties for capacity or SLA violations. Agents are not rewarded for matching what a human would have done; they are rewarded for outcomes the business cares about.

**Foundation.** Tiny Recursive Models (Jolicoeur-Martineau, *Less is More: Recursive Reasoning with Tiny Networks*, arXiv 2510.04871). GraphSAGE (Hamilton, Ying, Leskovec, NeurIPS 2017). Heterogeneous-edge graph encoders (Schlichtkrull et al., R-GCN, ESWC 2018). GATv2 (Brody, Alon, Yahav, ICLR 2022). Discrete event simulation as a training environment for RL: well-established in operations research (Law 2014); the contribution here is its application as the teacher-and-twin substrate for chess-engine-style agent training on a supply chain DAG. The chess-engine pattern itself: AlphaZero (Silver et al., *Science* 2018); EPFL Tokamak (Degrave et al., *Nature* 2022); LOXM (Vyetrenko & Xu, NeurIPS WS 2019); Wayve's published architecture papers (Hawke et al., 2020; Wayve technical reports 2023–2025).

**Operational implication.** Day-one performance matches or exceeds the ERP-heuristic baseline because the agents have already seen hundreds of thousands of decision points on the customer's network in simulation. The agents are not bootstrapped from zero; they arrive trained, calibrate against live operations in the first weeks, and continue to improve under AIIO governance. The post-go-live retraining cadences are TRMs daily, Tactical tGNNs daily, Site Coordinator hourly, Strategic GraphSAGE weekly (defaults; per-tenant overrides apply).

**Failure modes.** First, simulator-reality gap. If the twin's stochastic distributions (demand CV, lead-time CV) are miscalibrated against history, the agents trained on the twin will be miscalibrated against reality. Mitigation: explicit calibration step in the provisioning pipeline (Phase 1, step 3) that fits the stochastic distributions to historical operational data, followed by a held-out trajectory regression test. Second, the teacher-ceiling problem. If the ERP-logic teacher is genuinely bad on a particular decision class, the Phase 1 behavioural-cloning floor is bad; the agent must then climb above the teacher through Phases 2 and 3, which requires data. We accept this and surface it explicitly: decisions in which the teacher is known weak (typically: novel product introductions, multi-tier sourcing rebalancing under correlated supplier risk) take longer to graduate from Decision Support to Decision Automation. The system measures and reports this; the AIIO graduation logic uses it. Third, the override-classifier dependency. Phase 2 context learning requires the override classifier (Section 3.6) to label overrides as GENUINE vs. COMPENSATING. If the classifier is wrong, Phase 2 learns from the wrong signal. Mitigation: classifier-calibration validation against a held-out set of labelled overrides; ongoing back-test against BSC outcomes.

### 3.2 Pillar — Causal AI (twin as structural causal model)

**Technical claim.** The digital twin, in PLAN_PRODUCTION mode with physical invariants enforced at runtime, *is* a structural causal model in Pearl's sense. Counterfactual replay through the twin *is* causal inference, not statistical correlation. A well-calibrated twin lets the system answer *do*-questions ("what happens if I intervene to do X?") rather than just observational questions ("what tends to happen when X is observed?").

**The justification — why this is not "causal washing."** The twin encodes the physics of how supply chain decisions propagate to outcomes: lead times, capacity constraints, BOM explosions, allocation rules, inventory dynamics, transit-time distributions, queue disciplines. These are structural mechanisms in the technical Pearl sense (Pearl, *Causality* 2009; Pearl, *The Book of Why* 2018), not learned correlations or attention masks. The twin's causal validity derives from the physics it encodes. This is the same argument that legitimates electrical circuit simulators, finite-element analysis, and the EPFL tokamak controller as structural causal models — the simulator implements the structural mechanisms, the do-operator is execution of the simulator with one variable held to an intervention value. The legitimate critiques of ML-labelled "causal" work (Schölkopf, *Proc. IEEE* 2022; Bareinboim talks 2023–2024) target methods that infer causal structure from correlational data via learned masks. The twin does not do this. The twin's structural mechanisms are coded, not learned (the *parameters* of those mechanisms — lead-time distributions, capacity values — are learned, but the structural form is not).

**The honest caveats are about implementation completeness, not theoretical foundation.** Three caveats, all about how complete the twin's coverage is:

1. **Twin coverage.** The twin does not natively model every outcome class. Customer churn dynamics, working-capital tax timing, cash-conversion-cycle effects, and supplier-portfolio risk shifts are outside the twin's structural model. For those outcomes, Tier 3 statistical estimators (below) are the appropriate tool.
2. **Twin parameter calibration.** The structural form is coded; the parameters (lead-time CV, capacity bounds, transit-time distributions) are learned from history. If the history is unrepresentative of future regimes, the parameters are wrong and the causal answers are wrong. Mitigation: conformal coverage drift detection (Section 3.7) catches parameter staleness as it appears.
3. **The Tier 2 implementation today is a naive substitute, not a twin replay.** Today's `agent_counterfactual_reward` channel substitutes the agent's recommended action into the *observed* environment and re-scores; the twin is not re-simulated under the swapped decision. This is a useful per-decision delta for override-effectiveness calibration but it is *not* a structural counterfactual. Full twin replay is on the near-term roadmap.

**The three-tier impact assessment architecture.**

**Tier 1 — Direct observation (LIVE TODAY).** Clean event-level outcomes with a single decision behind them: PO arrival vs. promise, on-time delivery vs. commitment, line fill vs. requested, ATP commitment honoured vs. realised. Impact is the difference between promised and observed; attribution is unambiguous because no other agent decision could have changed this specific event's outcome. Observable in the ERP change-data-capture stream the moment the underlying event happens. Drives the per-decision BSC reward signal that feeds Phase 3 outcome optimisation.

**Tier 2 — Twin-based counterfactual replay (NAIVE TODAY, FULL TWIN REPLAY ON ROADMAP).** Aggregate state outcomes where many decisions interact: inventory level at a site on day 30, capacity utilisation on a constrained resource over a shift, fill-rate across a customer segment over a quarter. These outcomes cannot be measured against any single decision because *many* decisions interact to produce them. The right attribution method is twin replay: take the actual decision history, swap the agent's decision under test for the heuristic baseline (or the planner's override), replay the twin forward from the swap point to the same future time, diff the aggregate state. The difference is, by construction, the causal impact — Pearl's do-operator executed on the structural causal model the twin represents. Today's implementation: the naive substitute described above. Roadmap: multi-decision block replay (attribute a coherent policy change as a single unit), multi-step horizon replay (aggregate state metrics over the planning horizon), and integration with the BSC reward function so the Phase 3 outcome optimisation can train on twin-replay-derived counterfactuals.

**Tier 3 — Statistical causal estimators on observational data (ROADMAP).** Outcomes the twin does not natively model: customer churn dynamics, cash conversion cycle, working-capital timing, supplier-portfolio risk shifts. The right tool is observational causal inference: Bayesian structural time-series methods in the style of Google's CausalImpact (Brodersen et al., *Annals of Applied Statistics* 2015), conditional average treatment effect (CATE) estimators, X-learners (Künzel et al., *PNAS* 2019), synthetic-control methods. These methods don't need a twin to run, but they benefit enormously from one: the twin replay from Tier 2 acts as a validation oracle, letting the system check that a longitudinal causal estimator agrees with the structural model on outcomes the twin *does* cover.

**Why three tiers, not one.** The three tiers fail in different ways. Tier 1 fails when the outcome isn't a clean event. Tier 2 fails when the twin's coverage is incomplete. Tier 3 fails when the observational data is thin, noisy, or confounded by unobserved variables. By routing each metric to the tier that can credibly measure it, the BSC reward function consumes the most trustworthy number for every outcome. Skill is told from luck on every metric.

**Foundation.** Pearl, *Causality* (Cambridge University Press, 2009; 2nd ed.); Pearl, *The Book of Why* (Basic Books, 2018). Bareinboim & Pearl, "Causal inference and the data-fusion problem," *PNAS* 2016. Schölkopf, "Causality for Machine Learning," *Proc. IEEE* 2022. For Tier 3: Brodersen, Gallusser, Koehler, Remy, Scott, "Inferring causal impact using Bayesian structural time-series models," *Annals of Applied Statistics* 2015; Künzel, Sekhon, Bickel, Yu, "Metalearners for estimating heterogeneous treatment effects using machine learning," *PNAS* 2019.

**Operational implication.** Causal impact attribution is not optional infrastructure; it is what keeps the autonomous system honest. An autonomous system that learns from correlation will eventually reinforce the wrong behaviours — keep expediting when it shouldn't, keep building safety stock that isn't needed, keep making decisions that look good in hindsight but don't actually cause better outcomes. Causal AI is the mechanism by which Azirella can claim that an agent is improving and mean it.

**Failure modes.** Three honest ones. First, twin calibration. The Tier 2 causal claim is contingent on the twin's structural mechanisms being well-calibrated against reality. If they aren't, the causal answers are wrong. Mitigation: conformal coverage drift detection (Section 3.7) catches calibration drift; the regression guard (Section 3.5 — actually 4.5 in the head-by-head specification) prevents miscalibrated retraining from being deployed. Second, the Tier 2 implementation gap. The roadmap-vs-today gap is real and must be surfaced honestly to customers and investors; we do not claim Tier 2 capability beyond what is built. Third, the network-causal-inference SUTVA problem. Standard potential-outcomes inference assumes no spillover; supply chains *are* spillover. For Tier 3 estimators, this requires the network-causal-inference literature (Ogburn, Sofrygin, Aronow) rather than vanilla CATE. The Tier 3 roadmap explicitly incorporates network-causal-inference adjustments.

### 3.3 Pillar — Conformal Prediction (the inference-time uncertainty primitive)

**Technical claim.** Every agent decision in Autonomy carries a distribution-free likelihood guarantee via conformal prediction. Conformal P10/P50/P90 bands wrap every plan at inference time. The digital twin's PLAN_PRODUCTION mode is *enforced* to be deterministic — any stochasticity knob left on raises a runtime error. Monte Carlo is used only for training data generation (Section 3.4) and for conformal calibration set construction (below).

**Why conformal, not Monte Carlo, at inference.** Three reasons.

1. **Cost economics.** Monte Carlo plan generation requires running the twin under many noise realisations per plan (typically 100–1,000); conformal bands require one deterministic forward pass plus a lookup against a pre-computed calibration set. Cost per plan is reduced by 2–3 orders of magnitude. At enterprise scale (thousands of plans per day), the cost difference is decisive.
2. **Auditability.** A conformal interval has a documented coverage guarantee derived from the specific calibration set used to construct it. Every interval is traceable to its calibration set and its conformity score — an audit trail regulators and procurement reviewers can verify. Monte Carlo bands depend on the noise model assumed, which is typically unverified.
3. **Coverage drift detection as the regime-shift trigger.** Conformal coverage is independently monitored against realised outcomes. Coverage drift becomes the platform's regime-shift detector (Section 3.7).

**Calibration procedure.** A held-out set of (state, decision, outcome) tuples, refreshed on a rolling window, is maintained per Mondrian group (Vovk et al.). Current groups: supplier age (new < 6 months, mature ≥ 6 months), SKU lifecycle stage (NPI, growth, mature, EOL), regime classification (normal, demand-shock, supply-shock). Within-group calibration sets are maintained separately; this provides closer-to-conditional coverage than pure marginal CP (Romano, Barber, Sabatti & Candès, "With Malice Toward None," 2020).

For regression outputs (forecasts, lead-time predictions), the conformity score is the absolute residual scaled by a learned heteroscedasticity factor (Romano, Patterson & Candès, *Conformalized Quantile Regression*, NeurIPS 2019). For classification-style outputs (Strategic link prediction, Execution anomaly detection), the conformity score is 1 − predicted probability of the true class.

At inference, the head produces a point prediction; the corresponding Mondrian group's calibration scores compute a 1−α interval. Default α = 0.1 (90% coverage), recalibrated quarterly against realised coverage on a separate validation window.

**Adaptive update under shift.** During regime-shift detection (an explicit upstream test against the calibration set's recency-weighted moments), the system switches to ACI-style online α adaptation (Gibbs & Candès 2021), implemented per DtACI (Bhatnagar et al. 2023) for multi-rate adaptation. ACI guarantees long-run average coverage regardless of shift severity; the trade-off is that during the early phase of a regime change, interval widths balloon for several steps until α_t catches up. This is the architecturally correct behaviour — do not act autonomously when the world has just changed — but it is an inference-cost spike that must be planned for, not surprised by. The platform surfaces this as a "wide-interval regime" alert to operators.

**Risk-controlled threshold setting.** For decisions where coverage guarantees are insufficient and the routing threshold must guarantee a bounded *loss* (not just bounded coverage), the system applies conformal risk control (Angelopoulos, Bates, Fisch, Lei & Schuster, ICLR 2024). The bounded loss is operationally meaningful: expected expediting cost above a threshold, expected commit-failure rate above a threshold.

**Foundation.** As cited in §2.5 above.

**Operational implication.** Every output of the system has a known, auditable confidence interval. The interval is the trigger for AIIO posture: narrow interval → autonomous action permitted; wide interval → escalate to Decision Augmentation for planner inspection. This makes the system's autonomy auditable to regulators and defensible to procurement reviewers — every autonomous decision has a documented quantitative basis for being autonomous, and a documented threshold at which it would return to human governance.

**Failure modes.** Three to surface honestly. First, marginal-vs-conditional coverage. CP gives marginal guarantees; the new SKU and the new supplier — exactly where escalation is most valuable — get worse-than-marginal coverage. Mitigation: Mondrian group-conditional calibration (above). Second, calibration-set drift. A calibration set collected in 2024 is not exchangeable with 2026 traffic. Mitigation: rolling calibration windows with documented half-life. Third, multiple-testing exposure. Marginal coverage 1−α implies α × N expected miscoverages per cycle when the system makes N simultaneous decisions; for thousands of operational decisions per cycle, that is a non-trivial number. Mitigation: conformal risk control (above) bounds an arbitrary loss directly.

### 3.4 Pillar — Digital Twin (the substrate)

**Technical claim.** The digital twin is the simulator on which the chess-engine training runs, the structural causal model on which Tier 2 counterfactual replay runs, the data source for conformal calibration set construction, and the deterministic planning engine in PLAN_PRODUCTION mode. Four jobs, one substrate.

**Two modes, one engine.** The twin runs in two modes against the same underlying engine.

- **TRAINING mode (stochastic).** Monte Carlo across 1,000+ scenarios per training run, with the stochastic distributions (demand CV, lead-time CV, supplier-reliability) sampled from their calibrated forms. Generates the (state, action, outcome) trajectories the tier agents train on, and the conformal calibration set construction data.
- **PLAN_PRODUCTION mode (deterministic).** Stochasticity knobs locked to zero; physical invariants enforced at runtime. Generates planning outputs whose uncertainty is quantified by conformal bands at inference, not by re-simulating under noise. Any attempt to leave a stochasticity knob on in PLAN_PRODUCTION raises a runtime error — enforced as a platform invariant.

**Structural invariants enforced at runtime.** Flow conservation, capacity bounds, BOM consistency, lead-time non-negativity, inventory non-negativity, allocation feasibility — these are enforced as platform invariants every time the twin steps forward. A twin step that would violate an invariant raises an error rather than producing a physically impossible state. This is what makes the causal claim in Section 3.2 defensible. The invariants are encoded; the data is what fits.

**Construction from customer DAG.** The twin is constructed from the customer's supply chain DAG (sites, products, BOMs, lanes, capacities) ingested from ERP during the provisioning pipeline. Stochastic distributions (demand CV, lead-time CV, supplier on-time-delivery) are calibrated to history. No customer's twin is generic; every twin is the customer's actual operating reality. The provisioning pipeline (Phase 1, Foundation) runs these steps:

1. Ingest SC DAG from ERP.
2. Build digital twin; configure ERP-logic heuristics as Phase-1 teachers.
3. Calibrate stochastic distributions to history.

**Operational implication.** The substrate is the unifying object. Without it, the chess-engine training has no environment, the causal claim has no structural model, the conformal calibration has no Monte Carlo source, and the planning inference has no deterministic engine. Building the twin is the load-bearing engineering project of the platform.

**Failure modes.** The twin's coverage is incomplete by construction — some outcome classes (customer churn dynamics, cash conversion cycle) are not in the twin's structural model. Tier 3 statistical estimators (Section 3.2) cover these. The twin's parameters can drift; conformal coverage drift detection (Section 3.7) catches this. The twin's invariants can be too strict if the customer's actual operations include legitimate physical-rule exceptions (negative-inventory plays via consignment, for example); we accommodate these as explicit invariant relaxations in the twin configuration, not as universal exceptions.

### 3.5 Composition — Production-function-aware tier agents (TPG + Leontief-GNN inside the encoders)

**Technical claim.** The tier agents (S&OP GraphSAGE, tactical tGNNs, Site Coordinator) compose the TPG inventory module (Chang et al. AAAI 2025) and the Leontief-GNN input-injection mechanism (Zhang et al. *Frontiers* 2026) inside their graph encoders. The TPG attention matrix learns the production function from observed transactions; the Leontief input injection propagates signal through the learned structure at every layer. The tier agents are physics-informed without being hand-coded — they discover the BOM-equivalent and use it as inductive bias in the same forward pass.

**Why this composition is the contribution.** TPG (the discovery half) + Leontief-GNN (the application half) close a loop that neither paper makes alone. TPG learns the A matrix; Leontief-GNN assumes A is known and uses it as architectural prior. Azirella's tier agents learn A via TPG, propagate via Leontief-GNN. The composition is, to our knowledge, novel as of mid-2026.

**Composition with the other pillars.** The production-function-aware tier agents are the heart of the AI Agents pillar (3.1). Their training data is generated by the Digital Twin (3.4). Their outputs carry conformal bands (3.3). Their structural reasoning is the substrate for Tier 2 causal replay (3.2): the production function discovered by TPG is precisely the structural mechanism through which a do-intervention propagates.

**Operational implication.** Counterfactual queries on the supply side become tractable. "What happens if we lose supplier X?" applies a shock to the learned production function and propagates the result through the Leontief expansion as a forward pass — sub-second at typical network sizes, vs. hours for simulation-based answers from current planning vendors.

**Failure mode.** TPG assumes input-output linearity in the production function (transformations are weighted sums of inputs). Real manufacturing has non-linear yields, batch effects, and substitution rules. The TPG paper acknowledges this (§7). We mitigate with explicit modelling of substitution rules in the twin's structural invariants (the substitution behaviour is coded, not learned) and with non-linear extensions of the attention matrix where the data supports it. Practical degradation under non-linear yields is an open empirical question; Section 6 (forthcoming) will report results.

### 3.6 Composition — The override classifier as the gating mechanism

**Technical claim.** Planner overrides do not directly retrain any model. An **override classifier** routes every override to one of three destinations based on the override's structure and context:

- **GENUINE override** — the planner had information the system did not. Routed as a context-learning label to the relevant TRM (Phase 2 of the curriculum) and as a feature signal to the Site Coordinator if the pattern indicates a structural change.
- **COMPENSATING override** — the planner was working around a system limitation. Escalated to the tactical tGNN for retraining; *not* treated as a positive label for the TRM.
- **GOVERNANCE-ONLY** — the override is informative for tracking per-planner effectiveness but does not represent a learnable training signal (e.g., overrides driven by external policy changes that the system would not be expected to predict).

A separate **Bayesian posterior over per-planner override effectiveness** runs continuously, fed by the naive Tier 2 counterfactual today and by full twin replay on the roadmap. The posterior is used for governance dashboards and TRM training-weight calibration (overrides from planners with stronger track records get more weight in the context-learning loss). The posterior **does not feed the training loop directly**. The separation between governance signal and training signal is architectural, not stylistic.

**Why this is novel.** Most planning-vendor "human-in-the-loop" architectures train directly on planner overrides. This is wrong in two ways: it treats every override as evidence the system was wrong (when in reality overrides often *compensate* for missing context), and it treats every planner as equally informative (when in reality planner effectiveness varies dramatically). The override classifier + Bayesian-posterior-as-governance separation is, to our knowledge, absent from both the published academic literature and the documented architecture of every commercial planning vendor.

**Composition with the other pillars.** The override classifier sits between the AIIO control plane and the AI Agents pillar (3.1). It consumes conformal interval widths from Pillar 3.3 (overrides on high-uncertainty decisions get different routing weights than overrides on low-uncertainty decisions). It produces the labelled training signal for the TRM Phase 2 curriculum. The Bayesian posterior it feeds is the governance surface for AIIO posture graduation.

**Failure mode.** Classifier accuracy is the load-bearing dependency. A misclassified override (GENUINE labelled as COMPENSATING, or vice versa) feeds the wrong training signal. Mitigation: classifier calibration validation against a held-out set of human-labelled overrides; ongoing back-test against BSC outcomes (if an override classified GENUINE produced a worse outcome than the system's recommendation, the classifier learns to be more conservative); periodic human review of borderline cases.

### 3.7 Composition — Coverage drift as the regime-shift detector

**Technical claim.** The default retraining cadences are TRMs daily, tactical tGNNs daily, Site Coordinator hourly, S&OP GraphSAGE weekly. These cadences are defaults; what overrides them is **conformal coverage drift**. If the predictor promised 90% coverage and observed coverage on recent decisions falls materially below it, the retraining cadence accelerates and the relevant tier of agents recalibrates. Coverage drift becomes the platform's regime-shift detector.

**The escalation chain.** If retraining at one tier cannot close the drift — a structural change like a supplier permanently doubling lead times — the failure escalates upward. The execution-level TRM cannot fix policy; the tactical tGNN re-optimises buffer levels; the strategic GraphSAGE re-evaluates network design. The escalation chain runs automatically, with the AIIO control plane surfacing the escalation event to operators.

**Composition with the other pillars.** Coverage drift consumes the conformal calibration output (3.3). It triggers retraining of the AI Agents pillar (3.1) on data generated by the Digital Twin (3.4). It is the closed-loop mechanism that keeps the system calibrated as customer operations evolve.

**Operational implication.** The platform stays calibrated as customer operations evolve without explicit human intervention. The retraining cadences are reactive (driven by measured drift) rather than scheduled-and-hope.

**Failure mode.** If coverage drift detection is too sensitive, retraining churns. If too insensitive, calibration drifts unnoticed. Mitigation: the drift threshold is a learned parameter, tuned against a downstream alert-quality objective (false-positive retraining cost vs. false-negative miscalibration cost). The threshold is set per Mondrian group and adapted over time.

---

---

## 4. The head-by-head specification

This section specifies the architecture in operational detail. We describe the digital twin substrate, then each of the four agent families — Strategic S&OP GraphSAGE, Tactical domain tGNNs, Operational Site Coordinator, per-decision TRMs — by (a) input representation, (b) architecture, (c) output type and consumers, (d) training objective, (e) retraining cadence and inference-latency budget, (f) the failure mode each guards against.

### 4.1 The digital twin substrate

**Graph specification.** A heterogeneous temporal graph G = (V, E, X, T) instantiated from the customer's ERP-resident DAG:

- **V** (nodes), typed: *firm* (suppliers, customers, focal-enterprise sites), *product* (raw material, sub-assembly, finished good), *site* (manufacturing plant, distribution centre, warehouse), *lane* (origin-destination transit edges treated as nodes for capacity and lead-time attribution).
- **E** (edges), typed: *transacts-with* (firm → firm), *produces* (firm → product), *consumes* (firm → product as input), *located-at* (firm → site), *transits-via* (site → lane → site). Edge weights are time-varying.
- **X** (node features), per-type feature vectors with financial, capacity, and master-data attributes.
- **T** (temporal), every edge and feature has a timestamp; the graph state at time *t* is the union of all edges and features with timestamp ≤ *t*.

**Two interface modes.**

- **TRAINING mode interface.** Accepts a scenario specification (initial state, exogenous draws for stochastic distributions, time horizon, scenario class — baseline / single-event / compound) and runs the twin forward, emitting the (state, action, outcome) trajectory at decision-cadence granularity. Used by the chess-engine training loop and by the conformal calibration set construction. Stochastic distributions are sampled from their calibrated forms; ERP-logic heuristics are evaluated by the teacher module at each decision point unless overridden by an agent under test.
- **PLAN_PRODUCTION mode interface.** Accepts a planning request (current state, agent decision sequence under evaluation, horizon) and runs the twin forward deterministically. Any stochasticity knob attempted to be set raises `TwinStochasticityInProductionError`; the runtime invariant is enforced at the configuration-validation step before twin execution. Outputs are deterministic forward-propagated state trajectories.

**Structural invariants enforced at runtime.** Flow conservation (sum of inflows = sum of outflows + inventory delta at every node); capacity bounds (production ≤ capacity, transit ≤ lane capacity); BOM consistency (production of *p* requires non-negative inventory of each *q* in BOM(*p*) at the rate W_P[*p*, *q*]); lead-time non-negativity; inventory non-negativity; allocation feasibility (sum of allocated quantities ≤ available quantity). Each invariant is a guard in the twin's step function; a step that would violate any invariant raises an error rather than producing an invalid state.

**Provisioning** (one-time per customer):

1. Ingest SC DAG from ERP — sites, products, BOMs, lanes, capacities.
2. Build the twin; configure ERP-logic heuristics as Phase-1 teachers.
3. Calibrate stochastic distributions (demand CV, lead-time CV, supplier on-time-delivery) to history.

**Inference latency.** PLAN_PRODUCTION mode targets sub-second per planning request at typical network sizes (thousands of suppliers, millions of products, tens of millions of historical transactions). TRAINING mode batches scenarios for throughput; a full provisioning sweep (hundreds of thousands of decision points across thousands of scenarios) completes in hours, not days.

### 4.2 Strategic S&OP GraphSAGE

**Input.** The full customer DAG with aggregated weekly consensus features (8-quarter window). Edge and node features include forecast aggregates, capacity utilisation, supplier reliability posteriors, and Tier-1 direct-attribution outcome history.

**Architecture.** A heterogeneous GraphSAGE encoder (Hamilton, Ying, Leskovec, NeurIPS 2017) extended per Schlichtkrull's R-GCN (ESWC 2018) for typed edges, with TPG inventory-module attention (Chang et al. AAAI 2025) and Leontief input-injection (Zhang et al. *Frontiers* 2026) layered into the encoder. Output heads: a per-firm criticality scorer (MLP over the windowed node embedding) and a structural link-prediction head (bilinear over pairs of firm embeddings) for the Brintrup-style supply-network-visibility output.

**Output and consumers.** Per-firm criticality scores (probability that the firm is on the dependency path of a stockout under a basket of perturbations), per-firm-pair link probabilities (existing and predicted future supply relationships), per-scenario summary statistics on disruption propagation paths. Consumers: scenario-planning workbench, network-redesign optimiser, supplier-portfolio reviewer. The Strategic head feeds an external optimisation layer (typically a robust stochastic program or scenario-based MILP); it is an oracle for the optimisation, not a planner.

**Training objective.** A two-component loss:

1. Link-prediction binary cross-entropy on held-out historical link formations and dissolutions (the Brintrup baseline).
2. Decision-focused regret on the downstream network-redesign optimisation problem (Section 5.1). This is the load-bearing component — the head is graded on the quality of the redesign decisions it enables.

**Retraining cadence and inference latency.** Default retraining: weekly. Coverage drift detection can accelerate to twice-weekly during regime shifts. Inference budget: 10 seconds per single-scenario query, 2 minutes per full multi-scenario sweep.

**Failure mode.** Strategic-layer data is sparse — roughly 40 quarterly observations across a decade. We mitigate by warm-starting the Strategic head from the operational backbone's embeddings (which see dense data) and fine-tuning on the sparse strategic targets. If data starvation persists, the head falls back to a Bayesian variant (Gaussian process over the embedding space) that produces wider conformal intervals and escalates to slower (Tier 3) reasoning. This is acceptable at the strategic horizon — decisions take quarters.

### 4.3 Tactical domain tGNNs

**Input.** The customer DAG with a 26-week multi-resolution time encoding (weekly + monthly bins). Per-domain instantiations cover: capacity allocation, inventory positioning, supplier risk, lead-time prediction, S&OP roll-up to the Strategic head.

**Architecture.** Per-domain temporal GNNs. The base architecture is a TGN-style memory module (Rossi et al. 2020) with the heterogeneous GraphSAGE + TPG + Leontief composition as the message-passing operator. The decoder is a natively-multivariate distributional forecaster (Moirai-style; Woo et al. 2024), producing joint predictive distributions over per-node quantities at horizons matching the planning cycle.

**Output and consumers.** Joint distributional forecasts of demand, lead-time, capacity, and supplier reliability. Consumers: S&OP workbench, capacity allocation optimiser, multi-echelon inventory positioning solver (Clark-Scarf / Graves-Willems variants take the distributional outputs as input).

**Training objective.** A two-component loss:

1. Negative log-likelihood under the distributional forecast (proper scoring rule).
2. Decision-focused regret on the downstream multi-echelon inventory optimisation problem (Section 5.2). Load-bearing component.

**Retraining cadence and inference latency.** Default retraining: daily on the previous day's transactions. Coverage drift detection can accelerate to twice-daily. Inference budget: 2 seconds for a full tactical refresh across the customer's product-site portfolio.

**Failure mode.** Per BUILDSYS '25, natively-multivariate transformer-style forecasters dominate STGNNs in dense-data regions and underperform in sparse-data regions. The tactical tGNNs are positioned for the moderate-density regime that typifies tactical horizons (weekly aggregation across the customer's product portfolio). For sparse regions (long-tail SKUs, new suppliers), the forecasts route through the spatial-correlation pathway (the graph encoder draws more strongly from neighbour embeddings); for dense regions the natively-multivariate pathway dominates. The routing is data-condition-aware and learned at calibration time.

### 4.4 Operational Site Coordinator (GATv2 + GRU)

**Input.** The local site subgraph and a rolling 7-day event-stream window at full resolution. Cross-TRM activity at the site (per-TRM decision rates, conformal interval widths, override frequencies) is part of the input.

**Architecture.** A graph attention network v2 encoder (GATv2; Brody, Alon, Yahav, ICLR 2022) over the site subgraph, followed by a GRU temporal encoder over the event window. The encoder produces a per-site urgency-modulation vector that scales TRM decision priorities.

**Output and consumers.** Per-site urgency-modulation vectors (which TRM should run first, which decisions should escalate, where local capacity is at risk). Consumers: the TRMs (which read their urgency weighting from the Coordinator), the AIIO control plane (which uses the Coordinator's urgency × likelihood × conformal-width signal for routing).

**Training objective.** A three-component loss:

1. Disruption propagation prediction accuracy on historical shock events (Tier-1-observable cascade outcomes).
2. Supplier-reliability calibration (predicted on-time-delivery probability should match empirical rate per Mondrian group).
3. Decision-focused regret on operational outcomes (expediting cost, customer-commitment fulfilment rate). Load-bearing.

**Retraining cadence and inference latency.** Default retraining: hourly. Coverage drift detection can accelerate to every 15 minutes during regime shifts. Inference budget: 100 milliseconds per query.

**Failure mode.** Streaming inference at this latency requires incremental graph-update infrastructure. Silent embedding drift is the relevant failure mode: incremental updates accumulate small errors that, over event sequences, deviate from the full-batch embedding. Mitigation: periodic full-batch revalidation (every 4 hours), explicit drift metrics that page on threshold breach, and conformal coverage drift detection as the second safety net (a drifting embedding produces wider conformal intervals before it produces wrong decisions).

### 4.5 Per-decision TRMs

**Input.** Per-decision state (the specific decision context — a PO to issue, an inventory buffer to set, an ATP commitment to make). The relevant subgraph from the Site Coordinator's embedding store is the context.

**Architecture.** Tiny Recursive Models (Jolicoeur-Martineau, *Less is More*, arXiv 2510.04871) — 7M-parameter, two-layer networks that represent an intermediate "thought" as a latent vector and recursively refine both the candidate answer and the latent thought through repeated forward passes. The recursion does the heavy lifting that depth would otherwise do. The TRM family includes Inventory Buffer, PO Creation, ATP, Forecast Baseline, Demand Sensing, Order Tracking, Rebalancing, and others.

**Output and consumers.** Committed decisions at the execution edge — order quantities, buffer levels, commit dates, replenishment quantities, sourcing splits. Consumers: the APS/MPS execution layer, the order-management system, the exception workbench.

**Training objective.** The three-phase curriculum (Section 5.4):

1. Phase 1 — behavioural cloning on the ERP-logic engine (always available).
2. Phase 2 — context learning on planner overrides labelled GENUINE by the override classifier (~500+ expert decisions).
3. Phase 3 — conservative offline RL on BSC reward (~1000+ outcome records).

**Retraining cadence and inference latency.** Default retraining: daily. Coverage drift can accelerate to twice-daily or four-times-daily on the affected TRM. Inference budget: <10ms per decision.

**Failure mode.** The TRM's compactness (7M parameters) prevents it from absorbing arbitrarily long-tail context. Decisions that require reasoning over context the TRM has not seen at training time escalate via conformal interval width to the Site Coordinator (for cross-TRM context) and, if still uncertain, to the tactical tGNN (for structural rethinking). The escalation chain is the same as the coverage-drift escalation chain (Section 3.7).

### 4.6 Cross-tier coordination

The four agent families do not coordinate directly. They share the twin's representation of operational reality and the conformal-coverage signal. Coordination happens at the AIIO control plane: the control plane consumes outputs from all four families plus the conformal interval width attached to each output, and routes each resulting decision through the Decision Support / Augmentation / Automation graduation based on the routing matrix (urgency × likelihood × conformal width) and the measured override-effectiveness for that decision class.

A worked example: a customer order arrives at the ATP TRM. The TRM produces a commit response with a conformal P10/P50/P90 band of ±3 days. The AIIO control plane consumes this output, checks the routing matrix for "ATP commit with ±3 days conformal width," and finds that this decision class has graduated to Automation for the customer-account class of the requester. The system commits the order autonomously. The (decision, outcome) tuple is captured as a Tier-1 attribution event feeding the BSC reward signal for the next TRM retraining cycle.

In the same scenario with a wider conformal interval (±8 days, above the automation threshold), the control plane routes to Decision Augmentation. A planner sees the recommendation, the interval, and the reasoning trace, and either approves or overrides. The override is routed through the override classifier (Section 3.6) to GENUINE / COMPENSATING / GOVERNANCE-ONLY, and the appropriate training-signal channel is updated.

---

## 5. Training objectives in detail

This section specifies the loss formulations that drive the architecture: the BSC reward signal, the three-phase TRM curriculum, the decision-focused losses per tier, the conformal calibration procedure, the override-classifier training, and the Experiential Knowledge update rule.

### 5.1 The Balanced Scorecard (BSC) reward signal

The reward signal across all chess-engine-trained agents is the BSC utility on actual business outcomes:

```
R_BSC(s, a, outcome) = w_cost · cost(s, a, outcome)⁻¹
                    + w_service · service_level(s, a, outcome)
                    + w_inventory · inventory_efficiency(s, a, outcome)
                    + w_smoothness · supply_smoothness(s, a, outcome)
                    − P_capacity · violations_capacity(s, a)
                    − P_SLA · violations_SLA(s, a)
```

where:

- **cost** is the realised total cost (purchase + holding + expediting + obsolescence) over the relevant outcome horizon.
- **service_level** is the realised fill-rate against customer commitments.
- **inventory_efficiency** is realised days-of-supply against target with directional weighting (over-target penalised more than under-target during low-velocity regimes, and vice versa).
- **supply_smoothness** is the negative variance of week-over-week order volume to suppliers, capturing the "bullwhip-suppression" objective.
- **violations_capacity** is the count of capacity-constraint violations the decision induced.
- **violations_SLA** is the count of customer SLA breaches the decision induced.

Weights **w** are configured per tenant at provisioning (Phase 4, step 14 — executive briefing on BSC weights). Penalties **P** are typically large coefficients that act as soft constraints.

**Why BSC, not predictive accuracy.** Agents trained on forecast accuracy minimise prediction error; agents trained on BSC reward minimise the cost of being wrong. A forecast that is 5% off but in the direction the business can absorb is worth more than a forecast that is 2% off in a direction that causes a stockout. The BSC reward bakes in the asymmetry the business actually cares about.

**Decision-focused learning grounding.** The BSC reward is operationally specific instantiation of decision-focused learning (Donti, Amos, Kolter, NeurIPS 2017; Elmachtoub & Grigas, *Management Science* 2022; Mandi et al. *JAIR* 2024 survey). The downstream optimisation problem against which regret is measured is the multi-period operational planning problem; the BSC weights define the cost function. We accept the empirical caveats from the DFL literature: decision-focused training does not uniformly beat two-stage predict-then-optimise (Vanderschueren et al. *EJOR* 2024); its wins are largest under model misspecification and small data, which is the supply-side regime. Training cost is 10–1000× two-stage (Kotary et al. IJCAI 2021 survey); we offset with batched solver calls, warm-starts, and curriculum scheduling that introduces the optimiser progressively rather than from epoch zero.

### 5.2 Decision-focused regret per tier

The downstream optimisation problem differs per tier; the decision-focused loss is the regret of the agent-induced decision against the perfect-information optimum.

**Strategic head:** loss is regret on the network-redesign optimisation problem. For LP-relaxation-amenable formulations, SPO+ (Elmachtoub & Grigas, *Management Science* 2022) is the differentiable surrogate. For fully integer formulations (combinatorial supplier portfolio composition), perturbed optimisers (Berthet, Blondel, Teboul, Cuturi, Vert, Bach, NeurIPS 2020) provide unbiased gradients with variance reduction via control variates.

**Tactical heads:** loss is regret on the multi-echelon inventory program (Graves-Willems formulation) or the multi-period capacity allocation LP. We use cvxpylayers (Agrawal et al., NeurIPS 2019) for the inventory positioning component and perturbed optimisers for capacity allocation with binary capacity-on/off decisions.

**Operational head (Site Coordinator):** loss is regret on operational outcomes — expediting cost incurred unnecessarily, customer-commit failures, allocation rebalancing cost. For the dynamic supplier scoring sub-head, loss is allocation-regret with predicted vs. realised supplier reliability.

**TRMs:** loss is direct BSC reward on the per-decision outcome (Tier 1 attribution) or twin-replay counterfactual outcome (Tier 2, roadmap). Tier 3 estimators are used as supplemental signal for outcomes the twin does not cover.

### 5.3 The three-phase TRM curriculum

Each TRM walks the same three-phase progression at its own site, in order. Earlier phases never stop being usable; later phases add capability when their data threshold is reached.

**Phase 1 — Engine imitation (always available).** Behavioural cloning on the deterministic ERP-logic engine. Loss is cross-entropy between the TRM's predicted action distribution and the engine's chosen action across the customer's pre-go-live simulation trajectories (hundreds of thousands of decision points). Activation: immediate at go-live.

**Phase 2 — Context learning (~500+ GENUINE overrides).** Supervised learning where planner overrides labelled GENUINE by the override classifier serve as expert labels. Loss is cross-entropy between the TRM's predicted action and the planner's actual override action, weighted by the planner's Bayesian posterior effectiveness score. Activation: when the customer has accumulated ~500 GENUINE overrides for the TRM's decision class.

**Phase 3 — Outcome optimisation (~1000+ outcome records).** Conservative offline RL on BSC reward. Algorithm: conservative Q-learning (Kumar et al. NeurIPS 2020) with the BSC reward as the value function and the Phase-2-learned policy as the behaviour prior. The "conservative" element bounds the deviation from the Phase-2 policy, preventing the agent from exploiting reward-model errors on out-of-distribution actions. Activation: when the customer has accumulated ~1000 outcome records for the TRM's decision class.

**Why three phases, not one.** Cold-start: Phase 1 gives a competent floor without live data. Mid-tenure: Phase 2 incorporates the planner's expertise without requiring outcome measurement (overrides are typically available before outcomes are observable). Mature: Phase 3 optimises against actual business outcomes once enough are observed. The phases compose; later phases do not replace earlier ones — they add a more sophisticated loss term to a stable foundation.

### 5.4 Conformal calibration procedure

Calibration sets are constructed and maintained per Mondrian group (Vovk et al.; Romano, Barber, Sabatti & Candès 2020). Current groups:

- **Supplier age:** new (< 6 months observed) vs. mature (≥ 6 months).
- **SKU lifecycle stage:** NPI (new product introduction), growth, mature, EOL.
- **Regime classification:** normal, demand-shock, supply-shock.

Within-group calibration sets are maintained on a rolling 90-day window for tactical and operational heads, 8-quarter window for the Strategic head. Conformity score: heteroscedasticity-scaled absolute residual (Romano, Patterson & Candès, *Conformalized Quantile Regression*, NeurIPS 2019) for regression outputs; (1 − predicted-probability-of-true-class) for classification-style outputs.

At inference: the head produces a point prediction; the corresponding Mondrian group's calibration scores compute a 1−α prediction interval. Default α = 0.1 (90% coverage), recalibrated quarterly against realised coverage on a separate validation window.

**Adaptive update under shift.** During regime-shift detection (an explicit upstream test against the calibration set's recency-weighted moments), the system switches to ACI-style online α adaptation (Gibbs & Candès 2021) implemented per DtACI (Bhatnagar et al. 2023). ACI guarantees long-run average coverage regardless of shift severity.

**Risk-controlled threshold setting.** Where the routing trigger must guarantee a bounded loss (not just bounded coverage), the system applies conformal risk control (Angelopoulos et al., ICLR 2024). The bounded loss is operationally meaningful — expected expediting cost above a threshold, expected commit-failure rate above a threshold.

**Audit trail.** Every interval is traceable to its calibration set and its conformity score. The platform persists the calibration set version, the conformity score, and the realised coverage at decision time as part of the Decision Stream record. This is the audit trail that makes autonomous decisions defensible.

### 5.5 The override classifier

The classifier consumes (decision, override, context) tuples and produces a label in {GENUINE, COMPENSATING, GOVERNANCE-ONLY}.

**Features.** The agent's recommended action; the planner's actual action; the conformal interval width at decision time; the time elapsed between recommendation and override; the planner's recent override patterns; the operational state at decision time (capacity utilisation, recent disruption signals, NPI flags); the textual reason the planner supplied (encoded via a small text encoder).

**Training.** Initially trained on a labelled set of human-classified overrides (the customer's own planners review a sample of overrides during the calibration phase, labelling each as GENUINE / COMPENSATING / GOVERNANCE-ONLY). The classifier is then updated quarterly against back-tested outcomes: if an override classified GENUINE produced a worse BSC outcome than the system's original recommendation, the classifier moves toward the COMPENSATING boundary on similar cases.

**Output and consumers.**

- **GENUINE → context-learning channel** for the relevant TRM (Phase 2 label) and feature-signal for the Site Coordinator if the pattern indicates structural change.
- **COMPENSATING → escalation channel** for the tactical tGNN (retraining trigger); not treated as a positive label for the TRM.
- **GOVERNANCE-ONLY → governance dashboard channel** only; does not feed any training loop.

**Bayesian posterior on per-planner effectiveness.** A separate posterior over each planner's override-effectiveness runs continuously. The posterior consumes Tier-1 direct-attribution outcomes today and Tier-2 twin-replay counterfactuals on the roadmap. It is read by the AIIO governance dashboards and used to weight context-learning losses (overrides from planners with stronger track records weight more heavily). It does not feed the override classifier or the training loop directly — the separation between governance signal and training signal is architectural.

### 5.6 Experiential Knowledge update rule

Every override captured by AIIO produces a tuple:

```
(s, D_proposed, conformal_interval, D_chosen, classifier_label, outcome, override_effectiveness)
```

where:

- *s* is the state at decision time (the full backbone embedding of the relevant subgraph plus the input features that drove the recommendation).
- *D_proposed* is the system's proposed decision; *D_chosen* is the decision actually executed.
- *conformal_interval* is the routing-trigger interval at decision time.
- *classifier_label* ∈ {GENUINE, COMPENSATING, GOVERNANCE-ONLY}.
- *outcome* is the realised result measured at the appropriate horizon (Tier 1 today; Tier 2 twin-replay on roadmap; Tier 3 longitudinal estimator on roadmap).
- *override_effectiveness* is a signed scalar measuring whether *D_chosen* outperformed *D_proposed* on the realised outcome.

The Experiential Knowledge corpus is the union of these tuples across customers and time. It updates the system in two distinct ways:

**Training-signal feedback** (routed by classifier_label, weighted by override_effectiveness and the planner's posterior). GENUINE overrides feed TRM Phase 2 context learning. COMPENSATING overrides feed tactical tGNN retraining. GOVERNANCE-ONLY overrides feed the dashboards only.

**AIIO graduation update.** Override-rate and override-effectiveness aggregated per decision class drive the graduation logic. A decision class graduates from Decision Support to Decision Augmentation when its override rate stabilises and its override-effectiveness becomes non-negative. It graduates from Augmentation to Automation when its override rate falls below threshold *and* its measured BSC outcome quality is above threshold for a sustained period (current target: 4 quarters of monotonic improvement). Thresholds are reviewed annually against business outcomes.

### 5.7 The regression-guard mechanism

Every candidate retrained checkpoint is evaluated against the current production model on a held-out trajectory set before deployment. The held-out set covers the last 30 days of operational decisions (or the last 4 weeks of tactical / 8 weeks of strategic). The candidate is promoted if and only if:

1. Average BSC reward on the held-out set is at least as good as the current model.
2. Conformal coverage on the held-out set is within 2 percentage points of the target.
3. Tail BSC reward (worst 10% of outcomes) is no worse than the current model.

Condition (3) is the load-bearing safety check — a candidate that improves average performance but worsens the tail is rejected. Without it, the chess-engine pattern can produce agents that play more aggressively in the average case and catastrophically in the worst case. The regression guard prevents this.

If the candidate fails any check, it is discarded and the current production model is retained. The next retraining cycle proceeds normally. Repeated regression-guard failures on a tier trigger an escalation — the failure cannot be closed at this tier; the next-higher tier (or human review) takes over.

---

## 6. Benchmarks

This section specifies the benchmark methodology and the published baselines against which the architecture is evaluated. Customer-data benchmark results will be reported in a separate addendum as customer permissions and pilot completion permit.

### 6.1 Benchmark framework

Benchmarks are run against three classes of comparison:

1. **Published academic baselines** on standard datasets (where the architecture's components have direct precedents).
2. **Incumbent vendor systems** on customer data, where customer permissions permit and the vendor system is currently in use.
3. **Internal ablations** isolating the contribution of each pillar and composition.

Metrics are decision-quality-first (BSC regret, Tier-1 direct-attribution outcomes) supplemented by predictive-quality metrics (forecast MAPE, link-prediction MRR / MAP) where the architecture's components map to published benchmarks that report them. Customer-data benchmarks emphasise decision-quality metrics; published-baseline benchmarks include predictive metrics for direct comparison.

### 6.2 Published baselines

**Sparse-vs-dense routing logic (BUILDSYS '25 reproduction).** We reproduce the ETH/USC benchmark of VAR, GRU, Transformer, GRUGCN, TGCN, Chronos, Moirai, TimesFM across varying spatial density and sampling frequencies. The Azirella architecture's data-condition-aware routing is evaluated against the published per-regime accuracy curves. The expected finding: Azirella's routing achieves accuracy within 1% of the best per-regime model across all regimes, vs. a 5–15% gap for any single-model baseline. Status: reproduction in progress; results in addendum.

**Production-function inference (TPG paper benchmarks).** We evaluate the TPG inventory-module attention matrix's recovery of synthetic-ground-truth BOMs against the published TPG benchmarks (Chang et al. AAAI 2025 §5). The added Leontief input-injection should not improve BOM recovery (TPG already handles this) but should improve downstream prediction accuracy on conserved-quantity tasks (e.g., Scope 3 emission imputation, per Zhang et al. *Frontiers* 2026).

**Strategic head link-prediction (Brintrup automotive-network benchmark).** We evaluate the Strategic GraphSAGE's link-prediction accuracy on the published Kosasih & Brintrup automotive supply network dataset, comparing against the GDES (Aziz et al.) 93.84% AUC baseline. The Azirella variant adds the TPG + Leontief composition; expected outcome: marginal improvement (1–3%) on link prediction, with a larger improvement on counterfactual edge-removal disruption propagation (Tier-2-style queries).

**Decision-focused benchmarks (PyEPO suite).** We evaluate the decision-focused regret formulations against the PyEPO benchmark library (Tang & Khalil, *INFORMS Journal on Computing* 2024). PyEPO covers shortest-path, knapsack, TSP, and other combinatorial tasks; the Azirella SPO+ / perturbed-optimiser implementations are evaluated against PyEPO's reference implementations.

### 6.3 Customer-data benchmarks

Where customer pilot data permits, we run head-to-head comparisons against the incumbent planning system on:

- BSC reward delta on held-out operational decisions over the pilot horizon.
- Decision velocity (time from signal to committed action) for tier-one decision classes.
- Override-effectiveness improvement quarter-over-quarter during the Augmentation phase.
- Decision-portfolio coverage growth as decisions graduate from Support → Augmentation → Automation.

These metrics map directly to the four validation milestones in the Operating Thesis. Customer-data results are reported in a separate confidential addendum with anonymisation and explicit customer-permission caveats.

### 6.4 Internal ablations

Per-pillar ablations isolate the contribution of each architectural element:

- **Pillar 1 ablation (no chess-engine training):** TRMs trained directly on the ERP-logic heuristic without the DES scenario sweep. Expected outcome: Day-1 performance unchanged (the TRM matches the heuristic); growth above the heuristic baseline absent or slow.
- **Pillar 2 ablation (no twin-as-SCM):** Tier-2 counterfactual replay replaced by purely observational causal estimators throughout. Expected outcome: causal attribution remains valid on Tier-1 outcomes but degrades sharply on Tier-2-class outcomes (inventory levels, fill-rates).
- **Pillar 3 ablation (Monte Carlo at inference):** Conformal P10/P50/P90 bands replaced by Monte Carlo plan generation under noise. Expected outcome: inference cost rises 100–1000×; auditability degrades; coverage drift detection no longer functional.
- **Pillar 4 ablation (no PLAN_PRODUCTION mode invariants):** Structural invariants treated as soft penalties rather than runtime errors. Expected outcome: physically infeasible plans appear in long-horizon outputs; downstream optimiser rejection rate rises.
- **Composition 3.5 ablation (no TPG + Leontief in tier-agent encoders):** Tier agents trained on the same DES data but without the production-function-aware composition. Expected outcome: tactical forecast accuracy degrades 5–15% on multi-tier supplier scenarios; disruption propagation predictions miss higher-order effects.
- **Composition 3.6 ablation (overrides directly train):** Override classifier removed; all overrides feed Phase 2 context learning directly. Expected outcome: TRM Phase 2 learns from COMPENSATING overrides, which represent system limitations rather than missing context, degrading TRM performance on the structural cases the COMPENSATING overrides should have escalated.
- **Composition 3.7 ablation (no coverage drift trigger):** Retraining strictly on calendar cadence. Expected outcome: calibration drift in regime shifts goes undetected for up to a full cadence cycle; BSC reward degrades during shifts.

Ablation results will be reported in the same addendum as the published-baseline reproductions.

---

## 7. References

Organised by pillar and composition. Citations are conceptually stable; some 2024–2026 venue attributions require final verification before publication.

### 7.1 Pillar 1 — AI Agents

- Silver, D., et al. "A general reinforcement learning algorithm that masters chess, shogi, and Go through self-play." *Science* 362(6419): 1140–1144, 2018.
- Degrave, J., et al. "Magnetic control of tokamak plasmas through deep reinforcement learning." *Nature* 602: 414–419, 2022.
- Hamilton, W. L., Ying, R., Leskovec, J. "Inductive Representation Learning on Large Graphs" (GraphSAGE). NeurIPS 2017.
- Schlichtkrull, M., Kipf, T. N., Bloem, P., van den Berg, R., Titov, I., Welling, M. "Modeling Relational Data with Graph Convolutional Networks" (R-GCN). ESWC 2018.
- Brody, S., Alon, U., Yahav, E. "How Attentive are Graph Attention Networks?" (GATv2). ICLR 2022.
- Rossi, E., Chamberlain, B., Frasca, F., Eynard, D., Monti, F., Bronstein, M. "Temporal Graph Networks for Deep Learning on Dynamic Graphs" (TGN). ICML 2020 workshop / arXiv 2006.10637.
- Kumar, A., Zhou, A., Tucker, G., Levine, S. "Conservative Q-Learning for Offline Reinforcement Learning." NeurIPS 2020.
- Jolicoeur-Martineau, A. "Less is More: Recursive Reasoning with Tiny Networks." arXiv 2510.04871, 2025.
- Law, A. M. *Simulation Modeling and Analysis*, 5th ed. McGraw-Hill, 2014. (DES foundations.)

### 7.2 Pillar 2 — Causal AI

- Pearl, J. *Causality: Models, Reasoning, and Inference*, 2nd ed. Cambridge University Press, 2009.
- Pearl, J., Mackenzie, D. *The Book of Why*. Basic Books, 2018.
- Bareinboim, E., Pearl, J. "Causal inference and the data-fusion problem." *PNAS* 113(27): 7345–7352, 2016.
- Schölkopf, B. "Causality for Machine Learning." *Proceedings of the IEEE* 110(5): 612–634, 2022.
- Brodersen, K. H., Gallusser, F., Koehler, J., Remy, N., Scott, S. L. "Inferring causal impact using Bayesian structural time-series models." *Annals of Applied Statistics* 9(1): 247–274, 2015 (CausalImpact).
- Künzel, S. R., Sekhon, J. S., Bickel, P. J., Yu, B. "Metalearners for estimating heterogeneous treatment effects using machine learning." *PNAS* 116(10): 4156–4165, 2019 (X-learner).

### 7.3 Pillar 3 — Conformal Prediction

- Vovk, V., Gammerman, A., Shafer, G. *Algorithmic Learning in a Random World*. Springer, 2005.
- Lei, J., G'Sell, M., Rinaldo, A., Tibshirani, R. J., Wasserman, L. "Distribution-Free Predictive Inference for Regression." *JASA* 113(523): 1094–1111, 2018.
- Romano, Y., Patterson, E., Candès, E. "Conformalized Quantile Regression." NeurIPS 2019.
- Romano, Y., Barber, R. F., Sabatti, C., Candès, E. "With Malice Toward None: Assessing Uncertainty via Equalized Coverage." *Harvard Data Science Review* 2020.
- Barber, R. F., Candès, E., Ramdas, A., Tibshirani, R. J. "Conformal prediction beyond exchangeability." *Annals of Statistics* 51(2): 816–845, 2023.
- Huang, K., Jin, Y., Candès, E., Leskovec, J. "Uncertainty Quantification over Graph with Conformalized Graph Neural Networks." NeurIPS 2023 (CF-GNN).
- Gibbs, I., Candès, E. "Adaptive Conformal Inference Under Distribution Shift." NeurIPS 2021.
- Bhatnagar, A., Wang, H., Xiong, C., Bai, Y. "Improved Online Conformal Prediction via Strongly Adaptive Online Learning." ICML 2023 (DtACI).
- Angelopoulos, A. N., Bates, S., Fisch, A., Lei, L., Schuster, T. "Conformal Risk Control." ICLR 2024.
- Angelopoulos, A. N., Bates, S. "Conformal Prediction: A Gentle Introduction." *Foundations and Trends in ML* 16(4): 494–591, 2023.

### 7.4 Pillar 4 — Digital Twin and supply-side foundations

- Chang, S., Zou, X., et al. "Learning Production Functions for Supply Chains with Graph Neural Networks." AAAI 2025 / arXiv 2407.18772 (TPG).
- Zhang, et al. "Leontief-GNN: Physics-Informed Graph Neural Networks for Scope 3 Emissions Imputation." *Frontiers in Energy Research* 13: 1811386, 2026.
- Kosasih, E. E., Brintrup, A. "A machine learning approach for predicting hidden links in supply chain with graph neural networks." *International Journal of Production Research* 60(17): 5380–5393, 2022.
- Aziz, A., Kosasih, E. E., Griffiths, R., Brintrup, A. "Graph Double Exponential Smoothing for Dynamic Link Prediction" (GDES).
- BUILDSYS '25 paper (ETH/USC, Nov 2025) — benchmark of VAR, GRU, Transformer, GRUGCN, TGCN, Chronos, Moirai, TimesFM across spatial density and sampling frequency regimes. Venue: BuildSys '25 proceedings; verify exact citation.

### 7.5 Decision-focused learning (Composition / training objective)

- Donti, P., Amos, B., Kolter, J. Z. "Task-based End-to-End Model Learning in Stochastic Optimization." NeurIPS 2017.
- Amos, B., Kolter, J. Z. "OptNet: Differentiable Optimization as a Layer in Neural Networks." ICML 2017.
- Agrawal, A., Amos, B., Barratt, S., Boyd, S., Busseti, E., Moursi, W. "Differentiable Convex Optimization Layers" (cvxpylayers). NeurIPS 2019.
- Wilder, B., Dilkina, B., Tambe, M. "Melding the Data-Decisions Pipeline: Decision-Focused Learning for Combinatorial Optimization." AAAI 2019.
- Elmachtoub, A. N., Grigas, P. "Smart 'Predict, then Optimize'." *Management Science* 68(1): 9–26, 2022.
- Berthet, Q., Blondel, M., Teboul, O., Cuturi, M., Vert, J.-P., Bach, F. "Learning with Differentiable Perturbed Optimizers." NeurIPS 2020.
- Mandi, J., Kotary, J., Berden, S., Mulamba, M., Bucarey, V., Guns, T., Fioretto, F. "Decision-Focused Learning: Foundations, State of the Art, Benchmarks and Future Opportunities." *JAIR* 80: 1623–1701, 2024.
- Tang, B., Khalil, E. B. "PyEPO: A PyTorch-based End-to-End Predict-then-Optimize Library for Linear and Integer Programming." *INFORMS Journal on Computing* 36(2): 525–541, 2024.
- Vanderschueren, T., Verdonck, T., Baesens, B., Verbeke, W. "Predict-then-optimize or Predict-and-optimize? An empirical evaluation of cost-sensitive learning strategies." *European Journal of Operational Research* 2024.
- Kotary, J., Fioretto, F., Van Hentenryck, P., Hooker, J. "End-to-end Constrained Optimization Learning: A Survey." IJCAI 2021.

### 7.6 Operating model (Operating Thesis cross-references)

- Patterson, D., Ma, L. "Challenges and Research Directions for Large Language Model Inference Hardware." arXiv 2601.05047, 2026.
- LeCun, Y. "A Path Towards Autonomous Machine Intelligence." Position paper, 2022.
- Meta AI. "V-JEPA 2." 2025.
- LeWorldModel paper. March 2026.
- DeepSeek V3/V4 technical reports.

### 7.7 Verification notes

The following items have conceptually stable claims but venue attributions that should be verified by a final fact-check pass against Google Scholar / Semantic Scholar before publication: Sun et al. "Temporal decision-focused learning" (NeurIPS 2024); Ferber et al. "SurCo" (ICML 2025); BUILDSYS '25 paper exact citation; Aziz et al. GDES exact venue and DOI; Zhang et al. *Frontiers* 2026 paper DOI. The pre-2024 references in the bibliography are stable.

---

## 8. Roadmap and capability maturity

This section specifies what is built today, what is in pilot or near-term roadmap, and what is research-stage, applied across the Four Pillars and three compositions. The Investment Thesis §8 mirrors this with commercial framing.

### 8.1 Today vs. roadmap, by pillar

| Pillar / Composition | Built today | Near-term roadmap | Research-stage |
|---|---|---|---|
| **Pillar 1 — AI Agents** | TRMs warm-started from generic corpus; tier agents trained on customer DAG via DES with ERP-logic teachers; three-phase TRM curriculum; <10ms TRM inference latency; daily/hourly/weekly retraining cadences | Multi-customer transfer learning on TRM warm-start corpus; per-tenant cadence auto-tuning | Recursive-reasoning extensions to TRMs for multi-step planning; agent-to-agent negotiation protocols |
| **Pillar 2 — Causal AI** | Tier 1 direct attribution; twin in PLAN_PRODUCTION and TRAINING modes with structural invariants; naive Tier 2 substitute (`agent_counterfactual_reward`); Bayesian posterior over per-user override effectiveness | Full Tier 2 twin replay (multi-decision blocks, multi-step horizons); twin replay integrated into BSC reward training; Tier 3 statistical estimators (CausalImpact, CATE, X-learners) | Causal-aware policy optimisation (training TRMs directly against Tier 2 twin replay); network-causal-inference extensions for SUTVA violations |
| **Pillar 3 — Conformal Prediction** | P10/P50/P90 bands at inference; Mondrian group-conditional calibration; coverage-drift-as-retraining-trigger; conformal risk control on tier-one decisions | Online ACI / DtACI adaptive update under regime shift across all heads; conformal prediction for the override classifier itself; per-decision-class coverage tuning | Conformal generative modelling for plan-space exploration; conformal prediction over graph-structured outputs in the link-prediction head |
| **Pillar 4 — Digital Twin** | DES on customer DAG; PLAN_PRODUCTION (deterministic) and TRAINING (stochastic) modes; structural invariants enforced at runtime; stochastic distribution calibration; provisioning pipeline | Twin extensions to upstream supplier sub-tier (Brintrup-style visibility integration); twin calibration against multi-modal data (IoT, voice, document signals) | Federated twin construction across multi-customer deployments (compatible with the Altana-AI federated-learning pattern) |
| **Composition 3.5 — Production-function-aware tier agents** | TPG inventory module + Leontief input injection in tier-agent encoders; learned production function from observed transactions | Non-linear yield extensions to the production function attention matrix; substitution-rule modelling in twin invariants | Coupling of the learned production function with explicit BOM data where available; cross-customer production-function transfer learning |
| **Composition 3.6 — Override classifier** | Three-label classifier (GENUINE / COMPENSATING / GOVERNANCE-ONLY) trained on customer-labelled sample; Bayesian posterior on per-planner effectiveness | Active-learning improvement of the classifier (planners review only borderline cases); per-planner classifier personalisation | Causal-aware classifier (training on Tier 2 twin-replay counterfactuals rather than back-tested outcomes) |
| **Composition 3.7 — Coverage drift as regime trigger** | Drift detection per Mondrian group; retraining cadence acceleration on drift; tier escalation when retraining cannot close drift | Predictive drift forecasting (anticipating drift before it crosses threshold); cross-customer drift signal aggregation | Drift-aware curriculum scheduling in chess-engine training |

### 8.2 Dependency analysis

**The load-bearing dependencies** that gate near-term roadmap items:

- **Tier 2 full twin replay** depends on the twin's structural invariants being expressive enough to capture the customer's actual operational complexity. Where the twin's coverage is incomplete (Tier 3 outcomes), the Tier 2 implementation does not extend; the Tier 3 statistical estimators are the correct path. This is articulated honestly to customers and prospects.
- **Tier 3 statistical estimators** depend on the data-pipeline observability of longitudinal inputs (decision history, contextual variables, outcome measurement at long horizons). The data model captures these today; the estimator implementations are the remaining work.
- **Cross-customer transfer learning on TRM warm-start corpus** depends on customer permissions for federated training data. The architectural pattern follows Altana AI's federated-learning model; the legal and contractual structure for cross-customer transfer is the remaining work.
- **Non-linear production-function extensions** depend on empirical evaluation of where linearity assumptions break in real customer manufacturing data. This is the highest-priority open empirical question in the architecture; results in the benchmark addendum (Section 6).

### 8.3 Risk register

Three architectural risks that, if materialised, would require structural rework rather than incremental adjustment:

1. **Twin calibration ceiling.** If the twin's structural invariants cannot capture the customer's actual operational complexity even after best-effort calibration, the Tier 2 causal claim degrades to scenario simulation. Mitigation: explicit Tier 3 fallback for outcomes the twin does not cover; regression-guard rejection of retrained agents that exploit twin-misspecification.
2. **Conformal coverage breakdown under extreme distribution shift.** ACI guarantees long-run average coverage but not coverage in any specific window. Under extreme shift (a structural change that invalidates the past 90 days of calibration data), coverage can drop sharply before recovering. Mitigation: explicit "wide-interval regime" alert that routes virtually all decisions to Decision Augmentation during the recovery window; this is the architecturally correct behaviour but the inference-cost spike must be operationally planned for.
3. **Override classifier drift.** A persistent misclassification pattern can pollute the TRM Phase 2 context-learning signal. Mitigation: classifier retraining on customer-labelled samples quarterly; back-test validation against BSC outcomes; human escalation when classification confidence is low.

### 8.4 Capability maturity by validation milestone

The four validation milestones from the Operating Thesis map to the Four Pillars + compositions as follows:

| Operating Thesis milestone | Pillar / composition that delivers it | Status |
|---|---|---|
| Decision-portfolio coverage growth | Pillar 1 (AI Agents) + Composition 3.6 (override classifier) | Built today for tier-one decision classes; per-customer rollout in progress |
| World-model agent agreement under held-out shocks | Pillar 4 (Twin) + Composition 3.5 (production-function-aware tier agents) | Built today; benchmarks in Section 6 addendum |
| Override-effectiveness improvement quarter-over-quarter | Pillar 2 (Causal AI Tier 1) + Composition 3.6 | Built today via Tier 1 attribution; sharpens with Tier 2 twin replay on roadmap |
| Decision-velocity reduction from days to minutes | All four pillars + Composition 3.7 (coverage drift trigger) | Built today for tier-one decision classes; expansion to additional classes follows AIIO graduation |

The four milestones are the actual KPIs of the company; everything else is a leading indicator.

---

*End of draft, Sections 1–8. Subsequent revisions will incorporate the benchmark addendum (when customer pilot data permits), the venue-verification pass on 2024–2026 citations, and any architectural updates as the Tier 2 full-twin-replay implementation and the cross-customer transfer learning work progress.*
