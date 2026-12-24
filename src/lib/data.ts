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
  /** Case study URL; must have an entry in lib/case-studies. */
  slug: string;
  category: "work" | "personal";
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
    slug: "anubhuti",
    category: "work",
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
    slug: "lumen",
    category: "personal",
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
    slug: "aqspace",
    category: "personal",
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
    slug: "dealflow",
    category: "personal",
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
    slug: "mcp-sentinel",
    category: "personal",
    title: "mcp-sentinel — MCP Security Scanner",
    description:
      "Offline scanner that flags poisoned MCP tool definitions before an AI agent trusts them: hidden instructions, invisible Unicode, tool shadowing, exfiltration-shaped parameters and rug pulls. 15 rules, SHA-256 lockfile pinning, SARIF output, zero runtime dependencies and 229 tests.",
    technologies: ["Python", "MCP", "SARIF", "pytest", "GitHub Actions"],
    image: "/mcp-sentinel.webp",
    github: "https://github.com/secretJod/mcp-sentinel",
  },
  {
    id: 6,
    slug: "bingewatch",
    category: "personal",
    title: "BingeWatch — Watch Parties",
    description:
      "Self-hosted watch parties: your computer streams a movie to everyone's phone in sync, then wipes it. WebSocket rooms with chat and reactions, resumable uploads and on-demand ffmpeg HLS from 240p to 1080p with a disk cap. Built by directing a team of AI coding agents.",
    technologies: ["Node.js", "Express", "WebSocket", "ffmpeg", "HLS", "JavaScript"],
    image: "/bingewatch.webp",
    github: "https://github.com/secretJod/BingeWatch",
  },
  {
    id: 7,
    slug: "url-shortener",
    category: "personal",
    title: "URL Shortener",
    description:
      "Go URL shortener with a cache-first redirect path, API-key auth and sliding-window rate limiting. Click analytics run off the redirect path through a Redis Streams consumer group. Ships with Docker, GitHub Actions, Prometheus + Grafana monitoring and k6 load tests.",
    technologies: ["Go", "Fiber", "React", "PostgreSQL", "Redis", "Docker", "GitHub Actions", "Prometheus", "Grafana", "k6"],
    image: "/url.jpg",
    github: "https://github.com/secretJod/Url-Shortner",
  },
  {
    id: 8,
    slug: "im-portal",
    category: "work",
    title: "IM Portal — Shop-Floor Production (Work)",
    description:
      "Offline-first PWA for an injection moulding plant: supervisors log production, downtime and rejections per shift for every machine, with no connection needed. Entries sync from IndexedDB to MySQL, with KPI dashboards and an ERP export. Verified by a 61-check end-to-end suite.",
    technologies: ["PWA", "IndexedDB", "PHP", "MySQL", "Next.js"],
    image: "/im-portal.webp",
  },
  {
    id: 9,
    slug: "ap-invoice",
    category: "work",
    title: "AP Invoice Platform (Work)",
    description:
      "Human-review layer for AI-extracted invoices. Reviewers check the PDF beside the extracted fields before approving. Compare-and-swap status updates guard against double posting, and one server-side poller feeds every tab over SSE.",
    technologies: ["Next.js", "TypeScript", "MySQL", "LLM extraction", "SSE"],
    image: "/invoice.webp",
  },
  {
    id: 10,
    slug: "vendor-management",
    category: "work",
    title: "Vendor Management Platform (Work)",
    description:
      "Contract lifecycle system covering contracts, stages, deliverables and payments. Vendors get single-use access links instead of passwords. Optimistic concurrency stops lost updates, idempotency keys stop duplicate payments, and CI tests against a real MySQL container.",
    technologies: ["Next.js", "TypeScript", "Prisma", "MySQL", "OAuth", "GitHub Actions"],
    image: "/vendor.webp",
  },
  {
    id: 11,
    slug: "theme-engine",
    category: "work",
    title: "Theme Engine — MCP Server (Work)",
    description:
      "Design reference that AI coding agents can query directly over MCP: 81 themes exportable as CSS variables, JSON tokens or ready-made prompts, plus a library of 18,000+ mobile app screenshots. REST endpoints and an interactive customizer serve people too.",
    technologies: ["Next.js", "MCP", "REST", "Three.js", "Vercel"],
    image: "/theme-engine.webp",
  },
  {
    id: 12,
    slug: "solar-globe",
    category: "work",
    title: "Solar Globe (Work)",
    description:
      "Interactive 3D globe of 10,000+ solar pump installations with capacity, state and year filters. Replaced a page carrying 13.6MB of inline JSON with a database-backed app, joining two Excel sources on consumer number with no orphan records.",
    technologies: ["Next.js", "Mapbox GL", "Prisma", "MySQL"],
    image: "/globe.webp",
  },
  {
    id: 13,
    slug: "agent-pipeline",
    category: "work",
    title: "Agent Pipeline — Multi-Agent Workflow (Work)",
    description:
      "Framework for running several Claude Code sessions as one team. A lead agent scopes the work and assigns roles, workers build in parallel, and plain files carry every message between them. No production deploy happens without human approval.",
    technologies: ["Claude Code", "Multi-agent orchestration", "tmux", "PowerShell"],
    image: "/agent-pipeline.webp",
  },
];

export type HistoryItem = {
  icon: typeof Briefcase;
  title: string;
  organization: string;
  date: string;
  description: string;
  /** Up to three short facts, shown on the card. */
  stats: { value: string; label: string }[];
  /** Full story, shown in the detail panel. */
  sections: { heading: string; points: string[] }[];
  links?: { label: string; href: string }[];
};

// Career, Education & Achievement History (newest first)
export const historyData: HistoryItem[] = [
  {
    icon: Briefcase,
    title: "Full-Stack Developer | Applied AI",
    organization: "Jain Irrigation Systems Ltd (JISL), Jalgaon",
    date: "Jun 2026 - Present",
    description:
      "Sole developer of a school app live on iOS, Android and web, and builder of internal platforms for manufacturing, finance and sales.",
    stats: [
      { value: "3", label: "platforms shipped by one developer" },
      { value: "100x+", label: "faster on the slowest paths" },
      { value: "10+", label: "internal tools in 4 months" },
    ],
    sections: [
      {
        heading: "Anubhuti Parent Connect",
        points: [
          "Took a school app from architecture to the App Store, Google Play and web in 8 weeks. It has 58 screens and serves about 200 parents and 15 teachers.",
          "Covers attendance, notices, homework, leave, fees, push notifications and a photo gallery that respects each family's consent.",
          "Built a \"My Child\" album using face recognition on consented photos, at 96.4% precision and 91.8% recall. Unsure matches go to a teacher.",
          "Handled the full store release cycle, including fixing an App Store rejection and getting the app approved.",
        ],
      },
      {
        heading: "Performance and reliability",
        points: [
          "Led the v2.0.0 release: 17 performance, security and reliability issues fixed and verified in production.",
          "Replaced 205 tag requests per album with one bulk request, from about 2,000ms to 16ms.",
          "Indexed file lookups so they read 3 rows instead of scanning 1,222.",
          "Cut the web bundle from 5.0MB to 0.92MB with compression and long-lived caching.",
          "Tightened privacy, sign-in and data-consistency rules, and made repeated submissions safe.",
        ],
      },
      {
        heading: "Internal platforms",
        points: [
          "Shop-floor production app that works offline on tablets and syncs when the connection returns.",
          "Invoice review platform where people check AI-extracted data before approval.",
          "Vendor contract platform covering stages, deliverables and payments.",
          "Also built a 3D solar installation map, a CRM portal, a tool-room inventory and a project tracker.",
        ],
      },
      {
        heading: "AI-driven engineering",
        points: [
          "Designed a multi-agent Claude Code workflow: a lead agent plans, worker agents build in parallel, and I approve every production deploy.",
          "Built and deployed an MCP server that gives coding agents 81 design themes.",
          "Set team conventions for working with AI: verify by running, ask before irreversible actions and never expose secrets.",
        ],
      },
    ],
    links: [
      { label: "Anubhuti case study", href: "/projects/anubhuti" },
      { label: "Shop-floor portal", href: "/projects/im-portal" },
      { label: "Agent pipeline", href: "/projects/agent-pipeline" },
    ],
  },
  {
    icon: GitMerge,
    title: "Open-Source Contributor, AI Security",
    organization: "Microsoft PyRIT & agentic_security",
    date: "Nov 2026",
    description:
      "Three pull requests reviewed and merged by maintainers of AI red-teaming tools, plus a security scanner of my own.",
    stats: [
      { value: "3", label: "pull requests merged upstream" },
      { value: "2", label: "AI security projects improved" },
      { value: "15", label: "rules in my MCP scanner" },
    ],
    sections: [
      {
        heading: "Microsoft PyRIT",
        points: [
          "PyRIT is Microsoft's toolkit for red-teaming generative AI systems.",
          "Its cipher prompts now explain how digits are encoded, so target models decode numbers correctly.",
        ],
      },
      {
        heading: "agentic_security",
        points: [
          "The leak detector now catches card numbers followed by a CVV or expiry date.",
          "The sandbox-escape detector now recognizes /.dockerenv checks.",
        ],
      },
      {
        heading: "mcp-sentinel",
        points: [
          "My own offline scanner that flags poisoned MCP tool definitions before an AI agent trusts them. It has 15 rules, 229 tests and no runtime dependencies.",
        ],
      },
    ],
    links: [
      { label: "PyRIT #4364", href: "https://github.com/microsoft/PyRIT/pull/4364" },
      { label: "agentic_security #386", href: "https://github.com/msoedov/agentic_security/pull/386" },
      { label: "agentic_security #388", href: "https://github.com/msoedov/agentic_security/pull/388" },
      { label: "mcp-sentinel case study", href: "/projects/mcp-sentinel" },
    ],
  },
  {
    icon: Briefcase,
    title: "Software Development Intern",
    organization: "SmallFare (Remote)",
    date: "Aug 2025 - Oct 2025",
    description:
      "Built e-commerce features across 3D product viewing, search and authentication.",
    stats: [
      { value: "7MB", label: "product page, down from 450MB" },
      { value: "−98%", label: "backend load" },
      { value: "25+", label: "endpoints moved to Prisma" },
    ],
    sections: [
      {
        heading: "3D product viewer",
        points: [
          "Built a viewer with React Three Fiber that replaced 100+ product images with a single Blender model.",
          "Page size dropped from 450MB to 7MB and backend load fell by 98%.",
        ],
      },
      {
        heading: "Search",
        points: [
          "Combined Elasticsearch and Redis with AI-driven ranking to make results faster and more relevant.",
        ],
      },
      {
        heading: "Security and data access",
        points: [
          "Implemented JWT authentication with access and refresh tokens.",
          "Migrated 25+ endpoints to Prisma for type safety.",
          "Closed a critical gap in admin access control.",
        ],
      },
    ],
  },
  {
    icon: Trophy,
    title: "Flipkart GRID 7.0 Semifinalist",
    organization: "Flipkart",
    date: "2025",
    description:
      "Reached the semifinals of Flipkart's national engineering challenge.",
    stats: [
      { value: "Top 1%", label: "of all participants" },
      { value: "160,000+", label: "participants" },
    ],
    sections: [
      {
        heading: "Result",
        points: ["Semifinalist, in the top 1% of 160,000+ participants."],
      },
      {
        heading: "Problem solving",
        points: ["400+ LeetCode problems solved."],
      },
    ],
    links: [
      { label: "LeetCode profile", href: "https://leetcode.com/u/secretGod/" },
    ],
  },
  {
    icon: Award,
    title: "1st Prize, AI & ML Research Paper",
    organization: "International Conference",
    date: "2024",
    description:
      "Awarded first prize for original research in artificial intelligence and machine learning.",
    stats: [
      { value: "1st", label: "prize" },
      { value: "AI & ML", label: "research area" },
    ],
    sections: [
      {
        heading: "Award",
        points: [
          "First prize at an international conference for an original AI and ML research paper.",
        ],
      },
    ],
  },
  {
    icon: Trophy,
    title: "Tata Imagination Challenge Semifinalist",
    organization: "Tata Group",
    date: "2023 & 2024",
    description:
      "Reached the semifinals of Tata's innovation challenge two years running.",
    stats: [
      { value: "2x", label: "semifinalist" },
      { value: "312,000+", label: "participants" },
    ],
    sections: [
      {
        heading: "Result",
        points: ["Semifinalist in 2023 and again in 2024, among 312,000+ participants."],
      },
    ],
  },
  {
    icon: Code,
    title: "Hackathons",
    organization: "Smart India Hackathon, GDG Bhopal & more",
    date: "2023 - 2025",
    description:
      "Built and pitched working products under time pressure, as a developer and as a team lead.",
    stats: [
      { value: "2nd", label: "GDG Bhopal" },
      { value: "Top 5", label: "Web3Spell" },
      { value: "Top 10", label: "Sheryians Hackathon" },
    ],
    sections: [
      {
        heading: "Results",
        points: [
          "Smart India Hackathon: team lead, qualified through the internal round.",
          "GDG Bhopal: runner-up.",
          "Web3Spell: top 5.",
          "Sheryians Hackathon: top 10.",
        ],
      },
    ],
  },
  {
    icon: GraduationCap,
    title: "MCA (AI & ML)",
    organization: "LNCT, Bhopal",
    date: "2023 - Present",
    description:
      "Master of Computer Applications, specializing in artificial intelligence and machine learning.",
    stats: [
      { value: "8.5", label: "CGPA" },
      { value: "AI & ML", label: "specialization" },
    ],
    sections: [
      {
        heading: "Degree",
        points: [
          "Master of Computer Applications with a specialization in AI and ML. CGPA 8.5.",
        ],
      },
    ],
  },
  {
    icon: GraduationCap,
    title: "B.Sc in Computer Science",
    organization: "NMU University, Maharashtra",
    date: "2019 - 2022",
    description: "Bachelor's degree in computer science.",
    stats: [
      { value: "9.11", label: "CGPA" },
      { value: "3 years", label: "2019 to 2022" },
    ],
    sections: [
      { heading: "Degree", points: ["B.Sc. in Computer Science. CGPA 9.11."] },
    ],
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
