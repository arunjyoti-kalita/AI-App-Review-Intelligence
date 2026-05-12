# Technical Decisions

# AI-App-Review-Intelligence

---

# Overview

This document explains the major technical and product-oriented decisions made while building AI-App-Review-Intelligence.

The workflow was intentionally designed as:
- an MVP
- a lightweight automation system
- a PM-oriented experimentation workflow
- an AI-assisted customer intelligence prototype

Many architectural choices were shaped by:
- free-tier constraints
- workflow simplicity
- debugging visibility
- iteration speed
- operational clarity

rather than enterprise-scale optimization.

---

# 1. Why n8n Was Selected

## Decision

n8n was selected as the orchestration layer for the workflow.

---

## Why This Choice Made Sense

n8n provided several advantages:

- visual workflow orchestration
- rapid iteration speed
- modular node-based architecture
- easy integration support
- low operational setup complexity
- strong debugging visibility

The visual workflow structure also made experimentation significantly easier during iterative development.

---

## Alternative Considerations

Potential alternatives could have included:
- Zapier
- Make.com
- custom backend orchestration
- Python pipelines

However, n8n was selected because it balanced:
- flexibility
- visibility
- customization
- and low-cost experimentation.

---

# 2. Why Rule-Based Classification Was Used

## Decision

The workflow currently uses JavaScript-based rule logic instead of LLM-powered semantic classification.

---

## Why This Choice Made Sense

This decision was intentional during MVP development because rule-based logic:

- simplified debugging
- reduced external API dependency
- improved deterministic outputs
- reduced operational cost
- accelerated iteration speed
- improved workflow transparency

During early experimentation, deterministic classification behavior proved more useful than inconsistent AI outputs.

---

## Tradeoff Accepted

The system sacrifices:
- semantic understanding
- contextual nuance
- adaptive reasoning

in exchange for:
- reliability
- speed
- visibility
- and simplicity.

Future iterations may introduce:
- OpenAI
- Gemini
- semantic clustering
- embeddings
- vector databases

---

# 3. Why Google Sheets Was Used

## Decision

Google Sheets was selected as the primary lightweight storage and aggregation layer.

---

## Why This Choice Made Sense

Google Sheets provided:

- fast setup
- easy visualization
- simple debugging visibility
- lightweight analytics support
- native n8n integration
- low operational complexity

The workflow did not initially require:
- relational databases
- large-scale querying
- distributed infrastructure

For MVP experimentation, Sheets was operationally sufficient.

---

## Tradeoff Accepted

Google Sheets is not optimized for:
- scalability
- high-volume ingestion
- advanced querying
- enterprise analytics

However, simplicity was prioritized over scale during initial experimentation.

---

# 4. Why Manual Workflow Execution Was Retained

## Decision

The workflow currently uses manual execution instead of scheduled automation.

---

## Why This Choice Made Sense

Manual execution improved:
- debugging visibility
- execution control
- testing flexibility
- iteration speed
- workflow stability during development

Because the workflow evolved rapidly across multiple iterations, manual execution reduced debugging complexity significantly.

---

## Planned Future Direction

Future versions may support:
- cron scheduling
- recurring monitoring
- automated stakeholder reporting
- event-based triggers

---

# 5. Why Apify Was Selected

## Decision

Apify was selected as the review collection layer.

---

## Why This Choice Made Sense

Apify provided:
- Google Play scraping support
- structured dataset outputs
- easy API integration
- configurable scraping controls
- reusable dataset endpoints

This significantly simplified review ingestion.

---

## Tradeoff Accepted

The workflow remains partially dependent on:
- third-party scraping infrastructure
- free-tier quotas
- dataset timing behavior

Additional retry handling and monitoring may be required for larger-scale workflows.

---

# 6. Why Multilingual Handling Became Important

## Initial Problem

Early workflow versions failed to classify:
- Hindi feedback
- Hinglish reviews
- mixed-language complaints

correctly.

Several reviews were either:
- ignored
- misclassified
- or categorized incorrectly.

---

## Decision

Multilingual keyword handling logic was added.

Examples included:
- “kaam nahi”
- “bahut ads”
- “slow hai”
- “open nahi”

---

## Why This Decision Mattered

This significantly improved:
- operational realism
- classification quality
- issue detection reliability
- customer feedback coverage

This also reinforced an important product insight:

> Real-world customer feedback is messy.

---

# 7. Why PM-Oriented Reporting Was Added

## Initial State

Early workflow versions produced:
- raw tagged reviews
- basic outputs
- minimal summarization

---

## Problem

The outputs were technically functional but operationally weak.

The workflow answered:
“what reviews exist?”

But not:
“what should a product team do?”

---

## Decision

The reporting layer evolved to include:
- executive summaries
- issue distribution
- operational grouping
- ownership suggestions
- PM recommendations
- experiment suggestions

---

## Product Thinking Insight

This changed the workflow from:
review analysis

toward:
product intelligence.

This became one of the most important architectural shifts in the project.

---

# 8. Why Root Cause Clustering Was Added

## Problem

Isolated reviews created noise.

The workflow lacked:
- recurring issue visibility
- prioritization signals
- operational grouping

---

## Decision

The aggregation layer introduced:
- recurring issue grouping
- operational clustering
- PM-oriented categorization

This improved:
- prioritization visibility
- issue trend understanding
- operational insight generation

---

# 9. Why MVP Simplicity Was Prioritized

## Decision

The project intentionally avoided:
- enterprise infrastructure
- cloud-native scaling
- advanced backend architecture
- distributed systems
- real-time streaming

---

## Why This Choice Made Sense

The primary project goals were:
- learning
- experimentation
- workflow orchestration
- PM-oriented thinking
- AI-assisted workflow exploration

This allowed faster iteration and deeper understanding of workflow behavior.

---

# 10. Most Important Technical Learning

One of the most important technical learnings was:

> Simpler systems are often significantly easier to debug, iterate, and improve.

Several workflow redesigns occurred because:
- complexity increased fragility
- execution timing broke outputs
- aggregation chains became difficult to reason about

This reinforced the importance of:
- modular workflow design
- incremental iteration
- observability
- operational clarity

---

# Final Reflection

The technical decisions in this project were intentionally optimized for:
- learning
- experimentation
- workflow visibility
- PM-oriented insight generation
- iterative development

rather than enterprise-scale optimization.

Many of these decisions represent conscious MVP tradeoffs rather than technical limitations alone.
