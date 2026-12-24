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
  category: "work" | "personal" | "hackathon";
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
  {
    id: 14,
    slug: "harassment-detection",
    category: "hackathon",
    title: "Women's Safety: Harassment Detection",
    description:
      "Computer vision system that flags possible harassment in live or recorded video. We gathered and labelled the training data by hand and trained an LSTM on it. The live app combines YOLOv8 person detection, distance and facial emotion into one risk score. Runner-up at GDG Bhopal.",
    technologies: ["Python", "TensorFlow", "LSTM", "YOLOv8", "DeepFace", "OpenCV", "Flask"],
    image: "/harassment-detection.webp",
  },
  {
    id: 15,
    slug: "swachchain",
    category: "hackathon",
    title: "SwachChain: AI Cleanliness Rating",
    description:
      "Citizens photograph litter and AI rates the area's cleanliness from 0 to 10. A YOLOv8 model that knows 60 types of litter scans each photo in tiles, so small items count too. Includes a React app, FastAPI service and MongoDB processing queue. Presented at the Bansal College hackathon.",
    technologies: ["React", "TypeScript", "FastAPI", "YOLOv8", "OpenCV", "MongoDB", "Power BI"],
    image: "/swachchain.webp",
    github: "https://github.com/secretJod/SwachChain",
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
  /** Full story, shown when the card opens. */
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
          "Took a school app from architecture to both app stores and web in 8 weeks.",
          "58 screens, used by about 200 parents and 15 teachers.",
          "Built a consent-based face-recognition album: 96.4% precision, 91.8% recall.",
        ],
      },
      {
        heading: "Performance and reliability",
        points: [
          "Album tags: 205 requests down to 1, about 2,000ms to 16ms.",
          "File lookups read 3 rows instead of 1,222.",
          "Web bundle cut from 5.0MB to 0.92MB.",
          "Fixed and verified 17 production issues in v2.0.0.",
        ],
      },
      {
        heading: "Internal platforms",
        points: [
          "Offline-first production app for the shop floor.",
          "Human review for AI-extracted invoices.",
          "Vendor contracts from stages to payments.",
          "Solar map, CRM portal, tool-room inventory and project tracker.",
        ],
      },
      {
        heading: "AI-driven engineering",
        points: [
          "Designed a multi-agent Claude Code workflow where I approve every production deploy.",
          "Built and deployed an MCP server that gives coding agents 81 design themes.",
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
    icon: Trophy,
    title: "Web3Spell Hackathon, Top 5",
    organization: "AAo-Suto, solo entry",
    date: "2026",
    description:
      "Competed alone in a two-day Web3 hackathon with AAo-Suto, a food app idea built around a crypto wallet.",
    stats: [
      { value: "Top 5", label: "finish" },
      { value: "Solo", label: "competitor" },
      { value: "2 days", label: "from idea to pitch" },
    ],
    sections: [
      {
        heading: "The idea",
        points: [
          "AAo-Suto brings blockchain to everyday food ordering, with a wallet and coins inside the app.",
        ],
      },
      {
        heading: "The hackathon",
        points: [
          "Planned, coded and pitched it alone over two days.",
          "Presented the Web3, blockchain and crypto concept to the judges and finished in the top 5.",
        ],
      },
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
    icon: Code,
    title: "SwachChain, Bansal College Hackathon",
    organization: "Team project",
    date: "2025",
    description:
      "Built and presented an app where citizens photograph litter and AI rates how clean the area is.",
    stats: [
      { value: "0-10", label: "cleanliness score" },
      { value: "60", label: "litter types recognized" },
      { value: "YOLOv8", label: "detection model" },
    ],
    sections: [
      {
        heading: "What we built",
        points: [
          "A React app that takes a photo and finds the city from the device's location.",
          "A FastAPI service that scans the photo in tiles, so small litter is not missed.",
          "A score based on how much of the photo is covered by litter.",
          "A MongoDB queue and worker that process stored photos in the background.",
        ],
      },
    ],
    links: [{ label: "SwachChain case study", href: "/projects/swachchain" }],
  },
  {
    icon: Trophy,
    title: "GDG Bhopal Hackathon, Runner-up",
    organization: "Women's safety: harassment detection",
    date: "2025",
    description:
      "Built a computer vision system that flags possible harassment in live or recorded video.",
    stats: [
      { value: "2nd", label: "place" },
      { value: "By hand", label: "data gathered and labelled" },
      { value: "LSTM", label: "trained on our own data" },
    ],
    sections: [
      {
        heading: "What we built",
        points: [
          "Gathered the data and labelled it manually, because the problem had no ready dataset.",
          "Trained an LSTM that reads short sequences instead of single images.",
          "Built a live app that combines YOLOv8 person detection, distance and facial emotion into one risk score.",
          "Made it work on a live camera and on uploaded videos.",
        ],
      },
    ],
    links: [
      { label: "Harassment detection case study", href: "/projects/harassment-detection" },
    ],
  },
  {
    icon: Award,
    title: "1st Prize, AI & ML Research Paper",
    organization: "International Conference",
    date: "2024",
    description:
      "First prize for research on detecting thyroid disease with machine learning.",
    stats: [
      { value: "1st", label: "prize" },
      { value: "Thyroid", label: "disease detection" },
      { value: "AI & ML", label: "in healthcare" },
    ],
    sections: [
      {
        heading: "The research",
        points: [
          "Studied how machine learning can help detect thyroid disease early from patient data.",
          "Thyroid disorders are common and often noticed late, so an early signal can help doctors decide who to test further.",
        ],
      },
      {
        heading: "The award",
        points: ["Won first prize for the paper at an international conference."],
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
    title: "More Hackathons",
    organization: "Smart India Hackathon & Sheryians",
    date: "2023 - 2025",
    description:
      "Built and pitched working products under time pressure, as a developer and as a team lead.",
    stats: [
      { value: "Lead", label: "Smart India Hackathon team" },
      { value: "Top 10", label: "Sheryians Hackathon" },
    ],
    sections: [
      {
        heading: "Results",
        points: [
          "Smart India Hackathon: team lead, qualified through the internal round.",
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
  "Computer vision",
  "YOLO",
  "TensorFlow",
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
