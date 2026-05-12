# Setup Guide

# AI-App-Review-Intelligence

---

# Overview

This guide explains how to set up and execute the AI-App-Review-Intelligence workflow locally using n8n.

The workflow collects App Store reviews, classifies customer feedback, generates PM-focused intelligence summaries, and delivers automated HTML email reports.

The current implementation uses:
- n8n
- Apify
- Google Sheets
- Gmail integration
- JavaScript classification logic

---

# Prerequisites

Before running the workflow, ensure the following tools/accounts are available.

---

## Required Tools

### 1. n8n

Install and run n8n locally.

Official Website:
https://n8n.io/

---

### 2. Apify Account

Create a free Apify account for review scraping.

Official Website:
https://apify.com/

You will need:
- Apify API token
- Google Play review scraper access

---

### 3. Google Account

Required for:
- Google Sheets integration
- Gmail integration

---

# Repository Setup

Clone the repository:

```bash
git clone https://github.com/arun-kalita/AI-App-Review-Intelligence.git
```

Navigate into the project:

```bash
cd AI-App-Review-Intelligence
```

---

# Import Workflow into n8n

## Step 1

Open n8n locally.

---

## Step 2

Click:

```text
Import from File
```

---

## Step 3

Import the workflow file located inside:

```text
workflow/
```

Example:

```text
workflow/App Store Review Analyzer with Ampify.json
```

---

# Configure Apify

## Step 1 — Create API Token

Inside Apify:

```text
Settings → Integrations → API Tokens
```

Copy your token.

---

## Step 2 — Add Token to Workflow

Inside the workflow:

Locate the configuration node:

```text
Edit Fields
```

Add:
- Apify token
- App ID
- Review limit

---

# Configure Target App

The workflow currently uses YouTube as the default example dataset.

Example:

```text
com.google.android.youtube
```

You can replace this with any supported Google Play App ID.

Examples:

```text
com.spotify.music
com.instagram.android
com.zhiliaoapp.musically
```

---

# Configure Google Sheets

## Step 1

Create a new Google Sheet.

---

## Step 2

Connect Google Sheets credentials inside n8n.

---

## Step 3

Map the workflow nodes to your target spreadsheet.

The workflow stores:
- review text
- ratings
- categories
- confidence scores
- subtags

---

# Configure Gmail Integration

## Step 1

Connect Gmail credentials inside n8n.

---

## Step 2

Open the Gmail node.

---

## Step 3

Update:
- recipient email
- sender configuration
- subject line (optional)

---

# Execute Workflow

## Step 1

Open the workflow inside n8n.

---

## Step 2

Click:

```text
Execute Workflow
```

---

## Step 3

The workflow will:

1. Fetch reviews
2. Wait for dataset generation
3. Retrieve review payloads
4. Run classification logic
5. Aggregate insights
6. Store outputs in Google Sheets
7. Generate HTML reports
8. Send stakeholder email summaries

---

# Expected Outputs

Successful execution produces:

- categorized review data
- PM-style insight summaries
- root-cause clusters
- HTML email reports
- Google Sheets review logs
- operational issue breakdowns

---

# Workflow Execution Notes

The current MVP uses:
- manual execution
- lightweight orchestration
- rule-based classification
- free-tier tooling

This was intentionally designed for:
- experimentation
- workflow learning
- PM-oriented prototyping
- low-cost testing

---

# Common Issues

## Empty Review Output

Possible causes:
- scraper still processing
- invalid App ID
- incorrect dataset retrieval timing

Potential fix:
- increase wait node duration

---

## Gmail Node Failure

Possible causes:
- expired Gmail credentials
- authentication issues
- permission problems

Potential fix:
- reconnect Gmail integration inside n8n

---

## Apify Dataset Errors

Possible causes:
- invalid API token
- quota limits
- incorrect dataset ID

Potential fix:
- regenerate token
- verify scraper execution

---

# Recommended Improvements

Potential next upgrades:
- scheduled execution
- semantic clustering
- LLM-powered classification
- dashboard integration
- Slack/Discord delivery
- vector database memory

---

# Final Notes

This workflow should be viewed as:
- an MVP automation system
- PM-oriented experimentation workflow
- lightweight customer intelligence prototype
- AI-assisted reporting pipeline

The project intentionally prioritizes:
- iteration speed
- learning
- workflow orchestration
- operational visibility
- experimentation using free-tier tooling
