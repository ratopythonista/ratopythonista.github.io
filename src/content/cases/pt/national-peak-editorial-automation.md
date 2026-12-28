---
caseSlug: national-peak-editorial-automation
locale: pt
order: 2
title: Automação Editorial de Páginas em Escala de Pico Nacional
context: Portal nacional de notícias (Brasil)
summary: Concepção e operação de pipelines de ingestão e publicação editorial automatizada
  para coberturas eleitorais nacionais de um grande portal de notícias. A arquitetura
  sustentou picos simultâneos de centenas de milhares de páginas com reconciliação
  idempotente de remessas retificadas, contenção de concorrência e otimização agressiva
  de leitura em banco analítico.
stack:
- Python
- FastAPI
- Docker
- BigQuery
- Pub/Sub
- Cloud Storage
- PostgreSQL/Firestore
- HTML/JavaScript
- automação serverless
highlights:
- '**Ciclo 2024**: **`>100.000`** reportagens publicadas e **`>5.000`** vídeos gerados
  em **`~4 horas`** (`~20 vídeos/min`, `>1.200/h`), com render p50 de **`~6–10 min`**,
  ponta a ponta de **`~15–30 min`** no pico e alta disponibilidade sem queda total.'
- '**Ciclo 2026**: **`>110 mil`** páginas publicadas — **`~95 mil`** páginas de local
  de votação, **`>5.500`** municípios e **`>1.500`** vagas legislativas (federais,
  estaduais e distritais).'
- '**Otimização hiperlocal de leitura (benchmark em dev)**: redução expressiva de
  bytes lidos por consulta — **`~96%`** em páginas locais, **`>99%`** no hub e **`~74%`**
  em páginas de eleitos.'
---

## Resumo Executivo

Concepção e operação de pipelines de ingestão e publicação editorial automatizada para coberturas eleitorais nacionais de um grande portal de notícias. A arquitetura sustentou picos simultâneos de centenas de milhares de páginas com reconciliação idempotente de remessas retificadas, contenção de concorrência e otimização agressiva de leitura em banco analítico.

## Problema e Contexto

Durante noites de apuração nacional, dados oficiais chegam em rajadas contínuas com retificações frequentes, exigindo publicação quase imediata de páginas para todos os municípios, locais de votação e cargos legislativos do país. Qualquer falha de idempotência, corrida de concorrência ou consulta mal particionada gera inconsistência editorial ou gargalo sob carga extrema.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **Ingestão contínua e reconciliação idempotente**: processamento de remessas oficiais com chaves determinísticas e reconciliação de retificações sem duplicidade ou regressão de estado.
2. **Contenção de concorrência sob pico**: controle de concorrência e orquestração serverless para evitar sobrecarga nos serviços de publicação durante janelas críticas de apuração.
3. **Otimização hiperlocal de consultas**: redesenho das consultas analíticas em desenvolvimento (documentado em ADR), reduzindo drasticamente o volume de bytes lidos por página antes de ir a produção.
4. **Interfaces e acompanhamento**: desenvolvimento de APIs em Python/FastAPI e páginas web de acompanhamento eleitoral para operação e publicação contínua.

## Resultados e Métricas Sanitizadas

- **Ciclo 2024**: **`>100.000`** reportagens publicadas e **`>5.000`** vídeos gerados em **`~4 horas`** (`~20 vídeos/min`, `>1.200/h`), com render p50 de **`~6–10 min`**, ponta a ponta de **`~15–30 min`** no pico e alta disponibilidade sem queda total.
- **Ciclo 2026**: **`>110 mil`** páginas publicadas — **`~95 mil`** páginas de local de votação, **`>5.500`** municípios e **`>1.500`** vagas legislativas (federais, estaduais e distritais).
- **Otimização hiperlocal de leitura (benchmark em dev)**: redução expressiva de bytes lidos por consulta — **`~96%`** em páginas locais, **`>99%`** no hub e **`~74%`** em páginas de eleitos.
