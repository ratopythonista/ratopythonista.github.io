---
caseSlug: agentic-engineering-llm-to-ml
locale: en
order: 4
title: Agentic Engineering (SDD, RAG, MCP) & End-to-End LLM-to-LightGBM Predictive
  Pipeline
context: Major digital media group (Brazil)
summary: 'Two complementary Applied AI initiatives at a major digital media group:
  (1) organization-wide adoption of **Spec-Driven Development (SDD)**, multi-agent
  harnesses under **Human-in-the-Loop (HITL)** governance, RAG, and MCP across engineering
  teams; and (2) an end-to-end predictive content-classification pipeline that validated
  the hypothesis with LLMs before migrating production inference to CPU-served LightGBM,
  slashing latency and cost.'
stack:
- Python
- LightGBM
- XGBoost
- scikit-learn
- embeddings
- Vertex AI
- Qdrant
- LangGraph
- LangChain
- MCP
- SDD
- multi-agent harnesses
highlights:
- '**SDD adoption & velocity**: adopted by **`~90` engineers across `6` teams**, achieving
  **`>2×` lead-time improvement** with reduced code-review rework across data pipelines
  and editorial deliveries, backed by **over one hundred ADRs** and **dozens of specs**,
  domain glossaries, and standards guides.'
- '**Mentoring & MCP**: **`4`** engineers directly mentored in 2026 and an MCP integration
  configured for task-management workflows.'
- '**Predictive pipeline evaluation**: evaluated on **`~100k` records** per split
  (validation and test) and a **`~16k/month`** real temporal holdout. LightGBM achieved
  **ROC AUC `~0.77–0.78`** (outperforming XGBoost and Logistic Regression by up to
  **`~3 percentage points`** in AUC/F1) with stable temporal-holdout performance.'
- '**LLM → LightGBM (CPU) migration gains**: **`>95%` latency reduction** (`~1–5 s`
  LLM API → **`<50 ms`** CPU) and **`>90%` inference cost reduction**.'
---

## Executive Summary

Two complementary Applied AI initiatives at a major digital media group: (1) organization-wide adoption of **Spec-Driven Development (SDD)**, multi-agent harnesses under **Human-in-the-Loop (HITL)** governance, RAG, and MCP across engineering teams; and (2) an end-to-end predictive content-classification pipeline that validated the hypothesis with LLMs before migrating production inference to CPU-served LightGBM, slashing latency and cost.

## Problem & Context

Engineering teams needed to accelerate complex deliveries without sacrificing architectural rigor when adopting AI coding agents. Meanwhile, a content-classification initiative needed to move from slow, costly LLM API calls to fast, calibrated, cost-effective supervised inference in production.

## Architecture & Technical Decisions (End-to-End)

1. **SDD, Multi-Agent Harnesses & Mentoring**: standardized specifications (`spec.md`), ADRs, domain glossaries, and mandatory HITL review, paired with an MCP integration for enterprise task management and direct engineer mentoring.
2. **RAG & Agentic Orchestration**: semantic retrieval and validation pipelines built with embeddings, Vertex AI, Qdrant, and LangGraph/LangChain.
3. **LLM-to-Supervised ML Strategy**: rapid hypothesis validation with LLMs followed by disciplined offline evaluation and a real temporal holdout comparing LightGBM, XGBoost, and Logistic Regression.

## Sanitized Results & Metrics

- **SDD adoption & velocity**: adopted by **`~90` engineers across `6` teams**, achieving **`>2×` lead-time improvement** with reduced code-review rework across data pipelines and editorial deliveries, backed by **over one hundred ADRs** and **dozens of specs**, domain glossaries, and standards guides.
- **Mentoring & MCP**: **`4`** engineers directly mentored in 2026 and an MCP integration configured for task-management workflows.
- **Predictive pipeline evaluation**: evaluated on **`~100k` records** per split (validation and test) and a **`~16k/month`** real temporal holdout. LightGBM achieved **ROC AUC `~0.77–0.78`** (outperforming XGBoost and Logistic Regression by up to **`~3 percentage points`** in AUC/F1) with stable temporal-holdout performance.
- **LLM → LightGBM (CPU) migration gains**: **`>95%` latency reduction** (`~1–5 s` LLM API → **`<50 ms`** CPU) and **`>90%` inference cost reduction**.
