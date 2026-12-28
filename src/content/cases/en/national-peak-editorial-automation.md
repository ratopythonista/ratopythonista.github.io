---
caseSlug: national-peak-editorial-automation
locale: en
order: 2
title: National Peak-Scale Editorial Page Automation
context: National news portal (Brazil)
summary: Design and operation of automated editorial ingestion and publishing pipelines
  for national election coverage at a major news portal. The architecture sustained
  simultaneous peaks of hundreds of thousands of pages with idempotent reconciliation
  of amended deliveries, peak concurrency containment, and aggressive analytical read
  optimization.
stack:
- Python
- FastAPI
- Docker
- BigQuery
- Pub/Sub
- Cloud Storage
- PostgreSQL/Firestore
- HTML/JavaScript
- serverless orchestration
highlights:
- '**2024 cycle**: **`>100,000`** published articles and **`>5,000`** videos generated
  in **`~4 hours`** (`~20 videos/min`, `>1,200/h`), with **`~6–10 min`** p50 render
  time, **`~15–30 min`** end-to-end latency at peak, and high availability with zero
  total outage.'
- '**2026 cycle**: **`>110,000`** pages published — **`~95,000`** polling-place pages,
  **`>5,500`** municipalities, and **`>1,500`** legislative seats (federal, state,
  and district).'
- '**Hyperlocal read optimization (dev benchmark)**: substantial reduction in bytes
  scanned per query — **`~96%`** for local pages, **`>99%`** for the hub, and **`~74%`**
  for elected-candidate pages.'
---

## Executive Summary

Design and operation of automated editorial ingestion and publishing pipelines for national election coverage at a major news portal. The architecture sustained simultaneous peaks of hundreds of thousands of pages with idempotent reconciliation of amended deliveries, peak concurrency containment, and aggressive analytical read optimization.

## Problem & Context

During national election nights, official tally updates arrive in continuous bursts with frequent amendments, requiring near-instant publishing of pages for every municipality, polling place, and legislative seat in the country. Any idempotency bug, race condition, or unpartitioned analytical query risks editorial inconsistency or bottlenecks under peak load.

## Architecture & Technical Decisions (End-to-End)

1. **Continuous ingestion & idempotent reconciliation**: processing official data feeds with deterministic keys and idempotent amendment reconciliation without duplicates or state regression.
2. **Peak concurrency containment**: concurrency controls and serverless orchestration protecting downstream publishing services during critical tally windows.
3. **Hyperlocal query optimization**: analytical query redesign in development (documented via ADR), drastically cutting bytes scanned per page before production rollout.
4. **APIs & operational interfaces**: Python/FastAPI backend services and web tracking interfaces supporting continuous newsroom publishing.

## Sanitized Results & Metrics

- **2024 cycle**: **`>100,000`** published articles and **`>5,000`** videos generated in **`~4 hours`** (`~20 videos/min`, `>1,200/h`), with **`~6–10 min`** p50 render time, **`~15–30 min`** end-to-end latency at peak, and high availability with zero total outage.
- **2026 cycle**: **`>110,000`** pages published — **`~95,000`** polling-place pages, **`>5,500`** municipalities, and **`>1,500`** legislative seats (federal, state, and district).
- **Hyperlocal read optimization (dev benchmark)**: substantial reduction in bytes scanned per query — **`~96%`** for local pages, **`>99%`** for the hub, and **`~74%`** for elected-candidate pages.
