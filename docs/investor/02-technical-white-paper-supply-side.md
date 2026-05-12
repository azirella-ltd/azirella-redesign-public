# Temporal Graphs for Manufacturing Supply Planning

## Technical Foundation for Azirella's Supply-Side Decision Stack

*A technical companion to "The Supply-Side Decision Stack" (Investment Thesis) and "Architecture Is the New Scale" (Operating Thesis). Aimed at technical due-diligence readers — CTO advisors, technical investment partners, principal engineers evaluating the architecture. Sections 1–3 of 8. Draft, 2026-05-12. Investor-confidential.*

---

## Abstract

We describe the architectural foundation for Azirella's supply-side decision stack: a single temporal-graph backbone that serves four planning horizons (Strategic, Tactical, Operational, Execution) through layer-specific heads with different update cadences, sharing a continuously-updated representation of operational supply reality. The architecture composes seven specific innovations: (1) one world model with four horizon-specific heads; (2) production-function-aware temporal graphs that both learn the production function (Chang et al., AAAI 2025) and use it as physics-informed prior (Zhang et al., Frontiers 2026); (3) uncertainty-triggered routing between fast and slow reasoning tiers using conformal prediction; (4) decision-focused training objectives rather than predictive accuracy; (5) the AIIO control plane governing progression from Decision Support to Decision Automation; (6) supply-side primacy through integration of four previously-disjoint academic threads; and (7) streaming TGN inference at operational scale. Each component has published foundations; the composition is novel.

This document covers Sections 1–3: the framing (why the temporal-graph foundation model literature does not yet serve supply planning), the technical convergence (the four research threads that together make this architecture buildable), and the architectural thesis (the seven innovations in detail). Sections 4–8 (architecture diagrams, head-by-head specifications, training objectives, benchmarks, references, roadmap) follow in subsequent revisions.

---

## 1. The mismatch between temporal-GNN research and supply planning

### 1.1 Why the published literature does not transfer cleanly

The temporal-GNN literature has been shaped by adjacent problems — traffic forecasting, social network dynamics, recommender systems, transaction fraud — none of which has the structural features that distinguish supply planning. Specifically:

- **Traffic networks** have stable topology, dense observations, and prediction horizons of minutes to hours.
- **Social networks** have noisy edges, no physical constraints, and prediction is mostly about link existence.
- **Recommendation graphs** have implicit feedback, no temporal causality, and a single-horizon objective (next click).
- **Fraud / transaction graphs** are anomaly-detection problems where the ground truth is binary and the temporal scale is uniform.

Supply chains have a different shape: sparse observations (most multi-tier transactions are unobserved by the buyer); hard physical constraints (you cannot ship what you cannot make); heterogeneous time scales (capacity decisions span years, replenishment spans days); and a prediction task that is **decision support**, not forecasting.

Most published TGN architectures — TGN (Rossi et al., 2020), TGAT (Xu et al., 2020), GraphMixer (Cong et al., 2023), DyRep (Trivedi et al., 2019), TGL (Zhou et al., 2022), ROLAND (You et al., 2022) — were designed for the first four contexts. When supply chain papers benchmark them, the results are typically mediocre, and the authors interpret this as "supply chains need better TGNs." The more honest read is that supply chains need *different* TGNs at each planning layer, because the layers have categorically different requirements.

### 1.2 The Strategic / Tactical / Operational / Execution layering

The architectural specification follows from the S/T/O/E layering of supply planning:

| Layer | Horizon | Decision class | Data condition | Architectural fit |
|---|---|---|---|---|
| Strategic | Years to decade | Network design, capacity strategy, sourcing footprint, M&A in the supply base | Sparse (~40 quarterly observations), regime shifts dominate | TGN as **oracle** for explicit optimisation; criticality and link-prediction outputs feed scenario planning |
| Tactical | Months to ~18mo | S&OP, capacity allocation, contract volumes, inventory positioning, NPI ramp curves | Moderate density (weekly), stable topology over horizon | TGN as **forecaster**; multi-resolution time encoder; distributional output; BOM as physics-informed prior |
| Operational | Days to weeks | MPS execution, scheduling, replenishment, ATP/CTP, expediting, allocation across customers | Dense (daily, event-driven), topology approximately stable | TGN as **belief state**; explicit inventory module; disruption propagation; dynamic supplier scoring |
| Execution | Minutes to hours | Order release, dispatch, real-time inventory allocation, exception handling | Event stream, near-real-time | TGN as **monitor**; anomaly detection on transaction stream; precomputed policies from upstream layers |

The layering is not a UX organisation principle. It is an architectural one. The four layers have categorically different data conditions, different update cadences, and different acceptable inference latencies — and therefore require categorically different head architectures over a shared backbone.

### 1.3 What this implies for an architecture

The same backbone can serve all four layers, *if* the architecture is designed correctly. That is the central claim. We make it precise in Section 3.

---

## 2. The supply-side technical convergence

Four research threads matured between 2024 and 2026. Three are supply-side specific. Together they are the technical basis for the architecture in Section 3.

### 2.1 Time-series foundation models

The 2024–2025 generation of TSFMs — Google's TimesFM (200M parameters, pretrained on 100 billion time points; Das et al., 2024), Tsinghua's Timer-XL (decoder-only with exogenous variables; Liu et al., 2025), Salesforce's Moirai (natively multivariate; Woo et al., 2024), Amazon's Chronos (Ansari et al., 2024) — achieves zero-shot accuracy on unseen domains that approaches supervised state-of-the-art.

For the supply-planning architecture, this means three things:

1. The per-node temporal forecast layer is now a commodity primitive. We use Moirai (natively multivariate) as our default per-node forecaster, with horizon-specific fine-tuning.
2. The competitive frontier has moved off forecasting accuracy. A capability that defined a decade of demand-planning differentiation is becoming undifferentiated.
3. The open research question — whether TSFMs generalise via learned temporal dynamics or via pattern memorisation — matters operationally for structural breaks (new SKUs, regime shifts, post-promo demand), where memorisation fails and reasoning is required. This is the rationale for the slow-thinking tier in Innovation #3.

### 2.2 Spatio-temporal foundation models for production graphs

The Temporal Production Graph (TPG) paper (Chang, Zou et al., AAAI 2025; arXiv 2407.18772) formalises supply chains as temporal graphs governed by **production functions**: firms receive input products, internally transform those inputs into outputs via a hidden production function, then ship outputs onward. Existing temporal GNNs treat time and structure as separable — you have a graph and time series on its nodes and edges. TPG inverts this: the temporal dynamics *are* the production function, and the production function determines which edges exist at each timestep.

The technical core (TPG §3.2, "inventory module") is the load-bearing innovation. Each firm has an explicit, time-varying inventory vector. Observed input transactions add to it; a **learned attention matrix** — the production function — subtracts from it. The loss penalises "inventory debt" (consuming inputs you don't have) and rewards consumption (avoiding the trivial all-zeros solution that would otherwise minimise the debt term).

This is, to our knowledge, the first published architecture that allows a learning system to discover bill-of-materials structure from observed transaction data without ever being given the BOM. For multi-tier networks where the BOM is a property of the supplier and not visible to the buyer, this is the only published path to operational reasoning over the network.

The TPG case study (paper §5.3) — generating multi-step transactions under simulated supply shocks — is the closest published demonstration of what an Azirella strategic-supervisor head would need to do.

### 2.3 Physics-informed propagation

The Leontief-GNN paper (Zhang et al., *Frontiers in Energy Research* 2026) addresses the complementary problem. Given a known production graph, how does material (or any conserved quantity) propagate through it? The Leontief input-output framework (Leontief, 1936; Nobel Prize 1973) gives a closed form: if A is the input-output coefficient matrix, the total downstream effect of an input shock is

```
(I − A)⁻¹ = I + A + A² + A³ + ...
```

i.e., the input itself plus the geometric series of upstream propagation through the production graph.

The architectural move is to replace the standard residual connection in a GNN — which adds the previous layer's output — with an **input-injection mechanism** that adds the original node features at every layer through a learned linear transformation. This mathematically mirrors the Leontief expansion: the model accumulates upstream propagation while preserving the original input signal.

The ablation result (paper Table 1) shows a 16% RMSE improvement over standard GraphSAGE on a Scope 3 emissions imputation benchmark. The benchmark is partially circular — labels are Leontief-generated, so a Leontief-structured architecture is advantaged by construction. The authors acknowledge this (paper §4.2). The architectural principle remains sound and generalises: bake propagation physics into the architecture rather than asking the model to discover it from gradient signal.

**Composition with TPG.** TPG learns the production function (the A matrix in Leontief notation) from observed transactions. Leontief-GNN assumes A is known and uses it as architectural prior. The composition closes the loop: we learn A via TPG and apply it via Leontief-GNN. Neither paper alone makes this move; the composition is the Azirella contribution.

### 2.4 Supply network visibility via link prediction

The Brintrup group at Cambridge (Institute for Manufacturing) has produced the most coherent body of supply-side machine learning work in the literature. The core insight, first articulated in Kosasih & Brintrup (2022): the supply chain visibility problem can be posed as a **link prediction** problem from machine learning, with GNNs detecting potential links unknown to the buyer.

The line of work has progressed:

- **Kosasih & Brintrup (2022)** — original GNN link prediction on a real automotive supply network.
- **Brockmann et al. (2022)** — extending the framework with richer node attributes.
- **Aziz et al. (Graph Double Exponential Smoothing)** — integrating GNNs with non-parametric double exponential smoothing for *dynamic* link prediction (predicting which supply edges will form in the future, not just which exist now). Reported AUC of 93.84% on dynamic link formation.
- **Kosasih et al.** — heterogeneous knowledge-graph representation with relational GCNs on a global automotive supply chain; first to demonstrate state-of-the-art link prediction using learnable heterogeneous-graph embeddings.
- **Aziz et al. (KDD Explorations)** — confidence-scored link predictions on an uncertain knowledge graph, which is the operationally important variant: a 0.6-probability link should drive different action than a 0.95-probability link.

The deployability claim is critical. During inference, the GNN only requires information from the local enclosing subgraph — aligned with the local-information constraints that practitioners actually face (no one has the full multi-tier network). This is what makes the approach usable in production, not just publishable.

### 2.5 The convergence: a single architecture from four threads

Independently, each thread is useful. Composed — visibility (Brintrup) discovers the graph; TPG learns the production function on it; Leontief-GNN propagates over it; TSFMs feed accurate temporal signal at each node — they are the technical basis for a single decision-centric supply planning system.

**The load-bearing empirical finding** comes from the BUILDSYS '25 paper (ETH/USC, Nov 2025), which benchmarks VAR, GRU, Transformer, two STGNNs (GRUGCN, TGCN), and three TSFMs (Chronos, Moirai, TimesFM) across varying spatial density and sampling frequencies. Two findings shape our architecture directly:

1. STGNNs outperform TSFMs when sensor deployments are sparse and sampling rate is moderate — they leverage spatial correlations via the encoded graph structure to compensate for limited coverage. *This is the supply-side condition.*
2. Natively-multivariate TSFMs (Moirai) outperform STGNNs in the high-density regime. Univariate TSFMs (TimesFM, Chronos) with naive aggregation do not. *This is the demand-side and operational-execution condition where signal density is high.*

The architectural implication is decisive: a single-model approach picks the wrong regime for at least half the supply chain. The right architecture **routes between models based on data conditions**. This is Innovation #3 — uncertainty-triggered routing — given empirical justification.

---

## 3. The seven innovations in detail

This section specifies the seven innovations that constitute the Azirella supply-side stack. Each subsection covers (a) the technical claim, (b) the published foundation, (c) how it composes with adjacent innovations, (d) what it enables operationally, and (e) the failure mode — where the innovation could be wrong, and how we would know.

### 3.1 Innovation #1 — One world model, four heads

**Claim.** A single temporal-graph backbone produces continuously-updated node embeddings for every node (firm, product, site, transit lane) in the supply network. Four horizon-specific heads consume those embeddings: a Strategic head producing criticality scores and link-prediction outputs (weekly update); a Tactical head producing distributional capacity and inventory forecasts (daily update); an Operational head producing disruption-propagation paths, ATP/CTP feasibility checks, and dynamic supplier scores (event-driven, sub-minute); an Execution head producing anomaly flags on every observed transaction. Four heads, four cadences, one shared perception system.

**Foundation.** The shared-backbone pattern is established in multi-task graph learning (e.g., PinSAGE for multi-target product recommendation, Hamilton et al. GraphSAGE 2017). The novelty for supply planning is the explicit mapping of horizons to head architectures, and the recognition that the same embedding can serve all four if the head architectures absorb the horizon-specific inductive biases.

**Composition.** Innovations #2 (production-function awareness) and #6 (supply-side primacy) are properties of the backbone; the other five innovations are head-level or control-plane-level. The backbone is the shared substrate; the heads specialise.

**Operational implication.** No vendor in the planning category maintains a shared world-model layer. Each plans against its own snapshot of operational reality, derived from its own ETL pipeline. The integration problem (consensus reconciliation, latency mismatches, conflicting forecasts across functional silos) is the dominant operational burden. A shared backbone removes that burden by construction.

**Failure mode.** If the four horizons require genuinely incompatible representational structure — e.g., if the latent space that captures multi-year regime shifts is unlearnable from the same data that captures hourly disruption events — the shared backbone collapses to one horizon and the others lose accuracy. We will know this is happening if held-out head-specific accuracy degrades as we add other heads to the training mix. We have a clean fallback: train horizon-specific backbones with cross-distillation. We do not expect to need it.

### 3.2 Innovation #2 — Production-function-aware temporal graphs

**Claim.** The backbone uses the TPG inventory module (Chang et al.) to learn the production function as a latent attention matrix, and uses the Leontief-GNN input-injection mechanism (Zhang et al.) to propagate signal through the learned structure. The architecture both discovers the BOM-equivalent and uses it as physics-informed prior.

**Foundation.** TPG (Chang, Zou et al., AAAI 2025); Leontief-GNN (Zhang et al., Frontiers 2026). The architectural composition — learn A via TPG, propagate via Leontief-GNN — is novel; neither paper alone closes the loop.

**Composition.** The production function is the latent structure that Innovations #1 (the backbone), #3 (the routing logic — uncertainty over the production function determines when the slow tier is needed), and #4 (decision-focused training — the production function makes counterfactuals computable) all depend on.

**Operational implication.** Counterfactual queries become tractable. "What happens if we lose supplier X?" requires applying a shock to a known production function and propagating the result. Most planning vendors answer this with simulation runs that take hours. With the learned production function and the Leontief expansion, the answer is a forward pass — sub-second at typical network sizes. This is the technical basis for the "decision velocity" KPI in the Operating Thesis.

**Failure mode.** TPG assumes input-output linearity in the production function (transformations are weighted sums of inputs). Real manufacturing has non-linear yields, batch effects, and substitution rules that may not be representable in a linear attention matrix. The TPG paper acknowledges this (§7). We have not yet measured the practical degradation; this is the highest-priority open empirical question in our architecture, and Section 6 of this paper (forthcoming) will report results.

### 3.3 Innovation #3 — Uncertainty-triggered routing between tiers

**Claim.** A fast operational tier (TRM-class recursive reasoner over the temporal graph) handles the majority of operational decisions. When the conformal prediction interval over the operational tier's output exceeds a threshold — meaning the model's uncertainty about its own answer is too high to act on autonomously — the decision is routed to a slow reasoning tier (LLM with the relevant subgraph and recent history in context). The routing trigger is **quantified, distribution-free, and auditable**.

**Foundation.** Tiny Recursive Models (Jolicoeur-Martineau, *Less is More*, arXiv 2510.04871) for the fast tier; conformal prediction for time-series and graphs (Foygel-Barber, Tibshirani, Lei; Wisniewski et al. for graph extension) for the routing trigger; reasoning-augmented LLMs (TimeOmni-1, ICLR 2026; slow-thinking RL on time-series base models) for the slow tier.

**Composition.** Innovation #1 (the backbone) feeds embeddings to both tiers. Innovation #4 (decision-focused training) governs both tiers' loss functions. The AIIO control plane (Innovation #5) consumes the conformal interval as its routing input.

**Operational implication.** Cost-per-decision is bounded by the proportion of decisions that escalate to the slow tier. With well-calibrated conformal coverage, this proportion is governed by the decision's actual difficulty, not by user behaviour or organisational hierarchy. The result is a planning system whose inference cost scales with decision complexity rather than user count — the inverse of every retrofit chat-on-planner system, whose cost scales with user volume regardless of decision value.

**Failure mode.** Conformal coverage guarantees are exchangeability-based; they degrade when the data distribution shifts. Supply chains have frequent regime shifts (new product launches, supplier qualification events, geopolitical disruptions). We mitigate with adaptive conformal methods (Gibbs & Candès 2021) and explicit shift-detection triggers. If the conformal interval widths systematically under-cover the true error during regime shifts, the routing logic fails open — too many decisions escalate, inference cost rises, but no incorrect autonomous decisions are made. This is the right direction for the failure to lean.

### 3.4 Innovation #4 — Decision quality, not forecast accuracy, as the optimisation target

**Claim.** Training objectives across the stack are **decision-focused losses** — downstream planning regret on a fixed optimisation problem — rather than predictive accuracy metrics (MRR, MAP, RMSE). A forecast is graded on the quality of the decision it enables, not on its distance to ground truth.

**Foundation.** Decision-focused learning (Wilder, Dilkina, Tambe, AAAI 2019; Donti, Amos, Kolter, NeurIPS 2017); predict-then-optimise paradigm (Elmachtoub & Grigas, 2021); the "smart predict-then-optimise" loss family.

**Composition.** This is the cross-cutting objective. Every head in Innovation #1 trains against a downstream planning problem appropriate to its horizon. The slow reasoning tier in Innovation #3 reasons toward a decision, not toward a prediction. The Experiential Knowledge captured by AIIO (Innovation #5) is the override-effectiveness signal that feeds back into the decision-focused loss.

**Operational implication.** Our benchmarks will look different from incumbent benchmarks. We report decision regret, not MAPE. We expect to underperform on conventional forecast accuracy in some segments and outperform on decision quality in those same segments — and we will design our customer-facing analytics to surface decision quality directly. The argument is that customers care about decisions; the analyst category cares about forecasts.

**Failure mode.** Decision-focused losses require differentiable downstream optimisation problems. Many supply-side problems are integer programs (which suppliers to source from, which orders to expedite) whose differentiable relaxations are loose. We mitigate with smooth relaxations (Berthet et al., NeurIPS 2020) and surrogate losses. If a particular decision class resists differentiable formulation, we fall back to score-function gradients (REINFORCE-style) with variance reduction — slower training, but no failure.

### 3.5 Innovation #5 — The AIIO operating loop

**Claim.** Automate, Inform, Inspect, Override, Measure, Learn — the control plane that governs every decision-output of the stack. Each decision is routed based on (a) urgency × likelihood (the routing matrix) and (b) measured override-effectiveness for decisions of its class. Decisions graduate from Decision Support (human in the loop) through Decision Augmentation (human on the loop) to Decision Automation (human out of the loop) based on data, not configuration.

**Foundation.** The Operating Thesis (Sections 4–5) details the AIIO framework in full. The supply-side specialisation is in the routing matrix — operational supply decisions graduate faster than strategic supply decisions because their decision-outcome feedback loops are tighter (hours vs. quarters), giving the override-effectiveness signal a faster convergence rate.

**Composition.** AIIO is the control plane above the perception system (Innovations #1, #2, #6) and below the user interface. It consumes uncertainty intervals from Innovation #3 (the conformal trigger), regret measurements from Innovation #4 (the decision-focused loss), and produces the Experiential Knowledge signal that compounds across decision cycles.

**Operational implication.** A planning system whose autonomy is governed by measured decision quality (not by an arbitrary trust threshold) is auditable, defensible, and improvable. This is the regulatory and procurement story: every autonomous decision has a measurable basis for being autonomous, and a measurable threshold at which it would be returned to human governance.

**Failure mode.** If override-effectiveness is gamed (e.g., users override every decision regardless of correctness, polluting the training signal), the graduation logic degrades. We mitigate with measurement of override outcomes — overrides whose outcomes are *worse* than the original decision are negative training signal, not positive. This is detailed in the Operating Thesis §6.

### 3.6 Innovation #6 — Supply-side primacy

**Claim.** We integrate four academic supply-side threads — visibility (Brintrup), disruption propagation (HG-DRA, causal-counterfactual GNN), production functions (TPG), and lead-time / supplier-reliability prediction (Reiners, Haubitz, Thonemann 2025) — into a single coherent perception layer. Each thread has been developed in isolation by a different academic group. None has been integrated commercially.

**Foundation.** Four published research threads, summarised in §2 above and cited individually in §6 (references, forthcoming).

**Composition.** Supply-side primacy is a property of the backbone (Innovation #1). The four threads feed different attribute channels of the same temporal graph: visibility feeds edge existence and confidence; disruption propagation feeds edge-weight dynamics under shock; production functions feed node-level transformation operators; lead-time prediction feeds edge-delay distributions.

**Operational implication.** A user query like "which of my tier-3 suppliers is at structural risk given the current shock to logistics costs?" is answerable as a single forward pass through the integrated perception layer, returning a ranked list with conformal confidence intervals on each ranking. No vendor in the planning category can answer this query natively today.

**Failure mode.** The integration is composition of public ideas — engineering risk dominates research risk. The failure mode is dilution: a perception layer that does each of the four threads less well than the specialist academic implementation. We mitigate with per-thread held-out benchmarks against the published baselines, and with continuous regression testing as the backbone evolves.

### 3.7 Innovation #7 — Streaming TGN inference at operational scale

**Claim.** The operational and execution heads (Innovation #1) update on event in sub-minute windows at the scale of typical mid-market manufacturers (thousands of suppliers, millions of products, tens of millions of historical transactions). Published TGN architectures and open-source TGN libraries do not currently support this latency at this scale.

**Foundation.** TGN (Rossi et al., 2020) memory module is theoretically streaming-compatible; in practice most open-source implementations require full-graph forward passes for inference. The production-quality streaming TGN tooling lags the research code badly. The closest deployable infrastructure is in the recommender-system literature (Pinterest's PinSAGE, LinkedIn's incremental graph updates) — adjacent but not directly applicable.

**Composition.** Innovation #7 is the engineering substrate that makes Innovation #1's four-cadence claim deployable. Without sub-minute incremental updates, the operational and execution heads collapse back to batch — and the system loses its operational-tier advantage over incumbent planners.

**Operational implication.** The streaming infrastructure — incremental graph updates, event-triggered embedding refresh, low-latency inference paths — is the single largest engineering investment in the Azirella stack. It is the moat with the longest catch-up time for a competitor.

**Failure mode.** Streaming inference correctness is harder to test than batch inference correctness. Embedding drift over event sequences can degrade silently. We mitigate with periodic full-batch revalidation (the streaming embeddings are checkpointed against a from-scratch batch computation every N hours), and with explicit drift metrics that page on threshold breach. The failure mode is not "wrong answers" but "embeddings that gradually accumulate drift" — fixable, monitorable, but a real engineering burden.

---

## What follows in this paper

*Sections 4–8 (drafted in subsequent iterations):*

- **Section 4. Architectural diagrams and the head-by-head specification** — formal description of each head's input embedding space, output type, training objective, and update cadence.
- **Section 5. Training objectives in detail** — the decision-focused loss formulations, the conformal calibration procedure, the Experiential-Knowledge update rule.
- **Section 6. Benchmarks** — held-out comparisons against BUILDSYS '25 baselines, TPG paper benchmarks, Brintrup automotive-network link prediction, decision-regret comparisons against incumbent planning systems where customer data permits.
- **Section 7. References** — full bibliography, organised by innovation.
- **Section 8. Roadmap and capability maturity** — what is built, what is in pilot, what is research-stage; with associated risk and dependency analysis.
