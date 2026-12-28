---
caseSlug: public-data-intelligence-platform
locale: pt
order: 1
title: Plataforma de Inteligência Analítica em Dados Públicos de Alta Escala
context: Grande grupo de mídia e jornalismo digital (Brasil)
summary: Desenho e operação de uma plataforma de inteligência analítica ponta a ponta
  sobre bases públicas oficiais heterogêneas (mandados de prisão, registros societários/CNPJ,
  candidaturas e prestação de contas eleitorais) para um grande grupo de mídia e jornalismo
  digital. A solução substituiu apurações manuais de cerca de 1 semana por consultas
  diretas em painel analítico, viabilizando reportagens investigativas de alcance
  nacional com rigor na validação dos dados.
stack:
- Python
- BigQuery
- PySpark/Parquet
- Cloud Functions / Cloud Run
- SQL analítico particionado
- extração de PDFs
- modelagem relacional/dimensional
- painéis analíticos
highlights:
- '**`>500 mil`** mandados públicos cruzados com coleta contínua nas **`27` UFs**
  e dezenas de campos estruturados por PDF.'
- '**`~370 milhões`** de registros societários processados periodicamente, com **`~50%`**
  de economia computacional na carga de estabelecimentos via workers preemptivos.'
- '**`>11 milhões`** de linhas consolidadas em tabela analítica particionada do grafo
  eleitoral.'
- '**`≥5`** reportagens investigativas apoiadas com impacto público concreto (incluindo
  desistências de candidaturas), reduzindo o tempo de apuração de **`~1 semana`**
  manual para consulta direta em painel.'
---

## Resumo Executivo

Desenho e operação de uma plataforma de inteligência analítica ponta a ponta sobre bases públicas oficiais heterogêneas (mandados de prisão, registros societários/CNPJ, candidaturas e prestação de contas eleitorais) para um grande grupo de mídia e jornalismo digital. A solução substituiu apurações manuais de cerca de 1 semana por consultas diretas em painel analítico, viabilizando reportagens investigativas de alcance nacional com rigor na validação dos dados.

## Problema e Contexto

Equipes de jornalismo investigativo precisavam cruzar periodicamente bases públicas massivas e desconexas — incluindo documentos PDF não estruturados de mandados judiciais em todas as 27 unidades federativas, cadastros empresariais com centenas de milhões de registros e declarações eleitorais. A checagem manual levava dias, sofria com homonímia e não acompanhava atualizações contínuas durante ciclos eleitorais críticos.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **Coleta distribuída e extração estruturada**: pipelines serverless e orquestrados com coleta contínua ao longo do dia nas `27` UFs, extraindo dezenas de campos estruturados por peça PDF.
2. **Processamento massivo com otimização de custo**: carga periódica de `~370 milhões` de registros societários (`~50M` empresas, `~200M` estabelecimentos, `~100M` sócios, `~20M` Simples/MEI) utilizando workers preemptivos para reduzir custo computacional.
3. **Reconciliação e lógica anti-homonímia**: cruzamento determinístico e probabilístico entre mandados, vínculos societários, doações, despesas e candidaturas oficiais, consolidado em grafo eleitoral particionado.
4. **Camada analítica e entrega FDE**: trabalho direto junto a redações (~10 demandas específicas atendidas diretamente) para transformar requisitos investigativos em painéis e ferramentas de exploração interativa.

## Resultados e Métricas Sanitizadas

- **`>500 mil`** mandados públicos cruzados com coleta contínua nas **`27` UFs** e dezenas de campos estruturados por PDF.
- **`~370 milhões`** de registros societários processados periodicamente, com **`~50%`** de economia computacional na carga de estabelecimentos via workers preemptivos.
- **`>11 milhões`** de linhas consolidadas em tabela analítica particionada do grafo eleitoral.
- **`≥5`** reportagens investigativas apoiadas com impacto público concreto (incluindo desistências de candidaturas), reduzindo o tempo de apuração de **`~1 semana`** manual para consulta direta em painel.
