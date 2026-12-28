---
caseSlug: cloud-video-engine-qa-tts
locale: pt
order: 3
title: Motor de Renderização de Vídeo em Nuvem, Automação Contínua/TTS e QA com ML
context: Grande grupo de mídia e jornalismo digital (Brasil)
summary: 'Evolução completa de um motor de renderização de vídeo em nuvem e de esteiras contínuas com síntese de voz (TTS) para um grande grupo de mídia. A arquitetura cobre todo o ciclo ponta a ponta: gatilho por dados oficiais, renderização paralela em nuvem, recuperação automática de falhas via watchdog, controle de qualidade (QA) inline em CPU e publicação automatizada em escala nacional.'
stack:
  - Python
  - GCP
  - Compute Engine
  - Cloud Storage
  - Pub/Sub
  - Visão Computacional
  - OCR em CPU
  - APIs REST assíncronas
  - TTS
highlights:
  - Conclusão integral das páginas municipais finais (>5.500 municípios) com vídeo renderizado e publicado em ciclos eleitorais nacionais.
  - Alta taxa de recuperação automática via watchdog e QA inline leve em CPU eliminando infraestrutura dedicada de fila e scheduler.
  - Automação contínua de resultados recorrentes em produção há mais de 2 anos, sustentada por plataforma interna de TTS.
---

## Resumo Executivo

Evolução completa de um motor de renderização de vídeo em nuvem e de esteiras contínuas com síntese de voz (TTS) para um grande grupo de mídia. A arquitetura cobre todo o ciclo ponta a ponta: gatilho por dados oficiais, renderização paralela em nuvem, recuperação automática de falhas via watchdog, controle de qualidade (QA) inline em CPU e publicação automatizada em escala nacional.

## Problema e Contexto

Gerar milhares de vídeos jornalísticos em janelas curtas (como apuração eleitoral) ou logo após resultados recorrentes (como loterias) exigia orquestração elástica de renderizadores gráficos, alta tolerância a falhas transientes de infraestrutura e validação visual/auditiva automática para evitar que vídeos com defeitos chegassem ao ar sem depender de revisão humana em massa.

## Arquitetura e Decisões Técnicas (Ponta a Ponta)

1. **Orquestração e renderização em nuvem**: automação de renderização gráfica em workers elásticos na GCP com pipeline idempotente e controle de concorrência em pico.
2. **Resiliência com watchdog**: mecanismo automático de detecção e reprocessamento de jobs travados ou falhos sem intervenção manual.
3. **Trade-off de QA inline em CPU**: substituição de pool dedicado separado, fila de QA e scheduler por validação inline leve com OCR e visão computacional em CPU, simplificando a topologia operacional e reduzindo revisão manual.
4. **Esteira contínua e plataforma TTS**: operação contínua de vídeos e matérias de resultados recorrentes alimentada por serviço interno de síntese de voz com API REST, vozes customizadas, URLs assinadas de curta duração, retenção configurável, gestão de acesso e rateio interno.

## Resultados e Escala (Blindados)

- **Cobertura municipal completa**: publicação automatizada de vídeo cobrindo **integralmente os municípios finais (`>5.500`)** em ciclos eleitorais nacionais.
- **Resiliência e simplificação arquitetural**: **alta taxa de recuperação automática** de falhas via watchdog e **QA inline em CPU**, eliminando infraestrutura separada de fila/scheduler e reduzindo substancialmente a revisão manual pré-publicação.
- **Automação contínua em produção**: esteira de resultados recorrentes (loterias) operando de forma estável há **mais de 2 anos**, com conferência automatizada contra a fonte oficial.
- **Plataforma interna de TTS**: serviço REST em operação atendendo múltiplas frentes editoriais (loterias, eleições e matérias do portal) com governança de acesso e rateio interno.
