

# System Architecture

# AI-App-Review-Intelligence

---

# Overview

AI-App-Review-Intelligence is an AI-assisted workflow automation system designed to transform raw App Store reviews into structured product intelligence.

The architecture combines:
- workflow orchestration
- review scraping
- custom classification logic
- aggregation pipelines
- reporting automation
- lightweight analytics storage

The system is built using n8n as the orchestration layer.

---

# High-Level Workflow

```mermaid
flowchart LR

A[Manual Trigger] --> B[Configuration Layer]
B --> C[Apify Review Scraper]
C --> D[Dataset Wait / Polling]
D --> E[Review Fetch API]

E --> F[Review Processing Pipeline]
F --> G[Classification Engine]

G --> H[Aggregation Layer]
H --> I[Google Sheets Storage]

I --> J[HTML Intelligence Report]
J --> K[Gmail Delivery]
```

---

# Architecture Goals

The workflow was designed with the following goals:

- lightweight orchestration
- modular node structure
- reusable review collection flow
- PM-oriented reporting
- multilingual review handling
- configurable app inputs
- low operational complexity
- free-tier tooling compatibility

---

# Core Components

## 1. Trigger Layer

### Manual Trigger Node

The workflow currently starts through manual execution inside n8n.

Purpose:
- simplify MVP testing
- reduce unnecessary API usage
- improve debugging visibility
- support iterative experimentation

Future versions may support:
- scheduled execution
- webhook triggers
- event-based automation

---

## 2. Configuration Layer

### Edit Fields Node

The configuration layer centralizes:
- App ID
- App Name
- Review Limits
- API Tokens

This makes the workflow reusable across multiple apps without modifying downstream nodes.

Example:
- YouTube
- Spotify
- Duolingo
- SaaS products
- AI tools

The current implementation uses YouTube reviews as the primary dataset example.

---

## 3. Review Collection Layer

### Apify Scraper Integration

The workflow uses Apify to scrape Google Play reviews.

Responsibilities:
- collect app reviews
- support configurable review volume
- retrieve structured review metadata
- expose dataset endpoints

The workflow sends:
- app identifiers
- review count limits
- sorting parameters

Apify then generates a temporary dataset containing review payloads.

---

## 4. Wait / Polling Layer

### Wait Node

A wait stage is used after triggering Apify.

Purpose:
- allow scraper completion
- avoid incomplete datasets
- reduce failed fetch requests

This stage became necessary during early workflow iterations after inconsistent fetch timing caused empty outputs.

---

# 5. Review Retrieval Layer

### HTTP Request Node

After dataset completion, the workflow retrieves review data using:
- dataset IDs
- Apify dataset endpoints
- API token authentication

The response includes:
- review text
- ratings
- reviewer metadata
- timestamps

The retrieved payload becomes the input for downstream classification logic.

---

# 6. Processing Pipeline

### Review Iteration Layer

Each review is processed individually through the workflow.

Responsibilities:
- normalize review payloads
- clean review text
- prepare review data
- route structured inputs into classification logic

This stage helps simplify downstream categorization.

---

# 7. Classification Engine

### JavaScript Classification Logic

The classification engine uses custom JavaScript-based rule logic.

Reviews are categorized into:
- Bug Reports
- Feature Requests
- User Experience Issues
- Praise

Additional logic supports:
- confidence scoring
- subtag categorization
- multilingual keyword detection

---

## Classification Categories

### Bug Reports
Examples:
- crashes
- freezes
- loading failures
- login issues

### Feature Requests
Examples:
- dark mode
- offline support
- notifications
- download requests

### UX Issues
Examples:
- ad frustration
- confusing navigation
- poor layout
- cluttered UI

### Praise
Examples:
- positive recommendations
- smooth performance
- overall satisfaction

---

# 8. Multilingual Detection Layer

One major workflow iteration involved multilingual review handling.

Early versions struggled with:
- Hindi feedback
- Hinglish phrasing
- mixed-language complaints

To improve reliability, multilingual keyword matching logic was introduced.

Example patterns:
- “kaam nahi”
- “bahut ads”
- “slow hai”
- “open nahi”

This significantly improved real-world usability for Indian-market style review datasets.

---

# 9. Aggregation Layer

### Review Aggregation

After classification, the workflow aggregates:
- category counts
- issue frequencies
- recurring themes
- PM insight signals

This stage transforms isolated reviews into operational intelligence.

---

## Root Cause Clustering

The aggregation layer identifies recurring issue groups such as:
- stability problems
- monetization complaints
- performance bottlenecks
- feature gaps
- UI friction

This helps surface prioritization signals instead of isolated review sentiment.

---

# 10. Storage Layer

### Google Sheets Integration

Structured outputs are stored inside Google Sheets.

Stored data includes:
- review text
- ratings
- categories
- confidence scores
- subtags

Google Sheets currently functions as:
- lightweight database
- aggregation layer
- visualization source
- reporting reference

---

# 11. Reporting Layer

### HTML Intelligence Report

The workflow automatically generates HTML-based stakeholder reports.

The report includes:
- executive summary
- issue percentages
- root-cause breakdown
- operational recommendations
- ownership mapping
- experiment suggestions
- full review tables

The reporting layer evolved significantly across multiple workflow iterations.

---

# 12. Delivery Layer

### Gmail Automation

The final report is delivered through Gmail integration.

Purpose:
- stakeholder visibility
- asynchronous reporting
- lightweight operational communication

This simulates how PM/customer intelligence summaries may be distributed internally.

---

# Design Decisions

## Why Rule-Based Logic Instead of LLMs?

The current MVP intentionally uses rule-based classification because:
- free-tier constraints
- faster debugging
- deterministic outputs
- easier workflow iteration
- reduced API dependency

Future versions may integrate:
- OpenAI
- Gemini
- semantic embeddings
- vector databases

---

## Why Google Sheets?

Google Sheets was selected because it:
- simplifies setup
- supports visualization
- improves debugging visibility
- acts as lightweight storage
- integrates easily with n8n

---

## Why n8n?

n8n was selected because:
- visual orchestration simplifies iteration
- node-based debugging improves workflow visibility
- integrations are flexible
- free self-hosted usage is possible
- rapid MVP experimentation is easier

---

# Current Limitations

Current architecture limitations:
- manual workflow execution
- no semantic clustering
- limited scalability
- rule-based classification only
- no persistent trend memory
- no advanced analytics backend
- no vector search layer

These were intentionally accepted during MVP experimentation.

---

# Future Architecture Improvements

Potential future upgrades:
- scheduled execution
- webhook architecture
- LLM-powered classification
- semantic clustering
- vector database memory
- trend analysis pipelines
- real-time dashboards
- Slack/Discord delivery
- multi-app analytics
- cloud database integration

---

# Development Notes

This workflow evolved through multiple iterations involving:
- debugging empty outputs
- restructuring aggregation flows
- redesigning reports
- improving stakeholder readability
- adding multilingual handling
- refining PM-style insights

The architecture reflects iterative experimentation rather than enterprise-scale optimization.

---

# Architecture Philosophy

One of the biggest learnings from this project was:

> Raw sentiment tagging alone creates limited operational value.

The workflow evolved toward:
- actionable PM intelligence
- root-cause visibility
- ownership mapping
- stakeholder communication
- operational prioritization

instead of simply classifying reviews.

The goal was not just automation.

The goal was decision-support visibility.