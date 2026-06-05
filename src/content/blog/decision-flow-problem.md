---
title: 'The Decision Flow Problem'
description: "Why your supply chain planners spend 95% of their time not planning, and how BCG's Rules of Response apply to information flow."
pubDate: 2026-03-01
author: 'Trevor Miles'
tags: ['strategy']
draft: false
---

In 1987, George Stalk Jr. of the Boston Consulting Group published a deceptively simple
observation about corporate operations. He called them the "Rules of Response," and they
described how time moves through value-delivery systems. The insight was this:

<blockquote>
  <p>"Products and services receive value for only 0.05 to 5 percent of the time they
  spend in a company's system. The rest is waiting."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , George Stalk Jr. &amp; Thomas M. Hout, <em>Competing Against Time</em> (1990)
  </footer>
</blockquote>

Stalk was talking about physical goods. A heavy vehicle manufacturer takes forty-five
days to prepare an order for assembly, but only sixteen hours to actually assemble each
vehicle. The vehicle is being worked on for less than 1 percent of the time it spends
in the system. The remainder is waiting: waiting for a batch to complete, waiting for
the batch ahead of it, and, critically, waiting for management to make and execute
the decision to move it to the next step.

That third category of waiting is where things get interesting for us.

<!-- Graphic 1: The 0.05-5% Rule Applied to Decisions -->
<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 260" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
          <rect width="700" height="260" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">THE 0.05 TO 5% RULE, APPLIED TO DECISIONS</text>
          <!-- Physical goods bar -->
          <text x="30" y="62" fill="#334155" font-size="11">Physical Goods</text>
          <rect x="130" y="48" width="540" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
          <rect x="130" y="48" width="27" height="24" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="0.75"/>
          <text x="143" y="64" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">5%</text>
          <text x="400" y="64" text-anchor="middle" fill="#334155" font-size="11">95% waiting, batches, queues, management decisions</text>
          <!-- Supply chain decisions bar -->
          <text x="30" y="102" fill="#334155" font-size="11">SC Decisions</text>
          <rect x="130" y="88" width="540" height="24" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
          <rect x="130" y="88" width="14" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="0.75"/>
          <text x="150" y="104" fill="#b45309" font-size="11" font-weight="600">~2%</text>
          <text x="400" y="104" text-anchor="middle" fill="#334155" font-size="11">98% gathering context, waiting for cycles, coordinating across functions</text>
          <!-- The 3/3 Rule breakdown -->
          <text x="350" y="140" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">The 3/3 Rule: Where the Waiting Time Goes</text>
          <!-- Three equal bars -->
          <rect x="50" y="151" width="190" height="58" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
          <text x="145" y="171" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="600">⅓ Information Batching</text>
          <text x="145" y="187" text-anchor="middle" fill="#334155" font-size="11"><tspan x="145">Waiting for enough</tspan><tspan x="145" dy="14">data to accumulate</tspan></text>
          <rect x="255" y="151" width="190" height="58" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
          <text x="350" y="171" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="600">⅓ Decision Queue</text>
          <text x="350" y="187" text-anchor="middle" fill="#334155" font-size="11"><tspan x="350">Waiting for other</tspan><tspan x="350" dy="14">decisions ahead in line</tspan></text>
          <rect x="460" y="151" width="190" height="58" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
          <text x="555" y="171" text-anchor="middle" fill="#b45309" font-size="11" font-weight="600">⅓ Org Bandwidth</text>
          <text x="555" y="187" text-anchor="middle" fill="#334155" font-size="11"><tspan x="555">Waiting for people</tspan><tspan x="555" dy="14">to process it</tspan></text>
          <text x="350" y="230" text-anchor="middle" fill="#334155" font-size="11">Source: Stalk &amp; Hout, "Competing Against Time" (1990), adapted for decision flow</text>
          <text x="350" y="245" text-anchor="middle" fill="#334155" font-size="11">BCG Perspectives No. 317, "Rules of Response" (1987)</text>
        </svg>
</div>

## The Invisible Batch: Decisions

Stalk's three sources of waiting time divide almost equally. A third of the waste comes
from waiting for batches to fill. A third from waiting for prior batches to clear. And a
third from waiting for someone to decide what happens next.

Now consider what a supply chain planning organization does. It doesn't move physical
goods. It moves *decisions* through an organization. A demand planner detects a
shift in customer ordering patterns. That signal must flow to the supply planner, who
adjusts replenishment. The change propagates to the MPS manager, who resequences
production. The allocation manager redistributes available-to-promise. The procurement
analyst places revised purchase orders.

Each of these is a decision. And each decision, like Stalk's physical goods, spends
almost all of its time waiting, not being made.

**The .05 to 5 Rule applies to decisions too.** A procurement analyst might
spend five minutes deciding to expedite a purchase order. But the information that
triggered that decision may have been sitting in a report for three days, waiting to be
noticed. Before that, it waited two days in an exception queue. Before that, the
underlying demand signal waited a week to be aggregated into the next planning cycle.

The decision itself takes minutes. The time it spends in the system? Weeks.

## Why Decisions Wait

In 2018, Ajay Agrawal, Joshua Gans, and Avi Goldfarb, economists at the University of
Toronto's Rotman School of Management, published *Prediction Machines*. Their
thesis was elegant:

<blockquote>
  <p>"AI is best understood as a drop in the cost of prediction. And when the cost of
  prediction drops, the economics of every decision that depends on prediction changes."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Agrawal, Gans &amp; Goldfarb, <em>Prediction Machines</em> (2018)
  </footer>
</blockquote>

But they made a subtler point that's often overlooked. Every decision, they argued, has
an anatomy: data goes in, prediction happens, judgment is applied, and action comes out.
When prediction was expensive, organizations batched decisions. They gathered data
weekly, ran forecasts monthly, and held planning meetings quarterly. This wasn't because
monthly was the right cadence for decisions, it was because prediction was expensive
enough that you had to batch it to justify the cost.

<!-- Graphic 2: Anatomy of a Decision -->
<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
          <defs>
            <marker id="df-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6Z" fill="#f59e0b"/>
            </marker>
          </defs>
          <rect width="700" height="180" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="350" y="26" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">ANATOMY OF A DECISION</text>
          <text x="350" y="42" text-anchor="middle" fill="#334155" font-size="11">Agrawal, Gans &amp; Goldfarb, Prediction Machines (2018)</text>
          <!-- Four boxes -->
          <rect x="40" y="60" width="130" height="55" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1"/>
          <text x="105" y="83" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Data</text>
          <text x="105" y="100" text-anchor="middle" fill="#334155" font-size="11">Inventory, demand,</text>
          <text x="105" y="110" text-anchor="middle" fill="#334155" font-size="11">supplier status, capacity</text>
          <line x1="175" y1="87" x2="210" y2="87" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#df-arrow)"/>
          <rect x="215" y="60" width="130" height="55" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1"/>
          <text x="280" y="83" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">Prediction</text>
          <text x="280" y="100" text-anchor="middle" fill="#334155" font-size="11">What will happen if</text>
          <text x="280" y="110" text-anchor="middle" fill="#334155" font-size="11">we do X vs. Y?</text>
          <line x1="350" y1="87" x2="385" y2="87" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#df-arrow)"/>
          <rect x="390" y="60" width="130" height="55" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/>
          <text x="455" y="83" text-anchor="middle" fill="#b45309" font-size="11" font-weight="700">Judgment</text>
          <text x="455" y="100" text-anchor="middle" fill="#334155" font-size="11">What trade-offs</text>
          <text x="455" y="110" text-anchor="middle" fill="#334155" font-size="11">are acceptable?</text>
          <line x1="525" y1="87" x2="560" y2="87" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#df-arrow)"/>
          <rect x="565" y="60" width="100" height="55" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
          <text x="615" y="83" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">Action</text>
          <text x="615" y="100" text-anchor="middle" fill="#334155" font-size="11">Execute the</text>
          <text x="615" y="110" text-anchor="middle" fill="#334155" font-size="11">decision</text>
          <!-- Time annotations -->
          <text x="105" y="135" text-anchor="middle" fill="#b45309" font-size="11">45 min gathering</text>
          <text x="280" y="135" text-anchor="middle" fill="#b45309" font-size="11">10 min analyzing</text>
          <text x="455" y="135" text-anchor="middle" fill="#b45309" font-size="11">5 min deciding</text>
          <text x="615" y="135" text-anchor="middle" fill="#15803d" font-size="11">seconds</text>
          <!-- Bottom line -->
          <line x1="60" y1="150" x2="640" y2="150" stroke="#cbd5e1" stroke-width="1"/>
          <text x="350" y="168" text-anchor="middle" fill="#334155" font-size="11">When prediction becomes cheap, the entire chain collapses from hours to seconds</text>
        </svg>
</div>

**Planning organizations batch decisions for the same reason factories batch
production runs: to amortize the setup cost across enough units to make it economical.**

The "setup cost" for a supply chain decision isn't a die change on a press. It's the
time a planner spends gathering context. Pulling up inventory positions across six
warehouses. Cross-referencing the forecast with the latest sales orders. Checking
supplier lead times. Reviewing the capacity plan. Reading three emails from the regional
sales manager about a customer promotion.

By the time the planner has assembled enough context to make a good decision, forty-five
minutes have elapsed. The decision itself, increase the safety stock target by 200 units
at the Dallas DC, takes seconds.

<blockquote>
  <p>"Two-thirds of supply chain organizations spend 30% or more of their time firefighting rather than planning."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Gartner Supply Chain Research (2023)
  </footer>
</blockquote>

This is Stalk's .05 to 5 Rule, applied to information work. **The value-adding
act (the decision) occupies a tiny fraction of the total cycle time. The rest is
information gathering, context assembly, and organizational coordination.**

## What Happens When Decisions Become Cheap

Agrawal, Gans, and Goldfarb observed that when technology makes something cheap, you
use more of it. When electricity made lighting cheap, factories didn't just replace gas
lamps, they redesigned buildings, extended operating hours, and invented the assembly
line.

So what happens when you make supply chain decisions cheap? Not cheaper in quality,
cheaper in *cycle time*. What if the elapsed time from "demand signal changes"
to "corrective action taken" dropped from days to seconds?

This is the promise of autonomous supply chain agents. Not that any single decision is
better than what a skilled planner would make. A well-trained agent making an inventory
rebalancing decision and an experienced supply chain analyst making the same decision
will arrive at similar conclusions. The atomic decision quality is comparable.

**The difference is everything that surrounds the decision.**

The agent doesn't spend forty-five minutes gathering context. It already has context,
it's continuously monitoring inventory positions, demand signals, supplier status, and
capacity constraints across every site in the network, simultaneously. It doesn't wait
for the weekly planning meeting to surface an exception. It detects the exception the
moment the underlying data changes. It doesn't wait for a handoff between the demand
planner and the supply planner and the allocation manager. It operates across the full
decision chain in a single pass.

<blockquote>
  <p>"With advanced system support, 80 to 90 percent of all planning tasks can be automated."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , McKinsey &amp; Company, "Supply Chain 4.0" (2024)
  </footer>
</blockquote>

A human planner can process perhaps twenty to thirty meaningful decisions per day. Not
because they're slow thinkers, because each decision requires extensive context
gathering, cross-functional coordination, and organizational navigation. The decision
itself is the easy part. The hard part is everything before and after.

An autonomous agent processes the same decisions in seconds, twenty-four hours a day,
seven days a week. Not because it's smarter. Because it has eliminated the waiting time
between decisions.

## Stalk's Rules, Reframed

<!-- Graphic 3: The 1/4-2-20 Rule Compounding -->
<div class="my-8 rounded-2xl ring-1 ring-gray-200 bg-white p-4 shadow-soft-sm">
  <svg viewBox="0 0 700 280" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;font-family:system-ui,sans-serif;">
          <rect width="700" height="280" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
          <text x="350" y="28" text-anchor="middle" fill="#334155" font-size="11" font-weight="600">THE 1/4-2-20 RULE, COMPOUNDING CYCLE TIME REDUCTION</text>
          <text x="350" y="44" text-anchor="middle" fill="#334155" font-size="11">Each quartering of cycle time doubles productivity and cuts costs by 20%</text>
          <!-- Cycle time bars (shrinking) -->
          <text x="58" y="75" text-anchor="end" fill="#334155" font-size="11">Weekly</text>
          <rect x="65" y="63" width="620" height="22" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="0.75"/>
          <text x="375" y="78" text-anchor="middle" fill="#334155" font-size="11">Baseline: 20-30 decisions/day &middot; Cost: 100% &middot; Productivity: 1x</text>
          <text x="58" y="113" text-anchor="end" fill="#334155" font-size="11">Daily</text>
          <rect x="65" y="101" width="490" height="22" rx="4" fill="#dbeafe" stroke="#3b82f6" stroke-width="0.75"/>
          <text x="310" y="116" text-anchor="middle" fill="#1d4ed8" font-size="11">¼ cycle time &middot; Cost: 80% &middot; Productivity: 2x</text>
          <text x="58" y="151" text-anchor="end" fill="#334155" font-size="11">Hourly</text>
          <rect x="65" y="139" width="390" height="22" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="0.75"/>
          <text x="260" y="154" text-anchor="middle" fill="#6d28d9" font-size="11">¼ again &middot; Cost: 64% &middot; Productivity: 4x</text>
          <text x="58" y="189" text-anchor="end" fill="#334155" font-size="11">Minutes</text>
          <rect x="65" y="177" width="305" height="22" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="0.75"/>
          <text x="217" y="192" text-anchor="middle" fill="#b45309" font-size="11">¼ again &middot; Cost: 51% &middot; Productivity: 8x</text>
          <text x="58" y="227" text-anchor="end" fill="#334155" font-size="11">Seconds</text>
          <rect x="65" y="215" width="240" height="22" rx="4" fill="#dcfce7" stroke="#22c55e" stroke-width="1"/>
          <text x="185" y="230" text-anchor="middle" fill="#15803d" font-size="11" font-weight="600">¼ again &middot; Cost: 41% &middot; Productivity: 16x</text>
          <text x="350" y="262" text-anchor="middle" fill="#334155" font-size="11">Not 20% once. Twenty percent compounded across four quarterings of cycle time.</text>
        </svg>
</div>

Let's revisit BCG's Rules of Response through the lens of decision flow:

**The .05 to 5 Rule for Decisions:** In most planning organizations, actual
decision-making represents 0.05 to 5 percent of the total elapsed time. The rest is
gathering information, waiting for the planning cycle, coordinating across functions, and
shepherding the decision through approval workflows.

**The 3/3 Rule for Decisions:** The waiting time divides roughly into thirds:
waiting for enough information to accumulate (the "batch"), waiting for other decisions
ahead in the queue (the "sequence"), and waiting for organizational bandwidth to process
the decision (the "capacity").

**The 1/4-2-20 Rule for Decisions:** For every quartering of the decision
cycle time, labor productivity doubles and costs fall by 20 percent. A company that moves
from weekly planning cycles to continuous agent-driven planning doesn't just make faster
decisions, it fundamentally changes the economics of its planning organization.

**The 3 x 2 Rule for Decisions:** Companies that compress their decision
cycle times grow at three times the industry average with twice the profit margins. This
is the competitive moat: not better algorithms, but faster *organizational metabolism*.

<blockquote>
  <p>"Time-based competitors enjoy growth rates of three times the average, and twice
  the profit margin within their respective industries."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Stalk &amp; Hout, <em>Competing Against Time</em> (1990)
  </footer>
</blockquote>

## The Economic Inversion

What Stalk described for physical goods, and Agrawal described for prediction, is part
of a broader structural shift that Jordi Visser calls the
<a href="/blog/agentic-inversion" class="text-primary-700 hover:text-ink-900">agentic inversion</a>:
the moment when AI severs capital's dependence on labor for cognitive work.

<blockquote>
  <p>"Companies growing top-line revenue over 20% annually, while operating expenses and
  headcount grow at just 2%. It's never happened before."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Brad Gerstner, CEO, Altimeter Capital
  </footer>
</blockquote>

The economics are stark. Once an AI agent has been trained to make a class of supply chain
decisions, the marginal cost of replicating that agent to handle increased volume is
near-zero. An agent that can evaluate one inventory rebalancing decision can evaluate a
million. This breaks the linear link between operational scale and headcount cost that
has defined planning organizations for decades.

Ronald Coase famously argued that firms exist because the transaction costs of using the
market for every step of production are too high. It's cheaper to hire a planner and
coordinate internally than to contract out each decision. But when agents radically
reduce these coordination costs, discovering context, evaluating trade-offs, negotiating
across functions, and executing actions autonomously, the economic rationale for large
planning organizations inverts.

<blockquote>
  <p>"Agentic AI is about replacing coordination, not just tasks. When coordination becomes
  programmable, the function that defined firm boundaries becomes automatable."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , <em>The Strategy Stack</em>, "From Automation to Agency: The Birth of the Agentic Economy" (2025)
  </footer>
</blockquote>

This is the deeper implication of cheap decisions. It's not just that individual choices
happen faster. It's that the entire cost structure of the planning function changes.
The setup cost per decision drops toward zero, which means batching is no longer
necessary, which means cycle times collapse, which means fewer people are needed for
routine coordination, which means the planning organization can be smaller, faster, and
more focused on the judgment calls that actually require human expertise.

The planners who remain become more valuable, not less. Their role shifts from processing
decisions (the 95% that was waiting time) to providing judgment on the exceptions that
agents escalate, the novel, ambiguous, politically sensitive decisions where thirty years
of institutional knowledge actually matters. The *volume* of human decisions
shrinks. The *value* of each one increases.

<blockquote>
  <p>"This is not a recession. It's a reordering of the economic contract between labor
  and capital, accelerated by AI's exponential reach."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Jordi Visser, "The Domino Effect: AI, Labor, and the Unraveling of the Old Economic Order" (2025)
  </footer>
</blockquote>

## The Real Argument for Agents

The case for autonomous supply chain agents is not that they make better individual
decisions than humans. That argument is difficult to prove and easy to contest. A
seasoned planner with thirty years of experience and deep institutional knowledge will
sometimes outperform any algorithm on a complex, ambiguous, novel situation.

The case is that agents **eliminate the waiting time between decisions.**

A supply chain doesn't fail because one person made one bad call. It fails because a
thousand small signals went unnoticed for too long. A slight uptick in demand at three
retail sites. A two-day delay at a port that affects four inbound shipments. A
quality hold on one production batch. Each of these, detected and addressed in hours,
is a minor adjustment. Left unattended for days or weeks, because the planning
organization only reviews exceptions on Tuesdays, or because the analyst responsible
was on vacation, or because the signal was buried on page four of a forty-page report,
they compound into stockouts, expediting costs, and missed service levels.

Agents don't sleep. They don't take vacation. They don't have forty-five-minute
context-gathering sessions. They don't batch decisions into weekly cycles because the
setup cost of each decision is effectively zero.

They make the system better not by making any single decision better, but by making
*all* decisions sooner.

## The Economics of Continuous Correction

Agrawal and his colleagues would frame it this way: agents make prediction cheap enough
that you can afford to predict, and therefore decide, continuously rather than
periodically. When prediction was expensive (gathering all that context manually), you
predicted weekly. When prediction is cheap (agents monitoring everything in real-time),
you predict continuously.

And Stalk would frame it this way: the company that compresses its decision cycle time
from weekly to continuous has applied the 1/4-2-20 Rule not once, but repeatedly. Each
quartering, weekly to daily, daily to hourly, hourly to real-time, doubles
productivity and cuts costs by 20 percent.

The multiplication is what matters. Not 20 percent once. Twenty percent compounded
across four quarterings of cycle time. The fast-response planning organization doesn't
just plan better. It plans in a fundamentally different mode, continuous correction
rather than periodic replanning.

This is what the building materials manufacturer in Stalk's paper achieved when it cut
order-to-delivery from five weeks to one. Not by working harder. By eliminating the
waiting time in its system. Its growth rate exceeded the industry average by more than
three to one. Its return on assets was double the competition.

The same economics apply to the flow of decisions through a planning organization. The
company that detects and corrects course in seconds will outperform the company that
detects and corrects course in weeks, not because its planners are smarter, but
because its decision cycle time is shorter.

**That is what agents make cheaper, faster, and better. Not the decision. The flow.**

Agrawal, Gans, and Goldfarb, economists at the University of Toronto's Rotman School and
co-founders of the Creative Destruction Lab, observed a pattern in technology adoption:
the resistance to new technology breaks when it makes something unambiguously
**cheaper, faster, or better**. Autonomous agents do all three simultaneously.
They make decisions cheaper by eliminating the 45-minute context-gathering cost. They make
them faster by compressing weeks into seconds. And here's the insight that Stalk's work
makes clear: **increasing velocity doesn't just make things faster, it makes them
better**. The building materials company didn't just deliver faster. Its defect rates
fell, its inventory turns doubled, and its market share grew. Speed created quality.

The same is true for decision flow. A company that detects a demand shift in seconds and
corrects course in minutes doesn't just respond faster, it responds before the problem
compounds. The small correction at hour one prevents the 847-exception Monday morning.
Detection velocity, decision velocity, correction velocity, each compression makes the
entire system more resilient, more accurate, and more valuable.

<p class="text-xl font-semibold text-primary-600 text-center mt-8 mb-4">
  Latency compounds costs. Velocity creates value.
</p>

## Humans Ain't Going Nowhere

Jensen Huang has been making a task-versus-purpose distinction in nearly every recent appearance, and it lands cleanly here. In his Carnegie Mellon commencement address in May 2026, he gave it concrete form: a radiologist's task is reading scans; her purpose is caring for the patient. AI automates the task. It elevates the purpose. Tasks get automated; humans still own outcomes. The operational expression of that elevation is what Huang said at NVIDIA's GTC announcement earlier this year:

<blockquote>
  <p>"Employees will be supercharged by teams of frontier, specialized, and custom-built agents they deploy and manage."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Jensen Huang, NVIDIA &middot; <a href="https://nvidianews.nvidia.com/news/ai-agents" target="_blank" rel="noopener">GTC, March 2026</a>.
  </footer>
</blockquote>

That sentence is doing two things at once. The role of the human shifts from doing the work to deploying and managing the agents that do the work. And the people who get this transition right become more powerful, not less. Huang put the economic stake more bluntly in *Fortune* a month later:

<blockquote>
  <p>"You won't lose your job to AI. You'll lose it to your coworker who uses it."</p>
  <footer class="mt-2 text-sm not-italic text-ink-500">
   , Jensen Huang, NVIDIA &middot; <a href="https://fortune.com/2026/04/22/jensen-huang-nvidia-ai-replace-workers-not-jobs/" target="_blank" rel="noopener">Fortune, April 2026</a>.
  </footer>
</blockquote>

Huang's distinction between tasks and purpose is the key to understanding what happens
to supply chain planners in an agent-driven world. The tasks, gathering data, checking
exception reports, cross-referencing forecasts, sending emails to coordinate across
functions, are the 95% that was waiting time. Those are what agents eliminate.

What remains is purpose. And in supply chain planning, purpose has two dimensions:

**Context curation.** Agents are only as good as the context they receive.
The demand planner who knows that a particular retailer always over-orders in Q4 and then
cancels in January, that's institutional knowledge that no algorithm can discover from
transactional data alone. The supply planner who has a personal relationship with the
plant manager in Mexico and knows that the published capacity numbers are conservative
by 15%, that context changes every downstream decision. Humans curate, enrich, and
correct the context that agents consume. They feed executive directives into the system:
"prioritize service level over cost this quarter." They interpret ambiguous signals that
agents can't parse: a rumor about a competitor's new product, a regulatory change in a
key market, a shift in consumer sentiment that hasn't shown up in the numbers yet.

**Judgment on exceptions.** When an agent encounters a situation that falls
outside its training distribution, a novel combination of demand spike, supplier failure,
and capacity constraint that it has never seen before, it escalates. Not because it's
broken, but because it knows the limits of its own competence. The human planner provides
the judgment: Is this a temporary disruption or a structural shift? Should we absorb the
cost or pass it to the customer? Is this the moment to switch suppliers or ride it out?

The override itself becomes training data. When a planner overrides an agent's
recommendation and the outcome is better, the system learns. When the override leads to
a worse outcome, the system learns that too. Over time, the agents internalize the
organization's decision culture, not by replacing human judgment, but by absorbing it.

This is the flip side of the economic inversion. The volume of human decisions shrinks
dramatically. But each remaining decision is higher-stakes, higher-context, and
higher-value. The planner who used to make thirty routine decisions a day now makes three
that matter. Their job title might stay the same. Their actual role, the purpose behind
the tasks, becomes more important, not less.

Huang is right. If your job is tasks, AI threatens it. If your job is purpose, curating
context, providing judgment, feeding the learning flywheel, AI makes you more powerful
than you've ever been.

The building materials company in Stalk's paper didn't win by making better products. It
won by moving faster. The supply chain company of the future won't win by making better
individual decisions. It will win by detecting sooner, deciding faster, and correcting
continuously. The atomic decision quality between a skilled planner and a well-trained
agent may be comparable. But the latency gap is unbridgeable, and every hour of it
compounds cost on top of cost. Latency compounds costs. Velocity creates value.

<hr class="my-8 border-white/10" />

<p class="text-sm text-ink-500 italic">
  This is the first in a series on the economics of autonomous supply chain planning.
</p>

### References

<ul class="text-sm text-ink-600">
  <li>Stalk, G. Jr. (1987). <em>Rules of Response</em>. The Boston Consulting Group, Perspectives No. 317.</li>
  <li>Stalk, G. Jr. &amp; Hout, T. M. (1990). <em>Competing Against Time: How Time-Based Competition is Reshaping Global Markets</em>. Free Press.</li>
  <li>Agrawal, A., Gans, J., &amp; Goldfarb, A. (2018). <em>Prediction Machines: The Simple Economics of Artificial Intelligence</em>. Harvard Business Review Press.</li>
  <li>Agrawal, A., Gans, J., &amp; Goldfarb, A. (2022). <em>Power and Prediction: The Disruptive Economics of Artificial Intelligence</em>. Harvard Business Review Press.</li>
  <li>Gartner (2023). <em>Manage Supply Chain Disruption Without Firefighting</em>.</li>
  <li>McKinsey &amp; Company (2024). <em>Supply Chain 4.0, The Next-Generation Digital Supply Chain</em>.</li>
  <li>Visser, J. (2025). <em>The Domino Effect: AI, Labor, and the Unraveling of the Old Economic Order</em>. Visser Labs.</li>
  <li>Coase, R. (1937). <em>The Nature of the Firm</em>. Economica.</li>
  <li>Hadfield, G. &amp; Koh, A. (2025). <em>An Economy of AI Agents</em>. Johns Hopkins / MIT. arXiv:2509.01063.</li>
</ul>

<p class="mt-6 text-center text-sm italic text-primary-600/70">Remember: Latency compounds costs. Velocity creates value.</p>
