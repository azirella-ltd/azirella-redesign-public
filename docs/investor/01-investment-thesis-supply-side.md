# The Supply-Side Decision Stack

## Azirella's Investment Thesis for Autonomous Supply Planning

*A working document for current and prospective investors. Companion to "Architecture Is the New Scale — Azirella's Operating Thesis." Sections 1–3 of 8. Draft, 2026-05-12. Investor-confidential.*

---

## Executive summary

"Architecture Is the New Scale" sets out the macro thesis: scale is no longer the cheapest path to capability, and the next decade of enterprise AI will be won at the architecture frontier. This companion document narrows that thesis to its sharpest commercial wedge — the supply side of supply chain planning — and sets out the seven specific architectural innovations that make Azirella's supply-side stack defensible against both incumbent planning vendors and AI-native challengers.

The structural argument is simple. Demand-side AI has been the focus of every planning vendor for a decade. Supply-side AI is still treated as a peripheral concern: capacity allocation, replenishment, supplier risk, and lead-time prediction are handled by deterministic optimisers fed with stale master data. This is the wedge. The first system to apply the four architectural commitments — decisions-as-assets, shared world model, recursive reasoning, AIIO control plane — to the supply side wins a structurally underserved problem with a larger blast radius than demand.

The technical argument is that the academic foundation for a supply-side decision stack matured in 2024–2026 across four independent research threads, and no commercial vendor has yet composed them. Composition, not invention of any single component, is the moat. The seven innovations in Section 3 describe that composition.

The commercial argument follows: a category-defining position in supply-side AI for mid-market manufacturers, distributors, and retailers — not because the technology is incrementally better, but because no one is building the right shape.

---

## 1. The supply-side thesis

### 1.1 The asymmetric attention problem

The supply chain planning category has been demand-shaped for thirty years. The category-defining products — i2 Demand Planner, Manugistics, SAP APO, Kinaxis RapidResponse, o9, Anaplan — all positioned around demand forecasting as the lead capability. Every analyst report ranks vendors on forecast accuracy. Every RFP starts with statistical-vs-ML horse races on demand data. Every CFO conversation begins with "show me the MAPE improvement."

This is an artefact of measurement, not value. Demand-side errors are absorbed by safety stock; the cost is carrying capital and obsolescence, both quantifiable and bounded. Supply-side errors are not absorbed — they compound across echelons, break customer commitments, and propagate through bills of material with multiplicative effect. A 5% demand forecast error on a finished good is irritating. A 5% lead-time error on a sub-tier component shuts a line down.

Every manufacturer we have spoken to articulates this asymmetry the same way: their largest planning failures of the last three years were supply-side. Their largest software investments of the last ten years were demand-side. The market has been mispriced.

### 1.2 Why the supply side is structurally harder for incumbent architectures

Three properties of supply-side problems break the assumptions that demand-side planning architectures were built around:

**Sparse observation.** Most transactions in a multi-tier supply network are not observed by the buyer. A tier-1 supplier ships to a buyer; the buyer sees the inbound transaction. The tier-2 supplier's shipment to the tier-1 supplier is invisible. By tier-3, the buyer has only inference. Demand-side data is dense (every sale is recorded by the seller); supply-side data is sparse by construction. Models built for dense observation underperform on sparse data — the BUILDSYS '25 empirical study (ETH/USC, Nov 2025) makes this precise.

**Hard physical constraints.** Demand is elastic — promotion, pricing, and substitution adjust it. Supply is governed by physical laws: you cannot ship what you cannot make, you cannot make what you do not have inputs for, you cannot consume inputs you do not have inventory of. A planning model that does not respect these constraints will produce physically impossible plans. Most ML forecasters do not respect them, because their loss functions don't penalise infeasibility.

**Heterogeneous time scales.** Strategic supply decisions (sourcing footprint, capacity build, supplier qualification) span years. Tactical supply decisions (allocation, contract volumes, safety stock positioning) span months. Operational supply decisions (replenishment, expediting, supplier scoring) span days. Execution supply decisions (dispatch, allocation across constrained inventory) span minutes. No single model architecture serves all four horizons well; demand-side architectures typically optimise for the tactical horizon and degrade at the extremes.

### 1.3 The wedge

These three properties — sparse observation, hard physical constraints, heterogeneous time scales — are the architectural specification for a supply-side decision stack. They are not bugs to engineer around; they are the structural reason why a supply-side-native system will outperform a demand-side architecture retrofitted to the problem.

Azirella's bet is that the first vendor to build a system natively shaped to those three properties — and to compose the seven innovations in Section 3 around that shape — defines the category. Not because the technology is incrementally better than incumbent demand planning, but because incumbent demand planning is the wrong shape for the supply side and cannot be reshaped without rebuilding.

---

## 2. Why now — the supply-side technical convergence

Four research threads matured between 2024 and 2026, three of them supply-side specific. Each is independently significant. Composed, they are the technical basis for the decision stack.

### 2.1 Time-series foundation models commoditise forecasting

The 2024 generation of TSFMs — Google's TimesFM, Salesforce's Moirai, Amazon's Chronos, Tsinghua's Timer-XL — achieves zero-shot accuracy on unseen domains that approaches supervised state-of-the-art. The implication for the planning category is decisive: forecasting accuracy is no longer a moat. A capability that defined Kinaxis's demand sensing differentiation and o9's "Enterprise Knowledge Graph" pitch is becoming undifferentiated.

This matters as much for what it removes from the competitive frontier as for what it enables. The next basis of competition is not whose forecast is more accurate but whose system makes better decisions given an accurate forecast. That is the supply-side ground.

### 2.2 Production graphs become a learnable object

The Temporal Production Graph (TPG) paper (Chang, Zou et al., AAAI 2025) formalises supply chains as temporal graphs governed by production functions: firms receive inputs, transform them via a hidden production function, and ship outputs. Existing temporal GNNs are not designed to learn these production functions; TPG models inventory explicitly and uses a learned attention matrix as the production function, penalising "inventory debt" (consuming inputs you do not have).

This is the first published architecture that lets a learning system discover bill-of-materials structure from transaction data, without ever being told the BOM. For multi-tier supply networks where the BOM is the property of the supplier and not visible to the buyer, this is the only path to operational reasoning over the network.

### 2.3 Physics-informed propagation closes the inductive-bias gap

The Leontief-GNN paper (Zhang et al., Frontiers Energy Research 2026) addresses a different half of the problem. Given a known production graph, how does signal propagate through it? The Leontief input-output framework (Wassily Leontief, 1930s, Nobel 1973) gives the closed form: total downstream effect equals the input plus the geometric series of upstream propagation, i.e. (I − A)⁻¹. The architectural move is to replace the standard residual connection in a GNN — which adds the previous layer's output — with an input-injection mechanism that adds the original input at every layer, mathematically mirroring the Leontief expansion.

The ablation result (Table 1 of the paper) shows a 16% RMSE improvement over standard GraphSAGE on a Scope 3 emissions imputation benchmark. The benchmark is partially circular (the labels are Leontief-generated), but the architectural principle is sound and generalises: bake the propagation physics into the architecture rather than asking the model to discover it from data.

### 2.4 Supply network visibility becomes deployable

The Brintrup group at Cambridge has produced the most coherent body of supply-side machine learning work in the literature. The core insight is that the supply chain visibility problem — discovering which firms are in your multi-tier network and how they connect — can be posed as link prediction on a graph, and that GNNs solve it with state-of-the-art accuracy using only the local subgraph information a buyer actually has access to. The Aziz et al. Graph Double Exponential Smoothing (GDES) extension achieves 93.84% AUC on dynamic link formation.

This is the first deployable approach to multi-tier supplier visibility — a problem that has resisted solution since the discipline was named. Visibility is the precondition for everything downstream: you cannot reason over a graph you cannot see.

### 2.5 The convergence

Independently each thread is useful. Composed — visibility discovers the graph, TPG learns the production function on it, Leontief-GNN propagates over it, TSFMs feed accurate temporal signal at each node — they are the technical basis for the first decision-centric supply planning system.

The load-bearing empirical finding is from the BUILDSYS '25 paper (ETH/USC, Nov 2025): STGNNs outperform TSFMs when sensor coverage is sparse (the typical supply-side condition); natively-multivariate TSFMs outperform STGNNs when coverage is dense (the typical demand-side condition). The implication is that a single-model approach picks the wrong regime for at least half the supply chain. **The right architecture routes between models based on data conditions** — and no commercial vendor and no academic system does this today.

---

## 3. The seven innovations

Azirella composes seven architectural innovations that, together, constitute the supply-side decision stack. Each has a published foundation; the composition is novel. Innovations 1, 3, and 7 are closest to "no one else is doing this." Innovations 2 and 6 are defensible compositions of public ideas. Innovations 4 and 5 are operating-model claims with strong commercial implications.

### 3.1 One world model, four heads

A single temporal-graph backbone serves four planning horizons — Strategic (years), Tactical (months), Operational (days–weeks), Execution (minutes–hours) — through layer-specific heads with different update cadences. The literature treats each horizon as a separate problem. Planning vendors maintain separate engines per horizon, sometimes per functional silo within a horizon. Azirella shares the perception layer.

The structural claim: the same continuously-updated graph embedding feeds (a) strategic criticality and network-redesign queries, updated weekly; (b) tactical capacity allocation and inventory positioning forecasts, updated daily; (c) operational disruption propagation and dynamic supplier scoring, updated on event; (d) execution-layer anomaly detection on every transaction. Four heads, four cadences, one perception system. *See Technical White Paper §3 for the head-specific architectures and training objectives.*

### 3.2 Production-function-aware temporal graphs

We compose TPG (Chang et al., AAAI 2025) — which learns the production function from observed transactions — with Leontief-GNN (Zhang et al., Frontiers 2026) — which uses it as a physics-informed prior for propagation. The first system to both **discover** and **apply** the production-function structure. The composition is the contribution; neither paper alone closes the loop.

This is the supply-side analogue of the JEPA latent space invoked in the Operating Thesis. The world model is a compact representation of operational reality that throws away what doesn't matter for decisions and concentrates representational capacity on the production-function structure that governs material flow.

### 3.3 Uncertainty-triggered routing between tiers

Conformal prediction interval width determines when a fast operational model (TRM-class recursive reasoner) can act autonomously and when the decision must escalate to a slow reasoning model (LLM with the temporal graph in context). Routing is not by heuristic, by user role, or by a hand-tuned confidence threshold. It is by quantified predictive uncertainty with distribution-free coverage guarantees (Foygel-Barber, Tibshirani et al.).

This pattern is essentially absent from the STFM/TGN literature. The mixture-of-experts work does soft routing inside a single model; what we do is explicit hand-off between model classes based on a measurable uncertainty signal. It is closer to the LLM agentic literature than the supply chain literature. The auditability of conformal intervals is a regulatory feature — every escalation has a defensible numeric trigger.

### 3.4 Decision quality as the optimisation target, not forecast accuracy

Loss functions in the standard TGN literature are MRR, MAP, and RMSE on next-step prediction. None of these correlates well with planning quality. A model that achieves 0.85 MRR on link prediction and gets the structural criticality wrong loses to a 0.65 MRR model that gets criticality right. Our objective function is a decision-focused loss (Wilder, Dilkina, Donti et al.): downstream planning regret, not predictive error.

This is the most fundamental disagreement we have with the existing planning vendor category. Every published benchmark, every analyst evaluation, every RFP scorecard rewards forecast accuracy. We are explicit that forecast accuracy is necessary but insufficient — and that the next generation of planning systems will be evaluated on decision quality, not predictive accuracy. We are building the evaluation methodology alongside the system.

### 3.5 The AIIO operating loop

Automate, Inform, Inspect, Override, Measure, Learn. The control plane that governs the progression from Decision Support (human in the loop) through Decision Augmentation (human on the loop) to Decision Automation (human out of the loop). Overrides during Augmentation are the training signal that enables Automation. The progression is governed by measured decision quality, not by an arbitrary trust threshold or by where the user sits in the organisation.

AIIO is detailed in the Operating Thesis. The supply-side specialisation is in the **routing matrix**: operational supply decisions graduate from Support to Automation faster than strategic supply decisions because the decision-outcome feedback loop is tighter (hours vs. quarters). The system learns where to be autonomous and where to remain governed — and that policy is data-driven, not configured.

### 3.6 Supply-side primacy

Most STFM/TGN work is demand-side: CIGNN, SupplyGraph, hierarchical attention GNNs for demand forecasting. Supply-side work is fragmented across visibility (Brintrup), disruption propagation (HG-DRA, causal-counterfactual GNN), production functions (TPG), and lead-time prediction (Reiners, Haubitz, Thonemann 2025). Each has been done in isolation by a different academic group. None has been integrated.

We are the first to integrate. The integration is not a research bet — every component is published and reproducible. The bet is on the engineering, the data-pipeline composition, and the routing logic that turns four research artefacts into one production system.

### 3.7 Streaming TGN inference at operational scale

Published TGN architectures are batch-trained with periodic batch inference. The original TGN paper's memory module is theoretically streaming-compatible, but in practice most implementations require full-graph forward passes — sub-minute latency at operational scale (thousands of suppliers, millions of products, tens of millions of historical transactions) is not in the open-source stack. The production-quality streaming TGN tooling lags the research code badly.

We treat this as our most defensible engineering moat. The S/T/O/E architecture in Innovation #1 only works if the operational and execution heads can update on event in sub-minute windows. Building that infrastructure — incremental graph updates, event-triggered embedding refresh, low-latency inference paths — is a multi-year engineering project. Catching up is not a six-month exercise for an incumbent.

---

## What follows in this document

*Sections 4–8 (drafted in subsequent iterations):*

- **Section 4. What this replaces** — gap analysis vs. Kinaxis Maestro, o9, Blue Yonder, SAP IBP, RELEX, ToolsGroup, and the AI-native challengers.
- **Section 5. The self-reinforcing loop** — Experiential Knowledge as the data moat. How overrides become the training signal that compounds into automation.
- **Section 6. The commercial wedge** — mid-market manufacturers, distributors, and retailers; AWS Supply Chain compliance; SAP integration; modular adoption path.
- **Section 7. Team and advisors** — Trevor Miles plus the advisory panel (Pegden, Siemsen, Zeine, Andersson Bettencourt, Pratt).
- **Section 8. Roadmap and capability maturity** — what is built, what is next, what is research-stage.

The Technical White Paper (companion document) provides the academic-grade architectural specification for each of the seven innovations, with references, equations where helpful, and the published comparative results from the BUILDSYS '25 study and adjacent benchmarks.
