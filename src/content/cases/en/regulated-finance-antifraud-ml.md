---
caseSlug: regulated-finance-antifraud-ml
locale: en
order: 5
title: ML, Computer Vision & MLOps in Regulated Financial and Anti-Fraud Environments
context: Anti-fraud tech company & major financial institution (Brazil)
summary: 'Design and production operation of Machine Learning, Computer Vision, NLP,
  and MLOps systems across two high-stakes regulated environments: a national-scale
  biometric anti-fraud platform and the AI division of a major financial institution.
  Deliveries combined sub-5-second online inference, auditable transactional reconciliation,
  enterprise MLOps governance, and direct financial impact.'
stack:
- Python
- PyTorch
- TensorFlow
- OpenCV
- scikit-learn
- FastAPI
- Django
- Flask
- GraphQL
- PostgreSQL
- MongoDB
- Redis
- Elasticsearch
- Azure (AKS
- ACR
- Blob
- Functions)
- AWS (Boto3)
- Prometheus
- Grafana
- Datadog
- Kibana
highlights:
- '**National biometric scale**: processed **`2%` of total national** biometric validation
  volume in production within an online **`1 to 5 second`** SLA.'
- '**Manual effort reduction**: **`~90%`** reduction in manual workload (from **`~40`
  operators to `4–5` specialists** focused on Human-in-the-Loop review) by combining
  facial anti-fraud comparison and automated email triage.'
- '**Direct financial savings**: **`>BRL 1 million`** in direct savings within a **3-month**
  delivery cycle via legal-financial document prioritization.'
- '**Production NLP & peer-reviewed publication**: **`>200%`** improvement in intent-classification
  accuracy on the corporate WhatsApp assistant and co-authored peer-reviewed paper
  published in *Lecture Notes in Computer Science* (Springer, PROPOR 2020, F1 `~0.90`).'
---

## Executive Summary

Design and production operation of Machine Learning, Computer Vision, NLP, and MLOps systems across two high-stakes regulated environments: a national-scale biometric anti-fraud platform and the AI division of a major financial institution. Deliveries combined sub-5-second online inference, auditable transactional reconciliation, enterprise MLOps governance, and direct financial impact.

## Problem & Context

Regulated financial and anti-fraud operations require balancing strict online latency SLAs, audit traceability, real-time detection of coordinated spoofing attacks, and automation of manual document and customer-service workflows.

## Architecture & Technical Decisions (End-to-End)

1. **Cloud biometric anti-fraud inference (Azure)**: decoupled synchronous FastAPI/Redis inference on AKS from asynchronous and backoffice services (Django/Flask/GraphQL, PostgreSQL, MongoDB), backed by real-time telemetry (Datadog, Prometheus, Grafana, Kibana) and auditable reconciliation linking online APIs to delayed fraud/chargeback labels.
2. **Enterprise MLOps framework (AWS)**: standardized model lifecycle governance, reproducibility, promotion, and post-deploy monitoring in Python/Boto3 across multiple ML teams.
3. **NLP & Computer Vision with Human-in-the-Loop**: automated email routing, facial anti-fraud comparison escalating only ambiguous cases to human reviewers, legal-financial document prioritization (Elasticsearch + scikit-learn), and NLP corpus telemetry for an enterprise chatbot.

## Sanitized Results & Metrics

- **National biometric scale**: processed **`2%` of total national** biometric validation volume in production within an online **`1 to 5 second`** SLA.
- **Manual effort reduction**: **`~90%`** reduction in manual workload (from **`~40` operators to `4–5` specialists** focused on Human-in-the-Loop review) by combining facial anti-fraud comparison and automated email triage.
- **Direct financial savings**: **`>BRL 1 million`** in direct savings within a **3-month** delivery cycle via legal-financial document prioritization.
- **Production NLP & peer-reviewed publication**: **`>200%`** improvement in intent-classification accuracy on the corporate WhatsApp assistant and co-authored peer-reviewed paper published in *Lecture Notes in Computer Science* (Springer, PROPOR 2020, F1 `~0.90`).
