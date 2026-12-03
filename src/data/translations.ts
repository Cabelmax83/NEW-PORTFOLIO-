import type { ProjectCategory, SiteContent } from '../types/portfolio';
import { DEFAULT_SITE_CONTENT } from './portfolioData';

export type SupportedLanguage = 'en' | 'fr' | 'es' | 'de';

export const SUPPORTED_LANGUAGES: {
  code: SupportedLanguage;
  label: string;
  shortLabel: string;
}[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'fr', label: 'Français', shortLabel: 'FR' },
  { code: 'es', label: 'Español', shortLabel: 'ES' },
  { code: 'de', label: 'Deutsch', shortLabel: 'DE' },
];

export interface UiStrings {
  languageLabel: string;
  nav: {
    primaryAria: string;
    mobileAria: string;
    home: string;
  };
  hero: {
    adminStudio: string;
    switchToLight: string;
    switchToDark: string;
    lightMode: string;
    darkMode: string;
    canvasAria: string;
  };
  about: {
    emblemAlt: string;
    briefTitle: string;
    briefOverviewHeading: string;
    briefCapabilitiesHeading: string;
    briefBackgroundHeading: string;
    briefExperienceHeading: string;
    briefStandardsHeading: string;
    briefStandard1: string;
    briefStandard2: string;
    briefFilename: string;
  };
  servicesCare: {
    badge: string;
    title: string;
    description: string;
    disclosure: string;
    ctaLabel: string;
    packageName: string;
    packagePrice: string;
  };
  projects: {
    filterAria: string;
    categoryLabels: Record<ProjectCategory, string>;
    manageDemos: string;
    prevPrototype: string;
    nextPrototype: string;
    swipeHint: string;
    previewAltPrefix: string;
    demoSingular: string;
    demoPlural: string;
    inspectDemos: string;
    edit: string;
  };
  lightbox: {
    editAdmin: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    emptyState: string;
    addDemoAdmin: string;
    stackPrefix: string;
    touchTip: string;
  };
  sandboxes: {
    autosort: {
      doneStatus: string;
      readyStatus: string;
      resetBtn: string;
      runBtn: string;
      routedBadge: string;
      queuedBadge: string;
    };
    assistant: {
      checksLabel: string;
      consoleTitle: string;
      verifiedPrefix: string;
      notePrefix: string;
      quizzes: {
        cmd: string;
        position: string;
        question: string;
        options: string[];
        correct: string;
        explanation: string;
      }[];
    };
    capacity: {
      manualLabel: string;
      minPerDayUnit: string;
      daysLabel: string;
      daysPerMonthUnit: string;
      monthlyTitle: string;
      annualTitle: string;
      hrsMoUnit: string;
      hrsYrUnit: string;
    };
    orbital: {
      pause: string;
      resume: string;
    };
  };
  contact: {
    defaultSubject: string;
    greeting: string;
    closing: string;
    copyEmailAria: string;
    copyDiscordAria: string;
    copy: string;
    copied: string;
    validatedPrefix: string;
    sendViaClient: string;
    openClientLink: string;
    validation: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
  };
  footer: {
    adminStudio: string;
    admin: string;
    backToTopAria: string;
  };
}

export const UI_STRINGS: Record<SupportedLanguage, UiStrings> = {
  en: {
    languageLabel: 'Language',
    nav: {
      primaryAria: 'Primary navigation',
      mobileAria: 'Mobile bottom navigation',
      home: 'Home',
    },
    hero: {
      adminStudio: 'Admin Studio',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      lightMode: 'Light mode',
      darkMode: 'Dark mode',
      canvasAria: 'Interactive 3D scene representing an intelligent AI automation core and orbital nodes',
    },
    about: {
      emblemAlt: 'NexFlow — AI Automation Studio visual emblem',
      briefTitle: 'NexFlow — AI Automation Studio Brief',
      briefOverviewHeading: '=== STUDIO OVERVIEW ===',
      briefCapabilitiesHeading: '=== CORE CAPABILITIES ===',
      briefBackgroundHeading: '=== BACKGROUND ===',
      briefExperienceHeading: '=== EXPERIENCE & PROTOTYPES ===',
      briefStandardsHeading: '=== DELIVERY STANDARDS ===',
      briefStandard1: '- Engineering: n8n orchestration, Python systems, RAG pipelines, custom API integrations',
      briefStandard2: '- Handover: Full testing, structured error handling, and technical documentation',
      briefFilename: 'NexFlow_Studio_Brief.txt',
    },
    servicesCare: {
      badge: 'Optional Maintenance Plan',
      title: 'NexFlow Care — Starting at €79/month',
      description:
        'Proactive workflow monitoring, ongoing maintenance, bug fixes within defined scope, performance oversight, minor adjustments, and a monthly system review.',
      disclosure:
        'All listed prices are starting prices depending on project complexity. Hosting, third-party subscriptions, and API consumption are billed separately.',
      ctaLabel: 'Add NexFlow Care',
      packageName: 'NexFlow Care',
      packagePrice: 'Starting at €79/month',
    },
    projects: {
      filterAria: 'Filter projects by capability domain',
      categoryLabels: {
        All: 'All',
        'Process Automation': 'Process Automation',
        'AI Assistants & RAG': 'AI Assistants & RAG',
        'Custom AI Systems': 'Custom AI Systems',
      },
      manageDemos: 'Manage demos (Admin)',
      prevPrototype: 'Previous prototype',
      nextPrototype: 'Next prototype',
      swipeHint: 'Swipe left / right',
      previewAltPrefix: 'Visual architecture preview of',
      demoSingular: 'demo',
      demoPlural: 'demos',
      inspectDemos: 'Inspect demos',
      edit: 'Edit',
    },
    lightbox: {
      editAdmin: 'Edit (Admin)',
      closeAria: 'Close demo modal',
      prevAria: 'Previous demo',
      nextAria: 'Next demo',
      emptyState: 'No multimedia demos have been published for this item yet.',
      addDemoAdmin: 'Add demo (Admin)',
      stackPrefix: 'Stack:',
      touchTip: 'Touch tip: swipe horizontally to switch demos, or swipe down to close.',
    },
    sandboxes: {
      autosort: {
        doneStatus: '5 inbound payloads classified, normalized, and routed to downstream APIs',
        readyStatus: '5 raw payloads queued for AI classification and deterministic routing',
        resetBtn: 'Reset Queue',
        runBtn: 'Run Pipeline',
        routedBadge: 'Routed via AI',
        queuedBadge: 'Queued',
      },
      assistant: {
        checksLabel: 'Simulation checks:',
        consoleTitle: 'NexFlow Assistant Console · Web / Discord / Telegram Prototype',
        verifiedPrefix: 'Verified (+25 pts): ',
        notePrefix: 'Architecture note: ',
        quizzes: [
          {
            cmd: '/rag retrieve',
            position: 'NexFlow Intelligence · Context-aware knowledge retrieval prototype',
            question:
              'An assistant receives a complex policy question not covered in the vector store. What should happen next?',
            options: [
              'Escalate to a human operator with context',
              'Fabricate an approximate answer',
              'Drop the conversation silently',
            ],
            correct: 'Escalate to a human operator with context',
            explanation:
              'NexFlow Intelligence pairs RAG confidence thresholds with clean human escalation so teams stay accurate.',
          },
          {
            cmd: '/agent guardrail',
            position: 'NexFlow Systems · Multi-tool agent architecture prototype',
            question:
              'Before executing a sensitive billing or database mutation via an AI agent, which guardrail is enforced?',
            options: [
              'Human-in-the-loop approval checkpoint',
              'Unrestricted autonomous execution',
              'Skip logging to save latency',
            ],
            correct: 'Human-in-the-loop approval checkpoint',
            explanation:
              'NexFlow Systems embeds explicit human approval gates and structured telemetry for sensitive operations.',
          },
        ],
      },
      capacity: {
        manualLabel: 'Manual workflow time per day:',
        minPerDayUnit: 'min/day',
        daysLabel: 'Active operating days per month:',
        daysPerMonthUnit: 'days/mo',
        monthlyTitle: 'Estimated monthly capacity reclaimed',
        annualTitle: 'Estimated annual capacity reclaimed',
        hrsMoUnit: 'hrs / mo',
        hrsYrUnit: 'hrs / yr',
      },
      orbital: {
        pause: 'Pause',
        resume: 'Resume',
      },
    },
    contact: {
      defaultSubject: 'NexFlow — AI Automation & Systems Inquiry',
      greeting: 'Hello',
      closing: 'Best regards,',
      copyEmailAria: 'Copy email address',
      copyDiscordAria: 'Copy Discord handle',
      copy: 'Copy',
      copied: 'Copied',
      validatedPrefix: 'Inquiry validated for',
      sendViaClient: 'Send it directly through your mail client:',
      openClientLink: 'Open in email client',
      validation: {
        name: 'Please enter your name (at least 2 characters).',
        email: 'Please enter a valid email address.',
        subject: 'Please enter a subject for your inquiry.',
        message: 'Your message must be at least 10 characters long.',
      },
    },
    footer: {
      adminStudio: 'Admin Studio',
      admin: 'Admin',
      backToTopAria: 'Scroll back to top',
    },
  },
  fr: {
    languageLabel: 'Langue',
    nav: {
      primaryAria: 'Navigation principale',
      mobileAria: 'Navigation tactile mobile',
      home: 'Accueil',
    },
    hero: {
      adminStudio: 'Studio Admin',
      switchToLight: 'Passer au mode clair',
      switchToDark: 'Passer au mode sombre',
      lightMode: 'Mode clair',
      darkMode: 'Mode sombre',
      canvasAria: 'Scène 3D interactive représentant un noyau d’automatisation IA et ses nœuds orbitaux',
    },
    about: {
      emblemAlt: 'NexFlow — Emblème visuel du studio d’automatisation IA',
      briefTitle: 'NexFlow — Présentation du Studio d’Automatisation IA',
      briefOverviewHeading: '=== PRÉSENTATION DU STUDIO ===',
      briefCapabilitiesHeading: '=== CAPACITÉS CLÉS ===',
      briefBackgroundHeading: '=== PARCOURS ===',
      briefExperienceHeading: '=== EXPÉRIENCE & PROTOTYPES ===',
      briefStandardsHeading: '=== STANDARDS DE LIVRAISON ===',
      briefStandard1: '- Ingénierie : orchestration n8n, systèmes Python, pipelines RAG, intégrations API sur mesure',
      briefStandard2: '- Livraison : tests complets, gestion structurée des erreurs et documentation technique',
      briefFilename: 'NexFlow_Presentation_Studio.txt',
    },
    servicesCare: {
      badge: 'Maintenance Optionnelle',
      title: 'NexFlow Care — À partir de 79 €/mois',
      description:
        'Surveillance proactive des workflows, maintenance continue, correction des anomalies dans le périmètre défini, suivi des performances, ajustements mineurs et revue mensuelle.',
      disclosure:
        'Tous les tarifs affichés sont des prix de départ selon la complexité du projet. L’hébergement, les abonnements tiers et la consommation d’API sont facturés séparément.',
      ctaLabel: 'Ajouter NexFlow Care',
      packageName: 'NexFlow Care',
      packagePrice: 'À partir de 79 €/mois',
    },
    projects: {
      filterAria: 'Filtrer les prototypes par domaine',
      categoryLabels: {
        All: 'Tous',
        'Process Automation': 'Automatisation',
        'AI Assistants & RAG': 'Assistants IA & RAG',
        'Custom AI Systems': 'Systèmes IA sur mesure',
      },
      manageDemos: 'Gérer les démos (Admin)',
      prevPrototype: 'Prototype précédent',
      nextPrototype: 'Prototype suivant',
      swipeHint: 'Glisser gauche / droite',
      previewAltPrefix: 'Aperçu d’architecture de',
      demoSingular: 'démo',
      demoPlural: 'démos',
      inspectDemos: 'Voir les démos',
      edit: 'Modifier',
    },
    lightbox: {
      editAdmin: 'Modifier (Admin)',
      closeAria: 'Fermer la fenêtre de démonstration',
      prevAria: 'Démonstration précédente',
      nextAria: 'Démonstration suivante',
      emptyState: 'Aucune démonstration multimédia n’est encore publiée pour cet élément.',
      addDemoAdmin: 'Ajouter une démo (Admin)',
      stackPrefix: 'Technologies :',
      touchTip: 'Astuce tactile : glissez horizontalement pour changer de démo, ou vers le bas pour fermer.',
    },
    sandboxes: {
      autosort: {
        doneStatus: '5 flux entrants classifiés, normalisés et routés vers les API cibles',
        readyStatus: '5 flux bruts en attente de classification IA et de routage déterministe',
        resetBtn: 'Réinitialiser',
        runBtn: 'Lancer le pipeline',
        routedBadge: 'Routé via IA',
        queuedBadge: 'En attente',
      },
      assistant: {
        checksLabel: 'Vérifications :',
        consoleTitle: 'Console Assistant NexFlow · Prototype Web / Discord / Telegram',
        verifiedPrefix: 'Validé (+25 pts) : ',
        notePrefix: 'Note d’architecture : ',
        quizzes: [
          {
            cmd: '/rag retrieve',
            position: 'NexFlow Intelligence · Prototype de recherche documentaire contextuelle',
            question:
              'Un assistant reçoit une question complexe absente de la base vectorielle. Quelle action doit suivre ?',
            options: [
              'Escalader vers un opérateur humain avec le contexte',
              'Inventer une réponse approximative',
              'Couper la conversation silencieusement',
            ],
            correct: 'Escalader vers un opérateur humain avec le contexte',
            explanation:
              'NexFlow Intelligence associe seuils de confiance RAG et escalade humaine propre pour garantir la fiabilité.',
          },
          {
            cmd: '/agent guardrail',
            position: 'NexFlow Systems · Prototype d’architecture multi-agents',
            question:
              'Avant d’exécuter une action sensible (facturation ou base de données) via un agent IA, quel garde-fou s’applique ?',
            options: [
              'Validation humaine explicite (Human-in-the-loop)',
              'Exécution autonome sans restriction',
              'Ignorer la journalisation pour gagner du temps',
            ],
            correct: 'Validation humaine explicite (Human-in-the-loop)',
            explanation:
              'NexFlow Systems intègre des points de validation humaine et une télémétrie structurée sur les opérations critiques.',
          },
        ],
      },
      capacity: {
        manualLabel: 'Temps manuel automatisable par jour :',
        minPerDayUnit: 'min/jour',
        daysLabel: 'Jours d’activité par mois :',
        daysPerMonthUnit: 'j/mois',
        monthlyTitle: 'Capacité mensuelle estimée libérée',
        annualTitle: 'Capacité annuelle estimée libérée',
        hrsMoUnit: 'h / mois',
        hrsYrUnit: 'h / an',
      },
      orbital: {
        pause: 'Pause',
        resume: 'Reprendre',
      },
    },
    contact: {
      defaultSubject: 'NexFlow — Demande d’automatisation & systèmes IA',
      greeting: 'Bonjour',
      closing: 'Cordialement,',
      copyEmailAria: 'Copier l’adresse e-mail',
      copyDiscordAria: 'Copier l’identifiant Discord',
      copy: 'Copier',
      copied: 'Copié',
      validatedPrefix: 'Demande préparée pour',
      sendViaClient: 'Envoyez-la directement via votre messagerie :',
      openClientLink: 'Ouvrir dans votre client mail',
      validation: {
        name: 'Veuillez indiquer votre nom (minimum 2 caractères).',
        email: 'Veuillez saisir une adresse e-mail valide.',
        subject: 'Veuillez préciser l’objet de votre demande.',
        message: 'Votre message doit contenir au moins 10 caractères.',
      },
    },
    footer: {
      adminStudio: 'Studio Admin',
      admin: 'Admin',
      backToTopAria: 'Remonter en haut de la page',
    },
  },
  es: {
    languageLabel: 'Idioma',
    nav: {
      primaryAria: 'Navegación principal',
      mobileAria: 'Navegación móvil inferior',
      home: 'Inicio',
    },
    hero: {
      adminStudio: 'Admin Studio',
      switchToLight: 'Cambiar a modo claro',
      switchToDark: 'Cambiar a modo oscuro',
      lightMode: 'Modo claro',
      darkMode: 'Modo oscuro',
      canvasAria: 'Escena 3D interactiva que representa un núcleo de automatización IA y nodos orbitales',
    },
    about: {
      emblemAlt: 'NexFlow — Emblema visual del estudio de automatización IA',
      briefTitle: 'NexFlow — Resumen del Estudio de Automatización IA',
      briefOverviewHeading: '=== RESUMEN DEL ESTUDIO ===',
      briefCapabilitiesHeading: '=== CAPACIDADES CLAVE ===',
      briefBackgroundHeading: '=== FORMACIÓN ===',
      briefExperienceHeading: '=== EXPERIENCIA Y PROTOTIPOS ===',
      briefStandardsHeading: '=== ESTÁNDARES DE ENTREGA ===',
      briefStandard1: '- Ingeniería: orquestación n8n, sistemas Python, pipelines RAG e integraciones API a medida',
      briefStandard2: '- Entrega: pruebas completas, manejo estructurado de errores y documentación técnica',
      briefFilename: 'NexFlow_Resumen_Estudio.txt',
    },
    servicesCare: {
      badge: 'Mantenimiento Opcional',
      title: 'NexFlow Care — Desde 79 €/mes',
      description:
        'Monitorización proactiva de flujos, mantenimiento continuo, corrección de errores dentro del alcance, control de rendimiento, ajustes menores y revisión mensual del sistema.',
      disclosure:
        'Todos los precios mostrados son precios iniciales según la complejidad del proyecto. El alojamiento, las suscripciones de terceros y el consumo de API se facturan por separado.',
      ctaLabel: 'Añadir NexFlow Care',
      packageName: 'NexFlow Care',
      packagePrice: 'Desde 79 €/mes',
    },
    projects: {
      filterAria: 'Filtrar prototipos por dominio',
      categoryLabels: {
        All: 'Todos',
        'Process Automation': 'Automatización',
        'AI Assistants & RAG': 'Asistentes IA & RAG',
        'Custom AI Systems': 'Sistemas IA a medida',
      },
      manageDemos: 'Gestionar demos (Admin)',
      prevPrototype: 'Prototipo anterior',
      nextPrototype: 'Siguiente prototipo',
      swipeHint: 'Desliza izquierda / derecha',
      previewAltPrefix: 'Vista previa de arquitectura de',
      demoSingular: 'demo',
      demoPlural: 'demos',
      inspectDemos: 'Ver demos',
      edit: 'Editar',
    },
    lightbox: {
      editAdmin: 'Editar (Admin)',
      closeAria: 'Cerrar ventana de demostración',
      prevAria: 'Demo anterior',
      nextAria: 'Siguiente demo',
      emptyState: 'Aún no se han publicado demostraciones multimedia para este elemento.',
      addDemoAdmin: 'Añadir demo (Admin)',
      stackPrefix: 'Tecnologías:',
      touchTip: 'Consejo táctil: desliza horizontalmente para cambiar de demo o hacia abajo para cerrar.',
    },
    sandboxes: {
      autosort: {
        doneStatus: '5 cargas entrantes clasificadas, normalizadas y enrutadas hacia APIs destino',
        readyStatus: '5 registros sin procesar listos para clasificación IA y enrutamiento determinista',
        resetBtn: 'Reiniciar cola',
        runBtn: 'Ejecutar flujo',
        routedBadge: 'Enrutado por IA',
        queuedBadge: 'En espera',
      },
      assistant: {
        checksLabel: 'Comprobaciones:',
        consoleTitle: 'Consola Asistente NexFlow · Prototipo Web / Discord / Telegram',
        verifiedPrefix: 'Verificado (+25 pts): ',
        notePrefix: 'Nota de arquitectura: ',
        quizzes: [
          {
            cmd: '/rag retrieve',
            position: 'NexFlow Intelligence · Prototipo de recuperación contextual de conocimiento',
            question:
              'Un asistente recibe una consulta compleja fuera de la base vectorial. ¿Qué debe ocurrir a continuación?',
            options: [
              'Escalar a un operador humano con contexto',
              'Inventar una respuesta aproximada',
              'Cerrar la conversación en silencio',
            ],
            correct: 'Escalar a un operador humano con contexto',
            explanation:
              'NexFlow Intelligence combina umbrales de confianza RAG con escalado humano fluido para mantener la precisión.',
          },
          {
            cmd: '/agent guardrail',
            position: 'NexFlow Systems · Prototipo de arquitectura multiagente',
            question:
              'Antes de ejecutar una acción sensible de facturación o base de datos mediante un agente IA, ¿qué control se aplica?',
            options: [
              'Aprobación humana explícita (Human-in-the-loop)',
              'Ejecución autónoma sin restricciones',
              'Omitir registros para ahorrar latencia',
            ],
            correct: 'Aprobación humana explícita (Human-in-the-loop)',
            explanation:
              'NexFlow Systems incorpora puntos de aprobación humana y telemetría estructurada en acciones críticas.',
          },
        ],
      },
      capacity: {
        manualLabel: 'Tiempo manual automatizable al día:',
        minPerDayUnit: 'min/día',
        daysLabel: 'Días operativos al mes:',
        daysPerMonthUnit: 'días/mes',
        monthlyTitle: 'Capacidad mensual estimada recuperada',
        annualTitle: 'Capacidad anual estimada recuperada',
        hrsMoUnit: 'h / mes',
        hrsYrUnit: 'h / año',
      },
      orbital: {
        pause: 'Pausar',
        resume: 'Reanudar',
      },
    },
    contact: {
      defaultSubject: 'NexFlow — Consulta sobre automatización y sistemas IA',
      greeting: 'Hola',
      closing: 'Saludos cordiales,',
      copyEmailAria: 'Copiar correo electrónico',
      copyDiscordAria: 'Copiar usuario de Discord',
      copy: 'Copiar',
      copied: 'Copiado',
      validatedPrefix: 'Consulta validada para',
      sendViaClient: 'Envíala directamente desde tu cliente de correo:',
      openClientLink: 'Abrir en cliente de correo',
      validation: {
        name: 'Por favor, introduce tu nombre (mínimo 2 caracteres).',
        email: 'Por favor, introduce un correo electrónico válido.',
        subject: 'Indica un asunto para tu consulta.',
        message: 'Tu mensaje debe tener al menos 10 caracteres.',
      },
    },
    footer: {
      adminStudio: 'Admin Studio',
      admin: 'Admin',
      backToTopAria: 'Volver arriba',
    },
  },
  de: {
    languageLabel: 'Sprache',
    nav: {
      primaryAria: 'Hauptnavigation',
      mobileAria: 'Mobile Navigationsleiste',
      home: 'Start',
    },
    hero: {
      adminStudio: 'Admin Studio',
      switchToLight: 'Zum hellen Modus wechseln',
      switchToDark: 'Zum dunklen Modus wechseln',
      lightMode: 'Heller Modus',
      darkMode: 'Dunkler Modus',
      canvasAria: 'Interaktive 3D-Szene eines intelligenten KI-Automatisierungskerns mit Orbitalknoten',
    },
    about: {
      emblemAlt: 'NexFlow — Visuelles Studio-Emblem für KI-Automatisierung',
      briefTitle: 'NexFlow — Studio-Profil für KI-Automatisierung',
      briefOverviewHeading: '=== STUDIO-ÜBERSICHT ===',
      briefCapabilitiesHeading: '=== KERNKOMPETENZEN ===',
      briefBackgroundHeading: '=== HINTERGRUND ===',
      briefExperienceHeading: '=== ERFAHRUNG & PROTOTYPEN ===',
      briefStandardsHeading: '=== QUALITÄTSSTANDARDS ===',
      briefStandard1: '- Engineering: n8n-Orchestrierung, Python-Systeme, RAG-Pipelines, maßgeschneiderte APIs',
      briefStandard2: '- Übergabe: Umfassende Tests, strukturiertes Error-Handling und technische Dokumentation',
      briefFilename: 'NexFlow_Studio_Profil.txt',
    },
    servicesCare: {
      badge: 'Optionale Wartung',
      title: 'NexFlow Care — Ab 79 €/Monat',
      description:
        'Proaktives Workflow-Monitoring, laufende Wartung, Fehlerbehebung im vereinbarten Rahmen, Performance-Überwachung, kleinere Anpassungen sowie ein monatlicher System-Review.',
      disclosure:
        'Alle genannten Preise sind Einstiegspreise abhängig von der Projektkomplexität. Hosting, Drittanbieter-Lizenzen und API-Nutzung werden separat abgerechnet.',
      ctaLabel: 'NexFlow Care wählen',
      packageName: 'NexFlow Care',
      packagePrice: 'Ab 79 €/Monat',
    },
    projects: {
      filterAria: 'Prototypen nach Fachbereich filtern',
      categoryLabels: {
        All: 'Alle',
        'Process Automation': 'Prozessautomatisierung',
        'AI Assistants & RAG': 'KI-Assistenten & RAG',
        'Custom AI Systems': 'Individuelle KI-Systeme',
      },
      manageDemos: 'Demos verwalten (Admin)',
      prevPrototype: 'Vorheriger Prototyp',
      nextPrototype: 'Nächster Prototyp',
      swipeHint: 'Links / rechts wischen',
      previewAltPrefix: 'Architekturvorschau von',
      demoSingular: 'Demo',
      demoPlural: 'Demos',
      inspectDemos: 'Demos ansehen',
      edit: 'Bearbeiten',
    },
    lightbox: {
      editAdmin: 'Bearbeiten (Admin)',
      closeAria: 'Demo-Fenster schließen',
      prevAria: 'Vorherige Demo',
      nextAria: 'Nächste Demo',
      emptyState: 'Für dieses Element wurden noch keine Multimedia-Demos veröffentlicht.',
      addDemoAdmin: 'Demo hinzufügen (Admin)',
      stackPrefix: 'Tech-Stack:',
      touchTip: 'Touch-Hinweis: Horizontal wischen zum Wechseln oder nach unten zum Schließen.',
    },
    sandboxes: {
      autosort: {
        doneStatus: '5 eingehende Payloads klassifiziert, normalisiert und an Ziel-APIs geroutet',
        readyStatus: '5 Roh-Payloads bereit für KI-Klassifizierung und deterministisches Routing',
        resetBtn: 'Zurücksetzen',
        runBtn: 'Pipeline starten',
        routedBadge: 'Per KI geroutet',
        queuedBadge: 'Warteschlange',
      },
      assistant: {
        checksLabel: 'Prüfungen:',
        consoleTitle: 'NexFlow Assistent-Konsole · Web / Discord / Telegram Prototyp',
        verifiedPrefix: 'Bestätigt (+25 Pkt.): ',
        notePrefix: 'Architekturhinweis: ',
        quizzes: [
          {
            cmd: '/rag retrieve',
            position: 'NexFlow Intelligence · Prototyp für kontextbezogene Wissenssuche',
            question:
              'Ein Assistent erhält eine komplexe Richtlinienfrage außerhalb des Vektorspeichers. Was sollte als Nächstes passieren?',
            options: [
              'Mit Kontext an einen Menschen eskalieren',
              'Eine ungefähre Antwort erfinden',
              'Die Konversation kommentarlos beenden',
            ],
            correct: 'Mit Kontext an einen Menschen eskalieren',
            explanation:
              'NexFlow Intelligence kombiniert RAG-Konfidenzschwellen mit sauberer menschlicher Eskalation für höchste Genauigkeit.',
          },
          {
            cmd: '/agent guardrail',
            position: 'NexFlow Systems · Multi-Agenten-Architektur-Prototyp',
            question:
              'Welcher Schutzmechanismus greift vor kritischen Abrechnungs- oder Datenbankänderungen durch einen KI-Agenten?',
            options: [
              'Menschliche Freigabe (Human-in-the-loop)',
              'Uneingeschränkte autonome Ausführung',
              'Protokollierung für geringere Latenz abschalten',
            ],
            correct: 'Menschliche Freigabe (Human-in-the-loop)',
            explanation:
              'NexFlow Systems integriert explizite Freigabepunkte und strukturiertes Logging für sensible Aktionen.',
          },
        ],
      },
      capacity: {
        manualLabel: 'Automatisierbarer manueller Aufwand pro Tag:',
        minPerDayUnit: 'Min./Tag',
        daysLabel: 'Aktive Arbeitstage pro Monat:',
        daysPerMonthUnit: 'Tage/Mon.',
        monthlyTitle: 'Geschätzte monatliche Zeitersparnis',
        annualTitle: 'Geschätzte jährliche Zeitersparnis',
        hrsMoUnit: 'Std. / Mon.',
        hrsYrUnit: 'Std. / Jahr',
      },
      orbital: {
        pause: 'Pause',
        resume: 'Fortsetzen',
      },
    },
    contact: {
      defaultSubject: 'NexFlow — Anfrage zu KI-Automatisierung & Systemen',
      greeting: 'Hallo',
      closing: 'Mit freundlichen Grüßen,',
      copyEmailAria: 'E-Mail-Adresse kopieren',
      copyDiscordAria: 'Discord-Handle kopieren',
      copy: 'Kopieren',
      copied: 'Kopiert',
      validatedPrefix: 'Anfrage geprüft für',
      sendViaClient: 'Direkt über Ihr E-Mail-Programm versenden:',
      openClientLink: 'Im E-Mail-Client öffnen',
      validation: {
        name: 'Bitte geben Sie Ihren Namen ein (mindestens 2 Zeichen).',
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        subject: 'Bitte geben Sie einen Betreff für Ihre Anfrage an.',
        message: 'Ihre Nachricht muss mindestens 10 Zeichen lang sein.',
      },
    },
    footer: {
      adminStudio: 'Admin Studio',
      admin: 'Admin',
      backToTopAria: 'Nach oben scrollen',
    },
  },
};

export const LOCALIZED_SITE_CONTENT: Record<SupportedLanguage, SiteContent> = {
  en: DEFAULT_SITE_CONTENT,
  fr: {
    ...DEFAULT_SITE_CONTENT,
    site: {
      brandName: 'NexFlow',
      navLabels: {
        apropos: 'Studio',
        services: 'Offres',
        projets: 'Architecture',
        temoignages: 'Modèles',
        contact: 'Contact',
        contactCta: 'Démarrer un projet',
      },
      marqueeItems: [
        'NexFlow · Studio d’Automatisation IA',
        'NexFlow Automate · Orchestration de Workflows',
        'NexFlow Intelligence · RAG & Assistants IA',
        'NexFlow Systems · Agents IA sur Mesure',
        'Architectures Python & n8n',
        'Intégrations API & Outils Métier',
        'Validation Humaine & Garde-fous',
        'NexFlow Care · Suivi Continu',
      ],
      footerBio:
        'NexFlow — Studio d’Automatisation IA concevant des workflows intelligents, des assistants RAG et des systèmes IA sur mesure pour les entreprises.',
      footerLinks: {
        aproposLabel: 'Studio',
        servicesLabel: 'Offres',
        projetsLabel: 'Architecture',
        topLabel: 'Haut de page',
      },
    },
    hero: {
      roleBadge: 'NexFlow · Studio d’Automatisation IA',
      eyebrow: 'Automatiser les opérations · Libérer l’intelligence · Construire la suite',
      headline: 'Concevoir des systèmes intelligents qui font avancer les entreprises.',
      subtitle: 'Studio d’Automatisation IA — Workflows intelligents, Assistants & Systèmes sur mesure',
      pitch:
        'NexFlow conçoit des pipelines d’automatisation intelligents, des assistants IA propulsés par RAG et des systèmes multi-agents sur mesure pour éliminer les frictions opérationnelles et fiabiliser votre exécution.',
      primaryCtaLabel: 'Planifier un échange',
      secondaryCtaLabel: 'Découvrir les offres',
      canvasLabel: 'NexFlow Core · Système 3D interactif',
      canvasHint: 'Glisser pour inspecter l’architecture',
      proofStats: [
        {
          value: '3 Offres Clés',
          label: 'Des engagements structurés, du workflow automatisé aux systèmes IA complexes',
        },
        {
          value: 'n8n + Python',
          label: 'Orchestration API résiliente, gestion d’erreurs et déploiement propre',
        },
        {
          value: 'RAG & Agents',
          label: 'Bases documentaires contextuelles, traitement de documents et escalade humaine',
        },
        {
          value: 'Sur Mesure',
          label: 'Tarifs de départ transparents avec documentation technique et passation complète',
        },
      ],
    },
    about: {
      ...DEFAULT_SITE_CONTENT.about,
      eyebrow: '01. À propos de NexFlow',
      title: 'Une ingénierie d’automatisation IA pensée pour les opérations réelles.',
      description:
        'NexFlow accompagne les entreprises pour remplacer les processus manuels fragiles par des systèmes logiciels intelligents et fiables. De l’orchestration n8n aux assistants RAG et agents Python multi-outils, chaque solution est testée et documentée.',
      values: [
        {
          title: 'Précision Opérationnelle',
          description:
            'Chaque workflow cible un blocage concret : ressaisies manuelles, données dispersées et tris répétitifs.',
        },
        {
          title: 'Fiabilité en Production',
          description:
            'Validation des données, mécanismes de reprise, journaux d’exécution et validation humaine sur les actions sensibles.',
        },
        {
          title: 'Périmètre Transparent',
          description:
            'Tarifs de départ clairs, documentation technique complète et séparation transparente des coûts API et d’hébergement.',
        },
      ],
      profile: {
        ...DEFAULT_SITE_CONTENT.about.profile,
        cardSubtitle: 'Studio d’Automatisation IA',
        cardTagline: 'Automate · Intelligence · Systems',
        formationLabel: 'Stack clé :',
        formationValue: 'n8n · Python · RAG · APIs sur mesure · Systèmes multi-agents',
        approachLabel: 'Livraison :',
        approachValue: 'Tests complets, documentation technique et accompagnement international à distance',
        printCvLabel: 'Imprimer la fiche',
        downloadCvLabel: 'Télécharger (.txt)',
      },
      skills: [
        {
          id: 'skill-orchestration',
          name: 'Orchestration de Workflows',
          domain: 'NexFlow Automate',
          context:
            'Pipelines n8n sur mesure, routage webhook, connecteurs API, synthèse IA et gestion déterministe des erreurs.',
          highlights: ['n8n', 'APIs REST', 'Webhooks'],
        },
        {
          id: 'skill-rag',
          name: 'RAG & Bases de Connaissances',
          domain: 'NexFlow Intelligence',
          context:
            'Indexation documentaire, recherche sémantique, assistants IA contextuels et escalade humaine sur Web, Discord et Telegram.',
          highlights: ['RAG', 'Bases de savoir', 'Support IA'],
        },
        {
          id: 'skill-agents',
          name: 'Ingénierie Multi-Agents',
          domain: 'NexFlow Systems',
          context:
            'Architectures avancées Python et n8n avec agents multi-outils, validation humaine, logs et supervision.',
          highlights: ['Python', 'Agents IA', 'Garde-fous'],
        },
        {
          id: 'skill-reliability',
          name: 'Déploiement & Suivi',
          domain: 'Fiabilité & Continuité',
          context:
            'Tests approfondis, documentation technique claire, mise en production et maintenance optionnelle NexFlow Care.',
          highlights: ['Tests QA', 'Documentation', 'NexFlow Care'],
        },
      ],
      devTools: [
        {
          id: 'tool-n8n',
          name: 'n8n & Passerelles API',
          role: 'Couche Processus',
          reason:
            'Relie vos CRM, messageries, bases de données et webhooks avec journaux clairs et reprises automatiques.',
        },
        {
          id: 'tool-python',
          name: 'Python & Agents Sur Mesure',
          role: 'Couche Intelligence',
          reason:
            'Analyse documentaire, pipelines RAG dédiés, agents décisionnels multi-outils et services backend sur mesure.',
        },
        {
          id: 'tool-channels',
          name: 'Web, Discord & Telegram',
          role: 'Couche Interface',
          reason:
            'Déploie vos assistants directement sur votre site web client ou dans les canaux internes de vos équipes.',
        },
        {
          id: 'tool-governance',
          name: 'Garde-fous & Monitoring',
          role: 'Couche Fiabilité',
          reason:
            'Impose une approbation humaine sur les actions critiques, la gestion d’erreurs et une documentation complète.',
        },
      ],
    },
    services: {
      eyebrow: '02. Offres & Tarifs',
      title: 'Trois offres structurées selon la complexité de vos opérations.',
      subtitle:
        'Des tarifs de départ transparents centrés sur l’impact opérationnel. Tous les tarifs indiqués sont des prix de départ selon la complexité ; l’hébergement, les abonnements tiers et la consommation d’API sont facturés séparément.',
      packages: [
        {
          id: 'offer-nexflow-automate',
          name: 'NexFlow Automate',
          price: 'Dès 199 €',
          tagline: 'Offre 01 · Automatisation des processus métier',
          content:
            'Automatisez vos opérations répétitives, connectez vos outils et fluidifiez vos workflows.',
          deliverables: [
            'Développement de workflows n8n sur mesure & intégrations API / outils tiers',
            'Gestion et qualification des leads, notifications et relances automatisées',
            'Classification intelligente des données, traitement et synthèse IA',
            'Gestion des erreurs, optimisation, tests, documentation et déploiement',
            'Exemples : automatisation CRM, gestion de leads, synchro de données, administratif',
          ],
          highlighted: false,
          ctaLabel: 'Démarrer avec Automate',
        },
        {
          id: 'offer-nexflow-intelligence',
          name: 'NexFlow Intelligence',
          price: 'Dès 399 €',
          tagline: 'Offre 02 · Assistants IA & Solutions Intelligentes',
          content:
            'Transformez la connaissance de votre entreprise en expériences IA intelligentes et fiables.',
          deliverables: [
            'Développement d’assistants IA sur mesure & Retrieval-Augmented Generation (RAG)',
            'Traitement intelligent de documents et bases de connaissances dédiées',
            'Assistants support client IA intégrés sur Site web, Discord et Telegram',
            'Recherche contextuelle d’informations avec escalade humaine si nécessaire',
            'Tests, documentation et déploiement (support, base interne, chatbots)',
          ],
          highlighted: true,
          ctaLabel: 'Déployer Intelligence',
        },
        {
          id: 'offer-nexflow-systems',
          name: 'NexFlow Systems',
          price: 'Dès 699 €',
          tagline: 'Offre 03 · Systèmes IA avancés & Développement sur mesure',
          content:
            'Concevez et déployez des systèmes IA avancés adaptés aux opérations critiques de votre entreprise.',
          deliverables: [
            'Développement d’agents IA sur mesure & architectures avancées Python et n8n',
            'Intégrations multi-outils, APIs personnalisées et processus métier complexes',
            'Workflows décisionnels avancés avec approbation humaine pour actions sensibles',
            'Monitoring, journalisation, gestion d’erreurs, tests et documentation technique',
            'Exemples : systèmes multi-agents, outils IA sur mesure, automatisation de bout en bout',
          ],
          highlighted: false,
          ctaLabel: 'Concevoir Systems',
        },
      ],
    },
    projectsSection: {
      eyebrow: '03. Prototypes Techniques & Architecture',
      title: 'Découvrez comment fonctionnent les systèmes NexFlow en profondeur.',
      subtitle:
        'Démonstrations techniques interactives et prototypes d’architecture illustrant nos pipelines d’automatisation, moteurs RAG et systèmes multi-agents.',
    },
    projects: [
      {
        ...DEFAULT_SITE_CONTENT.projects[0],
        title: 'NexFlow Automate — Pipeline de qualification & synchro CRM',
        summary:
          'Prototype technique orchestrant la réception de leads, la classification IA, les relances automatisées et la synchronisation CRM bidirectionnelle.',
        framingLine:
          'Prototype · Architecture : Réception Webhook → Synthèse & scoring IA → Synchro CRM, alertes Slack/e-mail et gestion structurée des erreurs.',
        description:
          'Démonstration technique basée sur n8n et des workers Python : chaque donnée entrante est validée, enrichie par synthèse IA, routée vers le bon destinataire et journalisée avec alerte en cas de panne API.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[0].demos[0],
            title: 'Prototype interactif — Classification & Routage',
            caption:
              'Simulez en direct la classification automatique, la normalisation et le routage de flux entrants.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[0].demos[1],
            title: 'Topologie système NexFlow Automate',
            caption:
              'Architecture modulaire n8n et API avec gestion d’erreurs et routage déterministe.',
          },
        ],
      },
      {
        ...DEFAULT_SITE_CONTENT.projects[1],
        title: 'NexFlow Intelligence — Base de connaissances RAG & Support',
        summary:
          'Prototype technique transformant vos PDF, procédures et documentations en assistant contextuel avec escalade humaine.',
        framingLine:
          'Prototype · Architecture : Découpage & vectorisation → Recherche hybride (RAG) → Réponses sourcées sur Web, Discord & Telegram avec escalade.',
        description:
          'Démonstration technique de Retrieval-Augmented Generation (RAG) : les documents internes sont indexés pour fournir des réponses sourcées et transférer les cas complexes à un humain.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[1].demos[0],
            title: 'Prototype interactif — Console RAG & Escalade',
            caption:
              'Testez le routage de commandes, la recherche contextuelle et les seuils d’escalade humaine.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[1].demos[1],
            title: 'Noyau documentaire NexFlow Intelligence',
            caption:
              'Architecture de recherche contextuelle reliant vos bases internes à vos canaux utilisateurs.',
          },
        ],
      },
      {
        ...DEFAULT_SITE_CONTENT.projects[2],
        title: 'NexFlow Systems — Orchestrateur multi-agents & APIs',
        summary:
          'Prototype d’architecture combinant agents Python, couche d’exécution n8n, APIs sur mesure, validation humaine et journalisation complète.',
        framingLine:
          'Prototype · Architecture : Planificateur multi-outils → Exécution API → Validation humaine pour actions sensibles, logs et modélisation de capacité.',
        description:
          'Démonstration technique d’un système multi-agents : des modules spécialisés orchestrent des opérations complexes tout en exigeant une validation humaine avant toute action critique.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[2].demos[0],
            title: 'Outil interactif — Estimateur de capacité opérationnelle',
            caption:
              'Estimez le volume d’heures mensuelles libérées lorsque vos processus manuels sont automatisés.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[2].demos[1],
            title: 'Architecture multicouche NexFlow Systems',
            caption:
              'Architecture Python et n8n avec gouvernance humaine et supervision continue.',
          },
        ],
      },
    ],
    testimonialsSection: {
      eyebrow: '04. Schémas Opérationnels',
      title: 'De la friction manuelle à l’exécution autonome.',
      subtitle:
        'Architectures de référence illustrant comment chaque offre NexFlow résout des goulots d’étranglement concrets.',
      transitionLabel: 'Architecture NexFlow',
    },
    testimonials: [
      {
        id: 'blueprint-automate',
        author: 'Schéma Directeur 01',
        role: 'Opérations, CRM & Gestion de Leads',
        context: 'NexFlow Automate',
        before:
          'Blocage : Outils fragmentés, qualification manuelle des demandes, relances tardives et copier-coller sujets aux erreurs.',
        after:
          'Architecture NexFlow : Pipelines n8n + API avec classification IA, routage instantané, suivis automatiques et gestion d’erreurs.',
        timeSaved: 'Dès 199 €',
      },
      {
        id: 'blueprint-intelligence',
        author: 'Schéma Directeur 02',
        role: 'Support Client & Savoir Interne',
        context: 'NexFlow Intelligence',
        before:
          'Blocage : Questions répétitives au support, PDF éparpillés et perte de temps à chercher l’information dans la documentation.',
        after:
          'Architecture NexFlow : Assistants RAG sur mesure déployés sur Site web, Discord ou Telegram avec réponses sourcées et escalade humaine.',
        timeSaved: 'Dès 399 €',
      },
      {
        id: 'blueprint-systems',
        author: 'Schéma Directeur 03',
        role: 'Opérations Complexes & Outils Sur Mesure',
        context: 'NexFlow Systems',
        before:
          'Blocage : Décisions multi-étapes reliant APIs propriétaires, bases externes et actions sensibles exigeant un contrôle strict.',
        after:
          'Architecture NexFlow : Agents IA multi-outils Python + n8n avec approbation humaine, logs structurés et monitoring continu.',
        timeSaved: 'Dès 699 €',
      },
    ],
    contactSection: {
      eyebrow: '05. Contact & Cadrage',
      title: 'Prêt à automatiser vos opérations avec NexFlow ?',
      subtitle:
        'Sélectionnez une offre (NexFlow Automate, NexFlow Intelligence, NexFlow Systems ou NexFlow Care) ou décrivez vos besoins pour planifier un cadrage technique.',
      nameLabel: 'Votre nom / entreprise',
      namePlaceholder: 'Ex. Camille Martin — Horizon Ops',
      emailInputLabel: 'E-mail professionnel',
      emailPlaceholder: 'camille@entreprise.com',
      subjectLabel: 'Offre ou périmètre souhaité',
      subjectPlaceholder: 'Ex. NexFlow Intelligence, Agent IA sur mesure, Audit workflows',
      messageLabel: 'Décrivez vos outils, blocages et objectifs',
      messagePlaceholder:
        'Indiquez vos outils actuels (CRM, Notion, Slack, Discord, APIs), les tâches manuelles à supprimer et vos priorités...',
      submitLabel: 'Envoyer la demande',
      directMailLabel: 'Écrire directement par e-mail',
    },
    contactInfo: {
      ...DEFAULT_SITE_CONTENT.contactInfo,
      emailLabel: 'E-mail direct',
      discordLabel: 'Discord (Échange technique rapide)',
      locationText: 'International · Intervention à distance',
      locationLabel: 'Zone d’intervention',
      platformsLabel: 'Canaux & Profils',
    },
  },
  es: {
    ...DEFAULT_SITE_CONTENT,
    site: {
      brandName: 'NexFlow',
      navLabels: {
        apropos: 'Estudio',
        services: 'Soluciones',
        projets: 'Arquitectura',
        temoignages: 'Modelos',
        contact: 'Contacto',
        contactCta: 'Iniciar proyecto',
      },
      marqueeItems: [
        'NexFlow · Estudio de Automatización IA',
        'NexFlow Automate · Orquestación de Flujos',
        'NexFlow Intelligence · RAG y Asistentes IA',
        'NexFlow Systems · Agentes IA a Medida',
        'Arquitecturas Python y n8n',
        'Integraciones API y Herramientas',
        'Supervisión Humana y Control',
        'NexFlow Care · Monitoreo Continuo',
      ],
      footerBio:
        'NexFlow — Estudio de Automatización IA que diseña flujos inteligentes, asistentes RAG y sistemas IA a medida para empresas.',
      footerLinks: {
        aproposLabel: 'Estudio',
        servicesLabel: 'Soluciones',
        projetsLabel: 'Arquitectura',
        topLabel: 'Subir',
      },
    },
    hero: {
      roleBadge: 'NexFlow · Estudio de Automatización IA',
      eyebrow: 'Automatiza operaciones · Desbloquea inteligencia · Construye el futuro',
      headline: 'Sistemas inteligentes que impulsan el crecimiento de tu negocio.',
      subtitle: 'Estudio de Automatización IA — Flujos inteligentes, Asistentes y Sistemas a medida',
      pitch:
        'NexFlow diseña pipelines de automatización inteligentes, asistentes IA con tecnología RAG y sistemas multiagente a medida para eliminar cuellos de botella y escalar la ejecución operativa.',
      primaryCtaLabel: 'Agendar consulta',
      secondaryCtaLabel: 'Ver soluciones',
      canvasLabel: 'NexFlow Core · Sistema 3D interactivo',
      canvasHint: 'Arrastra para inspeccionar',
      proofStats: [
        {
          value: '3 Niveles',
          label: 'Soluciones estructuradas desde automatización de procesos hasta sistemas IA a medida',
        },
        {
          value: 'n8n + Python',
          label: 'Orquestación API resiliente, manejo de errores y despliegue limpio',
        },
        {
          value: 'RAG y Agentes',
          label: 'Bases de conocimiento contextuales, análisis documental y escalado humano',
        },
        {
          value: 'A Medida',
          label: 'Precios iniciales transparentes con documentación técnica y entrega completa',
        },
      ],
    },
    about: {
      ...DEFAULT_SITE_CONTENT.about,
      eyebrow: '01. Sobre NexFlow',
      title: 'Ingeniería de automatización IA diseñada para operaciones reales.',
      description:
        'NexFlow colabora con empresas en crecimiento para sustituir procesos manuales frágiles por software inteligente y confiable. Desde flujos en n8n hasta asistentes RAG y agentes Python multiherramienta, cada sistema se prueba y documenta.',
      values: [
        {
          title: 'Precisión Operativa',
          description:
            'Cada flujo se construye alrededor de cuellos de botella reales: tareas manuales, datos dispersos y clasificación repetitiva.',
        },
        {
          title: 'Fiabilidad en Producción',
          description:
            'Validación estructurada, reintentos automáticos, registro de eventos y aprobación humana para acciones críticas.',
        },
        {
          title: 'Alcance Transparente',
          description:
            'Precios iniciales claros, documentación técnica completa y separación transparente de costes de API y alojamiento.',
        },
      ],
      profile: {
        ...DEFAULT_SITE_CONTENT.about.profile,
        cardSubtitle: 'Estudio de Automatización IA',
        cardTagline: 'Automate · Intelligence · Systems',
        formationLabel: 'Stack principal:',
        formationValue: 'n8n · Python · RAG · APIs a medida · Sistemas multiagente',
        approachLabel: 'Entrega:',
        approachValue: 'Pruebas integrales, documentación técnica y servicio remoto internacional',
        printCvLabel: 'Imprimir perfil',
        downloadCvLabel: 'Descargar (.txt)',
      },
      skills: [
        {
          id: 'skill-orchestration',
          name: 'Orquestación de Flujos',
          domain: 'NexFlow Automate',
          context:
            'Pipelines personalizados en n8n, webhooks, conectores API, resumen con IA y recuperación determinista de errores.',
          highlights: ['n8n', 'APIs REST', 'Webhooks'],
        },
        {
          id: 'skill-rag',
          name: 'RAG y Bases de Conocimiento',
          domain: 'NexFlow Intelligence',
          context:
            'Ingesta documental, búsqueda semántica, asistentes IA contextuales y escalado humano en Web, Discord y Telegram.',
          highlights: ['RAG', 'Bases de saber', 'Soporte IA'],
        },
        {
          id: 'skill-agents',
          name: 'Ingeniería Multiagente',
          domain: 'NexFlow Systems',
          context:
            'Arquitecturas avanzadas en Python y n8n con agentes multiherramienta, puntos de aprobación, logs y monitoreo.',
          highlights: ['Python', 'Agentes IA', 'Control'],
        },
        {
          id: 'skill-reliability',
          name: 'Despliegue y Cuidado',
          domain: 'Operación Continua',
          context:
            'Pruebas de calidad, documentación técnica clara, puesta en producción y mantenimiento opcional NexFlow Care.',
          highlights: ['Testing QA', 'Documentación', 'NexFlow Care'],
        },
      ],
      devTools: [
        {
          id: 'tool-n8n',
          name: 'n8n y Puentes API',
          role: 'Capa de Procesos',
          reason:
            'Conecta CRMs, mensajería, bases de datos y webhooks con registros transparentes y políticas de reintento.',
        },
        {
          id: 'tool-python',
          name: 'Python y Agentes a Medida',
          role: 'Capa de Inteligencia',
          reason:
            'Impulsa el procesamiento documental, pipelines RAG, agentes de decisión y servicios backend personalizados.',
        },
        {
          id: 'tool-channels',
          name: 'Web, Discord y Telegram',
          role: 'Capa de Interfaz',
          reason:
            'Despliega asistentes directamente en sitios web de clientes o en canales internos del equipo.',
        },
        {
          id: 'tool-governance',
          name: 'Control y Monitorización',
          role: 'Capa de Fiabilidad',
          reason:
            'Garantiza aprobación humana en acciones sensibles, manejo estructurado de errores y documentación clara.',
        },
      ],
    },
    services: {
      eyebrow: '02. Soluciones y Precios',
      title: 'Tres niveles especializados según tu complejidad operativa.',
      subtitle:
        'Precios iniciales claros enfocados en valor real. Todos los precios indicados son precios iniciales según la complejidad del proyecto; el alojamiento, suscripciones de terceros y consumo de API se facturan por separado.',
      packages: [
        {
          id: 'offer-nexflow-automate',
          name: 'NexFlow Automate',
          price: 'Desde 199 €',
          tagline: 'Oferta 01 · Automatización de procesos empresariales',
          content:
            'Automatiza operaciones repetitivas, conecta tus herramientas y agiliza tus flujos de trabajo.',
          deliverables: [
            'Desarrollo de flujos n8n a medida e integraciones con APIs y terceros',
            'Gestión y cualificación de leads, notificaciones y seguimientos automáticos',
            'Clasificación inteligente de datos, procesamiento de texto y resúmenes IA',
            'Manejo de errores, optimización, pruebas, documentación y despliegue',
            'Ejemplos: automatización CRM, gestión de leads, sincronización y administración',
          ],
          highlighted: false,
          ctaLabel: 'Empezar con Automate',
        },
        {
          id: 'offer-nexflow-intelligence',
          name: 'NexFlow Intelligence',
          price: 'Desde 399 €',
          tagline: 'Oferta 02 · Asistentes IA y Soluciones Inteligentes',
          content:
            'Convierte el conocimiento de tu empresa en experiencias de IA inteligentes y contextuales.',
          deliverables: [
            'Desarrollo de asistentes IA a medida y Retrieval-Augmented Generation (RAG)',
            'Procesamiento inteligente de documentos y bases de conocimiento propias',
            'Asistentes de soporte IA integrados en Sitio Web, Discord y Telegram',
            'Recuperación contextual de información con escalado humano cuando sea necesario',
            'Pruebas, documentación y despliegue (soporte, conocimiento interno, bots)',
          ],
          highlighted: true,
          ctaLabel: 'Desplegar Intelligence',
        },
        {
          id: 'offer-nexflow-systems',
          name: 'NexFlow Systems',
          price: 'Desde 699 €',
          tagline: 'Oferta 03 · Sistemas IA avanzados y Desarrollo a medida',
          content:
            'Diseña y construye sistemas avanzados impulsados por IA adaptados a tus operaciones.',
          deliverables: [
            'Desarrollo de agentes IA a medida y arquitecturas avanzadas Python + n8n',
            'Integraciones multiherramienta, APIs personalizadas y procesos complejos',
            'Flujos de decisión avanzados con aprobación humana en acciones sensibles',
            'Monitorización, registro, manejo de errores, pruebas y documentación técnica',
            'Ejemplos: sistemas multiagente, herramientas IA a medida, automatización integral',
          ],
          highlighted: false,
          ctaLabel: 'Diseñar Systems',
        },
      ],
    },
    projectsSection: {
      eyebrow: '03. Prototipos Técnicos y Arquitectura',
      title: 'Explora cómo operan los sistemas de NexFlow por dentro.',
      subtitle:
        'Demostraciones técnicas interactivas y prototipos de arquitectura que ilustran nuestros pipelines, sistemas RAG y orquestación multiagente.',
    },
    projects: [
      {
        ...DEFAULT_SITE_CONTENT.projects[0],
        title: 'NexFlow Automate — Pipeline de cualificación y sincronización CRM',
        summary:
          'Prototipo técnico que orquesta la entrada de leads, clasificación IA, seguimientos automáticos y sincronización CRM bidireccional.',
        framingLine:
          'Prototipo · Arquitectura: Entrada Webhook → Resumen y puntuación IA → Sincronización CRM, alertas y gestión estructurada de errores.',
        description:
          'Demostración técnica con n8n y workers en Python: cada carga entrante se valida, enriquece con resúmenes IA, enruta al responsable y registra con alertas ante fallos.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[0].demos[0],
            title: 'Prototipo interactivo — Clasificación y Enrutamiento',
            caption:
              'Ejecuta una simulación en vivo de clasificación, normalización y enrutamiento automático.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[0].demos[1],
            title: 'Topología de sistema NexFlow Automate',
            caption:
              'Arquitectura modular n8n y API con control de errores y enrutamiento determinista.',
          },
        ],
      },
      {
        ...DEFAULT_SITE_CONTENT.projects[1],
        title: 'NexFlow Intelligence — Base de conocimiento RAG y Soporte',
        summary:
          'Prototipo técnico que transforma PDFs, procedimientos y manuales internos en un asistente contextual con escalado humano.',
        framingLine:
          'Prototipo · Arquitectura: Segmentación y vectores → Búsqueda híbrida (RAG) → Respuestas con fuentes en Web, Discord y Telegram con escalado.',
        description:
          'Demostración técnica de Retrieval-Augmented Generation (RAG): los documentos internos se indexan para ofrecer respuestas verificadas y escalar casos complejos.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[1].demos[0],
            title: 'Prototipo interactivo — Consola RAG y Escalado',
            caption:
              'Prueba el enrutamiento de comandos, búsqueda contextual y umbrales de escalado humano.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[1].demos[1],
            title: 'Núcleo de conocimiento NexFlow Intelligence',
            caption:
              'Arquitectura contextual que conecta bases documentales con canales de atención reales.',
          },
        ],
      },
      {
        ...DEFAULT_SITE_CONTENT.projects[2],
        title: 'NexFlow Systems — Orquestador multiagente y APIs',
        summary:
          'Prototipo arquitectónico que combina agentes Python, ejecución en n8n, APIs personalizadas, aprobación humana y telemetría.',
        framingLine:
          'Prototipo · Arquitectura: Planificador multiherramienta → Ejecución API → Aprobación humana para acciones sensibles y modelado de capacidad.',
        description:
          'Demostración técnica de un sistema multiagente: módulos especializados ejecutan operaciones complejas exigiendo aprobación humana antes de cambios críticos.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[2].demos[0],
            title: 'Herramienta interactiva — Estimador de capacidad operativa',
            caption:
              'Calcula las horas mensuales recuperadas al automatizar procesos manuales repetitivos.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[2].demos[1],
            title: 'Arquitectura multicapa NexFlow Systems',
            caption:
              'Arquitectura Python y n8n con gobernanza humana y monitorización estructurada.',
          },
        ],
      },
    ],
    testimonialsSection: {
      eyebrow: '04. Planos Operativos',
      title: 'De la fricción manual a la ejecución autónoma.',
      subtitle:
        'Arquitecturas de referencia que muestran cómo cada nivel de NexFlow resuelve cuellos de botella concretos.',
      transitionLabel: 'Arquitectura NexFlow',
    },
    testimonials: [
      {
        id: 'blueprint-automate',
        author: 'Plano Operativo 01',
        role: 'Operaciones, CRM y Gestión de Leads',
        context: 'NexFlow Automate',
        before:
          'Problema: Herramientas desconectadas, cualificación manual de leads, seguimientos tardíos y transferencia manual propensa a errores.',
        after:
          'Arquitectura NexFlow: Pipelines n8n + API con clasificación IA, enrutamiento inmediato, seguimientos automáticos y control de fallos.',
        timeSaved: 'Desde 199 €',
      },
      {
        id: 'blueprint-intelligence',
        author: 'Plano Operativo 02',
        role: 'Soporte al Cliente y Conocimiento Interno',
        context: 'NexFlow Intelligence',
        before:
          'Problema: Consultas repetitivas de soporte, PDFs dispersos y equipos perdiendo tiempo buscando información en documentación.',
        after:
          'Arquitectura NexFlow: Asistentes RAG a medida en Web, Discord o Telegram con respuestas fundamentadas y escalado humano.',
        timeSaved: 'Desde 399 €',
      },
      {
        id: 'blueprint-systems',
        author: 'Plano Operativo 03',
        role: 'Operaciones Complejas y Herramientas Propias',
        context: 'NexFlow Systems',
        before:
          'Problema: Decisiones multipaso entre APIs propias, bases externas y acciones sensibles que requieren supervisión estricta.',
        after:
          'Arquitectura NexFlow: Agentes IA multiherramienta en Python + n8n con aprobación humana, logs estructurados y monitorización.',
        timeSaved: 'Desde 699 €',
      },
    ],
    contactSection: {
      eyebrow: '05. Contacto y Alcance',
      title: '¿Listo para automatizar tus operaciones con NexFlow?',
      subtitle:
        'Selecciona una solución (NexFlow Automate, NexFlow Intelligence, NexFlow Systems o NexFlow Care) o describe tu flujo para programar una llamada técnica.',
      nameLabel: 'Tu nombre / empresa',
      namePlaceholder: 'Ej. Elena Ruiz — Acme Operaciones',
      emailInputLabel: 'Correo profesional',
      emailPlaceholder: 'elena@empresa.com',
      subjectLabel: 'Solución o alcance deseado',
      subjectPlaceholder: 'Ej. NexFlow Intelligence, Agente IA a medida, Auditoría',
      messageLabel: 'Describe tus herramientas, cuellos de botella y objetivos',
      messagePlaceholder:
        'Indica tu stack actual (CRM, Notion, Slack, Discord, APIs), procesos manuales y qué deseas automatizar...',
      submitLabel: 'Enviar consulta',
      directMailLabel: 'Enviar correo directamente',
    },
    contactInfo: {
      ...DEFAULT_SITE_CONTENT.contactInfo,
      emailLabel: 'Correo directo',
      discordLabel: 'Discord (Contacto técnico rápido)',
      locationText: 'Global · Entrega remota',
      locationLabel: 'Disponibilidad',
      platformsLabel: 'Canales y Perfiles',
    },
  },
  de: {
    ...DEFAULT_SITE_CONTENT,
    site: {
      brandName: 'NexFlow',
      navLabels: {
        apropos: 'Studio',
        services: 'Lösungen',
        projets: 'Architektur',
        temoignages: 'Blaupausen',
        contact: 'Kontakt',
        contactCta: 'Projekt starten',
      },
      marqueeItems: [
        'NexFlow · AI Automation Studio',
        'NexFlow Automate · Prozess-Orchestrierung',
        'NexFlow Intelligence · RAG & KI-Assistenten',
        'NexFlow Systems · Maßgeschneiderte KI-Agenten',
        'Python & n8n Architekturen',
        'API- & Tool-Integrationen',
        'Human-in-the-Loop Kontrollen',
        'NexFlow Care · Laufendes Monitoring',
      ],
      footerBio:
        'NexFlow — AI Automation Studio für intelligente Workflows, RAG-Wissensassistenten und maßgeschneiderte KI-Systeme.',
      footerLinks: {
        aproposLabel: 'Studio',
        servicesLabel: 'Lösungen',
        projetsLabel: 'Architektur',
        topLabel: 'Nach oben',
      },
    },
    hero: {
      roleBadge: 'NexFlow · AI Automation Studio',
      eyebrow: 'Prozesse automatisieren · Wissen erschließen · Zukunft bauen',
      headline: 'Intelligente Systeme, die Unternehmen messbar voranbringen.',
      subtitle: 'AI Automation Studio — Intelligente Workflows, Assistenten & Custom-Systeme',
      pitch:
        'NexFlow entwickelt intelligente Automatisierungs-Pipelines, RAG-gestützte KI-Assistenten und individuelle Multi-Agenten-Systeme, die operative Engpässe beseitigen und Prozesse skalieren.',
      primaryCtaLabel: 'Erstgespräch anfragen',
      secondaryCtaLabel: 'Lösungen ansehen',
      canvasLabel: 'NexFlow Core · Interaktives 3D-System',
      canvasHint: 'Ziehen zur 3D-Inspektion',
      proofStats: [
        {
          value: '3 Kernstufen',
          label: 'Klare Pakete von der Prozessautomatisierung bis zum individuellen KI-System',
        },
        {
          value: 'n8n + Python',
          label: 'Robuste API-Orchestrierung, Error-Handling und sauberes Deployment',
        },
        {
          value: 'RAG & Agenten',
          label: 'Kontextbezogene Wissensbasen, Dokumenten-KI und menschliche Eskalation',
        },
        {
          value: 'Nach Maß',
          label: 'Transparente Einstiegspreise inklusive technischer Dokumentation und Übergabe',
        },
      ],
    },
    about: {
      ...DEFAULT_SITE_CONTENT.about,
      eyebrow: '01. Über NexFlow',
      title: 'Engineering-orientierte KI-Automatisierung für reale Geschäftsprozesse.',
      description:
        'NexFlow unterstützt wachsende Unternehmen dabei, fehleranfällige manuelle Abläufe durch zuverlässige KI-Software zu ersetzen. Von n8n-Workflows über RAG-Assistenten bis zu Multi-Tool-Python-Agenten wird jedes System gründlich getestet und dokumentiert.',
      values: [
        {
          title: 'Operative Präzision',
          description:
            'Jeder Workflow löst konkrete Engpässe: manuelle Übertragungen, verteilte Daten und wiederkehrende Triage.',
        },
        {
          title: 'Produktionsreife',
          description:
            'Strukturierte Validierung, Retry-Logik, Logging und menschliche Freigaben bei sensiblen Aktionen.',
        },
        {
          title: 'Transparenter Umfang',
          description:
            'Klare Einstiegspreise, vollständige technische Dokumentation und getrennte Abrechnung für APIs & Hosting.',
        },
      ],
      profile: {
        ...DEFAULT_SITE_CONTENT.about.profile,
        cardSubtitle: 'AI Automation Studio',
        cardTagline: 'Automate · Intelligence · Systems',
        formationLabel: 'Kern-Stack:',
        formationValue: 'n8n · Python · RAG · Custom APIs · Multi-Agenten-Systeme',
        approachLabel: 'Umsetzung:',
        approachValue: 'End-to-End-Tests, technische Doku & internationale Remote-Betreuung',
        printCvLabel: 'Profil drucken',
        downloadCvLabel: 'Kurzprofil (.txt)',
      },
      skills: [
        {
          id: 'skill-orchestration',
          name: 'Workflow-Orchestrierung',
          domain: 'NexFlow Automate',
          context:
            'Maßgeschneiderte n8n-Pipelines, Webhooks, API-Konnektoren, KI-Textverarbeitung und deterministisches Error-Handling.',
          highlights: ['n8n', 'REST APIs', 'Webhooks'],
        },
        {
          id: 'skill-rag',
          name: 'RAG & Wissenssysteme',
          domain: 'NexFlow Intelligence',
          context:
            'Dokumenten-Indexierung, semantische Suche, kontextbezogene Assistenten und Eskalation über Web, Discord & Telegram.',
          highlights: ['RAG', 'Wissensdatenbank', 'Support-KI'],
        },
        {
          id: 'skill-agents',
          name: 'Multi-Agenten-Engineering',
          domain: 'NexFlow Systems',
          context:
            'Fortschrittliche Python- und n8n-Architekturen mit Multi-Tool-Agenten, Freigabe-Gates, Logging und Monitoring.',
          highlights: ['Python', 'KI-Agenten', 'Guardrails'],
        },
        {
          id: 'skill-reliability',
          name: 'Deployment & Pflege',
          domain: 'Betrieb & Kontinuität',
          context:
            'Umfassende QA-Tests, klare technische Dokumentation, Produktivsetzung und optionales NexFlow Care Monitoring.',
          highlights: ['Testing', 'Dokumentation', 'NexFlow Care'],
        },
      ],
      devTools: [
        {
          id: 'tool-n8n',
          name: 'n8n & API-Brücken',
          role: 'Prozessebene',
          reason:
            'Verbindet CRMs, Messenger, Datenbanken und Webhooks mit nachvollziehbaren Logs und automatischen Retries.',
        },
        {
          id: 'tool-python',
          name: 'Python & Custom-Agenten',
          role: 'Intelligenzebene',
          reason:
            'Steuert Dokumentenanalyse, maßgeschneiderte RAG-Pipelines, Entscheidungsagenten und eigene Backend-Services.',
        },
        {
          id: 'tool-channels',
          name: 'Web, Discord & Telegram',
          role: 'Schnittstellenebene',
          reason:
            'Integriert Assistenten direkt auf Kunden-Websites oder in internen Team-Kommunikationskanälen.',
        },
        {
          id: 'tool-governance',
          name: 'Guardrails & Monitoring',
          role: 'Zuverlässigkeit',
          reason:
            'Erzwingt menschliche Freigaben bei sensiblen Aktionen, sauberes Fehler-Handling und vollständige Übergabe-Doku.',
        },
      ],
    },
    services: {
      eyebrow: '02. Lösungen & Preise',
      title: 'Drei spezialisierte Leistungsstufen für Ihre Prozesskomplexität.',
      subtitle:
        'Klare Einstiegspreise mit Fokus auf operativen Mehrwert. Alle genannten Preise sind Einstiegspreise abhängig von der Komplexität; Hosting, Drittanbieter-Abos und API-Verbrauch werden separat abgerechnet.',
      packages: [
        {
          id: 'offer-nexflow-automate',
          name: 'NexFlow Automate',
          price: 'Ab 199 €',
          tagline: 'Angebot 01 · Geschäftsprozess-Automatisierung',
          content:
            'Automatisieren Sie wiederkehrende Abläufe, verbinden Sie Ihre Tools und verschlanken Sie Workflows.',
          deliverables: [
            'Individuelle n8n-Workflow-Entwicklung & API-/Drittanbieter-Integrationen',
            'Lead-Management, Qualifizierung, automatische Benachrichtigungen & Follow-ups',
            'Intelligente Datenklassifizierung, KI-Textverarbeitung & Zusammenfassungen',
            'Fehlerbehandlung, Optimierung, Tests, Dokumentation & Deployment',
            'Beispiele: CRM-Automatisierung, Lead-Routing, Datensynchronisation, Admin-Workflows',
          ],
          highlighted: false,
          ctaLabel: 'Mit Automate starten',
        },
        {
          id: 'offer-nexflow-intelligence',
          name: 'NexFlow Intelligence',
          price: 'Ab 399 €',
          tagline: 'Angebot 02 · KI-Assistenten & Intelligente Lösungen',
          content:
            'Verwandeln Sie Ihr Unternehmenswissen in intelligente, kontextbezogene KI-Erlebnisse.',
          deliverables: [
            'Entwicklung individueller KI-Assistenten & Retrieval-Augmented Generation (RAG)',
            'Intelligente Dokumentenverarbeitung & maßgeschneiderte Wissensdatenbanken',
            'KI-Kundensupport-Assistenten für Website, Discord und Telegram',
            'Kontextbezogene Informationssuche mit menschlicher Eskalation bei Bedarf',
            'Tests, Dokumentation & Deployment (z. B. Support, internes Wissen, Bots)',
          ],
          highlighted: true,
          ctaLabel: 'Intelligence einsetzen',
        },
        {
          id: 'offer-nexflow-systems',
          name: 'NexFlow Systems',
          price: 'Ab 699 €',
          tagline: 'Angebot 03 · Fortgeschrittene KI-Systeme & Custom-Entwicklung',
          content:
            'Entwickeln Sie leistungsstarke KI-Systeme, exakt zugeschnitten auf Ihre Unternehmensabläufe.',
          deliverables: [
            'Individuelle KI-Agenten & fortgeschrittene Python- und n8n-Architekturen',
            'Multi-Tool-Agenten, Custom-APIs & komplexe Geschäftsprozess-Automatisierung',
            'Entscheidungs-Workflows mit menschlicher Freigabe für sensible Aktionen',
            'System-Monitoring, Logging, Error-Handling, Tests & technische Dokumentation',
            'Beispiele: Multi-Agenten-Systeme, Custom-KI-Tools, End-to-End-Automatisierung',
          ],
          highlighted: false,
          ctaLabel: 'Systems konzipieren',
        },
      ],
    },
    projectsSection: {
      eyebrow: '03. Technische Prototypen & Architektur',
      title: 'Erleben Sie, wie NexFlow-Systeme unter der Haube arbeiten.',
      subtitle:
        'Interaktive technische Demonstrationen und Architektur-Prototypen für Automatisierungs-Pipelines, RAG-Wissenssysteme und Multi-Agenten-Orchestrierung.',
    },
    projects: [
      {
        ...DEFAULT_SITE_CONTENT.projects[0],
        title: 'NexFlow Automate — Lead-Qualifizierung & CRM-Sync Pipeline',
        summary:
          'Technischer Prototyp für eingehende Lead-Erfassung, KI-Klassifizierung, automatische Follow-ups und bidirektionalen CRM-Abgleich.',
        framingLine:
          'Prototyp · Architektur: Webhook-Eingang → KI-Zusammenfassung & Scoring → CRM-Sync, Benachrichtigungen und strukturiertes Error-Handling.',
        description:
          'Technische Demonstration auf Basis von n8n und Python-Workern: Eingehende Payloads werden validiert, mit KI strukturiert angereichert, geroutet und bei API-Fehlern automatisch protokolliert.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[0].demos[0],
            title: 'Interaktiver Prototyp — Klassifizierung & Routing',
            caption:
              'Testen Sie live die automatische Klassifizierung, Normalisierung und Weiterleitung von Datenströmen.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[0].demos[1],
            title: 'NexFlow Automate Systemtopologie',
            caption:
              'Modulare n8n- und API-Pipeline-Architektur mit Fehlerbehandlung und deterministischem Routing.',
          },
        ],
      },
      {
        ...DEFAULT_SITE_CONTENT.projects[1],
        title: 'NexFlow Intelligence — RAG-Wissensdatenbank & Support-Assistent',
        summary:
          'Technischer Prototyp, der interne PDFs, SOPs und Dokumentationen in einen kontextsensitiven Assistenten mit menschlicher Eskalation verwandelt.',
        framingLine:
          'Prototyp · Architektur: Dokument-Chunking & Embeddings → Hybride Vektorsuche (RAG) → Quellenbasierte Antworten in Web, Discord & Telegram.',
        description:
          'Technische Demonstration von Retrieval-Augmented Generation (RAG): Unternehmensdokumente werden indexiert, um fundierte Antworten zu liefern und unsichere Fälle zu eskalieren.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[1].demos[0],
            title: 'Interaktiver Prototyp — RAG- & Eskalations-Konsole',
            caption:
              'Testen Sie Befehls-Routing, kontextbezogene Suche und menschliche Eskalationspfade.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[1].demos[1],
            title: 'NexFlow Intelligence Wissenskern',
            caption:
              'Kontextbezogene Sucharchitektur zwischen internen Wissensbasen und Live-Kanälen.',
          },
        ],
      },
      {
        ...DEFAULT_SITE_CONTENT.projects[2],
        title: 'NexFlow Systems — Multi-Agenten-Entscheidungs- & API-Orchestrator',
        summary:
          'Architektur-Prototyp aus Python-Agenten, n8n-Ausführungsschicht, Custom-APIs, Freigabe-Gates und Telemetrie-Logging.',
        framingLine:
          'Prototyp · Architektur: Multi-Tool-Agentenplaner → API-Ausführung → Menschliche Freigabe für kritische Aktionen und Kapazitätsmodellierung.',
        description:
          'Technische Demonstration eines Multi-Agenten-Systems: Spezialisierte Module führen komplexe Schritte aus und verlangen vor sensiblen Änderungen eine menschliche Freigabe.',
        demos: [
          {
            ...DEFAULT_SITE_CONTENT.projects[2].demos[0],
            title: 'Interaktives Tool — Kapazitäts- & Zeitersparnis-Rechner',
            caption:
              'Modellieren Sie die monatlich eingesparten Arbeitsstunden durch automatisierte Prozesse.',
          },
          {
            ...DEFAULT_SITE_CONTENT.projects[2].demos[1],
            title: 'NexFlow Systems Mehrschicht-Architektur',
            caption:
              'Mehrschichtige Python- und n8n-Agentenarchitektur mit Human-in-the-Loop-Kontrolle.',
          },
        ],
      },
    ],
    testimonialsSection: {
      eyebrow: '04. Operative Blaupausen',
      title: 'Von manueller Reibung zu autonomer Ausführung.',
      subtitle:
        'Referenzarchitekturen, die zeigen, wie jede NexFlow-Stufe konkrete Engpässe beseitigt.',
      transitionLabel: 'NexFlow Architektur',
    },
    testimonials: [
      {
        id: 'blueprint-automate',
        author: 'Workflow-Blaupause 01',
        role: 'Operations, CRM & Lead-Management',
        context: 'NexFlow Automate',
        before:
          'Engpass: Fragmentierte Tools, manuelle Lead-Qualifizierung, verzögerte Follow-ups und fehleranfällige Tabellen-Übertragungen.',
        after:
          'NexFlow Architektur: Automatisierte n8n- & API-Pipelines mit KI-Klassifizierung, sofortigem Routing und robustem Error-Handling.',
        timeSaved: 'Ab 199 €',
      },
      {
        id: 'blueprint-intelligence',
        author: 'Workflow-Blaupause 02',
        role: 'Kundensupport & Internes Wissen',
        context: 'NexFlow Intelligence',
        before:
          'Engpass: Wiederkehrende Support-Anfragen, verstreute PDFs und zeitraubende Suche in interner Dokumentation.',
        after:
          'NexFlow Architektur: Maßgeschneiderte RAG-Assistenten auf Website, Discord oder Telegram mit fundierten Antworten und Eskalation.',
        timeSaved: 'Ab 399 €',
      },
      {
        id: 'blueprint-systems',
        author: 'Workflow-Blaupause 03',
        role: 'Komplexe Prozesse & Custom-Tooling',
        context: 'NexFlow Systems',
        before:
          'Engpass: Mehrstufige Entscheidungen über eigene APIs, externe Datenbanken und sensible Aktionen mit strenger Aufsicht.',
        after:
          'NexFlow Architektur: Python- & n8n-Multi-Tool-Agenten mit menschlichen Freigaben, strukturiertem Logging und Monitoring.',
        timeSaved: 'Ab 699 €',
      },
    ],
    contactSection: {
      eyebrow: '05. Kontakt & Projektumfang',
      title: 'Bereit, Ihre Abläufe mit NexFlow zu automatisieren?',
      subtitle:
        'Wählen Sie eine Lösung (NexFlow Automate, NexFlow Intelligence, NexFlow Systems oder NexFlow Care) oder schildern Sie Ihren Bedarf für ein technisches Erstgespräch.',
      nameLabel: 'Ihr Name / Unternehmen',
      namePlaceholder: 'z. B. Lukas Weber — Acme Operations',
      emailInputLabel: 'Geschäftliche E-Mail',
      emailPlaceholder: 'lukas@unternehmen.de',
      subjectLabel: 'Gewählte Lösung oder Thema',
      subjectPlaceholder: 'z. B. NexFlow Intelligence, Custom-KI-Agent, Workflow-Audit',
      messageLabel: 'Beschreiben Sie Ihre Tools, Engpässe und Ziele',
      messagePlaceholder:
        'Nennen Sie Ihren aktuellen Stack (CRM, Notion, Slack, Discord, APIs), manuelle Abläufe und gewünschte Automatisierungen...',
      submitLabel: 'Projektanfrage senden',
      directMailLabel: 'Direkt per E-Mail schreiben',
    },
    contactInfo: {
      ...DEFAULT_SITE_CONTENT.contactInfo,
      emailLabel: 'Direkte E-Mail',
      discordLabel: 'Discord (Schneller Tech-Austausch)',
      locationText: 'Weltweit · Remote-Umsetzung',
      locationLabel: 'Verfügbarkeit',
      platformsLabel: 'Kanäle & Profile',
    },
  },
};
