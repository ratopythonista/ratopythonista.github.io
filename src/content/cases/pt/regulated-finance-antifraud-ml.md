---
caseSlug: regulated-finance-antifraud-ml
locale: pt
order: 5
title: ML, Visão Computacional e MLOps em Ambiente Financeiro e Antifraude Regulado
context: Empresa de tecnologia antifraude e grande instituição financeira (Brasil)
summary: 'Construção e operação de sistemas de Machine Learning, Visão Computacional,
  NLP e MLOps em dois ambientes regulados de alta criticidade: uma plataforma antifraude
  biométrica de escala nacional e uma divisão de IA de grande instituição financeira.
  As entregas combinaram inferência online em janela de segundos, reconciliação transacional
  auditável, governança de MLOps em nuvem e automação com impacto financeiro direto.'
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
- '**Escala biométrica antifraude**: processamento em produção de **`2%` de todo o
  volume nacional** de validações biométricas dentro de janela online de **`1 a 5
  segundos`**.'
- '**Redução de esforço manual em operação bancária**: redução de **`~90%`** no esforço
  manual (célula de **`~40` operadores para `4 a 5` especialistas** em revisão Human-in-the-Loop)
  combinando comparação facial antifraude e triagem de e-mails.'
- '**Economia financeira direta**: **`>R$ 1 milhão`** em economia direta em ciclo
  de projeto de **3 meses** com classificação e priorização de documentos jurídico-financeiros.'
- '**NLP em produção e publicação científica**: ganho superior a **`200%`** em acurácia
  e acerto de intenções no chatbot corporativo de WhatsApp e coautoria de artigo revisado
  por pares publicado na série *Lecture Notes in Computer Science* (Springer, PROPOR
  2020, F1 `~0,90`).'
---

## Resumo Executivo

Construção e operação de sistemas de Machine Learning, Visão Computacional, NLP e MLOps em dois ambientes regulados de alta criticidade: uma plataforma antifraude biométrica de escala nacional e uma divisão de IA de grande instituição financeira. As entregas combinaram inferência online em janela de segundos, reconciliação transacional auditável, governança de MLOps em nuvem e automação com impacto financeiro direto.

## Problema e Contexto

Operações financeiras e antifraude exigem equilíbrio rigoroso entre baixa latência, rastreabilidade regulatória para auditoria, prevenção a ataques coordenados de fraude/spoofing e redução de esforço manual em fluxos documentais e de atendimento.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **Inferência biométrica antifraude em nuvem (Azure)**: separação entre caminho crítico síncrono em FastAPI/Redis sobre AKS e fluxos assíncronos/satélites (Django/Flask/GraphQL, PostgreSQL e MongoDB), com observabilidade em tempo real (Datadog, Prometheus, Grafana, Kibana) e reconciliação transacional ligando transações online a rótulos tardios de fraude/chargeback.
2. **Framework corporativo de MLOps (AWS)**: padronização do ciclo de vida de modelos (versionamento, reprodutibilidade, promoção e monitoramento pós-deploy) com Python/Boto3 para atender múltiplos times sob exigência regulatória.
3. **NLP e Visão Computacional com Human-in-the-Loop**: combinação de triagem automática de e-mails, comparação facial antifraude direcionando apenas casos ambíguos para revisão humana, priorização de documentos jurídico-financeiros (Elasticsearch + scikit-learn) e motor de diagnóstico de corpus NLP para chatbot corporativo.

## Resultados e Métricas Sanitizadas

- **Escala biométrica antifraude**: processamento em produção de **`2%` de todo o volume nacional** de validações biométricas dentro de janela online de **`1 a 5 segundos`**.
- **Redução de esforço manual em operação bancária**: redução de **`~90%`** no esforço manual (célula de **`~40` operadores para `4 a 5` especialistas** em revisão Human-in-the-Loop) combinando comparação facial antifraude e triagem de e-mails.
- **Economia financeira direta**: **`>R$ 1 milhão`** em economia direta em ciclo de projeto de **3 meses** com classificação e priorização de documentos jurídico-financeiros.
- **NLP em produção e publicação científica**: ganho superior a **`200%`** em acurácia e acerto de intenções no chatbot corporativo de WhatsApp e coautoria de artigo revisado por pares publicado na série *Lecture Notes in Computer Science* (Springer, PROPOR 2020, F1 `~0,90`).
