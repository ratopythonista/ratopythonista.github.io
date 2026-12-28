---
caseSlug: agentic-engineering-llm-to-ml
locale: pt
order: 4
title: Engenharia Agêntica (SDD, RAG, MCP) e Pipeline Preditiva LLM → LightGBM
context: Grande grupo de mídia e jornalismo digital (Brasil)
summary: 'Combinação de duas frentes complementares em IA aplicada em um grande grupo de mídia: (1) adoção de **Spec-Driven Development (SDD)**, harnesses multiagentes com governança **Human-in-the-Loop (HITL)**, RAG e MCP em múltiplos times; e (2) construção ponta a ponta de uma pipeline preditiva de classificação editorial que validou rapidamente a hipótese com LLMs e migrou a inferência para LightGBM em CPU, reduzindo drasticamente latência e custo.'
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
  - Harnesses multiagentes
highlights:
  - Adoção de SDD e harnesses multiagentes sob HITL em múltiplos times, com ganho expressivo de velocidade de entrega e menos retrabalho em revisão.
  - Integração MCP em fluxos de engenharia e mentoria direta de engenheiros em arquitetura, dados e IA aplicada.
  - Migração de APIs de LLM para LightGBM em CPU reduzindo drasticamente latência (segundos para milissegundos) e custo de inferência após validação em holdout temporal.
---

## Resumo Executivo

Combinação de duas frentes complementares em IA aplicada em um grande grupo de mídia: (1) adoção de **Spec-Driven Development (SDD)**, harnesses multiagentes com governança **Human-in-the-Loop (HITL)**, RAG e MCP em múltiplos times; e (2) construção ponta a ponta de uma pipeline preditiva de classificação editorial que validou rapidamente a hipótese com LLMs e migrou a inferência para LightGBM em CPU, reduzindo drasticamente latência e custo.

## Problema e Contexto

Equipes de engenharia precisavam acelerar entregas complexas sem perder qualidade nem controle arquitetural em projetos com múltiplos agentes de IA. Em paralelo, uma iniciativa preditiva de classificação de conteúdo precisava sair de protótipo lento e caro baseado em chamadas de LLM para inferência supervisionada rápida, calibrada e economicamente viável em produção.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **SDD, Harnesses Multiagentes e Mentoria**: padronização de especificações (`spec.md`), ADRs, glossários de domínio e revisão humana obrigatória (HITL), além de integração via MCP com ferramenta corporativa de gestão de tarefas e mentoria direta de engenheiros.
2. **RAG e Orquestração Agêntica**: pipelines com embeddings, Vertex AI, Qdrant e LangGraph/LangChain para recuperação semântica e validação automatizada com avaliação de qualidade.
3. **Estratégia LLM → ML Supervisionado**: uso inicial de LLMs para validar rapidamente o problema e gerar sinais/embeddings, seguido de treinamento e avaliação rigorosa em splits históricos e holdout temporal real comparando LightGBM, XGBoost e Regressão Logística.

## Resultados e Escala (Blindados)

- **Adoção e disciplina com SDD**: prática padronizada em **múltiplos times de engenharia**, com biblioteca ampla de ADRs, especificações, glossários de domínio e guias de padrões — gerando **ganho expressivo no tempo de entrega** e menos retrabalho em revisão de código.
- **Mentoria e MCP**: mentoria direta de engenheiros em arquitetura, dados e IA aplicada, além de **integração MCP** configurada para fluxos de gestão de tarefas.
- **Validação preditiva rigorosa**: avaliação comparativa em **splits históricos e holdout temporal real**, onde LightGBM superou os baselines comparados (XGBoost e Regressão Logística) com comportamento estável ao longo do tempo.
- **Migração LLM → LightGBM (CPU)**: **redução drástica de latência** (de segundos em chamadas de LLM para **milissegundos em CPU**) e **queda substancial de custo de inferência**.
