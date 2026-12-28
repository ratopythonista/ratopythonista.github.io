---
caseSlug: public-data-intelligence-platform
locale: en
order: 1
title: High-Scale Analytical Intelligence Platform on Public Datasets
context: Major digital media group (Brazil)
summary: End-to-end design and operation of an analytical intelligence platform integrating massive, heterogeneous public datasets (arrest warrants, corporate registry records, candidacies, and campaign-finance filings) for a major digital media group in Brazil. The platform replaced roughly one-week manual investigations with instant dashboard queries, supporting national investigative reporting with rigorous data validation.
stack:
  - Python
  - BigQuery
  - PySpark/Parquet
  - Cloud Functions
  - Cloud Run
  - Partitioned SQL
  - PDF extraction
  - Dimensional modeling
  - Analytical dashboards
highlights:
  - Hundreds of thousands of public arrest warrants cross-referenced continuously across all 27 Brazilian states with structured PDF extraction.
  - Periodic processing of ~370 million public corporate registry records with meaningful compute cost reduction via preemptible workers.
  - Partitioned analytical relationship graph cutting investigative lookup times from roughly one week manual to instant dashboard queries.
---

## Executive Summary

End-to-end design and operation of an analytical intelligence platform integrating massive, heterogeneous public datasets (arrest warrants, corporate registry records, candidacies, and campaign-finance filings) for a major digital media group in Brazil. The platform replaced roughly one-week manual investigations with instant dashboard queries, supporting national investigative reporting with rigorous data validation.

## Problem & Context

Investigative newsrooms needed to cross-reference massive, disconnected public sources—including unstructured PDF court warrants across all 27 Brazilian states, corporate registries totaling hundreds of millions of rows, and electoral filings. Manual verification took days, was error-prone due to homonyms, and could not keep pace with continuous updates during election cycles.

## Architecture & Technical Decisions (End-to-End)

1. **Distributed collection & structured extraction**: serverless pipelines running continuous collection across all `27` states, extracting dozens of structured fields per PDF document.
2. **Cost-optimized batch ingestion**: periodic ingestion of `~370 million` public corporate registry records using preemptible workers to significantly reduce compute costs.
3. **Reconciliation & anti-homonymy matching**: deterministic and entity-resolution pipelines linking warrants, corporate ties, campaign donations, expenses, and official candidacies into a partitioned analytical graph table.
4. **Analytical layer & FDE delivery**: direct collaboration with newsrooms to translate investigative questions into interactive discovery dashboards.

## Results & Scale (Sanitized)

- **Hundreds of thousands** of public arrest warrants cross-referenced continuously across all **`27`** states with structured PDF extraction.
- **`~370 million`** public corporate registry records processed periodically, achieving **meaningful compute cost reduction** via preemptible workers.
- **Partitioned analytical graph** consolidating millions of public relationships across companies, campaign donations, expenses, and candidacies.
- **Multiple national investigative stories** supported, cutting lookup time from **roughly 1 week manual** to instant dashboard queries.
