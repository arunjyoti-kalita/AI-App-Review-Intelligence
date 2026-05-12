# Known Limitations

# AI-App-Review-Intelligence

---

# Overview

AI-App-Review-Intelligence is currently designed as an MVP production-style workflow focused on experimentation, automation orchestration, and PM-oriented review intelligence.

The workflow intentionally prioritizes:
- learning
- iteration speed
- modular workflow design
- low-cost tooling
- operational experimentation

rather than enterprise-scale infrastructure.

As a result, several architectural, operational, and scalability limitations currently exist.

---

# 1. Rule-Based Classification Logic

## Current State

The workflow currently uses custom JavaScript rule-based classification instead of LLM-powered semantic analysis.

Classification depends on:
- keyword matching
- phrase detection
- conditional logic
- manual category rules

---

## Limitation

Rule-based systems can struggle with:
- ambiguous phrasing
- sarcasm
- contextual sentiment
- semantic nuance
- unseen language patterns
- highly unstructured feedback

Classification accuracy is therefore constrained by manually defined logic.

---

## Why This Tradeoff Was Accepted

This decision was intentional during MVP development because rule-based logic:
- simplified debugging
- reduced API dependency
- improved deterministic behavior
- worked within free-tier constraints
- enabled faster workflow iteration

---

# 2. No LLM or Semantic Understanding Layer

## Current State

The workflow does not currently use:
- OpenAI
- Gemini
- embeddings
- vector databases
- semantic clustering
- contextual reasoning

---

## Limitation

The system cannot:
- understand semantic similarity deeply
- identify latent themes automatically
- generate advanced prioritization reasoning
- summarize nuanced emotional context
- cluster conceptually related complaints

The current intelligence layer is therefore operationally useful but still relatively shallow compared to modern AI-native customer intelligence systems.

---

# 3. Manual Workflow Execution

## Current State

The workflow currently requires manual execution inside n8n.

---

## Limitation

The system does not yet support:
- scheduled execution
- autonomous recurring runs
- real-time monitoring
- event-driven triggering
- continuous ingestion

This limits the workflow's operational automation maturity.

---

## Planned Improvement

Future versions may include:
- cron scheduling
- webhook triggers
- automated weekly reporting
- periodic monitoring workflows

---

# 4. Limited Historical Analytics

## Current State

The workflow primarily focuses on current review batch analysis.

Google Sheets currently acts as lightweight storage rather than a full analytics backend.

---

## Limitation

The system does not currently provide:
- long-term trend analysis
- sentiment drift tracking
- release-over-release comparison
- historical issue progression
- advanced analytics dashboards

This limits longitudinal product intelligence capabilities.

---

# 5. Free-Tier Review Volume Constraints

## Current State

The workflow currently operates within free-tier scraping and orchestration constraints.

Testing primarily involved:
- smaller review batches
- lightweight experimentation
- manual execution cycles

---

## Limitation

The system has not been optimized for:
- enterprise-scale review ingestion
- very large datasets
- high-frequency execution
- large concurrent workloads

Scalability testing remains limited.

---

# 6. Lightweight Storage Layer

## Current State

Google Sheets is currently used for:
- review storage
- aggregation
- lightweight visualization
- debugging visibility

---

## Limitation

Google Sheets is not ideal for:
- large-scale analytics
- high-volume ingestion
- complex querying
- multi-user concurrency
- enterprise reporting

The current storage layer is intentionally lightweight for experimentation simplicity.

---

# 7. Static Recommendation Logic

## Current State

Recommendation sections inside reports are currently rule-based and manually structured.

---

## Limitation

The system does not yet dynamically generate:
- AI-powered prioritization
- contextual recommendations
- semantic action suggestions
- adaptive PM insights

Recommendation intelligence is therefore still relatively static.

---

# 8. Limited Multilingual Coverage

## Current State

The workflow includes multilingual handling for:
- Hindi
- Hinglish
- mixed-language phrasing

---

## Limitation

Coverage remains limited for:
- broader global languages
- regional dialects
- slang-heavy reviews
- highly informal expressions
- transliterated language variations

Multilingual handling currently improves realism but is not comprehensive.

---

# 9. No Real-Time Dashboard Layer

## Current State

Insights are currently delivered primarily through:
- HTML email reports
- Google Sheets aggregation

---

## Limitation

The workflow does not yet provide:
- live dashboards
- real-time monitoring
- interactive analytics
- operational drilldowns
- executive visualization systems

The reporting layer remains asynchronous and lightweight.

---

# 10. MVP-Oriented Architecture

## Current State

The workflow was intentionally designed as:
- an MVP
- experimentation pipeline
- PM-thinking prototype
- workflow orchestration exercise

---

## Limitation

The architecture is not currently optimized for:
- enterprise reliability
- cloud-native scalability
- fault tolerance
- distributed processing
- production-grade infrastructure

The primary goal was iterative learning and product-thinking exploration rather than enterprise deployment.

---

# Most Important Learning

One of the most important realizations during development was:

> Building intelligence workflows is not only about collecting data.
>
> It is about deciding what level of insight is operationally useful.

Many of the current limitations exist because the workflow intentionally prioritized:
- experimentation
- operational visibility
- PM-oriented thinking
- workflow iteration
- learning speed

before large-scale optimization.

---

# Future Improvement Areas

Potential future improvements include:
- LLM-powered classification
- semantic clustering
- vector search
- scheduled execution
- real-time dashboards
- cloud database integration
- multi-app intelligence
- AI-generated prioritization
- trend analysis pipelines
- advanced multilingual support

---

# Final Reflection

The current limitations do not reduce the value of the workflow as an MVP.

Instead, they define:
- the boundaries of the current system,
- the tradeoffs intentionally accepted,
- and the future direction for iteration.

Understanding these limitations became an important part of the overall product-thinking journey.
