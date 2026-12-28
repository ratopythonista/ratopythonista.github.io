---
caseSlug: public-data-intelligence-platform
locale: en
order: 1
title: High-Scale Analytical Intelligence Platform on Public Datasets
context: Major digital media group (Brazil)
summary: End-to-end design and operation of an analytical intelligence platform integrating
  massive, heterogeneous public datasets (arrest warrants, corporate registry records,
  candidacies, and campaign-finance filings) for a major digital media group in Brazil.
  The platform replaced roughly one-week manual investigations with instant dashboard
  queries, enabling high-precision national investigative reporting with rigorous
  data validation.
stack:
- Python
- BigQuery
- PySpark/Parquet
- serverless cloud functions/containers
- partitioned analytical SQL
- PDF extraction
- dimensional modeling
- analytical dashboards
highlights:
- '**`>500k`** public arrest warrants cross-referenced via continuous collection across
  **`27`** states with dozens of structured fields per PDF.'
- '**`~370 million`** corporate registry records processed periodically, achieving
  **`~50%`** compute cost savings on establishment loads via preemptible workers.'
- '**`>11 million`** rows consolidated in a partitioned electoral-graph analytical
  table.'
- '**`≥5`** investigative stories enabled with concrete public impact (including candidate
  withdrawals), cutting lookup time from **`~1 week`** manual to instant dashboard
  queries.'
---

## Executive Summary

End-to-end design and operation of an analytical intelligence platform integrating massive, heterogeneous public datasets (arrest warrants, corporate registry records, candidacies, and campaign-finance filings) for a major digital media group in Brazil. The platform replaced roughly one-week manual investigations with instant dashboard queries, enabling high-precision national investigative reporting with rigorous data validation.

## Problem & Context

Investigative newsrooms needed to cross-reference massive, disconnected public sources—including unstructured PDF court warrants across all 27 Brazilian states, corporate registries totaling hundreds of millions of rows, and electoral filings. Manual verification took days, was error-prone due to homonyms, and could not keep pace with continuous updates during election cycles.

## Architecture & Technical Decisions (End-to-End)

1. **Distributed collection & structured extraction**: serverless pipelines running continuous multi-daily collection across all `27` states, extracting dozens of structured fields per PDF document.
2. **Cost-optimized batch ingestion**: periodic ingestion of `~370 million` corporate registry records (`~50M` companies, `~200M` establishments, `~100M` partners, `~20M` Simples/MEI) using preemptible workers to cut compute costs.
3. **Reconciliation & anti-homonymy matching**: deterministic and entity-resolution pipelines linking warrants, corporate ties, campaign donations, expenses, and official candidacies into a partitioned analytical graph table.
4. **Analytical layer & FDE delivery**: direct collaboration with journalists (~10 newsroom requests fulfilled directly) to translate investigative questions into interactive discovery dashboards.

## Sanitized Results & Metrics

- **`>500k`** public arrest warrants cross-referenced via continuous collection across **`27`** states with dozens of structured fields per PDF.
- **`~370 million`** corporate registry records processed periodically, achieving **`~50%`** compute cost savings on establishment loads via preemptible workers.
- **`>11 million`** rows consolidated in a partitioned electoral-graph analytical table.
- **`≥5`** investigative stories enabled with concrete public impact (including candidate withdrawals), cutting lookup time from **`~1 week`** manual to instant dashboard queries.
