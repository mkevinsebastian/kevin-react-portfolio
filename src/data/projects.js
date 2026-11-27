// Image paths are from the 'public' folder
export const projects = [
  {
    imgSrc: "proj_osint_stealth_crawler.png",
    alt: "OSINT Stealth Crawler Architecture",
    title: "OSINT Stealth Web Crawler & Financial Intelligence Engine",
    description:
      "End-to-end cyber intelligence and automated web crawling platform built to autonomously discover illicit domains, navigate anti-bot protections, and extract deposit payment instruments at scale.",
    highlights: [
      "Stage 1 (OSINT Discovery): Parallel search cascade (Brave API, Bing, DuckDuckGo) with hijacked government/academic TLD filtering and operator batch approval gates.",
      "Stage 2 (Stealth Crawl & HITL): Concurrent Patchright stealth Chromium workers with automated dummy account registration, local ddddocr captcha OCR, and live noVNC/Xvfb Human-in-the-Loop fallback.",
      "Stage 3 (Evidence & AI Intel): Automated bank account, QRIS, and e-wallet extraction with MinIO/PostgreSQL evidence archiving, cross-batch red-flag scoring, entity network graph visualization, and vLLM intelligence narrative generation.",
    ],
    techStack: [
      "FastAPI",
      "React 19",
      "Patchright (Stealth Chromium)",
      "PostgreSQL",
      "MinIO",
      "vLLM / AI Analysis",
      "noVNC / Xvfb",
      "OCR (ddddocr)",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_hr_recruitment_ai.png",
    alt: "AI HR Recruitment System Architecture",
    title: "AI-Powered HR Recruitment & Psychometric Assessment Platform",
    description:
      "Full-stack applicant tracking and AI resume screening monorepo engineered to automate high-volume candidate evaluation, personality profiling, and end-to-end hiring pipelines.",
    highlights: [
      "AI Resume Screener: Batch CV ingestion stored in MinIO with automated LLM evaluation producing weighted match scores, structured reasoning, and hiring recommendations.",
      "Tokenized Psychometrics: Public token-gated assessment engine for automated MBTI & DISC personality testing with real-time trait scoring and candidate analytics.",
      "Enterprise Security & Workflow: Microsoft OAuth 2.0 SSO with email-whitelist RBAC (Admin vs. Executive Viewer), integrated interview calendar scheduling, and soft-delete candidate archiving.",
    ],
    techStack: [
      "React 19",
      "Bun",
      "Hono",
      "Prisma",
      "PostgreSQL",
      "MinIO",
      "LLM / AI Screening",
      "Microsoft OAuth SSO",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_openproject_pmo.png",
    alt: "Enterprise PMO & OpenProject Migration Architecture",
    title: "Enterprise PMO Governance Dashboard & OpenProject ETL Pipeline",
    description:
      "Dual-component project portfolio management ecosystem featuring a custom PMO governance web application and an automated migration engine for legacy project & defect trackers.",
    highlights: [
      "PMO Governance Portal: Built with React 19 and FastAPI to orchestrate project initiation workflows, multi-stage approvals, baseline snapshots, work package tracking, and real-time notifications.",
      "Automated Legacy ETL: Python and Ruby on Rails migration pipeline parsing MS Project OData exports and PVCS Change/Incident Requests to bulk-ingest 6,800+ hierarchical work packages via OpenProject REST API.",
      "Executive BI Layer: Automated dynamic custom field provisioning and optimized PostgreSQL analytical views powering live Power BI executive reporting.",
    ],
    techStack: [
      "React 19",
      "FastAPI",
      "Python",
      "OpenProject REST API",
      "Ruby on Rails",
      "PostgreSQL",
      "Alembic",
      "Power BI",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_outsystems_extraction.png",
    alt: "OutSystems Database & Binary Extraction Architecture",
    title: "OutSystems Database Reverse-Engineering & 62GB+ Binary Extraction Pipeline",
    description:
      "High-throughput 5-stage Python ETL and archival system designed to reverse-engineer obfuscated OutSystems 11 SQL Server schemas and extract 62.67 GB (139,800+ files) of split-table binary attachments.",
    highlights: [
      "Catalog Introspection: Automated analysis of OutSystems metadata catalogs (ossys_Entity / ossys_Espace) to isolate core business entities from 237+ physical OSUSR tables.",
      "Resilient Binary Streaming: Extracts VARBINARY(MAX) blobs using keyset pagination, magic-byte MIME detection, SHA-256 integrity hashing, checkpoint resume, and YYYY-MM/AppNo/CustomerID directory sharding.",
      "Reconciliation & Archival: Automated row-count and zero-byte auditing, dynamic data dictionary generation, and multi-mode Microsoft SharePoint / Graph API archival.",
    ],
    techStack: [
      "Python",
      "OutSystems 11",
      "Microsoft SQL Server",
      "pyodbc",
      "Microsoft Graph API",
      "SharePoint",
      "SQLite",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_rag_chatbot_n8n.png",
    alt: "RAG AI Chatbot & Semantic Cache Architecture",
    title: "RAG Conversational AI Chatbot & Semantic Vector Caching Workflow",
    description:
      "Low-latency Retrieval-Augmented Generation (RAG) conversational assistant orchestrated in n8n, combining PostgreSQL pgvector retrieval, local embeddings, and self-hosted LLM inference.",
    highlights: [
      "Multi-Layer Input Guardrails: Regex and heuristic sanitization blocking prompt injection attempts, jailbreak patterns, and off-topic queries while auto-detecting user language preference (ID/EN).",
      "Two-Tier Semantic Cache: Embeds queries via Ollama (bge-m3) and checks a PostgreSQL vector FAQ cache (0.88 cosine similarity threshold + keyword diff validation) for sub-second responses.",
      "Contextual RAG & Inference: Dynamic routing across vector collections, multi-turn conversation memory, vLLM / Gemma-4 12B generation, and automated reasoning-token stripping.",
    ],
    techStack: [
      "n8n",
      "PostgreSQL (pgvector)",
      "Ollama (bge-m3)",
      "vLLM / Gemma 4",
      "RAG Architecture",
      "JavaScript",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_headless_cms_gateway.png",
    alt: "Microservices Headless CMS & Kong Gateway Architecture",
    title: "Microservices Headless CMS & Kong API Gateway Platform",
    description:
      "Distributed enterprise Content Management System engineered with domain-isolated microservices behind a declarative Kong API Gateway and a React + Redux Toolkit administration SPA.",
    highlights: [
      "Microservices & Gateway: 4 Node.js/Express TypeScript services (Auth, Master Data, Transactional Content, Profile) and 1 FastAPI service routed through Kong API Gateway with request size & rate limiting.",
      "Database-per-Service Isolation: Logical multi-schema isolation on PostgreSQL 15 managed via independent Prisma schemas, paired with DB-backed JWT revocation and RBAC route guards.",
      "Media & SEO Automation: Automated image conversion to WebP via Multer/Sharp and a scheduled Playwright headless browser service for dynamic SPA sitemap indexing.",
    ],
    techStack: [
      "TypeScript",
      "Node.js / Express",
      "FastAPI",
      "Kong API Gateway",
      "React",
      "Redux Toolkit",
      "Prisma",
      "PostgreSQL",
      "Playwright",
      "Docker",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_corporate_portal_nextjs.png",
    alt: "Next.js Enterprise Portal & BFF Architecture",
    title: "Modern Enterprise Web Portal with BFF Proxy & On-Demand ISR",
    description:
      "High-performance public web application built with Next.js 16 (App Router) and React 19, serving as a dynamic presentation layer and Backend-for-Frontend (BFF) over headless CMS APIs.",
    highlights: [
      "Hybrid Rendering & BFF: Combines Server Components (SSR) and Incremental Static Regeneration (ISR) with on-demand webhook cache invalidation and custom proxy route handlers for secure file downloads.",
      "Interactive Experience & Search: Features client-side fuzzy command-palette search (Fuse.js), glassmorphic UI animations (Framer Motion), and responsive shadcn/ui + Tailwind CSS v4 components.",
      "Hardened Security & DevOps: Enforces strict Content Security Policy (CSP) headers, isomorphic DOMPurify HTML sanitization, Google reCAPTCHA form gates, and multi-stage Docker + Nginx CI/CD deployment.",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "shadcn/ui",
      "Nginx",
      "Docker",
      "GitLab CI/CD",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "proj_smart_meeting_room.png",
    alt: "Smart Meeting Room & Calendar Sync Architecture",
    title: "Smart Meeting Room Management & Bi-Directional Calendar Sync",
    description:
      "Full-stack workspace reservation monorepo combining a React 19 + TanStack Router dashboard and a FastAPI backend with automated multi-platform calendar synchronization.",
    highlights: [
      "Conflict-Free Scheduling Engine: Validates room capacity, recurring time slots, and overlapping reservations in real time with SQLAlchemy/SQLModel and PostgreSQL.",
      "Multi-Platform Calendar Bridge: Seamless two-way event synchronization with Microsoft Graph API (tenant-based) and Google Calendar API, backed by OAuth 2.0 and JWT authentication.",
      "Automated Background Workers: APScheduler task runners managing automated booking reminders, room status transitions, and Alembic database migrations.",
    ],
    techStack: [
      "React 19",
      "FastAPI",
      "TypeScript",
      "TanStack Router & Query",
      "Zustand",
      "PostgreSQL",
      "Microsoft Graph API",
      "Google Calendar API",
    ],
    isConfidential: true,
  },
  {
    imgSrc: "Aplikasi Inventaris.png",
    alt: "Aplikasi Inventaris",
    title: "Inventory Management System - Website Application",
    description:
      "Full-stack inventory management system using Golang, React, and PostgreSQL. Deployed locally using Docker, with production hosted on Vercel and connected to Supabase for the database.",
    techStack: ["Golang", "React", "PostgreSQL", "Docker", "Supabase", "Vercel"],
  },
  {
    imgSrc: "task_manager_react.png",
    alt: "React",
    title: "Task Tracker - Website Application",
    description:
      "Full-stack task management app using FastAPI, React, and PostgreSQL with Docker deployment.",
    techStack: ["FastAPI", "React", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/mkevinsebastian/react-tasktracker.git",
  },
  {
    imgSrc: "Mendix Project.png",
    alt: "mendix",
    title: "Resource Forms - Website & Mobile Application",
    description:
      "Developed a full-stack approval form application using the Mendix low-code platform accessible across responsive web and mobile devices.",
    techStack: ["Mendix", "Low-Code", "Microflows", "Responsive UI"],
    linkUrl: "https://projectmanagement196-sandbox.mxapps.io/index.html?profile=Responsive",
    linkLabel: "Website & Mobile Link",
  },
  {
    imgSrc: "safespace_home.png",
    alt: "safespace",
    title: "SafeSpace - Mobile Application",
    description:
      "Developed a cross-platform full-stack mobile app using Flutter, Dart, and Supabase for my undergraduate thesis, focused on minimizing and reporting sexual harassment on college campuses.",
    techStack: ["Flutter", "Dart", "Supabase", "Mobile App"],
    paperUrl: "https://docs.google.com/document/d/1_m7U1-Rz7_uYQ3ETVOzH8ytF0hi0ixHD/edit",
  },
  {
    imgSrc: "quoteful.jpg",
    alt: "quoteful",
    title: "Quoteful - Front-End Mobile",
    description:
      "Built using Java and Android Studio, aimed at displaying categorized motivational quotes for the Mobile Programming course.",
    techStack: ["Java", "Android Studio", "Mobile UI"],
    githubUrl: "https://github.com/ray3347/quoteful.git",
  },
  {
    imgSrc: "rmcs_bert.png",
    alt: "Sentiment Classification",
    title: "Resampling Textual Data Comparison for Sentiment Classification Performance - Machine Learning",
    description:
      "Developed a text classification program using BERT, RUS, ROS, and K-Fold cross-validation in Python, with results published in the Binus CommIT Journal.",
    techStack: ["Python", "BERT", "NLP", "Machine Learning"],
    githubUrl: "https://github.com/mkevinsebastian/RMCS.git",
    paperUrl: "https://docs.google.com/document/d/1ZQrHbpAGHHXaEDd4ay8YMd1ewePLhSP_/edit#heading=h.xu1pr4noqt9d",
  },
  {
    imgSrc: "kpopzstation.png",
    alt: "Website Application",
    title: "KpopZStation - Website Application",
    description:
      "Built a full-stack e-commerce website with ASP.NET & C#, applying Domain-Driven Design (DDD) principles to enhance modularity and maintainability.",
    techStack: ["ASP.NET", "C#", "Domain-Driven Design", "SQL Server"],
    githubUrl: "https://github.com/mkevinsebastian/PSD_lec.git",
  },
  {
    imgSrc: "HIMTI Workshop.png",
    alt: "himti_workshop",
    title: "HIMTI Web Internship 2022 - Front-End Website",
    description:
      "Built with HTML & CSS during the 2022 HIMTI activist selection. Completed in three days, featuring four responsive sections: Home, Events, About Us, and Contact Us.",
    techStack: ["HTML5", "CSS3", "Responsive Design"],
    githubUrl: "https://github.com/mkevinsebastian/HIMTI_internweb.git",
  },
  {
    imgSrc: "finuet.png",
    alt: "FINUET",
    title: "FINUET - Front-End Website",
    description:
      "Built with HTML, CSS, and JavaScript featuring multiple health & fitness sections and an interactive BMI calculator for the Software Engineering course.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/mkevinsebastian/Finuet.git",
  },
  {
    imgSrc: "furnid.png",
    alt: "Furnid",
    title: "Furnid - Front-End Website",
    description:
      "Built an HTML, CSS, and JavaScript furniture showcase website with product listings, promotions, and user authentication for the Human-Computer Interaction course.",
    techStack: ["HTML5", "CSS3", "JavaScript", "UI/UX"],
    githubUrl: "https://github.com/mkevinsebastian/HCI_lab.git",
  },
  {
    imgSrc: "vorskins.png",
    alt: "VORSKINS",
    title: "VORSKINS - Front-End Website",
    description:
      "Collaboratively developed an HTML & CSS skincare brand website for a Human-Computer Interaction course, featuring product catalogs, promotions, and membership registration.",
    techStack: ["HTML5", "CSS3", "UI/UX"],
    githubUrl: "https://github.com/mkevinsebastian/HCI_lab2.git",
  },
];
