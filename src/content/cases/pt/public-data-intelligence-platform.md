---
caseSlug: public-data-intelligence-platform
locale: pt
order: 1
title: Plataforma de Inteligência Analítica em Dados Públicos de Alta Escala
context: Grande grupo de mídia e jornalismo digital (Brasil)
summary: Desenho e operação de uma plataforma de inteligência analítica ponta a ponta sobre bases públicas oficiais heterogêneas (mandados de prisão, registros societários/CNPJ, candidaturas e prestação de contas eleitorais) para um grande grupo de mídia e jornalismo digital. A solução substituiu apurações manuais de cerca de uma semana por consultas diretas em painel analítico, apoiando reportagens investigativas de alcance nacional com rigor na validação dos dados.
stack:
  - Python
  - BigQuery
  - PySpark/Parquet
  - Cloud Functions
  - Cloud Run
  - SQL particionado
  - Extração de PDFs
  - Modelagem dimensional
  - Painéis analíticos
highlights:
  - Centenas de milhares de mandados públicos cruzados com coleta contínua em todas as 27 UFs e extração estruturada de PDFs.
  - Processamento periódico de ~370 milhões de registros societários públicos com redução expressiva de custo computacional via workers preemptivos.
  - Consolidação de grafo de relacionamentos em tabela analítica particionada e redução de apurações manuais de ~1 semana para consulta direta em painel.
---

## Resumo Executivo

Desenho e operação de uma plataforma de inteligência analítica ponta a ponta sobre bases públicas oficiais heterogêneas (mandados de prisão, registros societários/CNPJ, candidaturas e prestação de contas eleitorais) para um grande grupo de mídia e jornalismo digital. A solução substituiu apurações manuais de cerca de uma semana por consultas diretas em painel analítico, apoiando reportagens investigativas de alcance nacional com rigor na validação dos dados.

## Problema e Contexto

Equipes de jornalismo investigativo precisavam cruzar periodicamente bases públicas massivas e desconexas — incluindo documentos PDF não estruturados de mandados judiciais em todas as 27 unidades federativas, cadastros empresariais com centenas de milhões de registros e declarações eleitorais. A checagem manual levava dias, sofria com homonímia e não acompanhava atualizações contínuas durante ciclos eleitorais críticos.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **Coleta distribuída e extração estruturada**: pipelines serverless e orquestrados com coleta contínua ao longo do dia nas `27` UFs, extraindo dezenas de campos estruturados por peça PDF.
2. **Processamento massivo com otimização de custo**: carga periódica de `~370 milhões` de registros societários públicos utilizando workers preemptivos para reduzir significativamente o custo computacional.
3. **Reconciliação e lógica anti-homonímia**: cruzamento determinístico e probabilístico entre mandados, vínculos societários, doações, despesas e candidaturas oficiais, consolidado em grafo analítico particionado.
4. **Camada analítica e entrega FDE**: colaboração direta junto a redações para transformar requisitos investigativos em painéis e ferramentas de exploração interativa.

## Resultados e Escala (Blindados)

- **Centenas de milhares** de mandados públicos cruzados com coleta contínua nas **`27` UFs** e extração estruturada por PDF.
- **`~370 milhões`** de registros societários públicos processados periodicamente, com **redução expressiva de custo computacional** via workers preemptivos.
- **Grafo analítico particionado** consolidando milhões de relações públicas entre empresas, doações, despesas e candidaturas.
- **Múltiplas reportagens investigativas** de alcance nacional apoiadas, reduzindo o tempo de apuração de **cerca de 1 semana manual** para consulta direta em painel.
