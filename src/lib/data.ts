// lib/data.ts
import {
  Briefcase,
  Code,
  GraduationCap,
  Trophy,
  Award,
  GitMerge,
} from "lucide-react";

// Define and export the type for a single project
export type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  image: string;
  live?: string;
  github?: string;
  appStore?: string;
  playStore?: string;
  /**
   * "owner/repo". The live link is read from that repo's GitHub homepage field,
   * falling back to `live` (see lib/live-links.ts).
   */
  liveFromRepo?: string;
};

// Ordered by importance: the first four are featured on the home page.
export const projects: Project[] = [
  {
    id: 1,
    title: "Anubhuti Parent Connect (Work)",
    description:
      "School–parent app I built as sole developer at JISL and shipped to the App Store, Google Play and web: 58 screens, 31 MySQL tables, ~200 parents. Bulk endpoints cut album tag loading from 205 requests to 1 (2,000ms → 16ms), indexing cut file lookups from 1,222 rows to 3, and the web bundle shrank 82%.",
    technologies: ["React Native", "Expo", "TypeScript", "Node.js", "Express", "MySQL", "AWS"],
    image: "/anubhuti.webp",
    appStore: "https://apps.apple.com/in/app/anubhuti-connect/id6808951697",
    playStore:
      "https://play.google.com/store/apps/details?id=com.jisl.anubhuticonnect",
  },
  {
    id: 2,
    title: "lumen — LLM Inference Engine",
    description:
      "LLM inference engine written from scratch in C++20 with a CUDA backend: mmap loader, BPE tokenizer, KV cache, grouped-query attention, int8 weights and batched prompts. Runs a 110M-parameter TinyStories model at 902 tok/s on a T4 (int8), with 3.6x less weight memory than float32. Also compiles to WebAssembly for the in-browser demo.",
    technologies: ["C++20", "CUDA", "CMake", "WebAssembly", "GoogleTest", "GitHub Actions"],
    image: "/lumen.webp",
    live: "https://secretjod.github.io/lumen/",
    github: "https://github.com/secretJod/lumen",
  },
  {
    id: 3,
    title: "AQ Space — AI Learning Workspace",
    description:
      "Turns YouTube lectures into hand-drawn, notebook-style study notes on the web and as PDF. Long videos run through a checkpointed map-reduce pipeline that resumes after failures, with Whisper as the transcript fallback, Q&A that cites timestamps and Google Drive sync. 690+ automated tests in CI.",
    technologies: ["JavaScript", "Node.js", "Express", "Python", "Flask", "Gemini", "Whisper", "SQLite", "Docker"],
    image: "/aqspace.webp",
    live: "https://aqspace.karanupadhyay1220.workers.dev",
    github: "https://github.com/secretJod/AqSpace",
  },
  {
    id: 4,
    title: "DealFlow — AI Marketplace",
    description:
      "Community marketplace with an AI assistant. A semantic router sends each chat to a buying, selling or support agent grounded in current listings, with bounded per-user memory. Django REST API with JWT auth, a separate Flask AI service and a React front end. In active development, with pgvector search next.",
    technologies: ["React", "Django", "Flask", "Groq", "PostgreSQL", "Docker"],
    image: "/placeholder.jpg",
    github: "https://github.com/secretJod/DealFlow",
    live: "https://dealflow.karanupadhyay1220.workers.dev",
    liveFromRepo: "secretJod/DealFlow",
  },
  {
    id: 5,
    title: "mcp-sentinel — MCP Security Scanner",
    description:
      "Offline scanner that flags poisoned MCP tool definitions before an AI agent trusts them: hidden instructions, invisible Unicode, tool shadowing, exfiltration-shaped parameters and rug pulls. 15 rules, SHA-256 lockfile pinning, SARIF output, zero runtime dependencies and 229 tests.",
    technologies: ["Python", "MCP", "SARIF", "pytest", "GitHub Actions"],
    image: "/mcp-sentinel.webp",
    github: "https://github.com/secretJod/mcp-sentinel",
  },
  {
    id: 6,
    title: "BingeWatch — Watch Parties",
    description:
      "Self-hosted watch parties: your computer streams a movie to everyone's phone in sync, then wipes it. WebSocket rooms with chat and reactions, resumable uploads and on-demand ffmpeg HLS from 240p to 1080p with a disk cap. Built by directing a team of AI coding agents.",
    technologies: ["Node.js", "Express", "WebSocket", "ffmpeg", "HLS", "JavaScript"],
    image: "/bingewatch.webp",
    github: "https://github.com/secretJod/BingeWatch",
  },
  {
    id: 7,
    title: "URL Shortener",
    description:
      "Go URL shortener with a cache-first redirect path, API-key auth and sliding-window rate limiting. Click analytics run off the redirect path through a Redis Streams consumer group. Ships with Docker, GitHub Actions, Prometheus + Grafana monitoring and k6 load tests.",
    technologies: ["Go", "Fiber", "React", "PostgreSQL", "Redis", "Docker", "GitHub Actions", "Prometheus", "Grafana", "k6"],
    image: "/url.jpg",
    github: "https://github.com/secretJod/Url-Shortner",
  },
  {
    id: 8,
    title: "IM Portal — Shop-Floor Production (Work)",
    description:
      "Offline-first PWA for an injection moulding plant: supervisors log production, downtime and rejections per shift across 196 machines and 6,609 item variants. Entries sync from IndexedDB to MySQL, with KPI dashboards and an SAP export. Verified by a 61-check end-to-end suite.",
    technologies: ["PWA", "IndexedDB", "PHP", "MySQL", "Next.js"],
    image: "/im-portal.webp",
  },
  {
    id: 9,
    title: "AP Invoice Platform (Work)",
    description:
      "Human-review layer for AI-extracted invoices arriving through Gmail, n8n and Gemini. Reviewers check the PDF beside the extracted fields before approving. Compare-and-swap status updates guard against double posting, and one server-side poller feeds every tab over SSE.",
    technologies: ["Next.js", "TypeScript", "MySQL", "n8n", "Gemini", "SSE"],
    image: "/invoice.webp",
  },
  {
    id: 10,
    title: "Vendor Management Platform (Work)",
    description:
      "Contract lifecycle system covering contracts, stages, deliverables and payments. Vendors get single-use access links instead of passwords. Optimistic concurrency stops lost updates, idempotency keys stop duplicate payments, and CI tests against a real MySQL container.",
    technologies: ["Next.js", "TypeScript", "Prisma", "MySQL", "OAuth", "GitHub Actions"],
    image: "/vendor.webp",
  },
  {
    id: 11,
    title: "Theme Engine — MCP Server (Work)",
    description:
      "Design reference that AI coding agents can query directly over MCP: 81 themes exportable as CSS variables, JSON tokens or ready-made prompts, plus a library of 18,000+ mobile app screenshots. REST endpoints and an interactive customizer serve people too.",
    technologies: ["Next.js", "MCP", "REST", "Three.js", "Vercel"],
    image: "/theme-engine.webp",
  },
  {
    id: 12,
    title: "Solar Globe (Work)",
    description:
      "Interactive 3D globe of 10,178 solar pump installations with capacity, state and year filters. Replaced a page carrying 13.6MB of inline JSON with a database-backed app, joining two Excel sources on consumer number with no orphan records.",
    technologies: ["Next.js", "Mapbox GL", "Prisma", "MySQL"],
    image: "/globe.webp",
  },
];

export type HistoryItem = {
  icon: typeof Briefcase;
  title: string;
  company?: string;
  institution?: string;
  date: string;
  description: string;
  highlights?: string[];
  links?: { label: string; href: string }[];
};

// Career, Education & Achievement History (newest first)
export const historyData: HistoryItem[] = [
  {
    icon: Briefcase,
    title: "Full-Stack Developer | Applied AI",
    company: "Jain Irrigation Systems Ltd (JISL), Jalgaon",
    date: "Jun 2026 - Present",
    description:
      "Sole developer of Anubhuti Parent Connect (React Native, Expo, Node.js, MySQL, AWS) and builder of internal platforms with AI-driven engineering workflows.",
    highlights: [
      "Shipped Anubhuti to the App Store, Google Play & web in 8 weeks — ~200 parents, 15 teachers, 58 screens.",
      "Led the v2.0.0 hardening release: 17 performance, security and reliability issues fixed and verified in production.",
      "100x+ faster hot paths (2,000ms → 16ms); web bundle −82%.",
      "Face-recognition album at 96.4% precision / 91.8% recall.",
      "Fixed real production bugs: a personal-data leak, an OTP sign-in flaw and duplicate-write races.",
      "Ran releases on AWS EC2 with nginx, PM2, staging worktrees, backups and repeatable migrations.",
      "Designed a multi-agent Claude Code workflow (lead + workers) with a human approval gate before every production deploy.",
      "Built 10+ internal tools in 4 months across manufacturing, finance, CRM and project tracking.",
    ],
  },
  {
    icon: GitMerge,
    title: "Open-Source Contributor, AI Security",
    company: "Microsoft PyRIT & agentic_security",
    date: "Nov 2026",
    description:
      "Three pull requests reviewed and merged upstream in AI red-teaming tools.",
    highlights: [
      "Microsoft PyRIT: cipher prompts now explain how digits are encoded, so target models decode numbers correctly.",
      "agentic_security: leak detector now catches card numbers followed by a CVV or expiry date.",
      "agentic_security: sandbox-escape detector now recognizes /.dockerenv checks.",
    ],
    links: [
      { label: "PyRIT #4364", href: "https://github.com/microsoft/PyRIT/pull/4364" },
      { label: "agentic_security #386", href: "https://github.com/msoedov/agentic_security/pull/386" },
      { label: "agentic_security #388", href: "https://github.com/msoedov/agentic_security/pull/388" },
    ],
  },
  {
    icon: Briefcase,
    title: "Software Development Intern",
    company: "SmallFare (Remote)",
    date: "Aug 2025 - Oct 2025",
    description:
      "Built e-commerce features across 3D, search and auth.",
    highlights: [
      "React Three Fiber 3D viewer: 450MB → 7MB page, −98% backend load.",
      "Elasticsearch + Redis search with AI ranking.",
      "JWT access+refresh auth; 25+ endpoints migrated to Prisma.",
      "Fixed a critical unauthorized-admin-access vulnerability.",
    ],
  },
  {
    icon: Trophy,
    title: "Flipkart GRID 7.0 Semifinalist",
    company: "Achievement",
    date: "2025",
    description:
      "Top 1% of 160,000+ participants. 900+ LeetCode problems solved, top 35% globally.",
  },
  {
    icon: Award,
    title: "1st Prize – AI & ML Research Paper",
    institution: "International Conference",
    date: "2024",
    description:
      "Awarded 1st Prize for original research in AI and Machine Learning.",
  },
  {
    icon: Trophy,
    title: "Tata Imagination Challenge Semifinalist",
    company: "Achievement",
    date: "2023 & 2024",
    description:
      "Semifinalist two years running among 312,000+ participants.",
  },
  {
    icon: Code,
    title: "Hackathons",
    company: "Achievement",
    date: "2023 - 2025",
    description:
      "SIH internal-round qualifier & team lead; Runner-up GDG Bhopal; Top 5 Web3Spell; Top 10 Sheryians Hackathon.",
  },
  {
    icon: GraduationCap,
    title: "MCA (AI & ML)",
    institution: "LNCT, Bhopal",
    date: "2023 - Present",
    description: "Specializing in Artificial Intelligence and Machine Learning. CGPA 8.5.",
  },
  {
    icon: GraduationCap,
    title: "B.Sc in Computer Science",
    institution: "NMU University, Maharashtra",
    date: "2019 - 2022",
    description: "CGPA 9.11.",
  },
];

export const frontendTech = [
  "React Native",
  "Expo",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "FastAPI",
  "Django",
  "Flask",
  "PWA",
];

export const backendTech = [
  "MySQL",
  "PostgreSQL",
  "Prisma",
  "Redis",
  "RabbitMQ",
  "Kafka",
  "Claude Code",
  "Multi-agent orchestration",
  "MCP servers",
  "RAG",
  "pgvector",
  "LLM evaluation",
  "Fine-tuning",
  "LLM inference",
  "CUDA",
];

export const toolsAndDevops = [
  "AWS EC2",
  "nginx",
  "PM2",
  "Docker",
  "GitHub Actions",
  "EAS Build",
  "Vercel",
  "Cloudflare Tunnel",
  "Prometheus",
  "Grafana",
];

export const programmingLanguages = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Go",
  "SQL",
  "Java",
  "C/C++",
  "PHP",
];
