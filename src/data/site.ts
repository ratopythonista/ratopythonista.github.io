export type Locale = 'en' | 'pt';

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

export const PROFILE = {
  name: 'Rodrigo Guimarães',
  handle: 'ratopythonista',
  githubUrl: 'https://github.com/ratopythonista',
  linkedinUrl: 'https://www.linkedin.com/in/ratopythonista/',
  siteUrl: 'https://ratopythonista.github.io',
};

export interface ServiceItem {
  title: string;
  description: string;
  deliverables: string[];
}

export interface ShowcaseProject {
  slug: string;
  name: string;
  url: string;
  year: string;
  tagline: string;
  description: string;
  tags: string[];
  highlight: string;
}

export interface ComingSoonProject {
  name: string;
  tagline: string;
  tags: string[];
}

export const COPY = {
  en: {
    metaTitle: 'Rodrigo Guimarães — Data, AI & Software Architecture',
    metaDescription:
      'Senior Data, AI & Software Engineer specializing in high-scale pipelines, agentic engineering (SDD/RAG/MCP), applied ML, and production Python systems.',
    nav: {
      services: 'Services',
      cases: 'Case Studies',
      projects: 'Open Source',
      contact: 'Contact',
      switchLabel: 'PT',
      switchAria: 'Switch language to Portuguese',
      themeAria: 'Toggle color theme',
    },
    hero: {
      badge: 'Data · Applied AI · Architecture',
      title: 'Building resilient data pipelines, applied AI systems & production software.',
      subtitle:
        'I am Rodrigo Guimarães, a Senior Data, AI & Software Engineer with hands-on experience designing high-throughput platforms, regulated ML systems, and spec-driven multi-agent engineering workflows.',
      primaryCta: 'Start a conversation',
      secondaryCta: 'Explore case studies',
      stats: [
        { value: '>100k', label: 'Pages published in peak cycles' },
        { value: '~370M', label: 'Records processed per batch' },
        { value: '>95%', label: 'Latency cut (LLM → CPU ML)' },
        { value: '~90', label: 'Engineers adopting SDD workflows' },
      ],
    },
    services: {
      eyebrow: 'What I do',
      title: 'Services & Engineering Focus',
      subtitle:
        'Architecture, hands-on implementation, and technical advisory tailored to teams shipping real production systems.',
      items: [
        {
          title: 'Data Platforms & Pipelines',
          description:
            'Idempotent ETL/ELT, entity reconciliation, cloud data warehouses, and cost-optimized batch or streaming pipelines built to survive peak loads.',
          deliverables: ['Architecture review', 'Partitioned SQL / Spark / BigQuery', 'Observability & SLAs'],
        },
        {
          title: 'Applied AI & Agentic Systems',
          description:
            'Practical AI engineering focused on measurable ROI: RAG pipelines, MCP integrations, Spec-Driven Development (SDD), and migrating costly LLM prototypes to fast supervised ML.',
          deliverables: ['RAG & agent harnesses', 'HITL evaluation gates', 'LLM → ML optimization'],
        },
        {
          title: 'Production Backend & APIs',
          description:
            'Asynchronous Python services (FastAPI, ASGI, WebSockets), cloud automation, automated QA pipelines, and resilient job orchestration with recovery watchdogs.',
          deliverables: ['REST & WebSocket APIs', 'Cloud orchestration', 'Automated testing & CI'],
        },
        {
          title: 'Technical Advisory & MVPs',
          description:
            'Fast, scoped engineering sprints to validate ideas in production, unblock complex architectures, and establish testable engineering standards.',
          deliverables: ['Working production MVPs', 'ADRs & technical specs', 'Team enablement'],
        },
      ] satisfies ServiceItem[],
    },
    cases: {
      eyebrow: 'Sanitized Architecture Work',
      title: 'Selected Case Studies',
      subtitle:
        'End-to-end production systems presented with employer anonymization and sanitized aggregate metrics. No proprietary code or internal data.',
      readMore: 'Read architecture breakdown',
      backToAll: 'Back to all case studies',
      contextLabel: 'Context',
      highlightsLabel: 'Key Sanitized Outcomes',
      stackLabel: 'Technology Stack',
      walkthroughLabel: 'Technical Walkthrough',
      walkthroughNote: 'Short architecture walkthrough video coming soon.',
      nextLabel: 'Next case study',
      prevLabel: 'Previous case study',
      ctaTitle: 'Need a similar architecture or technical sprint?',
      ctaBody: 'Reach out with the problem you are tackling — I will reply with honest scope and trade-offs.',
      ctaButton: 'Get in touch',
    },
    projects: {
      eyebrow: 'Public Code',
      title: 'Open-Source Showcase',
      subtitle:
        'Selected repositories built with reproducible execution, automated tests, bilingual documentation, and clean security hygiene.',
      viewRepo: 'View on GitHub',
      comingSoonTitle: 'In private refinement',
      comingSoonBadge: 'Coming soon',
      items: [
        {
          slug: 'skills',
          name: 'skills',
          url: 'https://github.com/ratopythonista/skills',
          year: '2026',
          tagline: 'Python Engineering Agent Skills Pack',
          description:
            'Modular collection of reusable agent skills for Python engineering workflows — normative standards, deterministic scaffolding, pytest/FastHTML/Django testing, verification gates, and releases — validated in CI.',
          tags: ['Python', 'SDD', 'CI/CD', 'Agent Skills'],
          highlight: '7 validated skills · 0 errors',
        },
        {
          slug: 'radar-eleitoral',
          name: 'radar-eleitoral',
          url: 'https://github.com/ratopythonista/radar-eleitoral',
          year: '2026',
          tagline: 'Interactive Civic Web App (Zero Heavy JS)',
          description:
            'ASGI monolith built with FastHTML, HTMX, and Granian featuring an inline vector SVG map (<25 KB), responsive Brazilian state cartogram, Tailwind CSS, ADRs, and Docker packaging.',
          tags: ['FastHTML', 'HTMX', 'Granian', 'Docker'],
          highlight: '69 pytest tests · type-checked',
        },
        {
          slug: 'qrtruco',
          name: 'qrtruco',
          url: 'https://github.com/ratopythonista/qrtruco',
          year: '2026',
          tagline: 'Real-Time Multiplayer Card Game',
          description:
            'FastAPI and native ASGI WebSockets remake featuring a pure Manilha Fixa Truco state machine, dynamic SVG QR Code rooms, token-based reconnect, heuristic bots, and bilingual UI.',
          tags: ['FastAPI', 'WebSockets', 'JavaScript', 'Docker'],
          highlight: 'Real-time ASGI · Docker smoke-tested',
        },
        {
          slug: 'classical-music-cnn',
          name: 'classical-music-cnn',
          url: 'https://github.com/ratopythonista/classical-music-cnn',
          year: '2026',
          tagline: 'Auditable Audio ML Capstone (Retrained)',
          description:
            'Modernized Python 3.12 pipeline (TensorFlow 2/Keras 3, librosa) fixing fold weight carryover and normalization skew, comparing slice-level vs. work-level validation to expose a 46 pp generalization gap.',
          tags: ['TensorFlow', 'librosa', 'scikit-learn', 'Eval'],
          highlight: '8 tests · reproducible metrics',
        },
      ] satisfies ShowcaseProject[],
      comingSoon: [
        {
          name: 'TBR',
          tagline:
            'Python CLI orchestrator for Spec-Driven Development workflows executing issues inside isolated git worktrees with two-stage review gates.',
          tags: ['Python', 'SDD', 'Multi-Agent'],
        },
        {
          name: 'Cota Certa',
          tagline:
            'P2P prediction market platform featuring domain modeling, architectural ADRs, and a tested constant-product AMM engine.',
          tags: ['Python', 'Dash', 'AMM'],
        },
      ] satisfies ComingSoonProject[],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Start a conversation',
      subtitle:
        'Interested in technical consulting, architecture reviews, or scoped engineering projects? Send a message via the form below or connect on LinkedIn.',
      linkedinBtn: 'Connect on LinkedIn',
      githubBtn: 'Browse GitHub',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@company.com',
        topicLabel: 'Topic',
        topicOptions: [
          'Data Platform / Pipeline Architecture',
          'Applied AI, RAG & Agentic Workflows',
          'Python Backend & Production APIs',
          'Technical Advisory / MVP Sprint',
          'Other',
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Briefly describe the context, goals, and timeline.',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message sent. Thank you for reaching out!',
        error: 'Could not send right now. Please connect on LinkedIn instead.',
        unconfigured:
          'This form endpoint is ready for your Formspree ID (configure FORMSPREE_ENDPOINT in src/data/site.ts). Meanwhile, please reach out on LinkedIn.',
      },
    },
    footer: {
      rights: 'Sanitized public portfolio. No proprietary employer code, internal docs, or confidential metrics.',
    },
  },
  pt: {
    metaTitle: 'Rodrigo Guimarães — Arquitetura de Dados, IA e Software',
    metaDescription:
      'Engenheiro Sênior de Dados, IA e Software focado em pipelines de alta escala, engenharia agêntica (SDD/RAG/MCP), ML aplicado e sistemas Python em produção.',
    nav: {
      services: 'Serviços',
      cases: 'Estudos de Caso',
      projects: 'Open Source',
      contact: 'Contato',
      switchLabel: 'EN',
      switchAria: 'Mudar idioma para Inglês',
      themeAria: 'Alternar tema claro ou escuro',
    },
    hero: {
      badge: 'Dados · IA Aplicada · Arquitetura',
      title: 'Pipelines resilientes, IA aplicada e software em produção.',
      subtitle:
        'Sou Rodrigo Guimarães, Engenheiro Sênior de Dados, IA e Software com experiência prática em plataformas de alta vazão, sistemas de ML em ambientes regulados e fluxos multiagentes orientados a especificação (SDD).',
      primaryCta: 'Iniciar conversa',
      secondaryCta: 'Ver estudos de caso',
      stats: [
        { value: '>100 mil', label: 'Páginas publicadas em pico' },
        { value: '~370M', label: 'Registros processados por lote' },
        { value: '>95%', label: 'Queda de latência (LLM → ML)' },
        { value: '~90', label: 'Engenheiros em fluxo SDD' },
      ],
    },
    services: {
      eyebrow: 'Atuação',
      title: 'Serviços e Foco Técnico',
      subtitle:
        'Arquitetura, implementação prática e consultoria técnica para times que precisam colocar sistemas confiáveis em produção.',
      items: [
        {
          title: 'Plataformas e Pipelines de Dados',
          description:
            'ETL/ELT idempotente, reconciliação de entidades, data warehouses em nuvem e pipelines batch ou streaming preparados para picos de carga com controle de custo.',
          deliverables: ['Revisão arquitetural', 'SQL particionado / Spark / BigQuery', 'Observabilidade e SLAs'],
        },
        {
          title: 'IA Aplicada e Sistemas Agênticos',
          description:
            'Engenharia de IA orientada a ROI real: RAG, integrações MCP, Spec-Driven Development (SDD) e migração de protótipos caros em LLM para ML supervisionado rápido.',
          deliverables: ['RAG e harnesses agênticos', 'Gates de avaliação HITL', 'Otimização LLM → ML'],
        },
        {
          title: 'Backend Python e APIs em Produção',
          description:
            'Serviços assíncronos em Python (FastAPI, ASGI, WebSockets), automação em nuvem, QA automatizado e orquestração resiliente com watchdogs de recuperação.',
          deliverables: ['APIs REST e WebSocket', 'Orquestração em nuvem', 'Testes automatizados e CI'],
        },
        {
          title: 'Consultoria Técnica e MVPs',
          description:
            'Ciclos curtos e bem delimitados para validar hipóteses em produção, destravar arquiteturas complexas e estabelecer padrões testáveis de engenharia.',
          deliverables: ['MVPs funcionais', 'ADRs e specs técnicas', 'Capacitação de times'],
        },
      ] satisfies ServiceItem[],
    },
    cases: {
      eyebrow: 'Arquitetura Sanitizada',
      title: 'Estudos de Caso',
      subtitle:
        'Sistemas ponta a ponta em produção apresentados com empregadores anonimizados e métricas agregadas sanitizadas. Nenhum código proprietário ou dado interno.',
      readMore: 'Ver arquitetura detalhada',
      backToAll: 'Voltar para estudos de caso',
      contextLabel: 'Contexto',
      highlightsLabel: 'Principais Resultados Sanitizados',
      stackLabel: 'Stack Tecnológica',
      walkthroughLabel: 'Walkthrough Técnico',
      walkthroughNote: 'Vídeo curto de demonstração arquitetural em breve.',
      nextLabel: 'Próximo estudo de caso',
      prevLabel: 'Estudo de caso anterior',
      ctaTitle: 'Precisa de uma arquitetura ou sprint técnico parecido?',
      ctaBody: 'Conte o contexto do problema — respondo com escopo realista e trade-offs claros.',
      ctaButton: 'Entrar em contato',
    },
    projects: {
      eyebrow: 'Código Público',
      title: 'Vitrine Open-Source',
      subtitle:
        'Repositórios selecionados com execução reproduzível, testes automatizados, documentação bilíngue e higiene de segurança.',
      viewRepo: 'Ver no GitHub',
      comingSoonTitle: 'Em refinamento privado',
      comingSoonBadge: 'Em breve',
      items: [
        {
          slug: 'skills',
          name: 'skills',
          url: 'https://github.com/ratopythonista/skills',
          year: '2026',
          tagline: 'Pacote de Agent Skills para Engenharia Python',
          description:
            'Coleção modular de agent skills reutilizáveis para fluxos Python — padrões normativos, scaffold determinístico, testes com pytest/FastHTML/Django, gate de verificação e release — validada em CI.',
          tags: ['Python', 'SDD', 'CI/CD', 'Agent Skills'],
          highlight: '7 skills validadas · 0 erros',
        },
        {
          slug: 'radar-eleitoral',
          name: 'radar-eleitoral',
          url: 'https://github.com/ratopythonista/radar-eleitoral',
          year: '2026',
          tagline: 'Aplicação Web Cívica (Sem JS Pesado)',
          description:
            'Monolito ASGI em FastHTML, HTMX e Granian com mapa vetorial SVG inline (<25 KB), cartograma responsivo de UFs, Tailwind CSS, ADRs de arquitetura e empacotamento Docker.',
          tags: ['FastHTML', 'HTMX', 'Granian', 'Docker'],
          highlight: '69 testes pytest · type-checked',
        },
        {
          slug: 'qrtruco',
          name: 'qrtruco',
          url: 'https://github.com/ratopythonista/qrtruco',
          year: '2026',
          tagline: 'Jogo Multiplayer em Tempo Real',
          description:
            'Remake em FastAPI e WebSockets nativos ASGI com máquina de estados pura de Truco Manilha Fixa, salas via QR Code SVG dinâmico, reconexão por token, bots heurísticos e UI bilíngue.',
          tags: ['FastAPI', 'WebSockets', 'JavaScript', 'Docker'],
          highlight: 'ASGI tempo real · Docker validado',
        },
        {
          slug: 'classical-music-cnn',
          name: 'classical-music-cnn',
          url: 'https://github.com/ratopythonista/classical-music-cnn',
          year: '2026',
          tagline: 'TCC de ML em Áudio (Auditoria e Retreino)',
          description:
            'Pipeline modernizado em Python 3.12 (TensorFlow 2/Keras 3, librosa) corrigindo vazamento de pesos e normalização, comparando validação por fatia e por obra (queda de 46 p.p. em obras inéditas).',
          tags: ['TensorFlow', 'librosa', 'scikit-learn', 'Avaliação'],
          highlight: '8 testes · métricas reproduzíveis',
        },
      ] satisfies ShowcaseProject[],
      comingSoon: [
        {
          name: 'TBR',
          tagline:
            'Orquestrador CLI em Python para fluxos SDD que executa tickets em git worktrees isolados com gate de revisão em dois estágios.',
          tags: ['Python', 'SDD', 'Multi-Agent'],
        },
        {
          name: 'Cota Certa',
          tagline:
            'Plataforma de mercados de predição P2P com modelagem de domínio, ADRs e motor AMM de produto constante testado.',
          tags: ['Python', 'Dash', 'AMM'],
        },
      ] satisfies ComingSoonProject[],
    },
    contact: {
      eyebrow: 'Contato',
      title: 'Iniciar uma conversa',
      subtitle:
        'Interesse em consultoria técnica, revisão arquitetural ou projetos de escopo definido? Envie uma mensagem pelo formulário abaixo ou conecte-se no LinkedIn.',
      linkedinBtn: 'Conectar no LinkedIn',
      githubBtn: 'Ver GitHub',
      form: {
        nameLabel: 'Nome',
        namePlaceholder: 'Seu nome',
        emailLabel: 'E-mail',
        emailPlaceholder: 'voce@empresa.com',
        topicLabel: 'Assunto',
        topicOptions: [
          'Plataforma / Pipeline de Dados',
          'IA Aplicada, RAG e Fluxos Agênticos',
          'Backend Python e APIs em Produção',
          'Consultoria Técnica / MVP',
          'Outro',
        ],
        messageLabel: 'Mensagem',
        messagePlaceholder: 'Descreva brevemente o contexto, objetivos e prazo.',
        submit: 'Enviar mensagem',
        sending: 'Enviando...',
        success: 'Mensagem enviada. Obrigado pelo contato!',
        error: 'Não foi possível enviar agora. Fale comigo pelo LinkedIn.',
        unconfigured:
          'O endpoint deste formulário está pronto para receber seu ID do Formspree (configure FORMSPREE_ENDPOINT em src/data/site.ts). Enquanto isso, envie uma mensagem pelo LinkedIn.',
      },
    },
    footer: {
      rights: 'Portfólio público sanitizado. Sem código proprietário, docs internos ou métricas confidenciais.',
    },
  },
} as const;
