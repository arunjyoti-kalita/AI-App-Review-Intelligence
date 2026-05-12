# AI-App-Review-Intelligence 🚀

> **AI-assisted App Store review intelligence pipeline that transforms raw user feedback into actionable PM insights automatically.**

![Version](https://img.shields.io/badge/version-1.0-blue)
![Status](https://img.shields.io/badge/status-active-brightgreen)
![Built With](https://img.shields.io/badge/built%20with-n8n%20%7C%20Apify%20%7C%20JavaScript-orange)
![License](https://img.shields.io/badge/license-MIT-purple)

---

AI-assisted App Store review intelligence workflow built using n8n, Apify, JavaScript, Google Sheets, and automated PM-style reporting.

Transforms raw customer feedback into:
- issue clusters
- feature request insights
- multilingual review categorization
- stakeholder-ready intelligence reports
- operational PM summaries

---

## 🚀 Tech Stack

| Layer | Tools Used |
|---|---|
| Automation | n8n |
| Review Collection | Apify |
| Data Processing | JavaScript |
| Reporting | HTML Email Templates |
| Storage | Google Sheets |
| Delivery | Gmail API |
| Classification Logic | AI-assisted Rule-based Tagging |

---

## 🖼️ Workflow Preview

### Workflow Overview

<img src="./assets/workflow-overview.png" width="500" />

### Intelligence Email Report

<img src="./assets/email-report.png" width="250" />

---

## 🌍 Multilingual Classification Handling &                    📊 Google Sheets Aggregation Layer 

<p align="center">
  <img src="./assets/multilingual-tagging.png" width="45%" />
  <img src="./assets/google-sheets-summary.png" width="45%" />
</p>

---

---

## 📌 What This Workflow Does

This project transforms raw App Store reviews into structured product intelligence by automatically:

- Collecting app reviews
- Classifying customer feedback
- Detecting multilingual issues
- Clustering recurring pain points
- Generating PM-focused intelligence reports
- Sending automated stakeholder summaries

The workflow was built as a lightweight product intelligence system rather than a basic sentiment dashboard.

---

# 🧠 Product Thinking

Most review analysis tools stop at sentiment tagging.

But for product teams, raw sentiment alone creates very little value.

This workflow focuses on:

- Repeated user pain points
- Feature request discovery
- Operational issue clustering
- Prioritization signals
- Stakeholder-ready reporting
- Actionable product insights

---

# ⚡ Key Features

## AI-assisted Review Classification

Automatically categorizes reviews into:

- Bug Reports
- Feature Requests
- UX Issues
- Praise / Positive Feedback

---

## 🌍 Multilingual Review Handling

Supports:

- English
- Hindi / Hinglish
- Mixed-language reviews

---

## 📊 Root Cause Clustering

Detects recurring themes like:

- Stability issues
- Performance complaints
- Monetization friction
- Feature gaps
- Loading issues
- Ad-related frustration

---

# 🏗️ Workflow Architecture

```mermaid
flowchart LR
    A[Manual Trigger] --> B[Apify Scraper]
    B --> C[Classification Engine]
    C --> D[Aggregation Layer]
    D --> E[Google Sheets]
    E --> F[HTML Email Report]
    F --> G[Gmail Delivery]
```

---

---

# ⚙️ n8n Workflow Node Breakdown

| Node | Purpose |
|---|---|
| Manual Trigger | Starts the workflow execution |
| Apify Scraper | Fetches App Store reviews |
| Classification Engine | Categorises reviews using AI-assisted tagging |
| Aggregation Layer | Detects patterns, clusters issues, and summarises insights |
| Google Sheets | Stores processed review intelligence |
| HTML Email Report | Generates stakeholder-ready report |
| Gmail Delivery | Sends automated PM-style intelligence emails |

---

# 🧩 Key Technical Challenges Solved

## Dynamic Review Extraction

Handled inconsistent review structures by using automation-first scraping logic through Apify.

## AI-assisted Classification Consistency

Implemented structured tagging logic to improve classification reliability across praise, UX complaints, bugs, and feature requests.

## Multilingual Review Processing

Handled English, Hinglish, and mixed-language reviews while preserving context during categorisation.

## Workflow Automation Reliability

Designed the workflow so review collection, processing, aggregation, and reporting execute automatically end-to-end.

---

# 🧠 What I Learned

- Building end-to-end automation systems using n8n
- Structuring PM-focused intelligence reporting pipelines
- Working with AI-assisted classification workflows
- Designing operational dashboards using Google Sheets
- Creating automated stakeholder reporting systems
- Translating raw customer feedback into actionable product insights

---

# 🚀 Setup & Installation

## Prerequisites

- n8n installed locally or cloud-hosted
- Apify account
- Google account for Sheets + Gmail integrations

## Local Setup

### Clone Repository

```bash
git clone https://github.com/kalita-arun/AI-App-Review-Intelligence.git
cd AI-App-Review-Intelligence
```

### Start n8n

```bash
npx n8n
```

### Configure Workflow

- Import the workflow JSON into n8n
- Connect Apify credentials
- Connect Google Sheets
- Connect Gmail integration
- Activate the workflow

---

# 📄 Sample Structured Output

```json
{
  "review": "The app crashes whenever I upload a video",
  "category": "Bug Report",
  "subtag": "Stability",
  "confidence": "91%",
  "priority": "High",
  "recommended_owner": "Engineering"
}
```

---

# 🧪 Development & Testing Notes

## Workflow Testing

- Tested with multilingual reviews
- Tested with mixed sentiment reviews
- Validated classification confidence scores
- Verified Gmail delivery formatting
- Verified Google Sheets aggregation accuracy

## Iteration Process

The workflow was iteratively refined to improve:

- classification consistency
- issue clustering quality
- stakeholder readability
- PM-style reporting clarity

---

# 📁 Repository Structure

```bash
AI-App-Review-Intelligence/
│
├── assets/
├── workflow/
├── docs/
├── examples/
│
├── README.md
├── PRD.md
├── ARCHITECTURE.md
├── PRODUCT_THINKING.md
├── FUTURE_ROADMAP.md
├── BUSINESS_IMPACT.md
├── KNOWN_LIMITATIONS.md
├── CHANGELOG.md
└── LICENSE
```

---

<div align="center">

# 👨‍💻 Author

### Arunjyoti Kalita

🎓 MBA (Marketing & Strategy) — IIM Ranchi  
🚀 Aspiring Product Manager | AI & Automation Builder  
⚡ Exploring AI workflows, product intelligence systems, and automation-led user insights

<br>
<p align="center">
  <a href="https://linkedin.com/in/arun-kalita">
    <img src="https://img.shields.io/badge/LINKEDIN-CONNECT-0A66C2?style=for-the-badge"/>
  </a>

  &nbsp;&nbsp;

  <a href="https://drive.google.com/drive/folders/1CGlJSAqlM5N3KBEcAA9cxQarlSr-kLnI?usp=sharing">
    <img src="https://img.shields.io/badge/GOOGLE%20DRIVE-CASE%20STUDIES-34A853?style=for-the-badge&logo=googledrive&logoColor=white"/>
  </a>
  &nbsp;&nbsp;

  <a href="https://github.com/kalita-arun">
    <img src="https://img.shields.io/badge/GITHUB-PORTFOLIO-181717?style=for-the-badge&logo=github"/>
  </a>
</p>
---
