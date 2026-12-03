import type {
  CvEntry,
  DevToolItem,
  ProjectItem,
  ServicePackage,
  SiteContent,
  SkillItem,
  TestimonialItem,
} from '../types/portfolio';

export const ADMIN_EMAIL = 'maxencecabellan@gmail.com';

export const PROFILE_INFO = {
  fullName: 'NexFlow',
  role: 'AI Automation Studio — Intelligent Workflows, Assistants & Custom Systems',
  pitch:
    'NexFlow engineers intelligent automation pipelines, RAG-powered AI assistants, and custom multi-agent systems that eliminate operational bottlenecks and scale business execution.',
  location: 'Global · Remote Engineering & Delivery',
  email: 'maxencecabellan@gmail.com',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://www.linkedin.com',
  maltUrl: 'https://www.malt.fr',
  discordHandle: '@maxencecabellan',
  discordUrl: 'https://discord.com',
  portraitImage: '/src/assets/images/nexflow_studio_emblem_1796324616309.jpg',
  availability: 'Available for international projects',
};

export const HERO_PROOF_STATS = [
  {
    value: '3 Core Tiers',
    label: 'Structured engagements from workflow automation to custom AI systems',
  },
  {
    value: 'n8n + Python',
    label: 'Resilient API orchestration, structured error handling, and clean deployment',
  },
  {
    value: 'RAG & Agents',
    label: 'Context-aware knowledge bases, document intelligence, and human escalation',
  },
  {
    value: 'Custom Scope',
    label: 'Transparent starting prices with full technical documentation and handover',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Operational Precision',
    description:
      'Every workflow is architected around concrete business bottlenecks: manual handoffs, fragmented data, and repetitive triage.',
  },
  {
    title: 'Production Reliability',
    description:
      'Built with structured validation, retry logic, logging, and human-in-the-loop safeguards for sensitive operations.',
  },
  {
    title: 'Transparent Scope',
    description:
      'Clear starting tiers, complete technical documentation, and separate billing visibility for hosting, APIs, and third-party tools.',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'offer-nexflow-automate',
    name: 'NexFlow Automate',
    price: 'Starting at €199',
    tagline: 'Offer 01 · Business Process Automation',
    content:
      'Automate repetitive business operations, connect your tools, and streamline your workflows.',
    deliverables: [
      'Custom n8n workflow development & API/third-party integrations',
      'Lead management, qualification, notifications & automated follow-ups',
      'Intelligent data classification, AI text processing & summarization',
      'Error handling, workflow optimization, testing, docs & deployment',
      'Examples: CRM automation, lead routing, data sync, admin workflows',
    ],
    highlighted: false,
    ctaLabel: 'Start with Automate',
  },
  {
    id: 'offer-nexflow-intelligence',
    name: 'NexFlow Intelligence',
    price: 'Starting at €399',
    tagline: 'Offer 02 · AI Assistants & Intelligent Solutions',
    content:
      'Turn your business knowledge into intelligent AI-powered experiences.',
    deliverables: [
      'Custom AI assistant development & Retrieval-Augmented Generation (RAG)',
      'Intelligent document processing & custom knowledge bases',
      'AI customer support assistants across Website, Discord & Telegram',
      'Context-aware information retrieval with human escalation when needed',
      'Testing, documentation & deployment (e.g. support, internal knowledge, bots)',
    ],
    highlighted: true,
    ctaLabel: 'Deploy Intelligence',
  },
  {
    id: 'offer-nexflow-systems',
    name: 'NexFlow Systems',
    price: 'Starting at €699',
    tagline: 'Offer 03 · Advanced AI Systems & Custom Development',
    content:
      'Design and build advanced AI-powered systems tailored to your business operations.',
    deliverables: [
      'Custom AI agent development & advanced Python + n8n architectures',
      'Multi-tool AI agent & custom API integrations for complex processes',
      'Advanced decision-making workflows with human approval for sensitive actions',
      'System monitoring, logging, error handling, testing & technical docs',
      'Examples: multi-agent systems, custom AI tools, end-to-end automation',
    ],
    highlighted: false,
    ctaLabel: 'Architect Systems',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'nexflow-automate-prototype',
    title: 'NexFlow Automate — Lead Qualification & CRM Sync Pipeline',
    category: 'Process Automation',
    year: '2026',
    summary:
      'Technical prototype orchestrating inbound lead intake, AI classification, automated follow-ups, and bidirectional CRM synchronization.',
    framingLine:
      'Prototype · Architecture: Webhook intake → AI text summarization & scoring → CRM sync, Slack/email notifications, and structured retry error handling.',
    description:
      'Technical demonstration built on n8n and Python workers: incoming web and form payloads are validated, enriched with AI-generated structured summaries, routed to the right owner, and logged with fallback alerts if any downstream API fails.',
    stack: ['n8n', 'Python', 'REST APIs', 'LLM Classification'],
    coverImage: '/src/assets/images/nexflow_automate_flow_1796324617044.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-automate-live',
        kind: 'interactive',
        sandboxId: 'autosort',
        title: 'Interactive Prototype — Pipeline Classification & Routing',
        caption:
          'Run a live simulation showing inbound records automatically classified, normalized, and routed across tools.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-automate-img',
        kind: 'image',
        url: '/src/assets/images/nexflow_automate_flow_1796324617044.jpg',
        title: 'NexFlow Automate System Topology',
        caption:
          'Modular n8n and API pipeline architecture with automated error handling and deterministic routing.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: 'nexflow-intelligence-prototype',
    title: 'NexFlow Intelligence — RAG Knowledge Base & Support Assistant',
    category: 'AI Assistants & RAG',
    year: '2026',
    summary:
      'Technical prototype turning internal PDFs, SOPs, and product documentation into a context-aware assistant with human escalation.',
    framingLine:
      'Prototype · Architecture: Document chunking & embeddings → Hybrid vector retrieval (RAG) → Source-grounded answers across Web, Discord & Telegram with escalation triggers.',
    description:
      'Technical demonstration showcasing Retrieval-Augmented Generation (RAG): business documents are indexed into structured vector stores so support and internal assistants deliver grounded answers and escalate low-confidence queries to a human operator.',
    stack: ['Python', 'RAG Pipeline', 'Discord / Telegram API', 'Vector Search'],
    coverImage: '/src/assets/images/nexflow_intelligence_rag_1796324617476.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-intelligence-live',
        kind: 'interactive',
        sandboxId: 'discord-bot',
        title: 'Interactive Prototype — RAG & Assistant Escalation Console',
        caption:
          'Test command routing, grounded knowledge retrieval, and human-escalation decision paths.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-intelligence-img',
        kind: 'image',
        url: '/src/assets/images/nexflow_intelligence_rag_1796324617476.jpg',
        title: 'NexFlow Intelligence Knowledge Core',
        caption:
          'Context-aware retrieval architecture connecting structured business knowledge bases to live user channels.',
        createdAt: '2026-12-01',
      },
    ],
  },
  {
    id: 'nexflow-systems-prototype',
    title: 'NexFlow Systems — Multi-Agent Decision & API Orchestrator',
    category: 'Custom AI Systems',
    year: '2026',
    summary:
      'Architectural prototype combining Python agents, n8n execution layers, custom APIs, approval gates, and full telemetry logging.',
    framingLine:
      'Prototype · Architecture: Multi-tool AI agent planner → Custom API execution → Human approval checkpoint for sensitive actions, structured logs, and capacity modeling.',
    description:
      'Technical demonstration of a custom multi-agent system: specialized tool-calling modules execute multi-step operations across internal APIs while enforcing human sign-off before high-impact mutations and recording execution traces.',
    stack: ['Python Agents', 'n8n', 'Custom APIs', 'Approval Guardrails'],
    coverImage: '/src/assets/images/nexflow_systems_agents_1796324617537.jpg',
    featured: true,
    demos: [
      {
        id: 'demo-systems-live',
        kind: 'interactive',
        sandboxId: 'vitrine-calc',
        title: 'Interactive Tool — Operational Capacity Estimator',
        caption:
          'Model monthly engineering and administrative hours reclaimed when manual workflows are automated.',
        createdAt: '2026-12-01',
      },
      {
        id: 'demo-systems-img',
        kind: 'image',
        url: '/src/assets/images/nexflow_systems_agents_1796324617537.jpg',
        title: 'NexFlow Systems Multi-Layer Architecture',
        caption:
          'Layered Python and n8n agent architecture with human-in-the-loop governance and monitoring.',
        createdAt: '2026-12-01',
      },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'blueprint-automate',
    author: 'Workflow Blueprint 01',
    role: 'Operations, CRM & Lead Management',
    context: 'NexFlow Automate',
    before:
      'Bottleneck: Fragmented tools, manual lead qualification, delayed follow-ups, and error-prone spreadsheet transfers.',
    after:
      'NexFlow Architecture: Automated n8n + API pipelines with AI classification, instant routing, follow-up triggers, and resilient error handling.',
    timeSaved: 'Starting at €199',
  },
  {
    id: 'blueprint-intelligence',
    author: 'Workflow Blueprint 02',
    role: 'Customer Support & Internal Knowledge',
    context: 'NexFlow Intelligence',
    before:
      'Bottleneck: Repetitive support inquiries, buried PDFs, and teams spending time searching fragmented documentation.',
    after:
      'NexFlow Architecture: Custom RAG assistants deployed on Website, Discord, or Telegram with grounded answers and human escalation.',
    timeSaved: 'Starting at €399',
  },
  {
    id: 'blueprint-systems',
    author: 'Workflow Blueprint 03',
    role: 'Complex Operations & Custom Tooling',
    context: 'NexFlow Systems',
    before:
      'Bottleneck: Multi-step decisions spanning proprietary APIs, external databases, and sensitive actions requiring strict oversight.',
    after:
      'NexFlow Architecture: Custom Python + n8n multi-tool AI agents with human approval gates, structured logging, and monitoring.',
    timeSaved: 'Starting at €699',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'skill-orchestration',
    name: 'Workflow Orchestration',
    domain: 'NexFlow Automate',
    context:
      'Custom n8n pipelines, webhook routing, API connectors, AI text summarization, and deterministic error recovery.',
    highlights: ['n8n', 'REST APIs', 'Webhooks'],
  },
  {
    id: 'skill-rag',
    name: 'RAG & Knowledge Systems',
    domain: 'NexFlow Intelligence',
    context:
      'Document ingestion, semantic retrieval, context-aware AI assistants, and human escalation across Web, Discord, and Telegram.',
    highlights: ['RAG', 'Knowledge Bases', 'Support AI'],
  },
  {
    id: 'skill-agents',
    name: 'Multi-Agent Engineering',
    domain: 'NexFlow Systems',
    context:
      'Advanced Python and n8n agent architectures with multi-tool calling, approval checkpoints, logging, and monitoring.',
    highlights: ['Python', 'AI Agents', 'Guardrails'],
  },
  {
    id: 'skill-reliability',
    name: 'Deployment & Care',
    domain: 'Operations & Continuity',
    context:
      'Thorough QA testing, clean technical documentation, production deployment, and optional ongoing NexFlow Care monitoring.',
    highlights: ['Testing', 'Documentation', 'NexFlow Care'],
  },
];

export const DEV_TOOLS: DevToolItem[] = [
  {
    id: 'tool-n8n',
    name: 'n8n & API Bridges',
    role: 'Process Layer',
    reason:
      'Connects CRMs, messaging platforms, databases, and webhooks with transparent execution logs and retry policies.',
  },
  {
    id: 'tool-python',
    name: 'Python & Custom Agents',
    role: 'Intelligence Layer',
    reason:
      'Powers document parsing, custom RAG pipelines, multi-tool decision agents, and tailored backend services.',
  },
  {
    id: 'tool-channels',
    name: 'Web, Discord & Telegram',
    role: 'Interface Layer',
    reason:
      'Deploys assistants directly inside customer-facing websites or internal team collaboration channels.',
  },
  {
    id: 'tool-governance',
    name: 'Guardrails & Monitoring',
    role: 'Reliability Layer',
    reason:
      'Enforces human approval on sensitive actions, structured error handling, and clean handover documentation.',
  },
];

export const CV_EDUCATION: CvEntry[] = [
  {
    id: 'edu-engineering',
    period: 'Ongoing',
    title: 'Computer Science Track (NSI), Mathematics & Franco-American Dual Diploma',
    organization: 'Academic Track — France & US High School Diploma',
    details: [
      'Core focus on algorithms, data structures, Python engineering, web protocols, and applied mathematics.',
      'Bilingual technical communication across English and French environments.',
    ],
  },
];

export const CV_EXPERIENCES: CvEntry[] = [
  {
    id: 'exp-nexflow',
    period: '2026 — Present',
    title: 'Founder & Lead Automation Engineer — NexFlow',
    organization: 'NexFlow · AI Automation Studio',
    details: [
      'Architecting business process automations (n8n, APIs), RAG-powered AI assistants, and custom Python multi-agent systems.',
      'Delivering tested, documented, production-ready systems with optional ongoing monitoring via NexFlow Care.',
    ],
  },
  {
    id: 'exp-systems-rd',
    period: '2025 — 2026',
    title: 'Python Systems, Algorithmic Prototypes & Web Engineering',
    organization: 'Technical Prototypes & Open Builds',
    details: [
      'Built automated file/data classification workers, interactive Discord/Telegram bots, graph pathfinding engines, and responsive web applications.',
    ],
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  site: {
    brandName: 'NexFlow',
    navLabels: {
      apropos: 'Studio',
      services: 'Solutions',
      projets: 'Architecture',
      temoignages: 'Blueprints',
      contact: 'Contact',
      contactCta: 'Start a Project',
    },
    marqueeItems: [
      'NexFlow · AI Automation Studio',
      'NexFlow Automate · Workflow Orchestration',
      'NexFlow Intelligence · RAG & AI Assistants',
      'NexFlow Systems · Custom AI Agents',
      'Python & n8n Architectures',
      'API & Tool Integrations',
      'Human-in-the-Loop Guardrails',
      'NexFlow Care · Ongoing Monitoring',
    ],
    footerBio:
      'NexFlow — AI Automation Studio building intelligent workflows, RAG assistants, and custom AI systems for modern businesses.',
    footerLinks: {
      aproposLabel: 'Studio',
      servicesLabel: 'Solutions',
      projetsLabel: 'Architecture',
      topLabel: 'Back to top',
    },
  },
  hero: {
    roleBadge: 'NexFlow · AI Automation Studio',
    eyebrow: 'Automate Operations · Unlock Intelligence · Build What’s Next',
    headline: 'Building intelligent systems that move businesses forward.',
    subtitle: PROFILE_INFO.role,
    pitch: PROFILE_INFO.pitch,
    primaryCtaLabel: 'Book a Discovery Call',
    secondaryCtaLabel: 'Explore Solutions',
    canvasLabel: 'NexFlow Core · Interactive 3D System',
    canvasHint: 'Drag to inspect architecture',
    proofStats: HERO_PROOF_STATS,
  },
  about: {
    eyebrow: '01. About NexFlow',
    title: 'Engineering-first AI automation built for real business operations.',
    description:
      'NexFlow partners with growing teams to replace brittle manual processes with intelligent, resilient software systems. From n8n workflow orchestration to RAG knowledge assistants and multi-tool Python agents, every build is engineered, tested, and documented for long-term reliability.',
    values: ABOUT_VALUES,
    profile: {
      fullName: 'NexFlow',
      portraitImage: PROFILE_INFO.portraitImage,
      cardSubtitle: 'AI Automation Studio',
      cardTagline: 'Automate · Intelligence · Systems',
      formationLabel: 'Core Stack:',
      formationValue: 'n8n · Python · RAG · Custom APIs · Multi-Agent Systems',
      approachLabel: 'Delivery:',
      approachValue: 'End-to-end testing, technical docs & international remote delivery',
      printCvLabel: 'Print Overview',
      downloadCvLabel: 'Download Brief (.txt)',
    },
    skills: SKILLS_LIST,
    devTools: DEV_TOOLS,
  },
  services: {
    eyebrow: '02. Solutions & Pricing',
    title: 'Three specialized tiers tailored to your operational complexity.',
    subtitle:
      'Clear starting prices structured around measurable business value. All listed prices are starting prices depending on project complexity; hosting, third-party subscriptions, and API consumption are billed separately.',
    packages: SERVICE_PACKAGES,
  },
  projectsSection: {
    eyebrow: '03. Technical Prototypes & Architecture',
    title: 'Explore how NexFlow systems operate under the hood.',
    subtitle:
      'Interactive technical demonstrations and architectural prototypes illustrating our automation pipelines, RAG knowledge retrieval, and multi-agent orchestration.',
  },
  projects: INITIAL_PROJECTS,
  testimonialsSection: {
    eyebrow: '04. Operational Blueprints',
    title: 'From manual friction to autonomous execution.',
    subtitle:
      'Reference system architectures showing how each NexFlow tier resolves concrete operational bottlenecks.',
    transitionLabel: 'NexFlow Architecture',
  },
  testimonials: TESTIMONIALS,
  contactSection: {
    eyebrow: '05. Contact & Scoping',
    title: 'Ready to automate your operations with NexFlow?',
    subtitle:
      'Select a tier (NexFlow Automate, NexFlow Intelligence, NexFlow Systems, or NexFlow Care) or outline your workflow requirements to schedule a technical scoping call.',
    nameLabel: 'Your Name / Company',
    namePlaceholder: 'e.g. Alex Morgan — Acme Operations',
    emailInputLabel: 'Work Email',
    emailPlaceholder: 'alex@company.com',
    subjectLabel: 'Selected Solution or Scope',
    subjectPlaceholder: 'e.g. NexFlow Intelligence, Custom AI Agent, Workflow Audit',
    messageLabel: 'Describe your tools, bottlenecks, and goals',
    messagePlaceholder:
      'Share the tools in your stack (CRM, Notion, Slack, Discord, APIs), current manual processes, and what you want to automate...',
    submitLabel: 'Send Project Inquiry',
    directMailLabel: 'Send email directly',
  },
  contactInfo: {
    email: PROFILE_INFO.email,
    emailLabel: 'Direct Email',
    discordHandle: PROFILE_INFO.discordHandle,
    discordUrl: PROFILE_INFO.discordUrl,
    discordLabel: 'Discord (Fast Technical Sync)',
    locationText: PROFILE_INFO.location,
    locationLabel: 'Availability',
    platformsLabel: 'Channels & Profiles',
    githubUrl: PROFILE_INFO.githubUrl,
    githubLabel: 'GitHub',
    linkedinUrl: PROFILE_INFO.linkedinUrl,
    linkedinLabel: 'LinkedIn',
    maltUrl: PROFILE_INFO.maltUrl,
    maltLabel: 'Malt',
  },
  cvEducation: CV_EDUCATION,
  cvExperiences: CV_EXPERIENCES,
};
