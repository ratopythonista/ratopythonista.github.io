export type Locale = 'en' | 'pt';
export type SectionKey = 'overview' | 'cases' | 'projects' | 'services' | 'contact';

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mgaydyzv';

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
}

export const NAV_ROUTES: Record<Locale, Record<SectionKey, string>> = {
  en: {
    overview: '/',
    cases: '/cases/',
    projects: '/projects/',
    services: '/services/',
    contact: '/contact/',
  },
  pt: {
    overview: '/pt/',
    cases: '/pt/cases/',
    projects: '/pt/projects/',
    services: '/pt/services/',
    contact: '/pt/contact/',
  },
};

export const COPY = {
  en: {
    metaTitle: 'Rodrigo Guimarães — Data, AI & Software Architecture',
    metaDescription:
      'Senior Data, AI & Software Engineer specializing in high-scale pipelines, agentic engineering (SDD/RAG/MCP), applied ML, and production Python systems.',
    sidebar: {
      role: 'Data, AI & Software Architecture',
      location: 'Brazil · Remote Worldwide',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeLight: 'Light',
      themeDark: 'Dark',
      themeAria: 'Toggle color theme',
      switchLabel: 'Português',
      switchShort: 'PT',
      switchAria: 'Switch language to Portuguese',
      disclaimer: 'Sanitized public index',
    },
    nav: [
      { key: 'overview', index: '01', label: 'Overview' },
      { key: 'cases', index: '02', label: 'Case Studies' },
      { key: 'projects', index: '03', label: 'Open Source' },
      { key: 'services', index: '04', label: 'Services' },
      { key: 'contact', index: '05', label: 'Contact' },
    ] as const,
    overview: {
      eyebrow: 'Monograph & Index',
      title: 'Resilient data platforms, applied AI, and calm production engineering.',
      lead:
        'I design and ship high-throughput data pipelines, regulated machine learning systems, and spec-driven multi-agent engineering workflows — turning messy operational problems into dependable software.',
      primaryCta: 'Read case studies',
      secondaryCta: 'Start a conversation',
      stats: [
        { value: '100k+', label: 'pages in peak cycles' },
        { value: '~370M', label: 'public records per batch' },
        { value: '1–5s', label: 'online biometric ML SLA' },
        { value: '~90%', label: 'manual workload reduced' },
      ],
      selectedLabel: 'Selected architecture work',
      viewAllCases: 'View full index',
      quickOpenSource: 'Open-source showcase',
      quickServices: 'Services & scope',
    },
    cases: {
      eyebrow: 'Section 02 — Architecture Index',
      title: 'Case Studies',
      subtitle:
        'Five end-to-end production systems documented with anonymized employers and sanitized aggregate metrics. No proprietary code or internal data.',
      readMore: 'Read',
      backToAll: 'All case studies',
      stackLabel: 'Stack',
      walkthroughLabel: 'Technical Walkthrough',
      walkthroughNote: 'Short architecture walkthrough video (60–120s) coming soon.',
      nextLabel: 'Next',
      prevLabel: 'Previous',
      ctaTitle: 'Tackling a similar architectural problem?',
      ctaBody: 'Send the context and I will reply with realistic scope and trade-offs.',
      ctaButton: 'Get in touch',
    },
    projects: {
      eyebrow: 'Section 03 — Public Code',
      title: 'Open Source',
      subtitle:
        'Curated repositories maintained with reproducible execution, automated tests, bilingual documentation, and clean security hygiene.',
      viewRepo: 'GitHub ↗',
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
            'Reusable agent skills covering normative standards, deterministic scaffolding, pytest/FastHTML/Django testing, verification gates, and releases — validated in CI.',
          tags: ['Python', 'SDD', 'CI/CD'],
          highlight: '7 validated skills · 0 errors',
        },
        {
          slug: 'radar-eleitoral',
          name: 'radar-eleitoral',
          url: 'https://github.com/ratopythonista/radar-eleitoral',
          year: '2026',
          tagline: 'Interactive Civic Web App (Zero Heavy JS)',
          description:
            'ASGI monolith in FastHTML, HTMX, and Granian with an inline SVG map (<25 KB), responsive Brazilian state cartogram, ADRs, and Docker packaging.',
          tags: ['FastHTML', 'HTMX', 'Granian'],
          highlight: '69 pytest tests · type-checked',
        },
        {
          slug: 'qrtruco',
          name: 'qrtruco',
          url: 'https://github.com/ratopythonista/qrtruco',
          year: '2026',
          tagline: 'Real-Time Multiplayer Truco in Blood',
          description:
            'A new Blood edition of my Campus Party Brasília 2017 demo. Create a room, invite friends by QR code, or play against bots. A pure game engine keeps the Manilha Fixa rules separate from the WebSocket server.',
          tags: ['Blood', 'WebSockets', 'SVG QR'],
          highlight: 'Native build · No frontend build step',
        },
        {
          slug: 'classical-music-cnn',
          name: 'classical-music-cnn',
          url: 'https://github.com/ratopythonista/classical-music-cnn',
          year: '2026',
          tagline: 'Auditable Audio ML Capstone (Retrained)',
          description:
            'Python 3.12 pipeline (TensorFlow 2/Keras 3, librosa) fixing fold weight carryover and normalization skew, exposing a 46 pp generalization gap across unseen works.',
          tags: ['TensorFlow', 'librosa', 'Eval'],
          highlight: '8 tests · reproducible metrics',
        },
      ] satisfies ShowcaseProject[],
      comingSoon: [
        {
          name: 'TBR',
          tagline:
            'Python CLI orchestrator for Spec-Driven Development running issues inside isolated git worktrees with two-stage review gates.',
        },
        {
          name: 'Cota Certa',
          tagline:
            'P2P prediction market platform featuring domain modeling, ADRs, and a tested constant-product AMM engine.',
        },
      ] satisfies ComingSoonProject[],
    },
    services: {
      eyebrow: 'Section 04 — Engagements',
      title: 'Services & Focus',
      subtitle:
        'Architecture reviews, hands-on implementation, and scoped engineering sprints for teams shipping real systems.',
      ctaText: 'Discuss a project or advisory scope',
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
            'Practical AI focused on measurable ROI: RAG pipelines, MCP integrations, Spec-Driven Development (SDD), and migrating slow LLM prototypes to fast supervised ML.',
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
            'Short, clearly scoped sprints to validate ideas in production, unblock complex architectures, and establish testable engineering standards.',
          deliverables: ['Working production MVPs', 'ADRs & technical specs', 'Team enablement'],
        },
      ] satisfies ServiceItem[],
    },
    contact: {
      eyebrow: 'Section 05 — Direct Inquiry',
      title: 'Contact',
      subtitle:
        'Interested in architecture reviews, technical advisory, or scoped engineering projects? Send a message directly or connect on LinkedIn.',
      directLabel: 'Elsewhere',
      responseNote: 'Messages sent through this form are delivered directly via Formspree.',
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
        messagePlaceholder: 'Context, goals, and timeline.',
        submit: 'Send message',
        sending: 'Sending...',
        success: 'Message received. I will get back to you soon.',
        error: 'Could not send right now. Please reach out on LinkedIn.',
      },
    },
  },
  pt: {
    metaTitle: 'Rodrigo Guimarães — Arquitetura de Dados, IA e Software',
    metaDescription:
      'Engenheiro Sênior de Dados, IA e Software focado em pipelines de alta escala, engenharia agêntica (SDD/RAG/MCP), ML aplicado e sistemas Python em produção.',
    sidebar: {
      role: 'Arquitetura de Dados, IA & Software',
      location: 'Brasil · Remoto Global',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      themeAria: 'Alternar tema claro ou escuro',
      switchLabel: 'English',
      switchShort: 'EN',
      switchAria: 'Mudar idioma para Inglês',
      disclaimer: 'Índice público sanitizado',
    },
    nav: [
      { key: 'overview', index: '01', label: 'Visão Geral' },
      { key: 'cases', index: '02', label: 'Estudos de Caso' },
      { key: 'projects', index: '03', label: 'Open Source' },
      { key: 'services', index: '04', label: 'Serviços' },
      { key: 'contact', index: '05', label: 'Contato' },
    ] as const,
    overview: {
      eyebrow: 'Monografia & Índice',
      title: 'Plataformas de dados resilientes, IA aplicada e engenharia sóbria em produção.',
      lead:
        'Projeto e coloco em produção pipelines de alta vazão, sistemas de ML em ambientes regulados e fluxos multiagentes orientados a especificação (SDD) — transformando problemas complexos em software confiável.',
      primaryCta: 'Ler estudos de caso',
      secondaryCta: 'Iniciar conversa',
      stats: [
        { value: '100k+', label: 'páginas em pico nacional' },
        { value: '~370M', label: 'registros públicos por lote' },
        { value: '1–5s', label: 'SLA de ML biométrico online' },
        { value: '~90%', label: 'esforço manual reduzido' },
      ],
      selectedLabel: 'Arquiteturas selecionadas',
      viewAllCases: 'Ver índice completo',
      quickOpenSource: 'Vitrine open-source',
      quickServices: 'Serviços e escopo',
    },
    cases: {
      eyebrow: 'Seção 02 — Índice Arquitetural',
      title: 'Estudos de Caso',
      subtitle:
        'Cinco sistemas ponta a ponta em produção documentados com empregadores anonimizados e métricas agregadas sanitizadas. Nenhum código proprietário ou dado interno.',
      readMore: 'Ler',
      backToAll: 'Todos os estudos',
      stackLabel: 'Stack',
      walkthroughLabel: 'Walkthrough Técnico',
      walkthroughNote: 'Vídeo curto de demonstração arquitetural (60–120s) em breve.',
      nextLabel: 'Próximo',
      prevLabel: 'Anterior',
      ctaTitle: 'Enfrentando um problema arquitetural parecido?',
      ctaBody: 'Envie o contexto e respondo com escopo realista e trade-offs claros.',
      ctaButton: 'Entrar em contato',
    },
    projects: {
      eyebrow: 'Seção 03 — Código Público',
      title: 'Open Source',
      subtitle:
        'Repositórios selecionados com execução reproduzível, testes automatizados, documentação bilíngue e higiene de segurança.',
      viewRepo: 'GitHub ↗',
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
            'Skills reutilizáveis cobrindo padrões normativos, scaffold determinístico, testes com pytest/FastHTML/Django, gate de verificação e release — validadas em CI.',
          tags: ['Python', 'SDD', 'CI/CD'],
          highlight: '7 skills validadas · 0 erros',
        },
        {
          slug: 'radar-eleitoral',
          name: 'radar-eleitoral',
          url: 'https://github.com/ratopythonista/radar-eleitoral',
          year: '2026',
          tagline: 'Aplicação Web Cívica (Sem JS Pesado)',
          description:
            'Monolito ASGI em FastHTML, HTMX e Granian com mapa vetorial SVG inline (<25 KB), cartograma responsivo de UFs, ADRs e empacotamento Docker.',
          tags: ['FastHTML', 'HTMX', 'Granian'],
          highlight: '69 testes pytest · type-checked',
        },
        {
          slug: 'qrtruco',
          name: 'qrtruco',
          url: 'https://github.com/ratopythonista/qrtruco',
          year: '2026',
          tagline: 'Truco Multiplayer em Tempo Real, em Blood',
          description:
            'Nova versão em Blood do jogo que apresentei na Campus Party Brasília 2017. Crie uma sala, convide amigos por QR Code ou jogue contra bots. As regras de Manilha Fixa ficam separadas do servidor WebSocket.',
          tags: ['Blood', 'WebSockets', 'QR SVG'],
          highlight: 'Binário nativo · Sem build de frontend',
        },
        {
          slug: 'classical-music-cnn',
          name: 'classical-music-cnn',
          url: 'https://github.com/ratopythonista/classical-music-cnn',
          year: '2026',
          tagline: 'TCC de ML em Áudio (Auditoria e Retreino)',
          description:
            'Pipeline em Python 3.12 (TensorFlow 2/Keras 3, librosa) corrigindo vazamento de pesos e normalização, expondo queda de 46 p.p. em obras inéditas.',
          tags: ['TensorFlow', 'librosa', 'Avaliação'],
          highlight: '8 testes · métricas reproduzíveis',
        },
      ] satisfies ShowcaseProject[],
      comingSoon: [
        {
          name: 'TBR',
          tagline:
            'Orquestrador CLI em Python para fluxos SDD executando tickets em git worktrees isolados com gate de revisão em dois estágios.',
        },
        {
          name: 'Cota Certa',
          tagline:
            'Plataforma de mercados de predição P2P com modelagem de domínio, ADRs e motor AMM de produto constante testado.',
        },
      ] satisfies ComingSoonProject[],
    },
    services: {
      eyebrow: 'Seção 04 — Atuação',
      title: 'Serviços e Foco',
      subtitle:
        'Revisões arquiteturais, implementação prática e sprints curtos para times que precisam colocar sistemas confiáveis em produção.',
      ctaText: 'Conversar sobre um projeto ou consultoria',
      items: [
        {
          title: 'Plataformas e Pipelines de Dados',
          description:
            'ETL/ELT idempotente, reconciliação de entidades, data warehouses em nuvem e pipelines batch ou streaming preparados para picos com controle de custo.',
          deliverables: ['Revisão arquitetural', 'SQL particionado / Spark / BigQuery', 'Observabilidade e SLAs'],
        },
        {
          title: 'IA Aplicada e Sistemas Agênticos',
          description:
            'IA orientada a ROI real: RAG, integrações MCP, Spec-Driven Development (SDD) e migração de protótipos lentos em LLM para ML supervisionado rápido.',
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
            'Ciclos curtos e delimitados para validar hipóteses em produção, destravar arquiteturas complexas e estabelecer padrões testáveis de engenharia.',
          deliverables: ['MVPs funcionais', 'ADRs e specs técnicas', 'Capacitação de times'],
        },
      ] satisfies ServiceItem[],
    },
    contact: {
      eyebrow: 'Seção 05 — Contato Direto',
      title: 'Contato',
      subtitle:
        'Interesse em revisão arquitetural, consultoria técnica ou projetos de escopo definido? Envie uma mensagem direta ou conecte-se no LinkedIn.',
      directLabel: 'Outros canais',
      responseNote: 'As mensagens enviadas pelo formulário chegam diretamente via Formspree.',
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
        messagePlaceholder: 'Contexto, objetivos e prazo.',
        submit: 'Enviar mensagem',
        sending: 'Enviando...',
        success: 'Mensagem recebida. Retorno em breve.',
        error: 'Não foi possível enviar agora. Fale comigo pelo LinkedIn.',
      },
    },
  },
} as const;
