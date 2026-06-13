---
title: "The Architecture Already Exists. We Shipped It in Supply Chain."
description: "A mathematician argues that real cognition needs a seven-layer stack underneath the operations layer, and that flat AI only has the operations. He is right about the diagnosis. What he treats as unshipped, we built: five of his seven layers are running in a supply-chain decision substrate today."
pubDate: 2026-06-09
author: 'Trevor Miles'
tags: ['technical', 'architecture']
draft: true
---

A piece went around this month with a title built for the moment: *The Thinking Machine That Google and Anthropic Will Ship Together*. The framing is a headline device, and you should read it as one. No lab has announced the object the author describes, and the specific shape he predicts, a p-adic toroidal solenoid, is his own recurring thesis rather than anything Mountain View or San Francisco has hinted at. Set the prophecy aside.

Underneath it there is a diagnosis worth keeping, and a genuine research thread he points at obliquely. The diagnosis is this: a large language model is an operations engine. It executes sequences, computes attention, resolves matrix multiplications. In his stack that is layer six of seven, and it is the only layer flat AI has. The other six, the ones that give the operations something true to run on, are missing. His line for the diagram is the one that stuck with me:

> The architecture exists. It just is not shipped.

I want to make a narrower, harder claim than he does. The architecture exists, and in our domain it *is* shipped. Five of his seven layers are running in a supply-chain decision substrate right now. We did not build them to satisfy a category-theorist. We built them because a planning agent that decides what to order, what to move, and what to make has to be correct for a reason, and an LLM running on a flat vector space cannot give you the reason.

## The stack, and where the real research is

The piece names seven layers: a substrate where concepts get an address, a symmetry structure at each point, a bundle that attaches that structure everywhere, a connection that transports it across contexts, a coupling that binds it to evidence, the operations that compute, and at the top the cognitive content that emerges when the six below are composed correctly. Each layer depends on the one beneath it. You cannot run the operations on nothing and expect the answer to mean anything.

The credible research under this is not the solenoid. It is *categorical deep learning*, set out by Gavranović, Lessard, Dudzik, Von Glehn, Araújo and Veličković in their 2024 position paper, [*Categorical Deep Learning is an Algebraic Theory of All Architectures*](https://arxiv.org/abs/2402.15332). Veličković is a DeepMind researcher and a graph-neural-network foundations author, so the sentence "a lab takes category theory seriously as architecture" is true. The geometric-deep-learning program it sits on, group and gauge equivariant networks, is a decade deep and well surveyed. That is the part to take seriously. The toroidal cosmology is not.

So take the lens, drop the mysticism, and hold our own architecture up to it.

## Five of seven, already running

| The layer he describes | What it is in a decision substrate | State in Autonomy |
|---|---|---|
| **1. Substrate** - every concept gets a permanent address | A canonical supply-chain data model, plus a decision-coordinate that stamps every decision with its product, geography, and time grain | **Shipped.** Every decision carries a permanent address on three hierarchies, and disaggregating it down a level conserves the total exactly. |
| **2. Symmetry** - the transformations allowed at each point | Rotations and chirality, for physical 3D. A supply graph has none of those. The honest analogues are permutation and scale consistency | **Mostly not applicable.** Message-passing already respects node permutation. Scale consistency we enforce as exact disaggregation. |
| **3. Bundle** - structure attached at every address | Graph-neural-network embeddings attached to the supply graph: sites, products, lanes and partners as nodes, supply and demand and bill-of-material and transit as edges | **Shipped.** The graph is the base space; the learned features are the structure attached to it. |
| **4. Connection** - carry a belief across contexts without losing its identity | The causal layer: counterfactual reasoning, conditional treatment effects, override effectiveness | **Shipped.** One of the piece's own readers spotted this: layer four is the second rung of Pearl's causal ladder. |
| **5. Coupling** - how much does this evidence support this claim, in this context | Conformal prediction: evidence in, a calibrated probability out, attached to every decision as its likelihood | **Shipped.** His layer five asks the exact question conformal prediction answers, and answers it with a coverage guarantee rather than a vibe. |
| **6. Operations** - the compute engine | Constrained solvers and the agents' forward passes. And, for language, the LLM | **Shipped, and deliberately confined here.** This is the only layer the LLM is allowed to touch. |
| **7. Cognitive content** - the system can reconstruct what it started from | The digital twin: replay a decision, substitute the action, run it forward, recover the counterfactual outcome | **Partial.** We reconstruct the outcome of a counterfactual action, which is the decision-relevant form of running in reverse, short of inverting the full dynamics. |

The pattern is the headline. We implement five of the seven layers in a form you could point at in the code, and the one real absence, the symmetry layer, is built for a geometry our domain does not have. Importing rotation-equivariant convolutions into a supply network would be borrowing the math and discarding the meaning.

## The reason it lines up is not luck

We did not reverse-engineer a category theorist's diagram. We arrived at the same shape from a rule we wrote years earlier and have never relaxed: the language model is never on the decision axis. Decisions come from agents that reason over the graph. The LLM produces text *over* decisions that have already been made. In the piece's vocabulary, we refused to let the operations layer pretend to be the whole machine.

Everything else followed from that refusal. If the LLM is not the decider, something has to be, and that something needs an address book to reason over (layer one), a structured representation attached to it (layer three), a way to carry a conclusion across contexts (layer four), and a calibrated account of how strongly the evidence backs it (layer five). Those are not seven features we collected. They are what you are forced to build once you stop pretending that operations on a flat vector space can be trusted on their own.

The closing image is Tannakian reconstruction: a machine that can run in both directions, rebuild what it started with, and is therefore a machine that knows what it is doing. A machine that can only run forward has no way to check whether its output makes sense. That is the right test, and it is the one an autonomous planning agent has to pass before it touches a real supply chain. We pass a version of it: the twin replays a decision, swaps the action, and tells you what would have happened. Not full inversion. Enough to know whether the agent earned its answer.

## What this is worth

It would be easy to read a piece like this as a threat, the labs are about to build the real thing and the rest of us have toys. I read it the other way. The most rigorous external statement of why flat AI is not a decision system that I have seen this year traces back to a real paper with a DeepMind author, and it describes, in unfamiliar language, the architecture we already run.

The architecture exists. In supply chain, it shipped. The substrate, the structure, the transport, the coupling, the confined operations engine: they are running against real plans today. The seventh layer, full reconstruction, is the one we are still building out, and it is the right thing to be building next.
