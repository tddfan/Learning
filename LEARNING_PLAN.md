# Head of Engineering Learning Plan

This repository is a structured preparation plan for Head of Engineering and senior engineering leadership roles. It is organized around the question set covering distributed systems, data platforms, messaging, reliability, and engineering management.

## Outcomes

By the end of this plan, you should be able to:

- Explain architecture decisions clearly to engineers, executives, and customers.
- Lead design reviews for high-scale data and platform systems.
- Connect technical choices to cost, risk, delivery speed, and business outcomes.
- Describe incidents, migrations, trade-offs, and failures with evidence.
- Build a credible operating model for teams, platforms, and production ownership.

## How to use this repository

For every topic:

1. Read or watch one primary source.
2. Write a one-page explanation in your own words.
3. Draw the architecture or operational flow.
4. Implement a small exercise or run a controlled experiment.
5. Answer the related interview questions aloud.
6. Record metrics, trade-offs, failure modes, and decisions in a decision log.

Use the **question IDs** from the source material when naming notes, for example `T2-26-kafka-architecture.md`.

## 12-week plan

### Weeks 1–2: Architecture and leadership foundations

Focus on architecture principles, organization design, and executive communication.

Study:

- Architecture boundaries, service ownership, platform versus product teams.
- Capacity planning, reliability targets, SLOs, error budgets, and operational risk.
- Build versus buy, migration strategy, technical debt, and investment portfolios.
- Decision records, architecture review forums, and communicating uncertainty.
- Hiring loops, leveling, coaching, succession planning, and performance management.
- Managing managers, setting strategy, and aligning engineering with product and finance.

Deliverables:

- A one-page engineering strategy for a data platform.
- An organization design for 3–5 teams with ownership boundaries.
- A decision record for one build-versus-buy choice.
- A leadership narrative covering a difficult trade-off and its outcome.

### Weeks 3–4: Distributed systems and messaging

Use the Kafka and Solace questions as the core study set.

Study:

- Brokers, topics, partitions, replicas, quorum, leader election, and rebalancing.
- Producer idempotence, delivery guarantees, transactions, ordering, retries, and dead-letter handling.
- Consumer groups, lag, backpressure, replay, retention, compaction, and schema evolution.
- Kafka versus Solace, Pub/Sub, and other broker models.
- Multi-region replication, disaster recovery, active-active design, and ownership of bridges.
- Large messages, poison messages, slow consumers, and client-facing feeds.

Exercises:

- Build a producer and consumer with retries and idempotency.
- Demonstrate partition-key ordering and consumer-group scaling.
- Create a lag dashboard and write an incident runbook.
- Design a Kafka-to-Solace bridge with duplicate and loss handling.

Interview evidence to prepare:

- A real incident involving lag, rebalancing, data loss, or duplicate delivery.
- A broker choice explained through latency, durability, operations, and cost.
- The maximum safe parallelism for a key-ordered workload.

### Weeks 5–6: Change data capture, contracts, and data architecture

Study:

- Log-based CDC versus query and trigger capture.
- Snapshots, streaming transitions, log retention gaps, DDL changes, and long transactions.
- IBM CDC, Debezium, GoldenGate, permissions, licensing, and operational ownership.
- Transactional consistency across tables and source-to-target reconciliation.
- Data contracts, schema registries, compatibility modes, ownership, consumers, and breaking changes.
- Warehouses, operational stores, lakes, lakehouses, data mesh, data products, and federated governance.
- Slowly changing dimensions, bitemporal models, reference data, partitioning, retention, and lineage.

Exercises:

- Capture changes from a transactional database into an event stream.
- Design a contract with compatibility rules and an approval workflow.
- Produce a source-to-target comparison and explain divergence handling.
- Model a bitemporal position or transaction dataset.

### Weeks 7–8: Analytical platforms and performance

Study:

- ClickHouse storage, MergeTree tables, indexes, parts, merges, replication, and sharding.
- Ingestion design, materialized views, deduplication, and query isolation.
- Relational tuning, execution plans, joins, indexes, partition pruning, MVCC, locking, and connection pools.
- MongoDB schema design, replication, write and read concerns, shard keys, chunk migration, and transactions.
- Parquet layout, row groups, column chunks, encoding, compression, predicate pushdown, and object storage.
- Iceberg, Delta, Hudi, Avro, ORC, and table-format trade-offs.

Exercises:

- Load representative data into ClickHouse and measure query plans.
- Diagnose a deliberately slow relational query and document the top three fixes.
- Choose a MongoDB shard key for a risk-sensitive workload.
- Compare Parquet layouts and compression settings.
- Write a migration plan with rollback and exit criteria.

### Weeks 9–10: Beam, Dataflow, and operating large platforms

Study:

- Beam transforms, windows, triggers, watermarks, state, timers, side inputs, and runners.
- Batch versus streaming, late data, exactly-once expectations, and idempotent sinks.
- Dataflow autoscaling, worker sizing, shuffle, stuck jobs, quotas, and cost controls.
- Operating thousands of pipelines, configuration validation, tenant isolation, safe retirement, and capacity planning.
- On-call design, incident command, postmortems, observability, and change control.

Exercises:

- Build a bounded and unbounded Beam pipeline.
- Add a side-input enrichment with a shared client and batching.
- Test late data, retries, and partial writes.
- Create a pipeline inventory with owners, cost, SLO, and retirement status.
- Write a major-incident timeline and corrective-action plan.

### Week 11: Reconciliation, controls, and production confidence

Study:

- Matching keys, tolerances, many-to-many matches, break categories, and scale.
- When reconciliation is a control, when it is an architectural smell, and when to remove it.
- Auditability, lineage, data quality, completeness, freshness, and regulatory evidence.
- Production-readiness reviews, canary releases, rollback, and operational acceptance.

Exercises:

- Implement a reconciliation report with explainable breaks.
- Define controls for completeness, uniqueness, timeliness, and financial totals.
- Design a release checklist for a platform change affecting thousands of pipelines.

### Week 12: Head of Engineering synthesis

Prepare concise stories using Situation, Decision, Trade-off, Action, Result, and Learning.

Prepare stories for:

- Scaling an organization or platform.
- A major incident and the leadership response.
- A migration or modernization with measurable outcomes.
- A failed decision and what changed afterward.
- Reducing cost or operational toil.
- Handling disagreement with product, security, finance, or executives.
- Hiring, retaining, and developing senior engineers.
- Setting a multi-year technical strategy under uncertainty.

Final deliverables:

- Ten two-minute leadership stories.
- Ten five-minute deep-dive stories with metrics.
- A 30/60/90-day plan for a new Head of Engineering role.
- A platform strategy memo with architecture, team model, roadmap, risks, and investment asks.
- A mock board or executive review deck.

## Weekly cadence

- Monday: learn the concepts and choose one question.
- Tuesday: draw the system and identify assumptions.
- Wednesday: implement or measure something.
- Thursday: rehearse answers and challenge trade-offs.
- Friday: write the decision log and update evidence.
- Weekend: run a timed mock interview and review gaps.

## Answer standard

A strong answer should cover:

1. Context and scale.
2. The decision and alternatives.
3. Failure modes and operational controls.
4. Security, compliance, and data ownership.
5. Cost and capacity implications.
6. Evidence, metrics, and what changed afterward.
7. What you would do differently now.

## Suggested repository structure

```text
README.md
LEARNING_PLAN.md
notes/
  architecture/
  messaging/
  cdc-and-contracts/
  data-platforms/
  streaming/
  reliability/
  leadership/
experiments/
decision-records/
interview-stories/
mock-interviews/
```


## Additional modules from the extended question set

### Weeks 13–14: Cloud strategy, hybrid platforms, and governance

Study:

- Multi-cloud versus cloud-agnostic architecture, managed-service lock-in, and exit planning.
- GCP, Alibaba Cloud, and on-premises boundaries, including data residency and sovereignty.
- Landing zones, shared networking, identity, guardrails as code, DNS, dedicated connectivity, and private service access.
- Regional, zonal, and multi-region services, global dependencies, quotas, provider control-plane risk, and disaster recovery.
- Cloud storage classes, replication, object versioning, retention locks, customer-managed keys, and RPO/RTO.
- Cost allocation, unit economics, committed spend, and proving whether a cloud strategy is cheaper or safer.
- Operating in mainland China, deployment boundaries, access controls, regulatory approvals, and provider contingency plans.

Deliverables:

- A two-provider reference architecture with a documented exit path.
- A cloud risk register covering residency, concentration, quota, identity, and control-plane failure.
- A cost model comparing the current platform with a reduced-provider design.
- A 30-minute executive briefing on cloud strategy and regulatory trade-offs.

### Weeks 15–16: Kubernetes, resilience, and observability

Study:

- Cluster and node-pool design, workload identity, admission controls, network policy, secrets, upgrades, and release safety.
- Requests and limits, autoscaling, disruption budgets, scheduling, multi-tenancy, and noisy-neighbor isolation.
- Resilience patterns: timeouts, retries, backoff, circuit breakers, bulkheads, graceful degradation, and load shedding.
- Availability zones, regional failover, backup and restore, game days, chaos testing, and recovery evidence.
- Golden signals, structured logs, traces, metrics, alert quality, service ownership, and operational dashboards.
- Incident command, escalation, postmortems, action tracking, and proving that reliability work changed outcomes.

Exercises:

- Deploy a small service with probes, resource limits, autoscaling, and a disruption budget.
- Simulate a dependency outage and demonstrate timeout, retry, and fallback behavior.
- Run a controlled failover and record RTO, RPO, customer impact, and lessons.
- Build a service scorecard with SLOs, alert coverage, runbooks, and error-budget status.

### Week 17: Data quality, controls, and governance

Study:

- Accuracy, completeness, consistency, timeliness, uniqueness, validity, freshness, and lineage.
- NAV and position errors caused by pricing, corporate actions, late trades, accruals, FX, and stale state.
- Data-quality rules, thresholds, quarantine versus flag-and-pass, issue workflows, and ownership.
- Governance principles, policies, standards, controls, evidence, regulatory reporting, and auditability.
- BCBS 239-style principles, traceability from source to report, and technology-versus-operating-model ownership.
- Anomaly detection and machine learning, alert fatigue, false positives, and human review.

Exercises:

- Build a data-quality scorecard for a custody or trading dataset.
- Define control rules with owners, thresholds, evidence, and escalation paths.
- Write a root-cause analysis for a data-quality incident and quantify the business impact.
- Create a lineage map from source event to executive report.

### Week 18: SQL and hands-on coding

Practice:

- Latest-version queries and effective-dated data.
- Running balances and cumulative totals.
- Missing business-day snapshots and holiday calendars.
- Tolerant reconciliation between two datasets.
- Top-N queries using RANK, DENSE_RANK, and ROW_NUMBER.
- Temporal joins, overlapping validity ranges, NULL handling, and suspicious query patterns.
- Deleting duplicates safely at scale without long table locks.
- Java or equivalent implementation exercises involving concurrency, batching, retries, and resource lifecycle.

For each exercise, include:

- The schema and data assumptions.
- The query or code.
- An execution plan or complexity analysis.
- Test data for edge cases.
- A production-safe rollout and rollback approach.

## Head of Engineering evaluation rubric

Score each topic from 1 to 5:

- **Technical depth:** Can you explain internals and failure modes?
- **Systems judgment:** Can you select an approach under constraints?
- **Operational ownership:** Can you run it safely at scale?
- **Business fluency:** Can you quantify cost, risk, and value?
- **Leadership leverage:** Can you create teams and mechanisms that sustain the result?
- **Evidence:** Can you cite metrics, incidents, decisions, and lessons?

Do not mark a topic complete until you can answer at three levels:

1. A 60-second executive explanation.
2. A five-minute architecture deep dive.
3. A detailed implementation or incident review.

