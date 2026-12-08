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



## Extended platform engineering track

### Weeks 19–20: Kubernetes in production

Study Kubernetes architecture and control-plane failure, Deployments, scheduling, requests and limits, QoS classes, CPU throttling, OOM kills, autoscaling, pod disruption budgets, probes, taints, tolerations, priority and pre-emption, network policy, DNS, secrets, admission controls, upgrades, node rotation, storage, multi-tenancy, operators, custom resources, and on-premises capacity planning.

Practice:

- Diagnose a pod that is slow, OOM-killed, or failing readiness.
- Design a tenant-safe namespace model with quotas and admission policy.
- Plan a cluster upgrade with rollback, API deprecation checks, and workload testing.
- Compare managed Kubernetes with an on-premises cluster for cost, staffing, and failure risk.

### Week 21: FinOps and engineering economics

Study infrastructure-budget visibility, allocation, forecasting, anomaly detection, commitments, spot capacity, autoscaling, storage tiers, logging volume, egress, unit cost per pipeline or tenant, and the difference between reducing spend and reducing resilience.

Deliverables:

- A monthly cost dashboard with owners and anomaly thresholds.
- A savings plan that protects reliability and delivery capacity.
- A decision memo explaining which cost reductions you would refuse and why.

### Weeks 22–23: Operational resilience and disaster recovery

Study RTO, RPO, MTTR, backup and restore, pilot light, warm standby, active-passive, active-active, regional and global failure modes, identity and DNS dependencies, artifact registries, certificate renewal, regulatory expectations, data corruption, restore evidence, chaos engineering, and game days.

Practice:

- Run a restore test and record the actual recovery time and data loss.
- Build a dependency map for a critical business service.
- Write a regional-outage incident plan including authority, communication, failover, and customer impact.
- Define which scenarios are allowed in production game days and which require a test environment.

### Week 24: SRE, incident, and problem management

Study SLI, SLO, SLA, error budgets, severity, incident command, escalation, communications, post-incident review, action tracking, change freezes, toil, on-call health, problem management, and deciding between forward fixes and rollback.

Deliverables:

- SLOs for a client report and a data pipeline.
- A major-incident playbook and communications template.
- A post-incident review with systemic actions and owners.
- An on-call scorecard covering pages, toil, response time, and repeat incidents.

### Week 25: Observability, networking, and performance

Study metrics, logs, traces, symptom versus cause alerts, burn-rate alerts, alert fatigue, business-level observability, sampling, cardinality, cost, TLS and mutual TLS, certificate expiry, latency budgets, amplification, coordinated omission, and cross-region diagnosis.

Practice:

- Build a golden-signals dashboard for one service.
- Create a business freshness or completeness monitor.
- Trace a cross-region latency issue and prove whether the network or application is responsible.
- Design alert rules with clear human action and escalation ownership.

### Weeks 26–28: Java, Spring, persistence, and code quality

Core Java:

- equals and hashCode, immutability, records, strings, generics, exceptions, BigDecimal, dates and time zones, serialization, value objects, collections, streams, and memory use.

Concurrency and JVM:

- Java Memory Model, volatile, atomics, locks, executors, bounded queues, backpressure, structured concurrency, deadlocks, thread pools, garbage collectors, heap analysis, memory leaks, JIT compilation, profiling, and JDK upgrades.

Spring and persistence:

- Dependency injection, bean lifecycle, auto-configuration, transactions, async and cache proxies, security, OAuth2, JWT, CSRF, CORS, graceful shutdown, Kafka listeners, Hibernate N+1, batching, isolation, optimistic and pessimistic locking, and Flyway or Liquibase migrations.

Testing and code quality:

- Unit, integration, contract, end-to-end, testcontainers, embedded brokers, mutation testing, TDD, code review, SOLID, clean architecture, and avoiding over-mocking.

Coding exercises:

- Build an immutable money type with currency and scale validation.
- Implement a bounded worker pool that preserves order per key.
- Design a thread-safe loading cache with expiry and failure handling.
- Write a Spring service with transactional boundaries and an idempotent Kafka consumer.
- Diagnose an N+1 query, a memory leak, a deadlock, and a broken schema migration.
- Review code-reading puzzles and explain what happens, why, and how to fix it.

## Additional leadership evidence

For each module, prepare a Head of Engineering answer that includes:

- The decision you would delegate and the decision you would retain.
- The team topology and ownership model required to operate the platform.
- The metric that tells you the investment is working.
- The risk you would accept and the risk you would not accept.
- The mechanism that prevents the problem from recurring.



## Final application and delivery track

### Weeks 29–30: Advanced Java and live coding

Practice LRU caches, token buckets, bounded blocking queues, merging sorted streams, top-K under memory limits, expected shortfall calculations, idempotent consumers, position keeping, dependency graphs, consistent hashing, circuit breakers, business-day calendars, interval merging, streaming parsers, Spring endpoints, test-first development, and per-key ordered executors.

For every exercise, explain complexity, memory use, edge cases, backpressure, failure behavior, and how the design changes at production scale.

### Week 31: React, TypeScript, and Python

React and TypeScript:

- State management, data fetching, routing, hooks, effect cleanup, memoization, rendering 100,000 rows, authentication with PKCE, token refresh, authorization, strict typing, component testing, browser automation, and accessibility.

Python:

- Appropriate use cases, the GIL, threads versus processes versus async, multiprocessing, typing, packaging, pandas, Polars, Arrow, and memory-safe dataframes.

Exercises:

- Fix stale effects and race conditions when switching accounts quickly.
- Define types that make invalid financial states unrepresentable.
- Build a paginated authenticated endpoint and test expiry and refresh.
- Process a dataset that does not fit in memory and explain the trade-offs.

### Weeks 32–33: CI/CD, release engineering, security, and AI

Study:

- Commit-to-production pipelines, release gates, DORA metrics, trunk-based development, feature flags, artifact promotion, rollback, environment parity, test data, change control, and infrastructure pipelines.
- Software supply chain security, dependency scanning, SBOMs, signing, provenance, secrets, identity, least privilege, and audit evidence.
- Release standards, test coverage and performance thresholds, flaky end-to-end tests, mutation testing, static analysis, formatting, and engineering standards at scale.
- AI in operations, anomaly detection, incident summarization, automated remediation, human approval, evaluation, model risk, privacy, and production guardrails.

Deliverables:

- A release pipeline diagram with gates, owners, evidence, and rollback points.
- A supply-chain threat model and response plan for a dependency compromise.
- A test strategy for a data platform with explicit flake and defect metrics.
- An AI-operations decision record defining where automation is allowed and where approval is required.

### Weeks 34–35: Legacy retirement and migration leadership

Study:

- Legacy inventory, consumer discovery, migration sequencing, parallel run, reconciliation, cutover, decommissioning, access removal, license closure, and budget realization.
- Like-for-like migration versus improvement during migration, exit criteria, rollback, and stakeholder escalation.
- Finding undocumented consumers and handling teams that do not prioritize the migration.

Deliverables:

- A legacy retirement business case with savings, risk reduction, and timeline.
- A migration plan with parallel-run evidence and cutover approval.
- A decommissioning checklist proving data, access, licenses, and infrastructure are removed.

## Final interview rehearsal

Run a weekly 60-minute panel covering one architecture question, one incident, one coding exercise, one people-leadership question, and one business trade-off. Grade each answer on clarity, depth, evidence, and judgment. Keep a list of weak answers and repeat them until you can explain the decision in one minute and defend it for fifteen.


## Leadership, governance, and executive assessment track

### Weeks 36–37: Security, technology risk, and controls

Study the three lines of defence, identity and access reviews, joiner-mover-leaver controls, privileged access, service accounts, secrets rotation, vulnerability management, static and dynamic analysis, container scanning, threat modelling, OWASP Top 10, encryption, key management, data classification, tenant isolation, audit preparation, risk acceptance, third-party risk, zero trust, cyber recovery, and control simplification.

Deliverables:

- A control map showing owner, evidence, frequency, failure response, and audit trail.
- A threat model for a multi-tenant platform.
- A zero-trust service-to-service design.
- A cyber-recovery plan after destructive attack or credential compromise.

### Week 38: AI adoption, measurement, and governance

Study AI-tool rollout, licensing, enablement, guardrails, human review, automated tests, security scans, sensitive-data restrictions, adoption inequality, productivity measurement, quality versus output, baseline design, attribution, cost, and return on investment.

Study agentic systems and AI engineering:

- Agent versus deterministic workflow versus single prompt.
- Change-risk agents, retrieval-augmented generation, chunking, embeddings, citations, grounding, and retrieval evaluation.
- Tool-use permissions, model context protocols, prompt injection, untrusted text, sandboxing, audit logs, non-determinism, model upgrades, token cost, context management, and agent-readable repositories.

Deliverables:

- An AI use-case portfolio with value, risk, owner, guardrails, and stop criteria.
- An evaluation set for an agentic change-risk workflow, including false-positive and false-negative cost.
- A policy for client data, intellectual property, model usage, approval, and incident accountability.
- A 90-day AI adoption plan that scales beyond a pilot team.

### Weeks 39–40: Business strategy, FinOps, vendors, and partnerships

Prepare for questions about technology cost after people cost, savings credibility, automation benefits, shared-platform pricing, build versus buy, three-year strategy, competitors, revenue opportunities, budget changes, and what to stop funding.

Study vendor selection, RFP governance, weighted criteria, conflicts of interest, walk-away conditions, strategic-vendor performance, multi-year contracts, service levels, exit clauses, price protection, and insourcing decisions.

Deliverables:

- A one-page technology strategy in business terms.
- A vendor scorecard and RFP decision record.
- A platform chargeback or showback model.
- A savings case that distinguishes budget removal from cost avoidance.

### Weeks 41–42: Influence, culture, and people leadership

Prepare stories about disagreement with senior peers, delivering difficult messages, changing your mind, asking for help, ethical pressure, accountability, high performers who damage teams, supporting people through difficulty, building teams from nothing, and leading across time zones and cultures.

Study hybrid-working expectations, junior development, risk-raising culture, performance management, succession, change adoption, and personal leadership values.

For each story, write the exact context, your words, the other person’s reaction, the measurable result, and what you would do differently.

### Week 43: First 90 days and case interviews

Create a 30/60/90-day plan covering listening, estate and organization assessment, relationships, credibility, immediate risks, first visible win, what you will deliberately leave alone, and success measures after one year.

Practice case rounds:

- Ten-minute technology strategy for a 150-person platform organization.
- Thirty-minute incident report and budget-sheet review.
- Build-versus-buy recommendation with a skeptical business stakeholder.
- AI adoption proposal with a challenge to the credibility of the measured gain.

Always state assumptions, decision criteria, options, recommendation, risks, owners, next steps, and what evidence would change your mind.

## Behavioral answer bank

Maintain concise stories for:

- Failure, incident ownership, feedback, and development areas.
- Conflict, influence without authority, difficult conversations, and backing down.
- Pressure, ambiguity, incomplete information, judgment, and public correction.
- Integrity, values, raising concerns, and non-negotiables.
- Career impact, letting people go, team formation, high performers, and personal support.
- Motivation, role fit, preferred manager, working pattern, compensation expectations, and notice period.

## Questions to ask interviewers

Prepare three or four questions for each interviewer about strategy, decision rights, platform health, organization design, risk appetite, customer value, success measures, and the first problems they need this role to solve.
