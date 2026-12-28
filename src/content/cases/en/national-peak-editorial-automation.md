---
caseSlug: national-peak-editorial-automation
locale: en
order: 2
title: National Peak-Scale Editorial Page Automation
context: National news portal (Brazil)
summary: Design and operation of automated editorial ingestion and publishing pipelines for national election coverage at a major news portal. The architecture sustained simultaneous peaks of hundreds of thousands of pages with idempotent reconciliation of amended deliveries, peak concurrency containment, and aggressive analytical read optimization.
stack:
  - Python
  - FastAPI
  - Docker
  - BigQuery
  - Pub/Sub
  - Cloud Storage
  - PostgreSQL
  - Firestore
  - Serverless
highlights:
  - Over 100k pages/articles published and thousands of videos generated within hours across national election cycles.
  - Full national footprint (~95k polling places, >5,500 municipalities, and >1,500 legislative seats) with high availability.
  - Orders-of-magnitude reduction in analytical bytes scanned per query in pre-production benchmarks.
---

## Executive Summary

Design and operation of automated editorial ingestion and publishing pipelines for national election coverage at a major news portal. The architecture sustained simultaneous peaks of hundreds of thousands of pages with idempotent reconciliation of amended deliveries, peak concurrency containment, and aggressive analytical read optimization.

## Problem & Context

During national election nights, official tally updates arrive in continuous bursts with frequent amendments, requiring near-instant publishing of pages for every municipality, polling place, and legislative seat in the country. Any idempotency bug, race condition, or unpartitioned analytical query risks editorial inconsistency or bottlenecks under peak load.

## Architecture & Technical Decisions (End-to-End)

1. **Continuous ingestion & idempotent reconciliation**: processing official data feeds with deterministic keys and idempotent amendment reconciliation without duplicates or state regression.
2. **Peak concurrency containment**: concurrency controls and serverless orchestration protecting downstream publishing services during critical tally windows.
3. **Hyperlocal query optimization**: analytical query redesign (documented via ADR) to drastically reduce bytes scanned per page before production rollout.
4. **APIs & operational interfaces**: Python/FastAPI backend services and web tracking interfaces supporting continuous newsroom publishing.

## Results & Scale (Sanitized)

- **Municipal & general election cycles**: **`>100,000`** published pages and articles plus **thousands of videos** generated within critical multi-hour windows, maintaining high availability with zero total outage.
- **Full national coverage**: automated publishing across **`~95,000`** polling places, **`>5,500`** municipalities, and **`>1,500`** legislative seats (federal, state, and district).
- **Analytical read efficiency**: **orders-of-magnitude reduction** in bytes scanned per query in test benchmarks through partitioning and hyperlocal query design.
