---
caseSlug: agentic-engineering-llm-to-ml
locale: pt
order: 4
title: Engenharia Agêntica (SDD, RAG, MCP) e Pipeline Preditiva LLM → LightGBM
context: Grande grupo de mídia e jornalismo digital (Brasil)
summary: 'Combinação de duas frentes complementares em IA aplicada em um grande grupo
  de mídia: (1) adoção organizacional de **Spec-Driven Development (SDD)**, harnesses
  multiagentes com governança **Human-in-the-Loop (HITL)**, RAG e MCP em escala de
  múltiplos times; e (2) construção ponta a ponta de uma pipeline preditiva de classificação
  editorial que validou rapidamente a hipótese com LLMs e migrou a inferência em produção
  para LightGBM em CPU, cortando drasticamente latência e custo.'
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
- harnesses multiagentes
highlights:
- '**Adoção e velocidade com SDD**: adoção por **`~90` engenheiros em `6` times**,
  entregando mais de **`2×` de ganho no lead time** com menos retrabalho em revisão
  de código, sustentando pipelines de dados e entregas editoriais com **mais de uma
  centena de ADRs** e **dezenas de especificações**, glossários de domínio e guias
  de padrões.'
- '**Mentoria e MCP**: **`4`** engenheiros mentorados diretamente em 2026 e integração
  MCP configurada para gestão de fluxo de tarefas.'
- '**Avaliação da pipeline preditiva**: avaliada em **`~100 mil` registros** em cada
  split (validação e teste) e holdout temporal real de **`~16 mil` registros/mês**.
  LightGBM obteve **ROC AUC `~0,77–0,78`** (superando XGBoost e Regressão Logística
  em até **`~3 p.p.`** de AUC/F1) com desempenho estável no holdout temporal.'
- '**Ganho da migração LLM → LightGBM (CPU)**: redução de **`>95%` na latência** (`~1–5
  s` em API LLM → **`<50 ms`** em CPU) e **`>90%` no custo de inferência**.'
---

## Resumo Executivo

Combinação de duas frentes complementares em IA aplicada em um grande grupo de mídia: (1) adoção organizacional de **Spec-Driven Development (SDD)**, harnesses multiagentes com governança **Human-in-the-Loop (HITL)**, RAG e MCP em escala de múltiplos times; e (2) construção ponta a ponta de uma pipeline preditiva de classificação editorial que validou rapidamente a hipótese com LLMs e migrou a inferência em produção para LightGBM em CPU, cortando drasticamente latência e custo.

## Problema e Contexto

Equipes de engenharia precisavam acelerar entregas complexas sem perder qualidade nem controle arquitetural em projetos com múltiplos agentes de IA. Em paralelo, uma iniciativa preditiva de classificação de conteúdo precisava sair de protótipo lento e caro baseado em chamadas de LLM para inferência supervisionada rápida, calibrada e economicamente viável em produção.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **SDD, Harnesses Multiagentes e Mentoria**: padronização de especificações (`spec.md`), ADRs, glossários de domínio e revisão humana obrigatória (HITL), além de integração via MCP com ferramenta corporativa de gestão de tarefas e mentoria direta de engenheiros.
2. **RAG e Orquestração Agêntica**: pipelines com embeddings, Vertex AI, Qdrant e LangGraph/LangChain para recuperação semântica e validação automatizada com avaliação de qualidade.
3. **Estratégia LLM → ML Supervisionado**: uso inicial de LLMs para validar rapidamente o problema e gerar sinais/embeddings, seguido de treinamento e avaliação rigorosa em splits históricos e holdout temporal real comparando LightGBM, XGBoost e Regressão Logística.

## Resultados e Métricas Sanitizadas

- **Adoção e velocidade com SDD**: adoção por **`~90` engenheiros em `6` times**, entregando mais de **`2×` de ganho no lead time** com menos retrabalho em revisão de código, sustentando pipelines de dados e entregas editoriais com **mais de uma centena de ADRs** e **dezenas de especificações**, glossários de domínio e guias de padrões.
- **Mentoria e MCP**: **`4`** engenheiros mentorados diretamente em 2026 e integração MCP configurada para gestão de fluxo de tarefas.
- **Avaliação da pipeline preditiva**: avaliada em **`~100 mil` registros** em cada split (validação e teste) e holdout temporal real de **`~16 mil` registros/mês**. LightGBM obteve **ROC AUC `~0,77–0,78`** (superando XGBoost e Regressão Logística em até **`~3 p.p.`** de AUC/F1) com desempenho estável no holdout temporal.
- **Ganho da migração LLM → LightGBM (CPU)**: redução de **`>95%` na latência** (`~1–5 s` em API LLM → **`<50 ms`** em CPU) e **`>90%` no custo de inferência**.
