/**
 * ROJDEV // MARCOS MARTÍNEZ — PORTFOLIO DATA & BILINGUAL DICTIONARY
 * Real engineering experience, repositories, open-source contributions,
 * architecture specs, and CLI commands.
 */

window.ROJDEV_DATA = {
  profile: {
    name: "Marcos Martínez",
    handle: "rojdev",
    email: "marcos.rojdev@gmail.com",
    location: "Venezuela · UTC-4",
    company: "Corpoeureka",
    github: "https://github.com/rojdev",
    linkedin: "https://www.linkedin.com/in/marcos-martinez-rojdev/",
    website: "https://rojdev.github.io/",
    avatar: "https://avatars.githubusercontent.com/u/143766069?v=4"
  },

  i18n: {
    es: {
      nav: {
        architecture: "Arquitectura",
        experience: "Experiencia",
        showcase: "Casos de Estudio",
        archive: "Proyectos",
        arsenal: "Habilidades",
        contact: "Contacto",
        cmdHint: "Comandos"
      },
      preloader: {
        boot: "INICIALIZANDO TELEMETRÍA DE SISTEMAS",
        cluster: "PROXMOX_VE // ODOO_V16_V19 // UBUNTU_SERVER",
        ready: "ARQUITECTURA LISTA PARA DESPLIEGUE"
      },
      hero: {
        badge: "AI & SOFTWARE ENGINEER · FORWARD DEPLOYED · ODOO ERP (v16–v19)",
        identityMeta: "@rojdev · Venezuela (UTC-4) · Disponible para proyectos y roles remotos",
        kicker: "ARQUITECTURA BACKEND · ODOO ERP (v16–v19) · INFRAESTRUCTURA UBUNTU SERVER",
        titleLine1: "Marcos",
        titleLine2: "Martínez",
        titleItalic: "Sistemas críticos que escalan bajo presión.",
        roles: [
          "Forward Deployed Engineer",
          "Full-Stack AI Engineer",
          "AI Engineer (LLMs & Agentes)",
          "Odoo ERP Developer (v16–v19)",
          "Backend & Infraestructura"
        ],
        description: "Construyo y pongo en producción sistemas de software e IA de principio a fin: infraestructura, backend de alto rendimiento, agentes con LLMs y Odoo ERP (v16–v19). Trabajo con autonomía técnica y visión de negocio para entregar sistemas estables y resultados medibles.",
        proofTech: "Para equipos de ingeniería: Clean Architecture (DDD), integración de LLMs/MCP en producción, migraciones ERP sin regresiones y autonomía técnica total.",
        proofClient: "Para empresas y clientes: perfil Forward Deployed capaz de auditar tu operación, integrar IA o facturación fiscal sobre tu ERP y entregar sistemas listos para escalar.",
        ctaPrimary: "Proyectos y experiencia laboral",
        ctaSecondary: "Habilidades",
        ctaTerminal: "Consola Interactiva",
        metrics: [
          { value: "v16–19", label: "Odoo Enterprise", sub: "Addons, OWL & Facturación" },
          { value: "4+", label: "Capas de Dominio", sub: "Bare-Metal → ERP → UI" },
          { value: "20+", label: "Sistemas & Repos", sub: "Producción & Open Source" },
          { value: "99.9%", label: "Uptime Target", sub: "Proxmox VE & Ubuntu Server" }
        ],
        floatingCards: {
          card1Title: "ENTERPRISE ERP // ODOO v16–v19",
          card1Sub: "Módulos a Medida · Migración v16→v19 · Facturación Fiscal API",
          card2Title: "INFRASTRUCTURE // TIER 01-04",
          card2Sub: "Proxmox VE · Ubuntu Server LTS · Docker · PostgreSQL 17",
          card3Title: "HIGH-THROUGHPUT BACKEND",
          card3Sub: "Laravel 12 · Bun + Hono DDD · Node.js SMB2 · React 19"
        },
        terminal: {
          title: "marcos@rojdev-ubuntu: ~/production-cluster",
          hint: "Escribe 'help' o haz clic en un comando rápido:",
          placeholder: "Escribe un comando (ej. help, whoami, odoo, projects)..."
        }
      },
      marquee: [
        "ODOO ERP v16–v19 DEVELOPER",
        "PROXMOX VE VIRTUALIZATION",
        "UBUNTU SERVER INFRASTRUCTURE",
        "CLEAN ARCHITECTURE & DDD",
        "LARAVEL 12 & REACT 19 INERTIA",
        "HIGH-CONCURRENCY POSTGRESQL",
        "JASPERREPORTS & FISCAL APIS",
        "NODE.JS SMB2 & BUN Hono API"
      ],
      arch: {
        tag: "02 // ARQUITECTURA DE SISTEMAS VERTICAL",
        title: "Del silicio al",
        titleItalic: "proceso de negocio.",
        subtitle: "Diseño, desarrollo y opero sistemas completos de principio a fin: infraestructura, backend de alto rendimiento, aplicaciones full stack, agentes de IA con LLMs y Odoo ERP (v16–v19). Como Forward Deployed Engineer e AI Engineer, trabajo con autonomía técnica y visión de negocio para convertir cada necesidad en sistemas estables, seguros y medibles.",
        stackLabel: "TOPOLOGÍA // STACK DE 4 CAPAS",
        stackBadge: "4 CAPAS · 1 RESPONSABLE",
        stackTop: "NEGOCIO & EXPERIENCIA",
        stackBottom: "HARDWARE & VIRTUALIZACIÓN",
        stageHint: "Haz clic o usa las flechas para explorar cada capa",
        evidenceLabel: "EVIDENCIA",
        tiers: [
          {
            id: "tier-04",
            tier: "TIER 04 // APLICACIÓN & NEGOCIO",
            short: "Aplicación & ERP",
            name: "Odoo ERP · Laravel · React",
            tags: ["ERP", "API", "PDF"],
            value: "Ventas, facturación y operación sin fricción",
            summary: "Módulos Odoo v16–v19 a medida, backends Laravel 12, APIs fiscales REST/SOAP e interfaces React 19 con arquitectura limpia.",
            specs: ["Odoo v16–v19 & OWL", "Laravel 12 + Inertia", "React 19 + TypeScript", "Bun + Hono + Drizzle DDD", "Jaspersoft & QWeb PDF", "REST / SOAP Fiscal APIs"],
            metric: "P95 < 85ms",
            evidence: "P95 < 85ms en endpoints críticos"
          },
          {
            id: "tier-03",
            tier: "TIER 03 // DATOS & CONTENEDORES",
            short: "Datos & Contenedores",
            name: "Docker · PostgreSQL · MinIO · Redis",
            tags: ["Docker", "SQL", "S3"],
            value: "Datos seguros, reproducibles y disponibles",
            summary: "Contenedores Docker Compose multi-stage, PostgreSQL 17 optimizado, objetos MinIO S3, Redis y suites TDD automatizadas.",
            specs: ["Docker Compose Multi-Stage", "PostgreSQL 17 Tuning", "MinIO Object Storage", "Redis Cache & Queues", "SMB2 Network Streaming", "Automated TDD Suites"],
            metric: "Despliegue en 1 comando",
            evidence: "Despliegue reproducible en un comando"
          },
          {
            id: "tier-02",
            tier: "TIER 02 // SERVIDOR & RED",
            short: "Servidor & Red",
            name: "Ubuntu Server · NGINX · TLS",
            tags: ["HTTPS", "Proxy", "SSH"],
            value: "Servicio estable, protegido y con HTTPS automático",
            summary: "Ubuntu Server LTS endurecido (SSH/UFW), proxy inverso NGINX, TLS 1.3 con Let's Encrypt y demonios supervisados con Systemd.",
            specs: ["Ubuntu Server LTS", "NGINX Reverse Proxy", "Let's Encrypt TLS 1.3", "Systemd Daemons", "UFW & SSH Hardening", "Bash / PowerShell Automation"],
            metric: "TLS 1.3 automatizado",
            evidence: "TLS 1.3 automatizado · hardening SSH/UFW"
          },
          {
            id: "tier-01",
            tier: "TIER 01 // INFRAESTRUCTURA & VIRTUALIZACIÓN",
            short: "Infraestructura",
            name: "Proxmox VE · KVM/LXC · ZFS",
            tags: ["Cloud", "KVM/LXC", "ZFS"],
            value: "Base confiable, escalable y recuperable",
            summary: "Clúster Proxmox VE de 2 nodos con virtualización KVM/LXC, almacenamiento ZFS, segmentación VLAN, backups y telemetría.",
            specs: ["Proxmox VE Hypervisor", "KVM & LXC Containers", "ZFS Storage & Snapshots", "VLAN Network Segmentation", "Automated Backups", "Resource Telemetry"],
            metric: "2 nodos · 100% integridad",
            evidence: "Clúster de 2 nodos · 100% integridad de datos en migración"
          }
        ]
      },
      experience: {
        tag: "01 // TRAYECTORIA PROFESIONAL & ROLES DE INGENIERÍA",
        title: "Experiencia",
        titleItalic: "comprobada en producción.",
        subtitle: "Un recorrido por las organizaciones, plataformas de impacto nacional e infraestructuras críticas donde he construido, migrado y desplegado software.",
        stackLabel: "TECNOLOGÍAS CLAVE",
        deliverablesLabel: "HITOS & ENTREGABLES",
        blueprintLabel: "ESQUEMA DE ARQUITECTURA EN ESTE ROL",
        totalLabel: "/ 05 ETAPAS CLAVE",
        jobs: [
          {
            id: "corpoeureka",
            index: "01",
            role: "Desarrollador de Software & Desarrollador Odoo",
            company: "Corpoeureka (Corporación Eureka)",
            location: "Venezuela · Presencial / Híbrido",
            period: "Actualidad · Presente",
            status: "ROL ACTUAL",
            summary: "Desarrollo de módulos empresariales personalizados en Odoo ERP (versiones 16, 17, 18 y 19) adaptados a flujos complejos de negocio corporativo, migración técnica de addons entre versiones, integraciones de facturación digital en Venezuela y refactorización profunda para optimización de rendimiento.",
            bullets: [
              "Arquitectura y desarrollo de módulos Odoo a medida (Python, XML, OWL Framework) desde la versión 16 hasta la versión 19, alineados con reglas financieras, logísticas y operativas de cada cliente.",
              "Ejecución de migraciones técnicas de addons personalizados a través de Odoo v16, v17, v18 y v19, adaptando cambios en el ORM, vistas heredadas y paquetes de activos OWL.",
              "Integración de sistemas de facturación digital y fiscal en Venezuela mediante el consumo seguro de servicios web y APIs REST/SOAP con validación transaccional.",
              "Refactorización de código heredado y optimización de consultas en PostgreSQL para eliminar cuellos de botella en cierres contables y operaciones masivas.",
              "Diseño y programación de reportes financieros y formatos de facturación en forma libre de alta precisión utilizando Jaspersoft Studio y motores QWeb."
            ],
            tech: ["Odoo v16 – v19", "Python", "PostgreSQL", "OWL Framework", "Jaspersoft Studio", "QWeb Reports", "REST / SOAP APIs", "XML / XPath", "Git", "Ubuntu Server"],
            blueprint: {
              title: "Pipeline de Facturación Fiscal & ERP Core (v16–v19)",
              nodes: ["Odoo v16–v19 ORM", "Fiscal API Connector (REST/SOAP)", "Jaspersoft Free-Form Engine", "PostgreSQL Ledger"]
            }
          },
          {
            id: "portuguesa-unida",
            index: "02",
            role: "Open Source Contributor · Full Stack & Clean Architecture",
            company: "Portuguesa Unida",
            location: "Venezuela · Colaboración Abierta",
            period: "2026",
            status: "IMPACTO HUMANITARIO & OPEN SOURCE",
            summary: "Contribución de ingeniería de software en 'Portuguesa Unida - Centros de Acopio', plataforma abierta de respuesta humanitaria y logística en tiempo real para Venezuela, aplicando arquitectura limpia (DDD) y visualización en mapas interactivos.",
            bullets: [
              "Diseñé e implementé en 'Portuguesa Unida' (sos-logistica-vzla) el módulo completo de Emergencias e Incidencias siguiendo Clean Architecture y Domain-Driven Design (DDD) en 11 capas (Entidad de dominio, Errores de dominio, Puertos de repositorio, Casos de uso Create/List/Update y pruebas TDD in-memory).",
              "Desarrollé adaptadores de persistencia con Drizzle ORM sobre PostgreSQL (`onConflictDoUpdate`) y endpoints en Hono (Bun) con máquina de estados sin borrado destructivo (`ACTIVE → CONTAINED → CLOSED`) y control de acceso para roles ADMIN/MANAGER.",
              "Construí la visualización geoespacial de emergencias en React 19 + MapLibre GL (`MapIncidentMarker` con halos pulsantes dinámicos según estado), sincronizada con TanStack React Query v5 y el panel administrativo `/admin/incidents`."
            ],
            tech: ["Bun", "Hono", "Clean Architecture & DDD", "Drizzle ORM", "React 19", "MapLibre GL", "TanStack Query v5", "TypeScript", "PostgreSQL"],
            blueprint: {
              title: "Arquitectura DDD & Mapa de Emergencias (Portuguesa Unida)",
              nodes: ["React 19 + MapLibre GL", "Hono REST API (Bun)", "11-Layer DDD Use Cases", "Drizzle ORM + PostgreSQL"]
            }
          },
          {
            id: "compuplaza",
            index: "03",
            role: "Infraestructura Linux & Despliegue en Producción",
            company: "CompuPlaza Online (compuplazaonline.com)",
            location: "Venezuela · Remoto",
            period: "Enero 2026",
            status: "DESPLIEGUE EN PRODUCCIÓN & DEVOPS",
            summary: "Aprovisionamiento de servidor VPS en Ubuntu 24.04 LTS y despliegue en producción de la plataforma e-commerce en Laravel (compuplazaonline.com): configuración del stack LAMP (Apache 2.4, PHP 8.3 y MariaDB), corrección definitiva de errores 503 mediante VirtualHosts limpios, endurecimiento de permisos y firewall UFW, DNS y certificados SSL/TLS.",
            bullets: [
              "Aprovisioné el servidor VPS desde cero sobre Ubuntu 24.04 LTS con stack LAMP completo: Apache 2.4, MariaDB, Composer global y PHP 8.3 con drivers críticos (`php-mysql`, `php-sqlite3`, `php-gd`, `php-xml`, `php-curl`, `php-mbstring`, `php-zip`, `php-bcmath`).",
              "Diagnostiqué y resolví errores HTTP 503 migrando Apache de `mpm_event` a `mpm_prefork` + `mod_php` (`php8.3`) y `mod_rewrite`, sirviendo directamente `/var/www/compuplaza/public` en los VirtualHosts (puerto 80 y 443) sin conflictos de proxy inverso.",
              "Desplegué Laravel en modo producción (`composer install --optimize-autoloader --no-dev`, `.env` productivo, `key:generate`, migraciones y caché de config/rutas/vistas) asignando propiedad `www-data` y permisos `775` sobre `storage/` y `bootstrap/cache/`.",
              "Configuré registros DNS (A y CNAME para `compuplazaonline.com`), firewall UFW (SSH 22, HTTP 80, HTTPS 443) y certificados SSL/TLS con Certbot (Let's Encrypt) más redirección HTTP → HTTPS, entregando documentación operativa para mantenimiento y replicación."
            ],
            tech: ["Ubuntu 24.04 LTS", "Apache 2.4 (mpm_prefork)", "PHP 8.3", "Laravel", "MariaDB / MySQL", "Composer", "Certbot / Let's Encrypt", "UFW Firewall", "DNS (A / CNAME)", "Linux SysAdmin"],
            blueprint: {
              title: "Infraestructura VPS & Stack LAMP de Producción (compuplazaonline.com)",
              nodes: ["DNS + HTTPS (Let's Encrypt)", "UFW Firewall + Apache 2.4", "PHP 8.3 (mpm_prefork) + Laravel", "MariaDB + www-data Hardening"]
            }
          },
          {
            id: "acica",
            index: "04",
            role: "Coordinador TI & Desarrollador Full Stack / Backend",
            company: "ACICA (Grupo ACICA · Tedoin · Sutecon)",
            location: "Venezuela",
            period: "2025",
            status: "INFRAESTRUCTURA & ARQUITECTURA ENTREGADA",
            summary: "Coordinación de infraestructura TI y desarrollo de sistemas centrales para el grupo corporativo ACICA (ACICA, Tedoin y Sutecon): desde la distribución de carga entre nodos de servidores y migración de contenedores Docker con volúmenes persistentes, hasta el desarrollo de portales transaccionales de ventas e integraciones SMB2 con Odoo.",
            bullets: [
              "Optimización de infraestructura distribuyendo la carga del servidor principal entre 2 nodos (Proxmox VE / Ubuntu Server), mejorando las velocidades de respuesta de las aplicaciones internas y migrando los contenedores Docker junto con sus volúmenes garantizando el 100% de integridad de la información.",
              "Desarrollé para Tedoin una plataforma de control de ventas, instalaciones y comisiones para contratistas ISP utilizando Laravel 12, React 19 (Inertia.js), PostgreSQL 17, TypeScript, Tailwind CSS 4.0 y almacenamiento de objetos compatible con S3 (MinIO).",
              "Diseñé y construí 'API Publicidad', un microservicio en Node.js y Express (con CI/CD a Docker Hub) que consulta y transmite archivos multimedia desde carpetas compartidas mediante protocolo Samba (SMB2) para ser consumida en el sistema Odoo en el módulo web como página de publicidad.",
              "Estandaricé entornos desacoplados de contenedores Docker para desarrollo y producción corporativa sobre Ubuntu Server."
            ],
            tech: ["Proxmox VE", "Ubuntu Server", "Docker & Volumes", "Odoo Web Module", "Laravel 12", "React 19 (Inertia.js)", "Node.js / Express", "Samba / SMB2", "PostgreSQL 17", "MinIO S3", "TypeScript"],
            blueprint: {
              title: "Clúster de 2 Nodos Docker · Ventas ISP & API SMB2 → Odoo",
              nodes: ["2-Node Ubuntu/Docker Cluster", "Laravel 12 + React 19 + MinIO", "Node.js SMB2 API", "Odoo Web Module"]
            }
          },
          {
            id: "alcaldia-paez",
            index: "05",
            role: "Desarrollador de Software & Administrador de Sistemas",
            company: "Alcaldía del Municipio Páez",
            location: "Portuguesa, Venezuela",
            period: "Etapa Anterior",
            status: "GOBIERNO DIGITAL",
            summary: "Lideré la creación de plataformas digitales de atención ciudadana, tableros ejecutivos de indicadores de gestión municipal, bots de asistencia automatizada y administración integral de servidores Ubuntu Server y bases de datos.",
            bullets: [
              "Creador del 'Sistema de Recolección de Información y Encuestas Ciudadanas' (SACWAN / Atención al Ciudadano) con frontend reactivo en Vue 3 (Quasar Framework, Pinia, Tailwind CSS) y API REST en Node.js/Express con MySQL y autenticación JWT.",
              "Construí un Bot Asistente Virtual en Telegram utilizando Python asíncrono (python-telegram-bot, aiohttp, asyncio) para que los ciudadanos consulten políticas sociales, estatus de solicitudes e información de comunas en tiempo real.",
              "Desarrollé 'SIA Indicadores' (Proyecto HORUS), un panel administrativo dinámico para monitoreo de indicadores municipales, reportes PDF automatizados (DomPDF), colas de trabajo en segundo plano y gráficos interactivos con PHP Laravel 8 y AdminLTE.",
              "Administré la infraestructura en Ubuntu Server, despliegues en contenedores Docker, seguridad de APIs REST y respaldos de bases de datos relacionales."
            ],
            tech: ["Vue 3", "Quasar Framework", "Pinia", "Node.js / Express", "Python Asyncio", "Telegram Bot API", "PHP Laravel 8", "MySQL", "Docker", "Ubuntu Server"],
            blueprint: {
              title: "Infraestructura de Gobierno Electrónico Municipal",
              nodes: ["Vue 3 Quasar PWA", "Python Telegram Bot", "Express JWT API + Laravel 8", "MySQL Cluster"]
            }
          }
        ]
      },
      showcase: {
        tag: "03 // CASOS DE ESTUDIO DESTACADOS (SCROLL HORIZONTAL)",
        title: "Ingeniería en",
        titleItalic: "primera línea.",
        subtitle: "Desliza para explorar la arquitectura interna de cuatro sistemas clave que combinan Clean Architecture, potencia backend, herramientas para Odoo y despliegue en contenedores.",
        dragHint: "SCROLL PARA RECORRER EL LABORATORIO →",
        inspectBtn: "Inspeccionar Arquitectura",
        sourceBtn: "Repositorio Público",
        privateBadge: "🔒 Repositorio Privado",
        demoBtn: "Abrir Demo"
      },
      archive: {
        tag: "04 // ARCHIVO COMPLETO DE SISTEMAS & CONTRIBUCIONES",
        title: "Catálogo de",
        titleItalic: "Proyectos & Open Source.",
        subtitle: "Acceso a los sistemas empresariales, contribuciones Open Source (Portuguesa Unida), microservicios y herramientas construidas en mi carrera. Haz clic en cualquier tarjeta para abrir su plano técnico.",
        filters: {
          all: "Todos los Sistemas (12)",
          enterprise: "Full Stack & ERP",
          opensource: "Open Source & Impacto",
          backend: "Backend & Bots",
          devops: "DevOps & Tooling",
          web: "Web & FinTech"
        },
        viewBlueprint: "Ver Plano Técnico",
        publicLabel: "Público en GitHub ↗",
        privateLabel: "🔒 Código Privado"
      },
      arsenal: {
        tag: "05 // ARSENAL TÉCNICO & TELEMETRÍA EN VIVO DE GITHUB",
        title: "Dominio de",
        titleItalic: "pila completa.",
        subtitle: "Herramientas seleccionadas para garantizar rendimiento predecible, mantenibilidad a largo plazo y despliegues sin fricción sobre Ubuntu Server y Docker.",
        githubLiveTitle: "TELEMETRÍA DE GITHUB EN TIEMPO REAL",
        githubSyncing: "Sincronizando con api.github.com/users/rojdev...",
        githubSynced: "Conectado en vivo a api.github.com/users/rojdev",
        categories: [
          {
            name: "Odoo ERP (v16 a v19) & Soluciones Corporativas",
            code: "MOD_01 // ERP_CORE",
            desc: "Personalización profunda y migración de Odoo para reglas fiscales, financieras y operativas.",
            items: [
              { name: "Odoo v16, v17, v18 & v19", level: 97, detail: "Custom Addons, ORM, Migraciones" },
              { name: "OWL Framework & QWeb", level: 93, detail: "Componentes dinámicos y reportes PDF" },
              { name: "Jaspersoft Studio", level: 90, detail: "Formatos de factura en forma libre" },
              { name: "Facturación Digital VE", level: 95, detail: "Integración REST/SOAP fiscal" }
            ]
          },
          {
            name: "Desarrollo Backend & Microservicios",
            code: "MOD_02 // BACKEND_ENG",
            desc: "APIs de baja latencia, Clean Architecture (DDD), procesamiento asíncrono y protocolos de red.",
            items: [
              { name: "Python (Odoo / Asyncio / ETL)", level: 95, detail: "ERP, Bots asíncronos, Scrapers" },
              { name: "PHP 8.4 & Laravel 8–12", level: 96, detail: "Inertia.js, Sail, Colas, Eloquent" },
              { name: "Node.js, Bun & Hono", level: 93, detail: "Clean Arch DDD, Drizzle, SMB2" },
              { name: "TypeScript & ESNext", level: 92, detail: "Tipado estricto Full Stack" }
            ]
          },
          {
            name: "Infraestructura, Virtualización & DevOps",
            code: "MOD_03 // SYSADMIN_OPS",
            desc: "Desde el hipervisor Bare-Metal hasta servidores Ubuntu Server y contenedores reproducibles.",
            items: [
              { name: "Proxmox VE", level: 94, detail: "Clústeres KVM/LXC, Gestión de Nodos" },
              { name: "Ubuntu Server LTS", level: 96, detail: "Hardening, NGINX, Apache, Systemd" },
              { name: "Docker & Docker Compose", level: 96, detail: "Doxamp, Multi-stage builds, CI/CD" },
              { name: "MinIO S3 & Redes SMB2", level: 90, detail: "Object storage & archivos remotos" }
            ]
          },
          {
            name: "Bases de Datos & Interfaces Modernas",
            code: "MOD_04 // DATA_AND_UI",
            desc: "Integridad relacional bajo alta concurrencia e interfaces reactivas y geoespaciales.",
            items: [
              { name: "PostgreSQL 17 & MySQL", level: 95, detail: "Drizzle ORM, optimización, pg_restore" },
              { name: "React 19, MapLibre & TanStack", level: 92, detail: "Inertia.js, Tailwind v4, Mapas en vivo" },
              { name: "Vue 3 & Quasar Framework", level: 90, detail: "Pinia, PWAs, Paneles de control" },
              { name: "Vanilla Web & Extensions", level: 94, detail: "Web Components, Manifest V3" }
            ]
          }
        ]
      },
      contact: {
        tag: "06 // INICIAR CONEXIÓN",
        availability: "DISPONIBLE PARA PROYECTOS RETADORES & CONSULTORÍA ODOO / BACKEND",
        titleLine1: "¿Listo para escalar",
        titleLine2: "tu infraestructura?",
        subtitle: "Actualmente desempeñándome como Desarrollador de Software y Desarrollador Odoo (v16–v19), abierto a desafíos técnicos en arquitectura ERP, desarrollo backend de alto volumen y administración de infraestructura con Ubuntu Server y Proxmox.",
        copyEmail: "Copiar Correo",
        emailCopied: "¡Copiado al portapapeles!",
        sendEmail: "Enviar Correo Directo",
        linkedinBtn: "Conectar en LinkedIn",
        githubBtn: "Explorar GitHub (@rojdev)"
      },
      modal: {
        close: "Cerrar [ESC]",
        architecture: "ARQUITECTURA & FLUJO TÉCNICO",
        highlights: "CARACTERÍSTICAS & LOGROS DE DESARROLLO",
        stack: "STACK TECNOLÓGICO",
        repoBtn: "Abrir en GitHub",
        privateNotice: "🔒 Repositorio Privado (Código protegido por acuerdo corporativo)",
        liveBtn: "Ver Despliegue en Vivo"
      }
    },

    en: {
      nav: {
        architecture: "Architecture",
        experience: "Experience",
        showcase: "Case Studies",
        archive: "Projects",
        arsenal: "Skills",
        contact: "Contact",
        cmdHint: "Commands"
      },
      preloader: {
        boot: "INITIALIZING SYSTEMS TELEMETRY",
        cluster: "PROXMOX_VE // ODOO_V16_V19 // UBUNTU_SERVER",
        ready: "ARCHITECTURE READY FOR DEPLOYMENT"
      },
      hero: {
        badge: "AI & SOFTWARE ENGINEER · FORWARD DEPLOYED · ODOO ERP (v16–v19)",
        identityMeta: "@rojdev · Venezuela (UTC-4) · Open to remote roles & consulting",
        kicker: "BACKEND ARCHITECTURE · ODOO ERP (v16–v19) · UBUNTU SERVER INFRASTRUCTURE",
        titleLine1: "Marcos",
        titleLine2: "Martínez",
        titleItalic: "Mission-critical systems built to scale under pressure.",
        roles: [
          "Forward Deployed Engineer",
          "Full-Stack AI Engineer",
          "Applied AI Engineer",
          "Odoo ERP Developer (v16–v19)",
          "Backend & Infrastructure"
        ],
        description: "I build and ship software and AI systems end to end: infrastructure, high-performance backends, LLM agents, and Odoo ERP (v16–v19). I combine technical autonomy with business judgment to deliver reliable systems and measurable results.",
        proofTech: "For engineering teams: Clean Architecture (DDD), production LLM/MCP integrations, zero-regression ERP migrations, and full end-to-end ownership.",
        proofClient: "For businesses & clients: a Forward Deployed engineer able to step into your operations, integrate AI or fiscal workflows into your ERP, and ship production-ready systems.",
        ctaPrimary: "Projects & work experience",
        ctaSecondary: "Skills",
        ctaTerminal: "Interactive CLI",
        metrics: [
          { value: "v16–19", label: "Odoo Enterprise", sub: "Addons, OWL & Fiscal APIs" },
          { value: "4+", label: "Domain Tiers", sub: "Bare-Metal → ERP → UI" },
          { value: "20+", label: "Systems & Repos", sub: "Production & Open Source" },
          { value: "99.9%", label: "Uptime Target", sub: "Proxmox VE & Ubuntu Server" }
        ],
        floatingCards: {
          card1Title: "ENTERPRISE ERP // ODOO v16–v19",
          card1Sub: "Custom Addons · v16→v19 Migrations · Fiscal API Billing",
          card2Title: "INFRASTRUCTURE // TIER 01-04",
          card2Sub: "Proxmox VE · Ubuntu Server LTS · Docker · PostgreSQL 17",
          card3Title: "HIGH-THROUGHPUT BACKEND",
          card3Sub: "Laravel 12 · Bun + Hono DDD · Node.js SMB2 · React 19"
        },
        terminal: {
          title: "marcos@rojdev-ubuntu: ~/production-cluster",
          hint: "Type 'help' or click a quick command chip:",
          placeholder: "Type a command (e.g. help, whoami, odoo, projects)..."
        }
      },
      marquee: [
        "ODOO ERP v16–v19 DEVELOPER",
        "PROXMOX VE VIRTUALIZATION",
        "UBUNTU SERVER INFRASTRUCTURE",
        "CLEAN ARCHITECTURE & DDD",
        "LARAVEL 12 & REACT 19 INERTIA",
        "HIGH-CONCURRENCY POSTGRESQL",
        "JASPERREPORTS & FISCAL APIS",
        "NODE.JS SMB2 & BUN Hono API"
      ],
      arch: {
        tag: "02 // VERTICAL SYSTEMS ARCHITECTURE",
        title: "From bare silicon to",
        titleItalic: "business logic.",
        subtitle: "I design, build, and operate complete systems end to end: infrastructure, high-performance backends, full-stack applications, AI agents powered by LLMs, and Odoo ERP (v16–v19). As a Forward Deployed Engineer and AI Engineer, I work with technical autonomy and business vision to turn every requirement into stable, secure, and measurable systems.",
        stackLabel: "TOPOLOGY // 4-TIER STACK",
        stackBadge: "4 LAYERS · 1 OWNER",
        stackTop: "BUSINESS & EXPERIENCE",
        stackBottom: "HARDWARE & VIRTUALIZATION",
        stageHint: "Click a layer or use the arrow keys to explore",
        evidenceLabel: "EVIDENCE",
        tiers: [
          {
            id: "tier-04",
            tier: "TIER 04 // APPLICATION & BUSINESS",
            short: "Application & ERP",
            name: "Odoo ERP · Laravel · React",
            tags: ["ERP", "API", "PDF"],
            value: "Frictionless sales, billing, and operations",
            summary: "Custom Odoo v16–v19 modules, Laravel 12 backends, REST/SOAP fiscal APIs, and React 19 interfaces built on Clean Architecture.",
            specs: ["Odoo v16–v19 & OWL", "Laravel 12 + Inertia", "React 19 + TypeScript", "Bun + Hono + Drizzle DDD", "Jaspersoft & QWeb PDF", "REST / SOAP Fiscal APIs"],
            metric: "P95 < 85ms",
            evidence: "P95 < 85ms on critical endpoints"
          },
          {
            id: "tier-03",
            tier: "TIER 03 // DATA & CONTAINERS",
            short: "Data & Containers",
            name: "Docker · PostgreSQL · MinIO · Redis",
            tags: ["Docker", "SQL", "S3"],
            value: "Secure, reproducible, and available data",
            summary: "Multi-stage Docker Compose containers, tuned PostgreSQL 17, MinIO S3 object storage, Redis, and automated TDD suites.",
            specs: ["Docker Compose Multi-Stage", "PostgreSQL 17 Tuning", "MinIO Object Storage", "Redis Cache & Queues", "SMB2 Network Streaming", "Automated TDD Suites"],
            metric: "One-command deploy",
            evidence: "Reproducible deployment in a single command"
          },
          {
            id: "tier-02",
            tier: "TIER 02 // SERVER & NETWORK",
            short: "Server & Network",
            name: "Ubuntu Server · NGINX · TLS",
            tags: ["HTTPS", "Proxy", "SSH"],
            value: "Stable, hardened service with automated HTTPS",
            summary: "Hardened Ubuntu Server LTS (SSH/UFW), NGINX reverse proxy, Let's Encrypt TLS 1.3, and Systemd-supervised daemons.",
            specs: ["Ubuntu Server LTS", "NGINX Reverse Proxy", "Let's Encrypt TLS 1.3", "Systemd Daemons", "UFW & SSH Hardening", "Bash / PowerShell Automation"],
            metric: "Automated TLS 1.3",
            evidence: "Automated TLS 1.3 · SSH/UFW hardening"
          },
          {
            id: "tier-01",
            tier: "TIER 01 // INFRASTRUCTURE & VIRTUALIZATION",
            short: "Infrastructure",
            name: "Proxmox VE · KVM/LXC · ZFS",
            tags: ["Cloud", "KVM/LXC", "ZFS"],
            value: "Reliable, scalable, and recoverable foundation",
            summary: "2-node Proxmox VE cluster with KVM/LXC virtualization, ZFS storage, VLAN segmentation, backups, and telemetry.",
            specs: ["Proxmox VE Hypervisor", "KVM & LXC Containers", "ZFS Storage & Snapshots", "VLAN Network Segmentation", "Automated Backups", "Resource Telemetry"],
            metric: "2 nodes · 100% integrity",
            evidence: "2-node cluster · 100% data integrity during migration"
          }
        ]
      },
      experience: {
        tag: "01 // PROFESSIONAL TRACK RECORD & ROLES",
        title: "Production-proven",
        titleItalic: "development experience.",
        subtitle: "A chronicle of the organizations, national open-source initiatives, and mission-critical infrastructures where I have built, migrated, and deployed software.",
        stackLabel: "CORE TECHNOLOGIES",
        deliverablesLabel: "KEY MILESTONES",
        blueprintLabel: "SYSTEM ARCHITECTURE IN THIS ROLE",
        totalLabel: "/ 05 KEY STAGES",
        jobs: [
          {
            id: "corpoeureka",
            index: "01",
            role: "Software Developer & Odoo Developer",
            company: "Corpoeureka (Corporación Eureka)",
            location: "Venezuela · On-site / Hybrid",
            period: "Present · Current Role",
            status: "CURRENT ROLE",
            summary: "Developing custom Odoo ERP modules (versions 16, 17, 18, and 19) tailored to complex corporate workflows, migrating custom addons across major versions, integrating digital fiscal invoicing in Venezuela, and refactoring codebases for peak performance.",
            bullets: [
              "Architecting and developing bespoke Odoo modules (Python, XML, OWL Framework) across Odoo v16, v17, v18, and v19 aligned with financial, logistics, and operational business logic.",
              "Executing technical migrations of custom modules and addons from Odoo v16 through v19, resolving ORM API changes, inherited views, and OWL asset bundles.",
              "Integrating Venezuelan digital fiscal invoicing systems via fault-tolerant REST/SOAP web services and transactional hooks.",
              "Refactoring legacy addons and optimizing PostgreSQL queries to eliminate bottlenecks in high-volume accounting operations.",
              "Designing and building pixel-accurate free-form invoice layouts and financial reports using Jaspersoft Studio and QWeb."
            ],
            tech: ["Odoo v16 – v19", "Python", "PostgreSQL", "OWL Framework", "Jaspersoft Studio", "QWeb Reports", "REST / SOAP APIs", "XML / XPath", "Git", "Ubuntu Server"],
            blueprint: {
              title: "Fiscal Invoicing & ERP Core Pipeline (v16–v19)",
              nodes: ["Odoo v16–v19 ORM", "Fiscal API Connector (REST/SOAP)", "Jaspersoft Free-Form Engine", "PostgreSQL Ledger"]
            }
          },
          {
            id: "portuguesa-unida",
            index: "02",
            role: "Open Source Contributor · Full Stack & Clean Architecture",
            company: "Portuguesa Unida",
            location: "Venezuela · Open Source Collaboration",
            period: "2026",
            status: "CIVIC & HUMANITARIAN OPEN SOURCE",
            summary: "Software engineering contributor to 'Portuguesa Unida - Centros de Acopio', a real-time humanitarian logistics and emergency response platform in Venezuela, implementing Clean Architecture (DDD) and interactive geospatial mapping.",
            bullets: [
              "Engineered the complete Emergencies & Incidents module for 'Portuguesa Unida' (sos-logistica-vzla) following Clean Architecture and Domain-Driven Design (DDD) across 11 layers (Domain entity, Domain errors, Repository port, Create/List/Update Use Cases, and TDD in-memory tests).",
              "Built persistence adapters with Drizzle ORM on PostgreSQL (`onConflictDoUpdate`) and Hono HTTP routes on Bun featuring non-destructive state transitions (`ACTIVE → CONTAINED → CLOSED`) and ADMIN/MANAGER role gates.",
              "Developed the real-time geospatial incident visualization in React 19 + MapLibre GL (`MapIncidentMarker` with dynamic pulsing severity halos), integrated with TanStack React Query v5 and the `/admin/incidents` console."
            ],
            tech: ["Bun", "Hono", "Clean Architecture & DDD", "Drizzle ORM", "React 19", "MapLibre GL", "TanStack Query v5", "TypeScript", "PostgreSQL"],
            blueprint: {
              title: "DDD Architecture & Geospatial Emergency Map (Portuguesa Unida)",
              nodes: ["React 19 + MapLibre GL", "Hono REST API (Bun)", "11-Layer DDD Use Cases", "Drizzle ORM + PostgreSQL"]
            }
          },
          {
            id: "compuplaza",
            index: "03",
            role: "Linux Infrastructure & Production Deployment",
            company: "CompuPlaza Online (compuplazaonline.com)",
            location: "Venezuela · Remote",
            period: "January 2026",
            status: "PRODUCTION DEPLOYMENT & DEVOPS",
            summary: "End-to-end VPS provisioning on Ubuntu 24.04 LTS and production deployment of the CompuPlaza Online Laravel e-commerce platform (compuplazaonline.com): LAMP stack engineering (Apache 2.4, PHP 8.3, MariaDB), VirtualHost overhaul eliminating 503 errors, filesystem and UFW firewall hardening, DNS routing, and automated TLS.",
            bullets: [
              "Provisioned a fresh Ubuntu 24.04 LTS VPS with a production LAMP stack: Apache 2.4, MariaDB, global Composer, and PHP 8.3 with required extensions (`php-mysql`, `php-sqlite3`, `php-gd`, `php-xml`, `php-curl`, `php-mbstring`, `php-zip`, `php-bcmath`).",
              "Diagnosed and permanently resolved HTTP 503 conflicts by migrating Apache from `mpm_event` to `mpm_prefork` + `mod_php` (`php8.3`) and `mod_rewrite`, serving `/var/www/compuplaza/public` directly across port 80/443 VirtualHosts without legacy reverse-proxy issues.",
              "Executed production Laravel deployment (`composer install --optimize-autoloader --no-dev`, production `.env`, `key:generate`, migrations, and config/route/view caching) with hardened `www-data` ownership and `775` permissions on `storage/` and `bootstrap/cache/`.",
              "Configured DNS records (A and CNAME for `compuplazaonline.com`), UFW firewall rules (SSH 22, HTTP 80, HTTPS 443), and automated Certbot (Let's Encrypt) SSL/TLS certificates with HTTP → HTTPS redirection, delivering complete operational runbooks."
            ],
            tech: ["Ubuntu 24.04 LTS", "Apache 2.4 (mpm_prefork)", "PHP 8.3", "Laravel", "MariaDB / MySQL", "Composer", "Certbot / Let's Encrypt", "UFW Firewall", "DNS (A / CNAME)", "Linux SysAdmin"],
            blueprint: {
              title: "VPS Infrastructure & Production LAMP Stack (compuplazaonline.com)",
              nodes: ["DNS + HTTPS (Let's Encrypt)", "UFW Firewall + Apache 2.4", "PHP 8.3 (mpm_prefork) + Laravel", "MariaDB + www-data Hardening"]
            }
          },
          {
            id: "acica",
            index: "04",
            role: "IT Coordinator & Full Stack / Backend Developer",
            company: "ACICA (ACICA Group · Tedoin · Sutecon)",
            location: "Venezuela",
            period: "2025",
            status: "INFRASTRUCTURE & DELIVERED ARCHITECTURE",
            summary: "Led IT infrastructure optimization and core software engineering across the ACICA corporate group (ACICA, Tedoin, and Sutecon): from load-balancing server workloads across 2 nodes and migrating Docker containers with persistent volumes, to building high-volume sales platforms and SMB2 media integrations for Odoo.",
            bullets: [
              "Optimized server infrastructure by distributing primary workloads across 2 nodes (Proxmox VE / Ubuntu Server), significantly improving internal application response times and migrating Docker containers alongside their persistent volumes with 100% data integrity.",
              "Built for Tedoin a sales, installation, and commission control platform for ISP contractors powered by Laravel 12, React 19 (Inertia.js), PostgreSQL 17, TypeScript, Tailwind CSS 4.0, and S3-compatible object storage (MinIO).",
              "Engineered 'API Publicidad', a specialized Node.js/Express microservice (with Docker Hub CI/CD) that queries and streams media from shared drives over the Samba (SMB2) protocol to be consumed by Odoo's web module as an advertising portal.",
              "Standardized decoupled Docker Compose environments across Ubuntu Server nodes for seamless development and production deployments."
            ],
            tech: ["Proxmox VE", "Ubuntu Server", "Docker & Volumes", "Odoo Web Module", "Laravel 12", "React 19 (Inertia.js)", "Node.js / Express", "Samba / SMB2", "PostgreSQL 17", "MinIO S3", "TypeScript"],
            blueprint: {
              title: "2-Node Docker Cluster · ISP Sales & SMB2 API → Odoo",
              nodes: ["2-Node Ubuntu/Docker Cluster", "Laravel 12 + React 19 + MinIO", "Node.js SMB2 API", "Odoo Web Module"]
            }
          },
          {
            id: "alcaldia-paez",
            index: "05",
            role: "Software Developer & Systems Administrator",
            company: "Alcaldía del Municipio Páez",
            location: "Portuguesa, Venezuela",
            period: "Previous Role",
            status: "CIVIC TECH INFRASTRUCTURE",
            summary: "Spearheaded the development of digital citizen platforms, internal management KPI dashboards, automated notification bots, and Ubuntu Server infrastructure.",
            bullets: [
              "Created the 'Citizen Survey & Information Collection' platform (SACWAN / Atención al Ciudadano) using Vue 3 (Quasar Framework, Pinia, Tailwind CSS) backed by a secure Node.js/Express REST API with MySQL and JWT authentication.",
              "Built an asynchronous Python Telegram Assistant Bot (python-telegram-bot, aiohttp, asyncio) enabling citizens to query social policies, request statuses, and commune data via local REST APIs.",
              "Developed 'SIA Indicadores' (HORUS Project), an executive dashboard for tracking municipal KPIs, generating dynamic PDF reports (DomPDF), background queue jobs, and interactive charts with PHP Laravel 8 and AdminLTE.",
              "Administered Ubuntu Server hosting environments, Docker deployments, REST API security, and relational database backups."
            ],
            tech: ["Vue 3", "Quasar Framework", "Pinia", "Node.js / Express", "Python Asyncio", "Telegram Bot API", "PHP Laravel 8", "MySQL", "Docker", "Ubuntu Server"],
            blueprint: {
              title: "Municipal E-Government Ecosystem",
              nodes: ["Vue 3 Quasar PWA", "Python Telegram Bot", "Express JWT API + Laravel 8", "MySQL Cluster"]
            }
          }
        ]
      },
      showcase: {
        tag: "03 // FEATURED CASE STUDIES (HORIZONTAL PARALLAX)",
        title: "Frontline",
        titleItalic: "engineering works.",
        subtitle: "Scroll through the internal architecture of four flagship systems combining Clean Architecture (DDD), backend throughput, Odoo developer tooling, and containerized deployment.",
        dragHint: "SCROLL TO EXPLORE THE LAB →",
        inspectBtn: "Inspect Architecture",
        sourceBtn: "Public Repository",
        privateBadge: "🔒 Private Repository",
        demoBtn: "Live Demo"
      },
      archive: {
        tag: "04 // COMPLETE SYSTEM & OPEN-SOURCE ARCHIVE",
        title: "Catalog of",
        titleItalic: "Projects & Open Source.",
        subtitle: "Explore the enterprise platforms, Open Source contributions (Portuguesa Unida), microservices, and developer tools built throughout my career. Click any card to inspect its technical blueprint.",
        filters: {
          all: "All Systems (12)",
          enterprise: "Full Stack & ERP",
          opensource: "Open Source & Impact",
          backend: "Backend & Bots",
          devops: "DevOps & Tooling",
          web: "Web & FinTech"
        },
        viewBlueprint: "Open Technical Blueprint",
        publicLabel: "Public on GitHub ↗",
        privateLabel: "🔒 Private Codebase"
      },
      arsenal: {
        tag: "05 // TECHNICAL ARSENAL & LIVE GITHUB TELEMETRY",
        title: "Full-stack",
        titleItalic: "command & control.",
        subtitle: "Curated technologies chosen for predictable performance, long-term maintainability, and frictionless production deployments on Ubuntu Server and Docker.",
        githubLiveTitle: "REAL-TIME GITHUB TELEMETRY",
        githubSyncing: "Synchronizing with api.github.com/users/rojdev...",
        githubSynced: "Live connected to api.github.com/users/rojdev",
        categories: [
          {
            name: "Odoo ERP (v16 to v19) & Enterprise Solutions",
            code: "MOD_01 // ERP_CORE",
            desc: "Deep customization and version migration of Odoo for fiscal, financial, and operational workflows.",
            items: [
              { name: "Odoo v16, v17, v18 & v19", level: 97, detail: "Custom Addons, ORM, Migrations" },
              { name: "OWL Framework & QWeb", level: 93, detail: "Reactive components & PDF reports" },
              { name: "Jaspersoft Studio", level: 90, detail: "Free-form fiscal invoice layouts" },
              { name: "Digital Fiscal Billing", level: 95, detail: "REST/SOAP fiscal API integrations" }
            ]
          },
          {
            name: "Backend Development & Microservices",
            code: "MOD_02 // BACKEND_ENG",
            desc: "Low-latency APIs, Clean Architecture (DDD), asynchronous processing, and enterprise network protocols.",
            items: [
              { name: "Python (Odoo / Asyncio / ETL)", level: 95, detail: "ERP Core, Async Bots, Scrapers" },
              { name: "PHP 8.4 & Laravel 8–12", level: 96, detail: "Inertia.js, Sail, Queues, Eloquent" },
              { name: "Node.js, Bun & Hono", level: 93, detail: "Clean Arch DDD, Drizzle, SMB2" },
              { name: "TypeScript & ESNext", level: 92, detail: "End-to-end strict type safety" }
            ]
          },
          {
            name: "Infrastructure, Virtualization & DevOps",
            code: "MOD_03 // SYSADMIN_OPS",
            desc: "From bare-metal hypervisors to hardened Ubuntu Server hosts and reproducible containers.",
            items: [
              { name: "Proxmox VE", level: 94, detail: "KVM/LXC Clusters, Node Management" },
              { name: "Ubuntu Server LTS", level: 96, detail: "Hardening, NGINX, Apache, Systemd" },
              { name: "Docker & Docker Compose", level: 96, detail: "Doxamp, Multi-stage builds, CI/CD" },
              { name: "MinIO S3 & SMB2 Shares", level: 90, detail: "Object storage & remote file streams" }
            ]
          },
          {
            name: "Databases & Modern Interfaces",
            code: "MOD_04 // DATA_AND_UI",
            desc: "Relational integrity under high concurrency and fast reactive & geospatial frontends.",
            items: [
              { name: "PostgreSQL 17 & MySQL", level: 95, detail: "Drizzle ORM, query tuning, pg_restore" },
              { name: "React 19, MapLibre & TanStack", level: 92, detail: "Inertia.js, Tailwind v4, Live Maps" },
              { name: "Vue 3 & Quasar Framework", level: 90, detail: "Pinia, PWAs, Executive Dashboards" },
              { name: "Vanilla Web & Extensions", level: 94, detail: "Web Components, Manifest V3" }
            ]
          }
        ]
      },
      contact: {
        tag: "06 // INITIALIZE CONNECTION",
        availability: "AVAILABLE FOR AMBITIOUS PROJECTS & ODOO / BACKEND CONSULTING",
        titleLine1: "Ready to scale your",
        titleLine2: "infrastructure?",
        subtitle: "Currently working as a Software Developer and Odoo Developer (v16–v19), open to challenging opportunities in ERP architecture, high-volume backend systems, and Ubuntu Server / Proxmox administration.",
        copyEmail: "Copy Email",
        emailCopied: "Copied to clipboard!",
        sendEmail: "Send Direct Email",
        linkedinBtn: "Connect on LinkedIn",
        githubBtn: "Explore GitHub (@rojdev)"
      },
      modal: {
        close: "Close [ESC]",
        architecture: "TECHNICAL ARCHITECTURE & FLOW",
        highlights: "KEY DEVELOPMENT HIGHLIGHTS",
        stack: "TECHNOLOGY STACK",
        repoBtn: "Open on GitHub",
        privateNotice: "🔒 Private Repository (Codebase protected under corporate agreement)",
        liveBtn: "View Live Deployment"
      }
    }
  },

  projects: [
    {
      id: "portuguesa-unida",
      code: "SYS_01",
      featured: true,
      isPrivate: false,
      category: "opensource",
      year: "2026",
      date: "2026-12-20",
      accent: "#ff3b1d",
      repoUrl: "https://github.com/Josemigg16/sos-logistica-vzla",
      liveUrl: null,
      tech: ["Bun", "Hono", "Clean Architecture (DDD)", "Drizzle ORM", "React 19", "MapLibre GL", "TanStack Query v5", "TypeScript", "PostgreSQL", "Tailwind v4"],
      diagram: ["React 19 + MapLibre GL", "Hono API (Bun)", "11-Layer DDD Module", "Drizzle + PostgreSQL"],
      es: {
        title: "Portuguesa Unida · Centros de Acopio & Mapa de Emergencias",
        type: "Plataforma Logística & Geoespacial (Open Source)",
        tagline: "Seguimiento en tiempo real de centros de acopio e incidencias de emergencia con Clean Architecture + DDD y MapLibre GL.",
        description: "Plataforma pública de coordinación logística y respuesta humanitaria en Venezuela. Contribuí diseñando e implementando el módulo completo de Emergencias ('incidents') de extremo a extremo: desde la arquitectura de dominio en 11 capas en el backend con Bun, Hono y Drizzle ORM hasta los marcadores geoespaciales interactivos en MapLibre GL y el panel administrativo en React 19.",
        highlights: [
          "Backend (@sos/api) estructurado en 11 capas bajo Clean Architecture y DDD: Entidad de dominio, Errores de dominio, Puerto de repositorio, Casos de uso Create/List/Update y tests TDD con repositorio in-memory.",
          "Máquina de estados segura sin borrado destructivo: las emergencias transicionan de ACTIVE → CONTAINED → CLOSED mediante PUT autenticado para roles ADMIN y MANAGER.",
          "Persistencia transaccional con Drizzle ORM sobre PostgreSQL (`onConflictDoUpdate`) y esquemas compartidos de validación en `@sos/shared`.",
          "Frontend (@sos/web) en React 19 con MapLibre GL (`MapIncidentMarker` con halos pulsantes dinámicos según severidad) y consola de gestión en `/admin/incidents`."
        ]
      },
      en: {
        title: "Portuguesa Unida · Relief Hubs & Live Emergency Map",
        type: "Geospatial Logistics Platform (Open Source)",
        tagline: "Real-time relief center tracking and emergency incident mapping built with Clean Architecture + DDD and MapLibre GL.",
        description: "Public humanitarian logistics and emergency coordination platform for Venezuela. I architected and implemented the end-to-end Emergencies ('incidents') module: from an 11-layer Domain-Driven Design backend on Bun, Hono, and Drizzle ORM to interactive MapLibre GL markers and the React 19 admin console.",
        highlights: [
          "11-layer Clean Architecture & DDD backend (@sos/api): Domain entity, Domain errors, Repository port, Create/List/Update use cases, and TDD unit tests with an in-memory repository.",
          "Non-destructive state machine: emergencies transition cleanly across ACTIVE → CONTAINED → CLOSED via RBAC-gated PUT endpoints (ADMIN/MANAGER).",
          "Relational persistence powered by Drizzle ORM on PostgreSQL (`onConflictDoUpdate`) and shared validation schemas in `@sos/shared`.",
          "React 19 geospatial frontend (@sos/web) featuring pulsing MapLibre GL emergency halos (`MapIncidentMarker`) and TanStack React Query v5 synchronization."
        ]
      }
    },
    {
      id: "isp-contractor-sales",
      code: "SYS_06",
      featured: true,
      isPrivate: true,
      category: "enterprise",
      year: "2025",
      date: "2025-10-15",
      accent: "#10b981",
      repoUrl: null,
      liveUrl: "https://control-ventas-isp-contratista-af8b22f5c535.herokuapp.com",
      tech: ["Laravel 12", "React 19", "Inertia.js", "PostgreSQL 17", "MinIO S3", "TypeScript", "Tailwind 4.0", "Docker", "Heroku"],
      diagram: ["React 19 + shadcn/ui", "Laravel 12 Engine", "MinIO S3 Storage", "PostgreSQL 17"],
      es: {
        title: "Control de Ventas, Instalaciones y Comisiones para Contratista ISP (Tedoin)",
        type: "Sistema de Gestión para Contratistas ISP (Plantilla Desplegable)",
        tagline: "Control integral de ventas, instalaciones, inventario y comisiones para contratistas ISP, desarrollado para Tedoin con Laravel, React y PostgreSQL.",
        description: "Sistema integral de gestión, auditoría y control de ventas, instalaciones y comisiones para contratistas ISP, desarrollado originalmente en 2025 para Tedoin. Combina Laravel 12 y React 19 mediante Inertia.js con PostgreSQL 17 para integridad transaccional y almacenamiento compatible con S3; en 2026 se ajustaron la sanitización, el seeding y el empaquetado para desplegarlo como plantilla en Heroku.",
        highlights: [
          "Arquitectura de contenedores Docker separada para desarrollo (Laravel Sail, PHP 8.4, Node 22) y despliegue en producción.",
          "Módulos de ventas, instalaciones guiadas por etapas, inventario de equipos e insumos, recuperaciones y reglas de comisiones con reportes PDF.",
          "Esquema PostgreSQL reproducible y seeding genérico idempotente para desplegar la plantilla sin dependencias de empresas.",
          "Interfaz reactiva tipada con TypeScript, Tailwind CSS 4.0 y build de assets con Vite listo para Heroku (buildpacks Node + PHP)."
        ]
      },
      en: {
        title: "Sales, Installation & Commission Control for ISP Contractors (Tedoin)",
        type: "ISP Contractor Management System (Deployable Template)",
        tagline: "End-to-end sales, installation, inventory, and commission control for ISP contractors, originally built for Tedoin with Laravel, React, and PostgreSQL.",
        description: "Integrated management, auditing, and control platform for ISP contractor sales, installations, and commissions, originally developed in 2025 for Tedoin. Pairs Laravel 12 and React 19 via Inertia.js with PostgreSQL 17 for transactional integrity and S3-compatible storage; during 2026, sanitization, seeding, and packaging were refined to deploy it as a Heroku template.",
        highlights: [
          "Sanitized, decoupled Docker topologies for local development (PHP 8.4, Node 22) and production environments.",
          "Sales, step-by-step installation workflows, equipment and supply inventory, recoveries, and configurable commission rules with PDF reports.",
          "Reproducible PostgreSQL schema and idempotent generic seeding to deploy the template without company-specific dependencies.",
          "Type-safe reactive interface built with TypeScript, Tailwind CSS 4.0, and a Vite asset build ready for Heroku (Node + PHP buildpacks)."
        ]
      }
    },
    {
      id: "odoo-debug-pro",
      code: "SYS_03",
      featured: true,
      isPrivate: false,
      category: "devops",
      year: "2026",
      date: "2026-02-13",
      accent: "#a855f7",
      repoUrl: "https://github.com/rojdev/odoo-debug",
      liveUrl: null,
      tech: ["Manifest V3", "Chrome Extensions API", "Vanilla JS", "Service Workers", "Odoo v16–v19", "CSS Variables"],
      diagram: ["Browser URL Interceptor", "Hash-Aware Parser", "Multi-Domain Store", "Dynamic Badge HUD"],
      es: {
        title: "Odoo Debug Pro · Manifest V3",
        type: "Extensión de Navegador para Desarrolladores Odoo",
        tagline: "Inyección automática de ?debug=1 y ?debug=assets con soporte multi-dominio y redirección inteligente.",
        description: "Extensión de navegador Open Source (Manifest V3) creada para acelerar el flujo diario de desarrollo en Odoo ERP (v16 a v19). Elimina la edición manual de URLs inyectando parámetros de depuración antes del hash (#) en entornos Local, Staging y Producción.",
        highlights: [
          "Redirección inteligente que posiciona `?debug=1` o `?debug=assets` exactamente antes del fragmento `#` de Odoo.",
          "Activación ergonómica: 1 clic para modo Debug estándar, doble clic para modo Assets Bundles.",
          "Iconografía dinámica en tiempo real (Verde: Debug, Azul: Assets, Rojo: Pausado, Gris: Inactivo).",
          "Gestión multi-dominio con función Auto-Add para registrar nuevos servidores Odoo automáticamente mientras navegas."
        ]
      },
      en: {
        title: "Odoo Debug Pro · Manifest V3",
        type: "Odoo Developer Browser Extension",
        tagline: "Automated ?debug=1 and ?debug=assets injection with multi-domain support and hash-aware routing.",
        description: "Open-source Manifest V3 browser extension built to streamline the daily Odoo ERP (v16–v19) development workflow. Eliminates manual URL editing by intelligently injecting debug parameters before the URL hash (#) across Local, Staging, and Production domains.",
        highlights: [
          "Smart hash-aware redirection that places `?debug=1` or `?debug=assets` cleanly before Odoo's `#` state fragment.",
          "Rapid ergonomic activation: single-click for standard debug mode, double-click for assets bundle debugging.",
          "Dynamic status iconography providing instant visual feedback (Green: Debug, Blue: Assets, Red: Paused, Grey: Inactive).",
          "Multi-domain configuration manager with Auto-Add discovery for newly visited Odoo instances."
        ]
      }
    },
    {
      id: "doxamp",
      code: "SYS_04",
      featured: true,
      isPrivate: false,
      category: "devops",
      year: "2026",
      date: "2026-01-06",
      accent: "#06b6d4",
      repoUrl: "https://github.com/rojdev/Doxamp",
      liveUrl: null,
      tech: ["Docker", "Docker Compose", "PHP", "Apache Rewrite", "MySQL", "phpMyAdmin", "Ubuntu Server"],
      diagram: ["docker compose up -d", "Apache + mod_rewrite", "PHP 512MB Runtime", "MySQL + phpMyAdmin"],
      es: {
        title: "Doxamp · Modern Docker LAMP Stack",
        type: "Infraestructura Local & Open Source Tooling",
        tagline: "El reemplazo moderno, ligero y contenerizado para XAMPP, WAMP y Laragon con cero configuración.",
        description: "Stack Docker LAMP diseñado para levantar entornos PHP/MySQL en segundos sin contaminar el sistema operativo anfitrión. Preconfigurado con límites de 512MB para importaciones masivas de bases de datos, hot-reload por volúmenes y soporte completo de `.htaccess`.",
        highlights: [
          "Zero-Configuration: listo para desarrollo local con un solo comando `docker compose up -d`.",
          "Preconfigurado con `upload_max_filesize`, `memory_limit` y `post_max_size` a 512MB para importar dumps SQL pesados sin errores.",
          "Módulo Apache `a2enmod rewrite` y `AllowOverride All` activados de fábrica para enrutamiento limpio.",
          "Código enlazado por volúmenes en `src/` con actualización instantánea y phpMyAdmin integrado en el puerto 8080."
        ]
      },
      en: {
        title: "Doxamp · Modern Docker LAMP Stack",
        type: "Local Infrastructure & Open Source Tooling",
        tagline: "A modern, lightweight containerized drop-in replacement for XAMPP, WAMP, and Laragon.",
        description: "Zero-configuration Docker LAMP stack engineered to spin up local PHP/MySQL development environments in seconds without polluting the host OS. Pre-tuned with 512MB upload limits for massive SQL imports, volume hot-reloading, and full `.htaccess` support.",
        highlights: [
          "Zero-Configuration workflow: ready out of the box with a single `docker compose up -d` command.",
          "Pre-configured 512MB `upload_max_filesize`, `memory_limit`, and `post_max_size` to effortlessly import large databases.",
          "Apache `a2enmod rewrite` and `AllowOverride All` enabled by default for custom framework routing.",
          "Hot-reloading volume mount (`src/`) paired with an isolated MySQL container and phpMyAdmin on port 8080."
        ]
      }
    },
    {
      id: "api-publicidad",
      code: "SYS_07",
      featured: false,
      isPrivate: true,
      category: "backend",
      year: "2025",
      date: "2025-09-15",
      accent: "#f59e0b",
      repoUrl: null,
      liveUrl: null,
      tech: ["Node.js", "Express", "SMB2 Protocol", "Docker", "GitHub Actions", "Docker Hub CI/CD"],
      diagram: ["HTTP Range Request", "Node.js Express API", "SMB2 Auth Tunnel", "Windows Media Share"],
      es: {
        title: "API Publicidad · Streaming SMB2 para Odoo (ACICA)",
        type: "Microservicio Backend de Red (Privado)",
        tagline: "API en Node.js que consulta carpetas compartidas por protocolo Samba (SMB2) para el módulo web de Odoo.",
        description: "Microservicio especializado desarrollado en ACICA con Node.js y Express que autentica, explora y transmite activos publicitarios directamente desde carpetas compartidas mediante el protocolo Samba (SMB2) para ser consumido en el módulo web del sistema Odoo, con pipeline CI/CD hacia Docker Hub.",
        highlights: [
          "Integración nativa con el protocolo de red SMB2 para lectura binaria de archivos multimedia sin duplicar almacenamiento.",
          "Pipeline de integración y despliegue continuo (GitHub Actions) que compila y publica imágenes en Docker Hub automáticamente.",
          "Manejo eficiente de buffers y streams para evitar saturación de memoria RAM durante la transmisión de video.",
          "Configuración agnóstica por variables de entorno para múltiples dominios de red Windows."
        ]
      },
      en: {
        title: "API Publicidad · SMB2 Streamer for Odoo (ACICA)",
        type: "Network Backend Microservice (Private)",
        tagline: "Node.js API querying shared folders over Samba (SMB2) for Odoo's web advertising module.",
        description: "Specialized Node.js/Express microservice engineered at ACICA that authenticates, queries, and streams advertising media from shared network folders via the Samba (SMB2) protocol to be consumed by Odoo's web module, complete with automated Docker Hub CI/CD.",
        highlights: [
          "Native SMB2 network protocol integration for direct binary streaming without duplicating media storage.",
          "Automated GitHub Actions CI/CD workflow building and pushing production images to Docker Hub.",
          "Memory-safe stream buffering for concurrent video and high-resolution image delivery.",
          "Environment-driven configuration supporting multiple remote Windows domains and share credentials."
        ]
      }
    },
    {
      id: "venerate-bcv",
      code: "SYS_02",
      featured: false,
      isPrivate: false,
      category: "web",
      year: "2026",
      date: "2026-07-11",
      accent: "#10b981",
      repoUrl: "https://github.com/rojdev/bcv-usdt-diferencial",
      liveUrl: "https://bcv-usdt-diferencial.vercel.app/",
      tech: ["Vanilla JS (ES6+)", "Chart.js", "REST APIs", "CSS Glassmorphism", "DolarApi", "CriptoYa API"],
      diagram: ["DolarApi + CriptoYa P2P", "Spread Math Engine", "Multi-Currency Calc", "Chart.js Telemetry"],
      es: {
        title: "VeneRate · Monitor Diferencial BCV / USDT",
        type: "Aplicación FinTech de Telemetría Cambiaria",
        tagline: "Análisis en tiempo real de brecha cambiaria (spread) entre tasas oficiales BCV y mercado cripto Binance P2P.",
        description: "Aplicación financiera interactiva que consume en vivo las APIs de DolarApi (USD/EUR BCV) y CriptoYa (USDT Binance P2P) para calcular el diferencial cambiario exacto, visualizar comparativas en Chart.js y simular conversiones multidivisa con poder adquisitivo real en USDT.",
        highlights: [
          "Consumo asíncrono concurrente de múltiples APIs financieras con auto-actualización programada cada 60 segundos.",
          "Motor de cálculo de spreads (brecha porcentual y nominal) entre Dólar BCV, Euro BCV y USDT P2P.",
          "Calculadora multidivisa inteligente (USD, EUR, USDT, VES) con soporte para pegar montos en distintos formatos regionales.",
          "Visualización comparativa adaptativa mediante Chart.js con estética oscura de alta precisión."
        ]
      },
      en: {
        title: "VeneRate · BCV / USDT Spread Monitor",
        type: "FinTech Exchange Telemetry Web App",
        tagline: "Real-time exchange rate spread analysis between official central bank rates and Binance P2P USDT.",
        description: "Interactive financial web application consuming live DolarApi (BCV USD/EUR) and CriptoYa (Binance P2P USDT) feeds to compute exact currency spreads, render Chart.js visualizations, and run multi-currency purchasing power simulations.",
        highlights: [
          "Concurrent asynchronous polling of financial APIs with a live 60-second auto-refresh countdown.",
          "Real-time spread calculation engine measuring percentage and nominal gaps across USD, EUR, and USDT.",
          "Smart multi-currency converter (USD, EUR, USDT, VES) supporting localized number paste formats.",
          "High-contrast Chart.js visual analytics built with pure semantic HTML5, modern CSS, and Vanilla ES6+."
        ]
      }
    },
    {
      id: "encuestas-ciudadanas",
      code: "SYS_09",
      featured: false,
      isPrivate: true,
      category: "enterprise",
      year: "2024",
      date: "2024-04-15",
      accent: "#3b82f6",
      repoUrl: null,
      liveUrl: null,
      tech: ["Vue 3", "Quasar Framework", "Pinia", "Node.js", "Express", "MySQL", "JWT", "Docker"],
      diagram: ["Vue 3 + Quasar UI", "Pinia State Store", "Express JWT API", "MySQL + Docker"],
      es: {
        title: "Sistema de Encuestas & Atención Ciudadana (SACWAN)",
        type: "Ecosistema Full Stack Vue 3 + Express API (Privado)",
        tagline: "Plataforma municipal para recolección de datos en campo, analítica social y gestión de solicitudes.",
        description: "Ecosistema compuesto por una aplicación frontend en Vue 3 con Quasar Framework y Pinia conectada a una API REST contenerizada en Node.js/Express con almacenamiento en MySQL, gráficas estadísticas y seguridad JWT.",
        highlights: [
          "Frontend reactivo multiplataforma construido con Vue 3, Quasar Framework, gestión de estado Pinia y Tailwind CSS.",
          "Backend API RESTful en Node.js y Express con autenticación mediante JSON Web Tokens (JWT) y controladores modulares.",
          "Gestión de inventario de ayudas sociales, políticas públicas y carga de evidencia fotográfica asociada a reportes.",
          "Despliegue contenerizado mediante Docker y Docker Compose sobre Ubuntu Server."
        ]
      },
      en: {
        title: "Citizen Survey & Civic Support Platform (SACWAN)",
        type: "Vue 3 + Express Full Stack Ecosystem (Private)",
        tagline: "Municipal platform for field data collection, social analytics, and citizen request management.",
        description: "Full-stack civic ecosystem pairing a Vue 3, Quasar Framework, and Pinia frontend with a containerized Node.js/Express REST API backed by MySQL, statistical charts, and JWT authentication.",
        highlights: [
          "Responsive cross-device frontend built with Vue 3, Quasar Framework, Pinia state management, and Tailwind CSS.",
          "Modular Node.js/Express REST API secured with JSON Web Token (JWT) middleware and role validation.",
          "Social aid inventory tracking, public policy metrics, and photographic evidence uploads.",
          "Containerized with Docker and Docker Compose on Ubuntu Server."
        ]
      }
    },
    {
      id: "sia-indicadores-bot",
      code: "SYS_08",
      featured: false,
      isPrivate: true,
      category: "backend",
      year: "2024",
      date: "2024-06-15",
      accent: "#ec4899",
      repoUrl: null,
      liveUrl: null,
      tech: ["PHP Laravel 8", "Python Asyncio", "Telegram Bot API", "Aiohttp", "MySQL", "DomPDF", "AdminLTE"],
      diagram: ["Telegram Async Bot", "Local REST APIs", "Laravel 8 Queue Workers", "DomPDF + KPI Charts"],
      es: {
        title: "SIA Indicadores & Bot Asistente de Telegram",
        type: "Dashboard Ejecutivo + Automatización en Python (Privado)",
        tagline: "Seguimiento de indicadores de gestión municipal y asistente ciudadano automatizado en Telegram.",
        description: "Suite de gobierno digital integrada por 'SIA Indicadores' (panel administrativo en Laravel 8 con colas asíncronas, gráficas y reportes DomPDF) y 'Python Páez Bot' (asistente virtual en Telegram con `aiohttp` y `asyncio` para consultas ciudadanas en tiempo real).",
        highlights: [
          "Panel ejecutivo en Laravel 8 con procesamiento de colas en segundo plano (`queue:work`), tablas dinámicas y exportación PDF.",
          "Bot de Telegram en Python asíncrono (`python-telegram-bot` + `aiohttp`) que consulta APIs REST locales sin bloquear el event loop.",
          "Consulta automatizada de estatus de solicitudes, programas de políticas sociales e información de comunas.",
          "Arquitectura híbrida PHP + Python interoperando sobre bases de datos MySQL y servicios HTTP internos."
        ]
      },
      en: {
        title: "SIA Indicadores & Python Telegram Assistant",
        type: "Executive KPI Dashboard + Python Automation (Private)",
        tagline: "Municipal KPI tracking dashboard paired with an asynchronous citizen assistant bot on Telegram.",
        description: "Digital governance suite combining 'SIA Indicadores' (a Laravel 8 executive dashboard with background queue workers, charts, and DomPDF reporting) and 'Python Páez Bot' (an async Telegram assistant using `aiohttp` and `asyncio` for real-time citizen queries).",
        highlights: [
          "Laravel 8 administrative portal featuring background database queue workers (`queue:work`), dynamic charts, and PDF generation.",
          "Non-blocking Python Telegram bot (`python-telegram-bot` + `aiohttp`) querying municipal REST endpoints asynchronously.",
          "Automated self-service lookups for citizen request statuses, social policy programs, and commune directories.",
          "Hybrid PHP + Python architecture interoperating cleanly over shared MySQL schemas and internal REST services."
        ]
      }
    },
    {
      id: "compuplaza-deploy",
      code: "SYS_05",
      featured: false,
      isPrivate: true,
      category: "devops",
      year: "2026",
      date: "2026-01-01",
      accent: "#ff3b1d",
      repoUrl: null,
      liveUrl: "https://compuplazaonline.com",
      tech: ["Ubuntu 24.04 LTS", "Apache 2.4", "PHP 8.3 (mpm_prefork)", "Laravel", "MariaDB", "Certbot TLS", "UFW Firewall", "DNS"],
      diagram: ["DNS + Certbot HTTPS", "UFW + Apache VirtualHost", "PHP 8.3 + Laravel Public", "MariaDB + Storage ACL"],
      es: {
        title: "CompuPlaza Online · Despliegue LAMP en Producción",
        type: "Infraestructura VPS & Despliegue Laravel (Privado)",
        tagline: "Puesta en producción sobre Ubuntu 24.04 LTS, resolución de Error 503 en Apache y SSL automatizado para compuplazaonline.com.",
        description: "Aprovisionamiento integral de servidor VPS en Ubuntu 24.04 LTS y despliegue productivo de la tienda CompuPlaza Online en Laravel. Incluyó la migración de Apache a `mpm_prefork` con `mod_php` PHP 8.3, corrección de VirtualHosts SSL sin proxy inverso, firewall UFW, DNS y documentación técnica de replicación.",
        highlights: [
          "Stack LAMP productivo en Ubuntu 24.04 LTS con Apache 2.4, MariaDB, Composer y suite completa de extensiones PHP 8.3.",
          "Eliminación definitiva del Error 503 reemplazando `mpm_event` y proxy inverso heredado por `mpm_prefork` + `mod_php` directo a `/public`.",
          "Endurecimiento de permisos (`www-data`, `775` en `storage/` y `bootstrap/cache/`), firewall UFW (22/80/443) y cachés de Laravel optimizados.",
          "Certificados HTTPS con Certbot (Let's Encrypt), redirección automática desde HTTP y guía reproducible de mantenimiento."
        ]
      },
      en: {
        title: "CompuPlaza Online · Production LAMP Deployment",
        type: "VPS Infrastructure & Laravel Rollout (Private)",
        tagline: "Ubuntu 24.04 LTS production rollout, Apache 503 error resolution, and automated SSL for compuplazaonline.com.",
        description: "End-to-end Ubuntu 24.04 LTS VPS provisioning and production launch for the CompuPlaza Online Laravel storefront. Covered migrating Apache to `mpm_prefork` with PHP 8.3 `mod_php`, clean SSL VirtualHosts without legacy reverse proxy rules, UFW firewall hardening, DNS routing, and reproducible deployment runbooks.",
        highlights: [
          "Production LAMP stack on Ubuntu 24.04 LTS featuring Apache 2.4, MariaDB, Composer, and full PHP 8.3 extension suite.",
          "Permanent fix for HTTP 503 errors by switching from `mpm_event` and legacy reverse proxy config to direct `mpm_prefork` + `mod_php` serving `/public`.",
          "Hardened filesystem ownership (`www-data`, `775` on `storage/` and `bootstrap/cache/`), UFW firewall (22/80/443), and Laravel production caches.",
          "Automated Certbot (Let's Encrypt) HTTPS certificates with HTTP-to-HTTPS redirection and full operations runbook."
        ]
      }
    }
  ]
};
