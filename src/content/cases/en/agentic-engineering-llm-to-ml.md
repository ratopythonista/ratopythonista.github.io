---
caseSlug: agentic-engineering-llm-to-ml
locale: en
order: 4
title: Agentic Engineering (SDD, RAG, MCP) & End-to-End LLM-to-LightGBM Predictive Pipeline
context: Major digital media group (Brazil)
summary: 'Two complementary Applied AI initiatives at a major digital media group: (1) adoption of **Spec-Driven Development (SDD)**, multi-agent harnesses under **Human-in-the-Loop (HITL)** governance, RAG, and MCP across engineering teams; and (2) an end-to-end predictive content-classification pipeline that validated the hypothesis with LLMs before migrating inference to CPU-served LightGBM, sharply cutting latency and cost.'
stack:
  - Python
  - LightGBM
  - XGBoost
  - scikit-learn
  - Embeddings
  - Vertex AI
  - Qdrant
  - LangGraph
  - LangChain
  - MCP
  - SDD
  - Multi-agent harnesses
highlights:
  - SDD and HITL-governed multi-agent harnesses adopted across multiple engineering teams, improving delivery speed and reducing review rework.
  - MCP integration into task-management workflows paired with direct mentoring of engineers on architecture, data, and applied AI.
  - Migration from LLM APIs to CPU-served LightGBM sharply reducing latency (seconds to milliseconds) and inference cost after temporal holdout validation.
---

## Executive Summary

Two complementary Applied AI initiatives at a major digital media group: (1) adoption of **Spec-Driven Development (SDD)**, multi-agent harnesses under **Human-in-the-Loop (HITL)** governance, RAG, and MCP across engineering teams; and (2) an end-to-end predictive content-classification pipeline that validated the hypothesis with LLMs before migrating inference to CPU-served LightGBM, sharply cutting latency and cost.

## Problem & Context

Engineering teams needed to accelerate complex deliveries without sacrificing architectural rigor when adopting AI coding agents. Meanwhile, a content-classification initiative needed to move from slow, costly LLM API calls to fast, calibrated, cost-effective supervised inference in production.

## Architecture & Technical Decisions (End-to-End)

1. **SDD, Multi-Agent Harnesses & Mentoring**: standardized specifications (`spec.md`), ADRs, domain glossaries, and mandatory HITL review, paired with an MCP integration for enterprise task management and direct engineer mentoring.
2. **RAG & Agentic Orchestration**: semantic retrieval and validation pipelines built with embeddings, Vertex AI, Qdrant, and LangGraph/LangChain.
3. **LLM-to-Supervised ML Strategy**: rapid hypothesis validation with LLMs followed by disciplined offline evaluation and a real temporal holdout comparing LightGBM, XGBoost, and Logistic Regression.

## Results & Scale (Sanitized)

- **SDD adoption & discipline**: standardized across **multiple engineering teams**, backed by an extensive library of ADRs, specs, domain glossaries, and standards guides — delivering **meaningfully faster lead times** and less code-review rework.
- **Mentoring & MCP**: direct engineering mentoring across architecture, data, and applied AI, alongside an **MCP integration** supporting task-management workflows.
- **Rigorous predictive evaluation**: comparative evaluation across **historical splits and a real temporal holdout**, where LightGBM outperformed competing baselines (XGBoost and Logistic Regression) with stable out-of-time behavior.
- **LLM → LightGBM (CPU) migration**: **dramatic latency reduction** (from seconds on LLM APIs to **milliseconds on CPU**) and **substantially lower inference cost**.
