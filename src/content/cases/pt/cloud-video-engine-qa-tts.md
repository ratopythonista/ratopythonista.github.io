---
caseSlug: cloud-video-engine-qa-tts
locale: pt
order: 3
title: Motor de Renderização de Vídeo em Nuvem, Loterias/TTS e QA com ML
context: Grande grupo de mídia e jornalismo digital (Brasil)
summary: 'Evolução completa de um motor de renderização de vídeo em nuvem e de esteiras
  contínuas com síntese de voz (TTS) para um grande grupo de mídia. A arquitetura
  cobre todo o ciclo ponta a ponta: gatilho por dados oficiais, renderização paralela
  em nuvem, recuperação automática de falhas via watchdog, controle de qualidade (QA)
  inline em CPU e publicação automatizada em escala nacional.'
stack:
- Python
- GCP (Compute Engine
- Cloud Storage
- Pub/Sub)
- automação de renderização gráfica
- Visão Computacional
- OCR em CPU
- APIs REST assíncronas
- TTS
highlights:
- '**Conclusão no 2º turno (2026)**: **`100%`** das páginas municipais finais (`>5.500`
  municípios) com vídeo pronto e publicado.'
- '**Vazão e recuperação**: pico de **`~30 renders/min`** (1º turno) e **`>100 prontos/min`**
  (`~480/h` em regime sustentado no 2º turno), com **`~98%`** de recuperação automática
  pelo watchdog.'
- '**QA inline em CPU**: **`~1 s/frame`** em pacote leve de **`~100 MB`**, eliminando
  infraestrutura dedicada de fila/scheduler e reduzindo substancialmente a revisão
  manual.'
- '**Automação contínua (loterias)**: **`>2 anos`** em produção (`~140–150` matérias/mês;
  **`>3.000`** acumuladas), **`~10`** modalidades automatizadas, **`100%`** das matérias
  elegíveis publicadas em auditoria operacional amostral e **`0`** divergências frente
  à API oficial.'
- '**Plataforma TTS**: ordem de grandeza de **centenas de áudios/dia** (`~10–20 mil/mês`)
  cobrindo loterias, eleições e matérias do portal.'
---

## Resumo Executivo

Evolução completa de um motor de renderização de vídeo em nuvem e de esteiras contínuas com síntese de voz (TTS) para um grande grupo de mídia. A arquitetura cobre todo o ciclo ponta a ponta: gatilho por dados oficiais, renderização paralela em nuvem, recuperação automática de falhas via watchdog, controle de qualidade (QA) inline em CPU e publicação automatizada em escala nacional.

## Problema e Contexto

Gerar milhares de vídeos jornalísticos em janelas curtas (como apuração eleitoral) ou logo após resultados recorrentes (como loterias) exigia orquestração elástica de renderizadores gráficos, alta tolerância a falhas transientes de infraestrutura e validação visual/auditiva automática para evitar que vídeos com defeitos chegassem ao ar sem depender de revisão humana em massa.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **Orquestração e renderização em nuvem**: automação de renderização gráfica em workers elásticos na GCP com pipeline idempotente e controle de concorrência em pico.
2. **Resiliência com watchdog**: mecanismo automático de detecção e reprocessamento de jobs travados ou falhos sem intervenção manual.
3. **Trade-off de QA inline em CPU**: substituição de pool dedicado separado, fila de QA e scheduler por validação inline leve com OCR e visão computacional em CPU (`~100 MB`), simplificando a topologia e reduzindo revisão manual.
4. **Esteira contínua e plataforma TTS**: operação contínua de vídeos e matérias de loterias alimentada por serviço interno de síntese de voz com API REST, vozes customizadas, URLs assinadas de curta duração, retenção configurável, gestão de acesso e rateio interno.

## Resultados e Métricas Sanitizadas

- **Conclusão no 2º turno (2026)**: **`100%`** das páginas municipais finais (`>5.500` municípios) com vídeo pronto e publicado.
- **Vazão e recuperação**: pico de **`~30 renders/min`** (1º turno) e **`>100 prontos/min`** (`~480/h` em regime sustentado no 2º turno), com **`~98%`** de recuperação automática pelo watchdog.
- **QA inline em CPU**: **`~1 s/frame`** em pacote leve de **`~100 MB`**, eliminando infraestrutura dedicada de fila/scheduler e reduzindo substancialmente a revisão manual.
- **Automação contínua (loterias)**: **`>2 anos`** em produção (`~140–150` matérias/mês; **`>3.000`** acumuladas), **`~10`** modalidades automatizadas, **`100%`** das matérias elegíveis publicadas em auditoria operacional amostral e **`0`** divergências frente à API oficial.
- **Plataforma TTS**: ordem de grandeza de **centenas de áudios/dia** (`~10–20 mil/mês`) cobrindo loterias, eleições e matérias do portal.
