# **Architecture Is the New Scale**

## **Azirella's Operating Thesis for Autonomous Supply Chain in 2026 and Beyond**

*A working document for the board, current and prospective investors, and the engineering and product team. Investor-confidential.*

## ---

**Executive summary**

The first decade of modern AI was won at the scale frontier. The second will be won at the architecture frontier.  
Three things have shifted simultaneously in the last twelve months. The economics of serving large language models have collapsed inwards under a memory-bandwidth ceiling that no amount of additional compute can fix. The architectural argument that has been running quietly in academia since 1990, that intelligence requires prediction in a compact latent space, not reproduction of raw data, has produced its first broadly credible operational results. And a class of recursive, parameter-efficient reasoners has shown that 7 million parameters can outperform trillion-parameter frontier models on tasks that demand structured thought.  
These are usually told as three separate stories. They are one story. The companies that win the next decade of enterprise AI will be the ones whose architectural choices earn their FLOPs, whose systems are designed, end to end, around the decisions that produce value rather than around the model that produces tokens. Brute scale will continue to matter, but it will no longer be the primary moat. Composition will be.  
**\[ INSERT FIGURE 1, fig01-three-signals.svg \]**

*Caption: Three convergent signals describing a single architectural regime change.*

This document sets out Azirella's thesis on what that means for autonomous supply chain, the category we are building in, and the one in which the architectural shift compounds most aggressively.  
The macro shift can be read in three converging signals: a serving-economics crisis, a cognitive-architecture rebellion, and a recursive-reasoning breakthrough. Each is independently significant. Together they describe a single phenomenon: scale is no longer the cheapest path to capability.  
The supply-chain instantiation of this shift requires four architectural commitments. Decisions must be first-class, durable assets, not cell values in a planning grid. The shared world model must be a temporal graph that demand-side and supply-side agents both reason from. Reasoning must be recursive and parameter-efficient, closer to a TRM family than a frontier LLM. And the control plane must govern autonomy by measured decision quality, not arbitrary trust thresholds. None of these commitments can be retrofitted onto a legacy planning stack. They have to be built in.  
The Azirella stack composes these commitments. The Decision Stream is our first-class decision object layer. The agent layer combines temporal-graph reasoning over a continuously-updated supply state with TRM-class recursive reasoners for structured judgement. The AIIO operating model is our control plane: it routes decisions by urgency x likelihood, governs the progression from Support through Augmentation to Automation by measured override-effectiveness, and exposes explainability artefacts at the decision level rather than the model level.  
The why-now case rests on four converging forces. Inference economics now penalise retrofit AI vendors structurally. Scale has visibly plateaued in research benchmarks. Buyer disillusionment with chat-on-planner demos is producing an unusually cooperative procurement environment for AI-native challengers. And the supply-side ceilings, HBM constrained through 2027, capable AI engineering talent allocated to a small number of teams, disadvantage entrants who try to win by spend.  
The competitive landscape contains four archetypes. Retrofit vendors lose on inference economics and on decision-as-asset. Big-model-on-planning vendors lose on cost-per-decision and on graph-shaped problems. Point-solution AI vendors lose on the cross-functional decisions that drive the most value. AI-native players win where all four commitments are built in. Azirella sits in the AI-native quadrant, with a specific composition, temporal graph plus recursive reasoner plus decision-stream plus AIIO control plane, that is hard to assemble retroactively.  
The roadmap that follows has four measurable validation milestones tied to the four architectural commitments: decision-portfolio coverage, world-model agent agreement under held-out shocks, override-effectiveness improvement quarter-over-quarter, and decision-velocity reduction from days to minutes for our tier-one decision classes. These are the actual KPIs of the company; everything else is a leading indicator.  
The closing argument is simple. The bet on retrofit AI assumes planning organisations will keep buying chat panels until vendors evolve to something native. The bet on autonomous AI-native infrastructure assumes that decision velocity, cost-per-decision, and architectural moats compound, that the gap between the two cohorts widens, not narrows, over the next five years. Azirella is built for the second world, and the evidence base supporting that bet is now stronger than it was when we started.

## ---

**1\. The macro shift: from scale to architecture**

For roughly four years, the dominant operating instinct in enterprise AI has been *scale up.* More parameters. More tokens. More context. Bigger models, more GPUs, longer benchmarks. That instinct produced the GPT-4 era and was correct for the era that produced it. It is no longer correct for the era we are now entering, and the reasons are concrete, dated, and pricable.

### **1.1 The serving-economics crisis**

The cost of a single output token has fallen roughly 280x over the last two years. The average enterprise AI budget has grown from approximately $1.2M in 2024 to approximately $7M in 2026; some Fortune 500 companies report monthly inference bills in the tens of millions of dollars. Intelligence has become cheaper while deployment of intelligence has become more expensive. That paradox has a name. Patterson and Ma (Google DeepMind, *Challenges and Research Directions for Large Language Model Inference Hardware*, arXiv:2601.05047, January 2026\) open their paper with three words: *LLM inference is a crisis.*  
The crisis is structural, not transient. Training is parallel and compute-bound; modern GPUs were designed for it. Inference, in its decode phase, is sequential and memory-bound. Generating each output token requires a full pass through the model's weights from high-bandwidth memory; on a 70B-parameter FP16 model running on an H100 at 3.35 TB/s, that is a hard floor of approximately 42ms per token, regardless of how much arithmetic capability is available. Adding FLOPs cannot beat the floor because the bottleneck is the memory bus.  
**\[ INSERT FIGURE 2, fig02-memory-wall.svg \]**

*Caption: The widening gap between compute and memory bandwidth growth from 2012 to 2022\.*

The wall is widening. From 2012 to 2022, GPU compute capacity grew approximately 80x; memory bandwidth over the same period grew approximately 17x. Every architectural trend that makes models more capable, Mixture-of-Experts (which requires all experts in memory even though it only activates a subset), reasoning models (which generate 10 to 100x more tokens per query), long contexts and retrieval (which inflate the KV cache that holds intermediate state), pushes harder against this wall. Inference is now approximately two-thirds of all AI compute in 2026, up from one-third in 2023, with the inference-chip market alone projected at approximately $50B in 2026\.  
The supply ceiling on the underlying memory is binding. Samsung and SK Hynix have publicly warned that AI-driven HBM shortages will continue through 2027 and beyond. SK Hynix's HBM capacity is sold out for 2026; Micron has exited the consumer DRAM market entirely to focus on AI. Producing a single bit of HBM requires approximately three times the wafer capacity of conventional DDR5. Fab construction takes years. Hyperscalers have locked up roughly 40% of global DRAM supply through long-term contracts.  
The implication for an enterprise AI strategy in 2026 is that the cost of intelligence is no longer falling proportionally to the cost of tokens. Usage is growing faster than prices are falling. Agents call APIs in loops. Reasoning models think for minutes before answering. Applications that once made one query now make dozens. The companies that fail to architect for this will spend the next several years confused about their burn rate.

### **1.2 The cognitive-architecture rebellion**

The second signal comes from a quieter argument that has been running in academia since at least 1990 and has, in the last twelve months, produced its first broadly credible operational results.  
The argument is that current generative AI models, LLMs predicting the next token, video models predicting the next pixel, diffusion models reconstructing images from noise, are forced, by the structure of their objective, to account for every detail of their input space, even when those details are irrelevant to the task. The exact pattern of sunlight on a wall, the specific arrangement of background noise, the precise way a shadow flickers, none of these matter for understanding what is happening in a scene, but a generative model must reconstruct them to minimise its loss. This is, the argument goes, a fundamental misallocation of capacity.  
Yann LeCun has been making this argument since 2022 in his position paper *A Path Towards Autonomous Machine Intelligence.* His proposed alternative is the Joint Embedding Predictive Architecture (JEPA): encode observations into a compact latent representation, predict future states in that latent space, and let the encoder discard everything that doesn't matter. The latent space contains only what is predictable and what matters.  
This argument has historical depth. Kenneth Craik proposed in 1943 that the brain works by constructing "small-scale models of reality", *mental models*, to anticipate events. Jurgen Schmidhuber published the first neural-network instantiation in 1990 (*Making the World Differentiable*). Richard Sutton followed in 1991 (*Dyna*). David Ha and Schmidhuber published *World Models* in 2018, training an agent that learned to race simulated cars by dreaming. DeepMind's MuZero (2019) and the Dreamer line (V1 in 2019, V3 in 2023, mastering 150+ tasks with a single configuration including diamond collection in Minecraft) have produced the most operationally serious world-model agents in production. LeCun's specific contribution is the *anti-generative* commitment, never predict raw data, and the proposal of a hierarchical architecture organised around it.  
The credibility shift in 2025 to 2026 came from operational evidence. Meta's V-JEPA 2 (June 2025\) deployed JEPA-style latent world models *zero-shot* on real Franka robot arms, with less than 62 hours of unlabeled robot video, performing pick-and-place tasks the model had never been trained on. The LeWorldModel paper (March 2026\) trained a 15M-parameter end-to-end JEPA on a single GPU in a few hours, producing a latent space with measurable geometric structure that supports planning at 48x the speed of foundation-model baselines. Whether or not these specific systems prove to be the path to physical intelligence is a question that does not need to be settled for the underlying architectural commitment to be valuable. The commitment is that prediction in a compact representation of operational reality is a fundamentally different and more efficient way to build intelligent systems than prediction in raw data space.

### **1.3 The recursive-reasoning breakthrough**

The third signal is a concrete proof point that arrived in October 2025 and is still working through the field's understanding of itself.  
Alexia Jolicoeur-Martineau at Samsung SAIL Montreal published *Less is More: Recursive Reasoning with Tiny Networks* (arXiv:2510.04871). The paper presents a Tiny Recursive Model (TRM), a 7-million-parameter, two-layer network, that achieves 45% test accuracy on ARC-AGI-1 and 8% on ARC-AGI-2. These numbers are higher than DeepSeek-R1, OpenAI's o3-mini, and Gemini 2.5 Pro on the same benchmarks, at less than 0.01% of those models' parameter counts.  
The mechanism is that the network represents an intermediate "thought" as a latent vector and recursively refines both the candidate answer and the latent thought through repeated forward passes, with the recursion itself doing the heavy lifting that depth would otherwise do. Counterintuitively, a two-layer version generalises better than a four-layer one, capacity reduction prevents the model from overfitting to surface patterns of the training distribution and forces it to learn the recursive update rule that actually solves the task.  
The implication for the architectural argument is direct. If a 7M-parameter recursive model can outperform a trillion-parameter generative model on a problem that requires structured reasoning, then the *kind* of network you build matters more than its size. Scale is not the only path to capability. Recursive composition over a learned latent representation is, in some classes of problems, a faster path with dramatically lower inference cost.

### **1.4 The convergence**

Three signals, one phenomenon. Each makes a different version of the same argument.  
The serving-economics crisis says that brute scale has hit a memory ceiling that will not yield to more capital. Architectural intelligence, co-designing model and serving stack, compressing the KV cache (DeepSeek's MLA), routing tokens to specialists (MoE), serving prefill and decode separately, paging memory at the operating-system level (PagedAttention), produces order-of-magnitude wins that pure scale cannot match. DeepSeek demonstrated this concretely: V3/V4, with 671B to \~1T total parameters, can be served at costs orders of magnitude below equivalently-capable dense models, not primarily because of MoE sparsity but because the entire stack from attention to expert routing to inference infrastructure was co-designed for serving efficiency.  
The cognitive-architecture rebellion says that brute scale has been wasting capacity on irrelevant detail. Latent-space prediction throws away what doesn't matter, by construction, and concentrates compute on the structure that drives behaviour. The 200x token-efficiency advantage LeWorldModel shows over DINO-WM is not from a superior algorithm; it is from radical compression of the input representation.  
The recursive-reasoning breakthrough says that brute scale has been substituting depth and parameter count for the right computational structure. A small network with the right recursive update rule beats a vastly larger network with the wrong one, on tasks that demand structured thought.  
Together, these three signals describe a regime change. The first AI decade rewarded teams that could find more compute and more data. The next decade rewards teams that can find the right architecture, defined as the *composition of primitives that produces a unit of useful capability at the lowest cost.* This is the world Azirella is built for, and the world the next round of enterprise AI buyers is now evaluating.

## ---

**2\. What "AI-native" means in supply-chain planning specifically**

The architectural shift described above is general; its supply-chain instantiation is specific. Most of what has been built in supply-chain AI to date is the wrong shape for the regime we are now entering.

### **2.1 The retrofit anatomy and why it loses**

A typical retrofit planning stack has five layers. A natural-language chat panel sits on top, reading the screen and answering questions about it. Pre-baked single-purpose helpers, a "demand forecasting agent," a "promotion analyser", wrap solver calls or report queries and produce recommendations in plain English. The original solver and forecasting engine remain unchanged. The original planner UI, grids, exception lists, meeting prep tools, remains the primary surface for human work. The original relational data layer remains, designed for batch loads and human queries.  
**\[ INSERT FIGURE 3, fig04-retrofit-vs-native.svg \]**

*Caption: Retrofit and AI-native planning stacks compared. Where the decision lives determines what the system can govern, learn from, and automate.*

This stack was designed around a human operating screens. AI is a guest. The decision lives in the planner's head, then in a spreadsheet, then in an ERP transaction; nowhere in the system is the decision a first-class durable object. There is nothing to govern, nothing to learn from systematically, and nothing to hand to an autonomous agent next quarter.  
In the regime we are entering, this stack loses on three specific axes. It loses on inference economics, because every AI call is wrapped around a human-in-the-loop bottleneck that prevents amortisation. It loses on decision velocity, because the cycle from signal to response is gated by the screen-reading-and-meeting cadence the system was designed around. And it loses on cumulative learning, because there are no decision-outcome pairs for any agent to retrain on.

### **2.2 The four architectural commitments of an AI-native planning system**

What replaces it requires four commitments, each of which has to be present from the start.  
**Decisions are first-class, durable objects.** Every recurring decision the business makes, a stocking level, a reorder point, an allocation rule, a promotional lift, a substitution call, is a structured object with inputs, logic, ownership, a confidence score, and a measured outcome. New decisions inherit telemetry from old ones. The decision portfolio is the system's primary asset, and it improves quarter over quarter.  
**The shared world model is a temporal graph.** Demand-side and supply-side agents read and write to the same continuously-updated representation of operating reality. The representation is not a relational warehouse with a forecast on top; it is a temporal graph encoding inventory, orders, capacity, in-flight promotions, and supplier state, with edges that change with time and embeddings learned on the data that flows through them. This is the supply-chain analogue of the JEPA latent space: a compact representation of operational reality that throws away what doesn't matter and concentrates representational capacity on the relationships that drive decisions.  
**Reasoning is recursive and parameter-efficient.** The agents that act on this world model do not need to be frontier LLMs. The decisions they produce, allocate, reorder, substitute, escalate, are structured-judgement problems of the kind that recursive reasoners (TRM-class architectures) handle with dramatically better unit economics than autoregressive generators. LLMs remain essential for natural-language interfaces, narrative generation, and the long-tail of unstructured questions, but they are not the engine of the autonomous decisions. The engine is recursive reasoning over the temporal graph.  
**The control plane governs autonomy by measured decision quality.** Whether an agent may act, must inspect, or should only inform is governed by urgency-times-likelihood routing and by a tracked override-effectiveness metric, not by an arbitrary trust threshold or by the hierarchy of the human operator. Decisions graduate from Support to Augmentation to Automation when the data says they are ready. This is azirella's AIIO operating model, and it is the layer that makes the difference between autonomy and automation theatre.  
**\[ INSERT FIGURE 4, fig05-four-commitments.svg \]**

*Caption: The four architectural commitments of an AI-native planning system. They compose; none of them work alone.*

These four commitments compose. The Decision Stream produces the decision-outcome pairs that train the recursive reasoners. The temporal graph world model is the substrate on which both demand-side and supply-side agents reason. The AIIO control plane governs which decisions surface to humans and which run autonomously. None of this works without the others. None of it is retrofittable onto a legacy planning stack.

## ---

**3\. The Azirella stack**

This section specifies the architecture as it exists today and the design decisions that produced it. Investor-confidential.

### **3.1 The Decision Layer**

The Decision Stream is the system's top-level abstraction. Every decision it produces is a structured object with the following fields: input set (the data that informed the decision), logic (the agent or reasoning path that produced it), owner (the human or agent accountable), confidence (the model's calibrated probability of correctness), action posture (Inform, Inspect, or Act), and outcome (the measured result, attached when it materialises). Decisions are linked: the system records which prior decisions a current decision depends on, producing a directed graph of operational reasoning that is both human-auditable and machine-traversable.  
The Decision Stream surfaces to users in two modes. INFORM mode displays a decision and its rationale without taking action; the user inspects, accepts, or overrides. INSPECT mode flags decisions that the system considers ambiguous or high-stakes for explicit review before action. ACT mode runs autonomously, with the audit trail attached and a periodic human-readable summary delivered on the user's chosen cadence (weekly, daily, or on-demand executive briefings).  
The decision portfolio is, deliberately, a measurable asset. We track decision count, override rate, override effectiveness (the truth metric: did the override actually produce a better outcome?), and decision velocity (signal-to-response time) per decision class. These are the company's operating KPIs; they are not vanity metrics for slides.

### **3.2 The Agent Layer**

The agent layer is structured as eleven specialised TMS agent types (forecasting, replenishment, allocation, lifecycle, promotion, substitution, exception triage, supplier-risk, transportation, lifecycle-pricing, and orchestration) plus a meta-agent that coordinates them. Each agent has a scoped tool set, a scoped data view, and an autonomy posture managed by the AIIO threshold configuration described in section 3.3.  
The agents combine three classes of computation, and the choice of which to apply when is a deliberate architectural decision rather than a market-driven defaulting to LLMs.  
For graph-shaped reasoning over the supply network, propagating constraints from a supplier disruption through a multi-tier bill of materials, predicting demand at the SKU-store-day grain from spatial-temporal correlation patterns, identifying anomalous order patterns indicating fraud or breakage, we use **temporal graph neural networks** built on a GraphSAGE-derived inductive backbone. These models learn embeddings that compactly represent operational state and predict future state on the same graph. They are parameter-efficient (typically \~10 to 50M parameters), trainable on commodity hardware, and serve at unit economics that LLM-class architectures cannot match.  
For structured-judgement reasoning, recursive refinement of a candidate decision against constraints, substitution and tradeoff decisions that require multi-step structured thought, allocation under conflicting objectives, we use **recursive reasoners in the TRM family.** These models hold a candidate answer and a latent thought and iteratively refine both, terminating when the recursive update converges. Their inference cost per decision is one to two orders of magnitude below an LLM-based reasoner, and the recursive structure naturally produces a chain of intermediate states that we use as the system's explainability artefact.  
For natural-language interfaces, narrative summary generation, the AI assistant that sits alongside every page, and the executive briefings, anything where the output is text for a human, we use **frontier LLMs**, accessed through provider APIs and routed by query difficulty (the "model routing" pattern: small-model-for-simple-queries, frontier for complex). Inference cost on this surface is bounded by the routing policy, not by the volume of decisions the system produces, and is therefore controllable.

### **3.3 The AIIO Control Plane**

The AIIO operating model is azirella's name for the layer that governs *what* agents may do and *under what conditions* they must surface for human review. It is the control plane in the sense the rest of the agentic-enterprise literature has converged on, and it is what separates an autonomous system from a system that produces unsolicited recommendations.  
**\[ INSERT FIGURE 5, fig06-aiio-matrix.svg \]**

*Caption: The AIIO routing matrix. Decisions are classified by urgency and the agent's calibrated confidence; each quadrant has a distinct posture.*

AIIO routes each candidate decision by two dimensions: urgency (the cost of delay) and likelihood (the agent's calibrated confidence). High-urgency x high-likelihood decisions execute autonomously and surface as ACT-mode entries in the Decision Stream. High-urgency x low-likelihood decisions surface for INSPECT, the system has a candidate, but a human must approve before action. Low-urgency x high-likelihood decisions are committed but reported in INFORM mode for periodic review. Low-urgency x low-likelihood candidates are abandoned by the agent rather than surfaced; these are the cases where the system has detected that it does not have a meaningful answer.  
**\[ INSERT FIGURE 6, fig07-graduation.svg \]**

*Caption: Decision graduation. Classes move from Support to Augmentation to Automation when measured override-effectiveness says they should.*

Decisions graduate from Support (the agent recommends, the human decides) through Augmentation (the agent decides, the human can override, override-effectiveness is tracked) to Automation (the agent decides, a sample of decisions is reviewed). Graduation is governed by measured decision quality over a rolling window, not by elapsed time, not by the hierarchical preferences of the user, not by a vendor's roadmap commitment. This is the principle that makes the autonomy *honest*: every decision class earns its automation level statistically.  
The threshold configuration is parameterised per agent type and per decision class, with AIIO-level dashboards exposing decision-quality drift, override patterns, and graduation candidates to the operations team and the customer's planning leadership.

### **3.4 The Shared World Model**

The system maintains a single representation of operational reality, against which all agents reason. It is implemented as a temporal graph: nodes for SKUs, stores, distribution centres, suppliers, in-flight orders, in-flight promotions, customers, and the relevant external entities (channel partners, carriers); edges encoding the relationships that change with time (inventory levels, lead times, capacity utilisation, demand elasticities, in-flight quantities); and embeddings learned on the operational data that flows through the graph.  
**\[ INSERT FIGURE 7, fig08-shared-world-model.svg \]**

*Caption: The shared world model. Demand-side and supply-side agents read and write to a single temporal graph encoding operational reality.*

This is the supply-chain analogue of the JEPA latent space. It throws away what doesn't matter, the visual appearance of a warehouse, the wording of a contract, the colour of a SKU, and retains what does: the relationships that drive decisions, encoded in a representation that supports both prediction and planning. The representation is continuously updated; the agents that reason from it are reasoning from the same operational reality at the same moment. There is no reconciliation tax between demand-side and supply-side, no integration layer between forecasting and execution, no cell-by-cell synchronisation between separate planning towers.  
The presence of this shared world model is what allows the system to do *bi-directional orchestration*: to actively shape demand through promotion, lifecycle, and channel decisions alongside supply execution, rather than treating demand as exogenous and supply as the only lever. This is one of the larger latent value sources in the category, and it is structurally inaccessible to systems that do not have a unified state.

### **3.5 The Human Surface**

The human surface is deliberately small. It consists of a policy editor (where humans express the rules under which agents act), an exceptions queue (where INSPECT-mode decisions surface), an explainability panel (where the reasoning behind any decision can be replayed), an action surface for the small set of decisions where humans are genuinely the constraint, and the natural-language assistant for arbitrary questions.  
What the human surface is *not* is a planning grid. We do not ship a screen of cells for a planner to fill in. The work the system does is the work; the human surface exists for governance, exception handling, and inquiry, not for production.

## ---

**4\. Why now**

The thesis above is correct in 2026 in a way it was not correct in 2022 and may not be correct in the same way in 2030\. The timing matters.  
**Inference economics now penalise retrofit AI vendors structurally.** A retrofit planning vendor selling LLM-augmented forecasting cannot optimise the unit economics of their own system; their inference bill scales with usage and is set by their model provider's pricing. An AI-native vendor that has co-designed its inference path, recursive reasoners for structured decisions, temporal GNNs for graph problems, LLMs only on the natural-language surface, model routing throughout, has an order-of-magnitude cost advantage that compounds. The gap was small when LLM token prices were high and falling fast; it is now large and stable, because token prices have fallen 280x while usage has grown faster, and because the binding constraint has moved to memory bandwidth, which doesn't fall with software optimisation alone.  
**Scale has visibly plateaued in research benchmarks.** GPT-5, Claude Opus 4.6, Gemini 2.5 Ultra and their immediate descendants have produced incremental rather than step-change improvements on the benchmarks that drive enterprise procurement. TRM, V-JEPA 2, MuZero-style planning, and DreamerV3 have produced step-changes from architectural choices rather than from scale. The market is now hearing the same story it heard during the post-AlexNet computer vision era: the field is moving on from a single dominant architecture, and the next round of products will be built on different primitives. The buyers we talk to are starting to ask different questions; the procurement RFPs we see in pipeline are starting to ask different questions.  
**Buyer disillusionment with retrofit demos is producing an unusually cooperative procurement environment.** Three vendor demos a quarter into 2026 reliably contain the same chat panel sliding in over the same planning grid. CIOs and CSCMOs we meet are explicitly asking which questions to use to detect retrofitting, what does a decision object look like, what happens to overrides, where is the control plane. This is unusual for an early enterprise category; it produces measurable advantage for vendors who can answer these questions concretely, and most of our retrofit competitors structurally cannot. We expect this window to last 12 to 24 months before the retrofits either evolve, exit, or aggressively rebrand.  
**Supply-side ceilings disadvantage entrants who try to win by spend.** HBM is constrained through 2027, with hyperscalers locking up 40% of global supply. Fab construction takes years. Capable AI engineering talent is concentrated at a small number of frontier labs and is not easily acquired by enterprise software vendors trying to bolt on AI. An entrant whose strategy depends on outspending the field on inference compute or on hiring a frontier-lab-quality team is structurally disadvantaged in the next 24 months. An entrant whose architecture is parameter-efficient and whose primitives compose with existing infrastructure is structurally advantaged.  
The convergence of these four forces is why 2026 is the year, not 2022 (when the architectural argument was theoretical) and not 2030 (when the retrofits will have either evolved or died). Azirella was founded for this window.

## ---

**5\. The competitive landscape**

There are four archetypes of competitor in the category as it exists today. Each loses on a specific axis.  
**\[ INSERT FIGURE 8, fig10-competitive-2x2.svg \]**

*Caption: The competitive landscape. Architecture choice (retrofit vs. AI-native) and scope (point vs. platform) define the four positions.*

**Retrofit incumbents** (legacy planning systems with a chat panel bolted on). These vendors lose on unit economics, on cumulative learning, on decision-velocity, and on architectural coherence. They have entrenched accounts and brand recognition; they do not have a path to decisions-as-assets or to bi-directional orchestration without rebuilding their core. They are vulnerable to displacement on multi-year contract cycles and on RFP-driven architecture comparisons. We expect a meaningful subset of them to attempt acquisitions in 2026 to 2027 to fast-track an AI-native posture; we should be alert to this.  
**Big-model-on-planning vendors** (newer entrants whose primary value proposition is "LLM-augmented forecasting" or "generative AI for supply chain"). These vendors lose on the cost-per-decision economics of LLM inference, on the graph-shaped problems that are central to supply-chain reasoning, and on the structured-judgement decisions that recursive reasoners handle better. They tend to have strong demos and weak production unit economics; the inference bill arrives in months 6 to 12 of a deployment.  
**Point-solution AI vendors** (single-task agents, promotion optimisation, demand-sensing, transportation routing). These vendors do useful work in narrow lanes but cannot capture the value that lives in cross-functional decisions. Their architecture does not support a shared world model; they are integration partners more than competitors.  
**AI-native planning platforms** (Azirella's quadrant). The competitive question inside this quadrant is *which composition of architectural primitives produces the highest unit economics and the deepest moat.* Our specific composition, temporal GNN over a unified operational graph, TRM-class recursive reasoners for structured judgement, LLMs gated to natural-language surfaces, AIIO control plane, decision-stream as the central abstraction, is, to our knowledge, not assembled in this combination by any of the AI-native challengers we track. The closest analogues are research efforts inside large companies (the Amazon and Walmart graph-forecasting work) and individual primitives shipped as standalone products. Composition is the moat.

## ---

**6\. Moat and defensibility**

The architectural moat compounds along three vectors.  
**Composition is hard to replicate.** Each of the four primitives, temporal GNN, recursive reasoner, decision-as-asset abstraction, AIIO control plane, is in active research and is becoming individually accessible. The composition of all four into a coherent operational system is rare. A competitor can hire a temporal-GNN team, license a recursive reasoner, and ship a decision-stream-shaped UI in eighteen months; what they cannot easily ship is the *coupling*, the way the world model trains the reasoner trains the control plane trains the decision stream. The coupling is an architectural decision that has to be made early.  
**Compounding decision data.** Every decision Azirella's system makes generates a labelled decision-outcome pair against which our agents retrain. The data is operationally irreplaceable: it is the actual production decisions of supply chains, with their actual outcomes. Competitors cannot acquire this data; they have to make their own decisions and wait for the outcomes. This is the same structural advantage that early AlphaGo had over rule-based competitors and that early autonomous-vehicle players had over latecomers, *the data exists only on the path the system has actually walked.* Our position improves quarter-over-quarter through this mechanism, mechanically.  
**AI-native unit economics.** Once the architectural choice has been made, our cost per decision falls as our agent layer matures, while a retrofit competitor's cost per decision is bounded below by their inference vendor's pricing. This is a long-run advantage in pricing power and in margin profile. It is also the reason a retrofit acquisition does not solve a retrofit competitor's problem; integrating an AI-native technology into a retrofit stack yields a hybrid whose unit economics are bounded by the retrofit half.  
The defensibility argument is therefore not "we have IP that no-one else has." It is "we have made the right composition of architectural commitments at the right moment, and the composition compounds." Both forms of moat exist, but the second is the durable one.

## ---

**7\. Roadmap and validation milestones**

The roadmap is structured around the four architectural commitments. Each has a measurable validation milestone tied to it; these are the company's actual operating KPIs.  
**Decision-portfolio coverage.** Of the recurring decisions a customer's supply chain makes, what percentage are represented in the Decision Stream as first-class objects with inputs, logic, ownership, and outcome attached? Target trajectory: 40% within six months of deployment, 70% within twelve months, 85% within twenty-four months. The remaining 15% are deliberately edge-case decisions where human judgement is the system's primary asset.  
**World-model and agent agreement under held-out shocks.** When a real-world disruption occurs, supplier outage, demand shock, transportation disruption, the agreement between the world model's predicted impact and the agent's recommended response should converge within one decision cycle and remain consistent across decision classes. This is the closest operational test of whether the shared world model is functioning as intended. Target: less than 5% inter-class disagreement on the top-twenty decision classes within a year of deployment.  
**Override-effectiveness improvement.** Override rate alone is a vanity metric. The truth metric is whether overrides actually produce better outcomes than the agent's recommendations. We track this per decision class quarter-over-quarter; the leading indicator of agent maturity is when override-effectiveness falls below 50% on that class, at which point the overrides are, on average, hurting outcomes, and the class can graduate to Automation. Target trajectory: at least three decision classes graduating per year per major customer.  
**\[ INSERT FIGURE 9, fig11-decision-velocity.svg \]**

*Caption: Decision velocity, signal to in-market response. The compression buyable by AI-native architecture is roughly two orders of magnitude on tier-one decision classes.*

**Decision velocity.** Time from market signal detected to in-market response committed and reported, per decision class. Target: tier-one decisions (allocation, replenishment, promotion adjustment) compress from days to single-digit minutes within twelve months of deployment.  
These four milestones are joint property of the technical roadmap and the commercial roadmap. They are how we measure whether the architectural thesis is paying off in practice. They are also how we expect future investors to evaluate the company against the bet they are making.

## ---

**8\. What we are betting on**

Two bets, stated as plainly as possible.  
The first bet is that **architectural intelligence will continue to compound advantage over undirected scale through at least the end of the decade.** The serving-economics ceiling, the cognitive-architecture rebellion, and the recursive-reasoning breakthrough are not three transient stories; they are three faces of a single regime change. The teams that internalise this, that design from the decision down rather than from the model up, that compose primitives rather than enlarge them, that earn their FLOPs, will compound their advantage. The teams that bet on continued scale-as-moat will be increasingly disadvantaged on cost, on capability per dollar, and on the structured-reasoning workloads that production AI agents actually do.  
The second bet is that **autonomous supply-chain planning is the category in which this regime change compounds most aggressively.** The combination of (a) graph-shaped state, (b) structured-judgement decisions, (c) high decision frequency, (d) high cost of delay, (e) measurable outcomes attached to each decision, and (f) a buyer base now actively asking architectural questions is unusual. Most enterprise AI categories have one or two of these properties; supply-chain planning has all six. The category therefore rewards an architecturally-correct entrant disproportionately.  
If both bets are right, the company we are building has unusually large outcomes available to it. If the first bet is right and the second wrong, if scale rebounds elsewhere or the supply-chain category proves shallower than expected, we still build a strong company in a real market. If the second bet is right and the first wrong, if scale wins after all, we are positioned in a category where architectural moats remain meaningful even in a scale-dominant world.  
The downside scenarios are bounded. The upside scenarios are not. This is the bet, in writing, for the current and next round.

# ---

**Technical Appendices**

The following sections develop the technical claims in sections 1 to 3 with the depth investors and the engineering team need. They are written to be readable by a technical product leader, not exclusively by an ML researcher; references are provided for the deeper reads.

## **Appendix A. The inference economics deep-dive**

Inference proceeds in two phases. *Prefill* reads the entire input prompt at once and is compute-bound: large matrix multiplications across all input tokens in parallel, well-suited to GPUs. *Decode* generates output tokens one at a time, each requiring a full forward pass through the model. Each decode step is autoregressive, token *n+1* requires token *n*, and so it cannot be parallelised across the output sequence. The decode step is memory-bound: it reads all of the model's weights from high-bandwidth memory for every token it produces.  
**\[ INSERT FIGURE A1, fig03-prefill-decode.svg \]**

*Caption: Prefill is parallel and compute-bound. Decode is autoregressive and memory-bound. The arithmetic floor is set by HBM bandwidth.*

The arithmetic floor on decode latency is set by memory bandwidth rather than compute. A 70B-parameter model in FP16 occupies approximately 140 GB. On an H100 SXM5 GPU with peak HBM bandwidth of 3.35 TB/s, transferring those weights for one decode step takes approximately 42ms at batch size 1\. Adding more FLOPs does not move this floor; the bus, not the arithmetic, is saturated.  
The Patterson and Ma paper (arXiv:2601.05047, January 2026\) frames this as the *memory wall.* From 2012 to 2022, GPU compute (FLOPS) grew approximately 80x; memory bandwidth grew approximately 17x. The gap continues to widen. We have built increasingly powerful arithmetic engines that, for inference workloads, sit idle waiting on data.  
The KV cache compounds the wall. During decode, the model attends to all prior tokens; rather than recompute their keys and values from scratch each step, the keys and values are cached in GPU memory after prefill. The cache grows linearly with context length, and at long contexts it can dwarf the model weights themselves. This squeezes batch capacity, the cache crowds out memory that would otherwise hold concurrent requests, raising per-request cost.  
The industry response operates on three levels. **Software-level**: speculative decoding (Leviathan et al., ICML 2023; arXiv:2211.17192) uses a small draft model to propose tokens that the large model verifies in parallel, achieving up to 5x speedup on favourable token distributions; FlashAttention (Dao et al., NeurIPS 2022; arXiv:2205.14135) restructures attention computation to minimise reads from slow HBM; PagedAttention (Kwon et al., SOSP 2023; arXiv:2309.06180) borrows virtual-memory paging from operating systems and improves throughput by 2 to 4x through eliminating fragmentation; quantization reduces precision from FP16 to INT8 or INT4, cutting memory requirements proportionally. **Architecture-level**: Multi-Head Latent Attention (DeepSeek-V2 onwards, arXiv:2405.04434) compresses the KV cache by \~93% via lower-dimensional latent vectors, dramatically reducing inference memory pressure; MoE activates only a subset of parameters per token. **Hardware-level**: High Bandwidth Flash (HBF) stacks flash chips for read-heavy weight storage at 10x the capacity of HBM at 400 to 800 GB/s, read-only weights, which is exactly the pattern of inference; Processing-Near-Memory (PNM) attaches compute logic adjacent to memory modules; 3D memory-logic stacking via through-silicon vias.  
The strategic implication is that the cost curve for serving frontier-model AI is not linearly improving, and the binding constraint will not yield to more capital. The companies that solve inference economics, through co-designed architectures, model routing, and serving infrastructure, will have structurally lower costs than competitors that scale up the same way they did in 2022\.  
For Azirella, the implication is that we keep LLM-class inference confined to surfaces where its capabilities are uniquely necessary (natural-language interface, narrative generation), use parameter-efficient primitives for the bulk of decision computation, and design our serving infrastructure for predictable cost per decision rather than per token.

## **Appendix B. Recursive reasoning and the TRM family**

**\[ INSERT FIGURE B1, fig09-trm-loop.svg \]**

*Caption: The TRM recursive update loop. The network refines a candidate answer and a latent thought, jointly, until convergence.*

Tiny Recursive Models, in the formulation of Jolicoeur-Martineau (Samsung SAIL Montreal; *Less is More: Recursive Reasoning with Tiny Networks*; arXiv:2510.04871), represent a candidate answer *y* and a latent thought vector *z* and recursively refine both through repeated forward passes of a small network *f*. Each pass takes the current *y* and *z*, the question *x*, and produces an updated *(y, z)*. The recursion terminates when the update converges or after a fixed budget of steps.  
Two structural properties make TRMs interesting. First, they unify the depth-versus-recursion trade-off in favour of recursion: the network is small (two layers, 7M parameters), but the effective computation is many passes deep. Second, the latent thought vector *z* gives the model a working memory that is updated jointly with the answer, which means the recursion is doing structured-thought-like updates rather than pure answer refinement.  
The empirical results, 45% on ARC-AGI-1 and 8% on ARC-AGI-2, beating frontier reasoning models at less than 0.01% of their parameter count, would be merely curious if they were isolated. They are not. They sit within a broader family of recursive-reasoning approaches (Hierarchical Reasoning Models, Iterated Inference Networks, the wider neural-recursion literature) that is converging on a common observation: structured reasoning problems benefit disproportionately from recursive update rules over compact latent states, relative to their benefit from deeper or wider feedforward networks.  
The supply-chain application is direct. Allocation decisions, substitution decisions, lifecycle-pricing decisions, and exception triage are structured-judgement problems. They have inputs, constraints, and a candidate answer that is iteratively refined against the constraints. They are typically not well-described as "predict the next token" problems, even though they are often solved by LLMs in retrofit systems through prompt engineering. A TRM-class architecture trained on the decision-outcome pairs in the Decision Stream is a better fit for these problems than a frontier LLM, both in terms of unit economics (orders of magnitude lower inference cost) and in terms of solution quality on structured problems.  
Azirella's reasoner layer composes TRM-style recursive networks with a sparse routing head that selects which decision class a given candidate belongs to, allowing a single shared backbone to serve across multiple decision types while specialising the recursion via class-specific update rules. The training corpus is the system's own historical decision-outcome pairs, augmented with synthetic decisions generated under counterfactual constraints (the "what if we had chosen otherwise" set, valuable for exploration without operational risk).

## **Appendix C. Temporal graph neural networks for supply chain**

A temporal graph neural network operates on a graph whose nodes, edges, and node/edge features evolve in continuous time. The classical formulations, TGN (Rossi et al., 2020), TGAT, EvolveGCN, DyRep, handle the temporal dynamics either through per-edge memory updates as events occur, through attention mechanisms over time-stamped neighbourhoods, or through a recurrent neural network operating on the graph structure itself. The inductive backbone we use is GraphSAGE-derived (Hamilton et al., 2017), which generates node embeddings by sampling and aggregating from a node's local neighbourhood, scaling to graphs with millions of nodes and supporting embedding generation for nodes that did not exist at training time, an essential property for supply chains that add new SKUs, stores, suppliers, and customers continuously.  
The supply-chain instantiation uses a heterogeneous graph: nodes typed as SKU, store, distribution centre, supplier, customer, in-flight order, in-flight promotion, and external entity (carrier, channel partner); edges typed by the relationship they encode (sells-at, ships-to, sourced-from, substitutes-for, co-occurs-with-in-cart). Edge weights are time-varying; node features carry both static attributes (e.g. SKU dimensions) and dynamic state (e.g. on-hand inventory). Embeddings are trained jointly with the downstream decision tasks (forecasting at SKU-store-day grain, demand-shaping policy, anomaly detection) so that the representational capacity is allocated to the relationships that drive operationally-meaningful decisions.  
The reason this is the *right* primitive for the shared world model is that the information that drives supply-chain decisions is intrinsically relational. A demand spike at store *s* is a function of promotional activity, weather, local demographics, the substitution graph (what customers buy when *s*'s preferred SKU is out of stock), and the inbound-shipment graph (what is en route from where). A relational time-series model captures this; a flat tabular model approximates it; an LLM-summarised version of it loses the structure entirely. Empirical work supports this consistently: dynamic graph forecasting work from Walmart Apollo, Amazon's spatio-temporal multi-graph networks, and the dynamic-graph supply-chain forecasting literature (e.g. Liu, Wang et al., Springer 2025\) all report meaningful accuracy improvements over flat baselines on real production data.  
The unit-economics implication is that a 50M-parameter temporal GNN serves at a fraction of the inference cost of a 70B-parameter LLM, while producing structurally better answers on graph-shaped questions. The two are complements, not substitutes: the GNN handles the graph-shaped reasoning, the LLM handles the natural-language surface.

## **Appendix D. JEPA and the latent-space prediction commitment**

JEPA, in the formulation LeCun has been developing since 2022 (*A Path Towards Autonomous Machine Intelligence*), is a family of architectures that encode observations into a compact latent representation and predict future states in that latent space, without requiring reconstruction of raw inputs. The architecture has three components: an encoder that maps observations to a latent vector, a predictor that takes a latent vector (and optionally an action) and predicts the next latent vector, and a regularisation mechanism that prevents the trivial solution of mapping all inputs to a constant.  
The training objective is roughly: minimise the predictor's MSE in latent space, subject to the regulariser. Prior JEPA work used a complex pile of training heuristics (stop-gradient updates, exponential moving averages, frozen pretrained encoders, multiple loss terms); LeWorldModel (March 2026, arXiv:2603.19312) replaces this with a single mathematically-grounded regulariser, SIGReg (Sketched Isotropic Gaussian Regularization), based on the Cramer-Wold theorem. SIGReg makes the training pipeline reproducible and stable across environments, which is essential for productionisation.  
Operationally, the JEPA commitment matters for two reasons. First, the encoder must throw away what doesn't matter, by construction, the latent space contains only what is predictable and what is causally informative for downstream prediction. Second, the predictor operates in a representation that is many orders of magnitude smaller than the raw input space. Together, these two properties produce dramatic efficiency wins: V-JEPA 2 deploys zero-shot on Franka robot arms with less than 62 hours of robot video; LeWorldModel plans at 48x the speed of foundation-model baselines on the same tasks.  
The honest technical critique of JEPA is that prediction in latent space introduces its own failure modes (representation collapse without regularisation; opacity of failure under distribution shift), and that the planning horizons demonstrated in the published literature remain short (V-JEPA's family operates effectively for under 16 seconds before predicted latent states diverge from reality). The commitment is therefore not "JEPA in raw form is the answer"; it is "prediction in a compact representation of operational reality is the right architectural primitive, and the engineering work is to make that primitive work for the specific time horizons and structural properties of the domain."  
For supply chain, the parallels are not metaphorical. The temporal graph world model described in Appendix C is, structurally, the supply-chain analogue of a JEPA latent space: an encoder (the GNN's embedding layer) that throws away what doesn't matter, a predictor (the GNN's temporal update) that predicts future states in the compact representation, and a regularisation regime (the joint training with downstream decision tasks) that prevents the trivial solution. The architectural commitment is the same; the implementation is domain-specific.

## **Appendix E. References**

**Inference economics**

* Patterson, D. and Ma, X. *Challenges and Research Directions for Large Language Model Inference Hardware.* arXiv:2601.05047, January 2026\.  
* Deloitte. *More compute for AI, not less.* TMT Predictions 2026\.  
* Tom's Hardware. *Samsung and SK Hynix warn AI-driven memory shortages could last until 2027 and beyond.*  
* Fortune. *Rampant AI demand for memory is fueling a growing chip crisis.* February 2026\.

**Inference techniques**

* Leviathan, Y. et al. *Fast Inference from Transformers via Speculative Decoding.* ICML 2023; arXiv:2211.17192.  
* Dao, T. et al. *FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness.* NeurIPS 2022; arXiv:2205.14135.  
* Kwon, W. et al. *Efficient Memory Management for Large Language Model Serving with PagedAttention.* SOSP 2023; arXiv:2309.06180.  
* DeepSeek-AI. *DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model.* arXiv:2405.04434.

**Recursive reasoning**

* Jolicoeur-Martineau, A. *Less is More: Recursive Reasoning with Tiny Networks.* arXiv:2510.04871. Samsung SAIL Montreal, October 2025\.

**JEPA and world models**

* LeCun, Y. *A Path Towards Autonomous Machine Intelligence.* OpenReview, 2022\.  
* *LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels.* arXiv:2603.19312, March 2026\.  
* Assran, M. et al. *V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning.* arXiv:2506.09985.  
* Schmidhuber, J. *Making the World Differentiable.* TU Munich Technical Report FKI-126-90, 1990\.  
* Sutton, R. *Dyna, an Integrated Architecture for Learning, Planning, and Reacting.* SIGART Bulletin, 1991\.  
* Ha, D. and Schmidhuber, J. *World Models.* arXiv:1803.10122, 2018\.  
* Schrittwieser, J. et al. *Mastering Atari, Go, Chess and Shogi by Planning with a Learned Model.* (MuZero.) arXiv:1911.08265, 2019\.  
* Hafner, D. et al. *Mastering Diverse Domains through World Models.* (DreamerV3.) arXiv:2301.04104, 2023; *Mastering diverse control tasks through world models.* Nature, 2025\.

**Graph neural networks for supply chain**

* Hamilton, W. et al. *Inductive Representation Learning on Large Graphs.* (GraphSAGE.) NeurIPS 2017\.  
* Rossi, E. et al. *Temporal Graph Networks for Deep Learning on Dynamic Graphs.* 2020\.  
* *Hierarchical Attention-Driven Dynamic Graph Neural Networks for Accurate Supply Chain Demand Forecasting.* Springer, 2025\.  
* Amazon Science. *Spatio-temporal multi-graph networks for demand forecasting in online marketplaces.*  
* *Optimizing Supply Chain Networks with Graph Neural Networks.* arXiv:2501.06221.

**Industry and market**

* Gartner. *Supply Chain Management Software with Agentic AI Will Grow to $53 Billion in Spend by 2030\.* April 2026\.  
* Sutton, R. *The Bitter Lesson.* 2019\.  
* *Dynamic Model Routing and Cascading for Efficient LLM Inference: A Survey.* arXiv:2603.04445.

*End of document.*