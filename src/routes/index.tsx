import { createFileRoute } from "@tanstack/react-router";
import * as React from "react";
import {
  SmoothScroll,
  ScrollProgress,
  CursorGlow,
  Reveal,
  Tilt,
  Magnetic,
  Parallax,
  ParticleField,
  SplitText,
  ScrollTilt,
  Marquee3D,
  Counter,
} from "@/components/motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  ExternalLink,
  Code2,
  Brain,
  Layers,
  Zap,
  Trophy,
  Users,
  Rocket,
  Target,
  Menu,
  X,
  Shield,
  CloudLightning,
  Database,
  Globe,
  Megaphone,
  FileText,
} from "lucide-react";
const sauravAsset = { url: "/images/saurav.png" };
const vivaWorkflowAsset = { url: "/images/vivaai-workflow.png" };
const vivaSystemAsset = { url: "/images/vivaai-system-architecture.png" };
const vivaStackAsset = { url: "/images/vivaai-tech-stack.png" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saurav Gaur Portfolio" },
      {
        name: "description",
        content:
          "Saurav Gaur — CSE @ VIT Pune. MERN stack developer, DSA in C++, building AI-powered products with modern tooling. Open to SDE roles.",
      },
      { property: "og:title", content: "Saurav Gaur Portfolio" },
      {
        property: "og:description",
        content:
          "Saurav Gaur — CSE @ VIT Pune. MERN stack developer, DSA in C++, building AI-powered products with modern tooling. Open to SDE roles.",
      },
      { property: "og:image", content: sauravAsset.url },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const EMAIL = "sauravgaur1354@gmail.com";
const GITHUB = "https://github.com/Sauravgaur2006";
const LINKEDIN =
  "https://www.linkedin.com/in/saurav-gaur-612386326?utm_source=share_via&utm_content=profile&utm_medium=member_ios";
const RESUME_URL = "/Saurav-Gaur-Resume.pdf";

const nav = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
];

const timeline = [
  {
    year: "2022",
    title: "SSC Board — 90.00%",
    detail:
      "Strong academic foundation with early curiosity for computers, math and how software actually works under the hood.",
  },
  {
    year: "2024",
    title: "HSC + MHT-CET — 92.33% · 98.7 %ile",
    detail:
      "Cracked MHT-CET with a top percentile, proving competitive edge under pressure and earning a seat at a top engineering college.",
  },
  {
    year: "2024",
    title: "VIT Pune — CSE (SGPA 9.00, CGPA 8.98)",
    detail:
      "Began Computer Engineering at Vishwakarma Institute of Technology, Pune — consistently in the top of the class.",
  },
  {
    year: "2025",
    title: "From Learner → Full-Stack Builder",
    detail:
      "Moved from pure academics to shipping real products with the MERN stack, Supabase and AI-native tooling in first year itself.",
  },
  {
    year: "2026",
    title: "DSA in C++ · App Dev · SDE Focus",
    detail:
      "Deep in DSA with C++, learning App Development, and preparing seriously for SDE roles while continuing to ship. DevOps is something I will be learning next.",
  },
];

type ProjectSection = {
  heading: string;
  body?: string;
  bullets?: string[];
};

type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

type Project = {
  featured: boolean;
  tag: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tech: string[];
  features: string[];
  sections: ProjectSection[];
  images: ProjectImage[];
  liveUrl: string;
  detailsUrl: string;
  icon: typeof Target;
};

const projects: Project[] = [
  {
    featured: true,
    tag: "AI Student OS — Featured",
    name: "EduLink",
    tagline: "A complete AI-powered student operating system",
    description:
      "An end-to-end platform for students featuring AI-powered timetable generation, doubt-solving, streak tracking, and real-time collaboration with role-based access. Built to make campus life measurable, connected and intelligent.",
    longDescription:
      "EduLink is a unified student operating system that combines scheduling, learning, and collaboration into a single AI-powered platform. It replaces fragmented tools with one cohesive workspace built on a real-time database and role-based architecture.",
    highlights: ["AI-Driven", "Real-Time", "Role-Based", "Scalable"],
    tech: ["React", "Supabase", "Python", "Genetic Algorithms", "LLM APIs"],
    features: [
      "Genetic Algorithm timetable engine",
      "AI doubt-solving system with contextual answers",
      "Streak & gamification system to build study habits",
      "Role-based architecture (student / faculty / admin)",
      "Real-time sync across devices via Supabase",
    ],
    sections: [
      {
        heading: "Core Features",
        bullets: [
          "Genetic Algorithm-based timetable generator with constraint solving",
          "AI doubt-solving combining LLM answers with community responses",
          "GitHub-style streak heatmap and gamified progress",
          "Faculty, student, and admin roles with granular permissions",
          "Real-time sync across devices powered by Supabase",
        ],
      },
      {
        heading: "How It Was Built",
        body:
          "EduLink uses React with a Supabase backend for realtime data and authentication. The timetable engine runs in Python using a genetic algorithm with mutation, crossover, and a fitness function tuned to institutional constraints. LLM APIs power the doubt system, with a quality scoring layer that ranks AI and community answers side-by-side.",
      },
      {
        heading: "Tech Stack",
        bullets: [
          "React + Vite",
          "Supabase (Realtime + Auth)",
          "Python (Genetic Algorithms)",
          "LLM APIs",
          "Tailwind CSS",
        ],
      },
    ],
    images: [],
    liveUrl: "https://edulink-connect.vercel.app",
    detailsUrl: "https://edulink-connect.vercel.app",
    icon: Target,
  },
  {
    featured: true,
    tag: "AI Interview Prep — Featured",
    name: "VivaAI",
    tagline: "Secure, AI-powered viva examination platform",
    description:
      "A production-grade platform that automates oral examinations with AI question generation, real-time evaluation, and computer-vision proctoring — fair, scalable, and secure by design.",
    longDescription:
      "VivaAI replaces traditional oral examinations with a scalable, real-time, monitored system. It combines LLM-driven question generation and evaluation with computer-vision proctoring to ensure fairness, prevent cheating, and provide a seamless experience for both faculty and students.",
    highlights: ["AI-Driven", "Real-Time", "Secure by Design", "Scalable", "High Performance"],
    tech: ["React", "Node.js", "Supabase", "Groq LLM", "Python CV", "WebSockets"],
    features: [
      "AI question generation (Easy / Medium / Hard)",
      "Unique shuffled test per student",
      "Real-time lobby with faculty approval",
      "Speech + text answering with auto-save",
      "AI evaluation with faculty override",
    ],
    sections: [
      {
        heading: "Core Features",
        bullets: [
          "AI Question Generation — descriptive viva questions from syllabus topics, categorized Easy / Medium / Hard, fully editable before publishing",
          "Unique Test System — every student gets a shuffled, balanced set with no repetition or sharing",
          "Real-Time Viva Workflow — lobby system with faculty approval, one student at a time",
          "Speech + Text Answering — speech-to-text with manual editing and auto-save",
          "AI-Based Evaluation — accuracy-based scoring with faculty override",
          "Result Management — 'Result Pending' until faculty publishes with mandatory remarks",
        ],
      },
      {
        heading: "Proctoring & Anti-Cheating",
        bullets: [
          "Continuous webcam monitoring with periodic snapshot streaming",
          "AI detection of mobile phone usage and multiple persons",
          "Fullscreen enforcement, tab switch detection, window blur tracking",
          "Copy-paste, right-click, and dev-tools restrictions",
          "Violation logging with precise timestamps for faculty review",
        ],
      },
      {
        heading: "Security Architecture",
        bullets: [
          "Zero Trust architecture with session validation on every request",
          "Single-device login enforcement",
          "Laptop-only access restriction",
          "OWASP Top 10 protection (XSS, SQLi, CSRF)",
          "Secure APIs with input validation and rate limiting",
          "Encrypted data transmission & storage",
        ],
      },
      {
        heading: "How It Was Built",
        body:
          "The frontend is a responsive React app talking to a Node.js API gateway with JWT-based auth and role-based access control. Supabase stores users, tests, responses, marks, sessions, and audit logs. Groq's LLM APIs power both question generation and answer evaluation, while a Python computer-vision service handles webcam capture, activity detection, and snapshot streaming. WebSockets deliver live lobby updates, faculty-student events, proctoring alerts, and result notifications in real time. The system is deployed on Render behind Cloudflare for CDN and security.",
      },
      {
        heading: "Tech Stack",
        bullets: [
          "Frontend — React.js",
          "Backend — Node.js (RESTful APIs)",
          "Database — Supabase",
          "AI Services — Groq API (LLM)",
          "Proctoring — Python (Computer Vision / YOLO)",
          "Real-Time — WebSockets / Supabase",
          "Deployment — Render + Cloudflare",
        ],
      },
    ],
    images: [
      {
        src: vivaWorkflowAsset.url,
        alt: "VivaAI end-to-end workflow",
        caption: "End-to-end workflow — from sign up to test completion & results",
      },
      {
        src: vivaSystemAsset.url,
        alt: "VivaAI system architecture",
        caption: "System architecture with proctoring & anti-cheating layers",
      },
      {
        src: vivaStackAsset.url,
        alt: "VivaAI tech stack and architecture",
        caption: "Tech stack & system architecture overview",
      },
    ],
    liveUrl: "https://viva-ai-proctor.lovable.app",
    detailsUrl: "https://viva-ai-proctor.lovable.app",
    icon: Brain,
  },
  {
    featured: true,
    tag: "Cyber Deception SOC — Contributor",
    name: "NexusGuard",
    tagline: "Unified cyber-deception & threat-monitoring SOC platform",
    description:
      "A multi-portal database security and cyber-deception platform that reflects live schemas, deploys synthetic decoy environments, and streams real-time threat telemetry to a centralized SOC dashboard.",
    longDescription:
      "Built as a collaborative monorepo with a central FastAPI backend, managed PostgreSQL, and three independently deployed Vercel portals — the Main SOC Dashboard, an Employee Portal, and an Attack Console. I contributed to the public repository, including the deception and schema intelligence layers.",
    highlights: ["Contributor", "Real-Time SOC", "Cyber Deception", "Multi-Tenant", "Zero Trust"],
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "WebSockets", "SQLAlchemy"],
    features: [
      "Schema intelligence with reflection, normalization & snapshot graphs",
      "Decoy schema generation & deployment with synthetic Faker datasets",
      "Real-time SOC alerting over WebSockets & event ingestion",
      "Automated IP containment middleware & incident state tracking",
      "Three live portals: SOC, Employee & Attack Console",
    ],
    sections: [
      {
        heading: "Core Features",
        bullets: [
          "Schema Intelligence — automated database reflection, graph modeling, normalization, and versioned schema snapshots across DB adapters",
          "Deception Engine — generates and deploys isolated decoy schemas with realistic synthetic records and verification checks",
          "Threat Monitoring — live WebSocket SOC stream, security event ingestion with per-API-key rate limiting, and incident tracking",
          "Three Deployed Consoles — Main SOC Dashboard (nexusguard-main.vercel.app), Employee Portal (nexus-guard-emp.vercel.app), and Attack Console (nexus-guard-attack-console.vercel.app)",
        ],
      },
      {
        heading: "Security Architecture",
        bullets: [
          "No public signup — admin CLI or one-time bootstrap user provisioning",
          "HMAC-SHA256 session cookies with strict CORS & WebSocket origin validation",
          "Tenant-isolated metadata and decoy dataset caching",
          "Automated IP containment middleware and device tracking",
          "HTTPS-enforced onboarding in production with reversible demo cleanup",
        ],
      },
      {
        heading: "How It Was Built",
        body:
          "The central API and monitoring worker run on Python FastAPI and SQLAlchemy backed by PostgreSQL on Render, using NetworkX for graph logic, Faker for decoy data, and WebSockets for live SOC events. The Main SOC Dashboard is built with React 18, TypeScript, Vite, Tailwind CSS, and Recharts. As a contributor (PR #1), I worked on the deception engine and schema intelligence modules.",
      },
      {
        heading: "Tech Stack",
        bullets: [
          "Frontend — React 18, TypeScript, Vite, Tailwind CSS, Recharts",
          "Backend — Python, FastAPI, Uvicorn, Pydantic",
          "Database — PostgreSQL / MySQL via SQLAlchemy & psycopg",
          "Security & Data — NetworkX, Faker, WebSockets, HMAC sessions",
          "Deployment — Vercel (3 portals) + Render (API, Worker, Postgres)",
        ],
      },
    ],
    images: [],
    liveUrl: "https://nexusguard-main.vercel.app",
    detailsUrl: "https://github.com/sarveshhk51/NexusGuard",
    icon: Shield,
  },
  {
    featured: true,
    tag: "Power-Outage Forecasting — Contributor",
    name: "GridGuardian",
    tagline: "Explainable 3-hour power-outage risk forecasting with spatial weather AI",
    description:
      "Predicts every hour whether a county will transition into a sustained power outage within the next three hours — combining neighborhood weather context, calibrated gradient boosting, and live GIS visualization.",
    longDescription:
      "GridGuardian pairs class-weighted XGBoost with spatial neighbor weather features from EAGLE-I and NOAA data, calibrated out-of-fold with Platt scaling and explained through TreeSHAP attributions. It includes a timestamp-aware historical replay engine and an interactive React + Leaflet map. I contributed to this team project and its public repository.",
    highlights: ["Contributor", "Explainable AI", "Calibrated ML", "GIS Replay", "31 Tests Passing"],
    tech: ["React", "TypeScript", "FastAPI", "XGBoost", "Leaflet", "Python"],
    features: [
      "3-hour ahead county-level outage transition forecasting",
      "Spatial neighbor weather context (+15.4% Average Precision)",
      "Platt sigmoid probability calibration (ECE 2.10%, Brier 0.0385)",
      "Grouped TreeSHAP attributions for transparent risk drivers",
      "Interactive Leaflet GIS map with live NOAA & Beryl replay modes",
    ],
    sections: [
      {
        heading: "Key Research Results",
        bullets: [
          "Spatial Neighborhood Value — neighbor wind gust & pressure features lifted out-of-time Average Precision from 0.1740 to 0.2009 (+15.4%) and held-out county transfer from 0.3450 to 0.3956 (+14.6%)",
          "Calibrated Probabilities — out-of-fold Platt sigmoid calibration brought Expected Calibration Error to 2.10% and Brier score to 0.0385",
          "Telemetry Delay Penalty — under a 120-minute weather feed delay, mean lead time dropped from 2.70h to 2.29h (~25 min lost) and recall from 100% to 92.86%",
        ],
      },
      {
        heading: "How It Was Built",
        body:
          "Structured across four engineering tracks covering geospatial data ingestion (EAGLE-I + NOAA + county adjacency), ML training and Platt calibration with TreeSHAP explainability, a FastAPI backend with a timestamp-aware historical replay engine, and a responsive React + TypeScript + Leaflet dashboard deployed on Vercel. All 31 unit and integration tests pass.",
      },
      {
        heading: "Tech Stack",
        bullets: [
          "Frontend — React 18, TypeScript, Vite, Tailwind CSS, Leaflet",
          "Backend — Python 3.10+, FastAPI, Uvicorn, Pydantic",
          "ML & Data — XGBoost, scikit-learn, SciPy, pandas, NumPy, PyArrow, TreeSHAP",
          "Testing & Ops — pytest (31 passing), Docker, Vercel",
        ],
      },
    ],
    images: [],
    liveUrl: "https://grid-guardian-lake.vercel.app",
    detailsUrl: "https://github.com/gandharvsaptashwa2007-hue/GridGuardian",
    icon: CloudLightning,
  },
  {
    featured: true,
    tag: "Database Performance — Author",
    name: "Index Recommendation System",
    tagline: "Automatic SQL index recommendation & benchmarking from query workloads",
    description:
      "A four-stage pipeline that parses SQL query workloads, ranks candidate indexes using rule-based and machine-learning scoring, and benchmarks before/after latency and storage overhead on a ~160k-row database.",
    longDescription:
      "Built for our DBMS course project (DBMS_CP), the system replaces manual index tuning with an end-to-end automated workflow. It connects workload generation, AST-based SQL analysis, Random Forest index scoring, and an interactive Streamlit + Plotly dashboard through a strict four-file JSON/CSV data contract.",
    highlights: ["Author", "SQL Parsing", "ML Scoring", "Benchmarking", "Live Dashboard"],
    tech: ["Python", "MySQL", "sqlglot", "scikit-learn", "Streamlit", "Plotly"],
    features: [
      "AST-based SQL parser extracting WHERE, JOIN, ORDER BY & GROUP BY columns",
      "Hybrid rule-based + RandomForestClassifier index scoring",
      "Automated before/after query latency & storage overhead benchmarking",
      "Interactive Streamlit + Plotly dashboard with MySQL or simulated fallback",
      "Clean four-file data contract connecting all pipeline stages",
    ],
    sections: [
      {
        heading: "Pipeline Architecture",
        bullets: [
          "Database & Workload — MySQL schema with Student (10k), Course (500), Enrollment (50k), and Attendance (100k) tables seeded reproducibly with Faker, plus 40+ categorized SQL queries with execution frequencies",
          "Workload Analyzer — parses SQL statements via sqlglot into analyzed_workload.json capturing clause columns and query frequencies",
          "Recommendation Engine — generates candidate indexes and scores them with a hybrid heuristic and scikit-learn RandomForestClassifier",
          "Benchmark & Dashboard — executes queries before and after index creation, tracks storage overhead, and visualizes metrics in Streamlit",
        ],
      },
      {
        heading: "Benchmark Highlights",
        bullets: [
          "43 analyzed queries totaling 2,357 workload executions across 4 tables",
          "49 benchmarked index runs with up to 85.7% query latency reduction on selective lookups",
          "56.06 MB cumulative storage overhead measured across the benchmark suite",
          "Automated unit test suite via Python unittest",
        ],
      },
      {
        heading: "How It Was Built",
        body:
          "Authored in Python around a modular four-stage repository (database, workload, analyzer, recommendation, benchmark, and Streamlit dashboard) with frozen JSON/CSV handoff schemas between stages. The app connects directly to MySQL 8.0+ or falls back cleanly to simulated/recorded benchmarks so it can be explored live on Streamlit Cloud.",
      },
      {
        heading: "Tech Stack",
        bullets: [
          "Language & Data — Python 3.10+, pandas, Faker",
          "Database & Parsing — MySQL 8.0+, mysql-connector-python, sqlglot",
          "Machine Learning — scikit-learn (RandomForestClassifier), joblib",
          "Dashboard & Viz — Streamlit, Plotly (deployed on Streamlit Cloud)",
        ],
      },
    ],
    images: [],
    liveUrl: "https://dbmscp-uvbc3fflgypka6soxh5643.streamlit.app/",
    detailsUrl: "https://github.com/sauravgaur2006/DBMS_CP",
    icon: Database,
  },
];

const skillGroups = [
  {
    label: "Languages",
    icon: Code2,
    items: [
      { name: "C++", level: 78 },
      { name: "JavaScript", level: 85 },
      { name: "Python", level: 75 },
      { name: "C", level: 80 },
    ],
  },
  {
    label: "Frontend",
    icon: Layers,
    items: [
      { name: "React", level: 88 },
      { name: "HTML / CSS", level: 92 },
      { name: "Tailwind CSS", level: 88 },
      { name: "TypeScript", level: 70 },
    ],
  },
  {
    label: "Backend & Data",
    icon: Zap,
    items: [
      { name: "Node.js / Express", level: 82 },
      { name: "MongoDB", level: 78 },
      { name: "Supabase", level: 80 },
      { name: "REST APIs & Auth", level: 82 },
    ],
  },
  {
    label: "AI & Tools",
    icon: Brain,
    items: [
      { name: "LLM Integration", level: 82 },
      { name: "Claude / Gemini", level: 88 },
      { name: "Lovable / Cursor", level: 90 },
      { name: "Git & GitHub", level: 85 },
    ],
  },
];

const learning = [
  "DSA in C++",
  "App Development",
  "System Design basics",
  "DevOps fundamentals (learning next)",
  "Advanced backend architecture",
];

const leadership = [
  {
    role: "Web Development Head",
    org: "IEEE CIS VIT Pune",
    detail:
      "Leading web development initiatives and building digital experiences for the IEEE Computational Intelligence Society student chapter at VIT Pune.",
    tags: ["Web Development", "Leadership", "IEEE CIS"],
    icon: Globe,
  },
  {
    role: "Publicity & Outreach Co-Head",
    org: "AWS SBG VIT Pune",
    detail:
      "Co-leading publicity, outreach, and community engagement efforts for the AWS Student Builder Group club at VIT Pune.",
    tags: ["Publicity", "Outreach", "AWS SBG"],
    icon: Megaphone,
  },
];

const experience = [
  {
    title: "Full-Stack Product Building",
    role: "Self-directed · 2025 — Present",
    detail:
      "Designing, building and shipping AI-native web products end-to-end using the MERN stack, Supabase and LLM APIs. Owning UX, schema, auth and deployment.",
    tags: ["MERN", "Supabase", "LLM APIs", "Product design"],
    icon: Rocket,
  },
  {
    title: "DSA & Interview Preparation",
    role: "C++ · Ongoing",
    detail:
      "Grinding data structures and algorithms in C++ with a structured problem-solving approach — arrays, strings, recursion, trees, graphs and DP.",
    tags: ["Arrays", "Trees", "Graphs", "DP"],
    icon: Trophy,
  },
  {
    title: "College Community & Teamwork",
    role: "VIT Pune",
    detail:
      "Collaborating on student projects, hackathon-style builds and peer study groups. Building the soft skills that matter as much as the hard ones.",
    tags: ["Collaboration", "Leadership", "Communication"],
    icon: Users,
  },
];

const beyond = [
  {
    title: "Football",
    meta: "Midfielder · Weekend games",
    detail:
      "Team sport that keeps the body sharp and teaches spacing, timing and reading the field — skills that translate directly to shipping software.",
  },
  {
    title: "Badminton",
    meta: "Doubles regular",
    detail:
      "Fast, reactive, precise. A game of angles and anticipation — a great counterweight to hours in front of a screen.",
  },
  {
    title: "Travelling",
    meta: "New cities, new perspectives",
    detail:
      "Exploring new places broadens how I think about users, culture and design. Every trip resets the palette I build with.",
  },
];

function Portfolio() {
  return (
    <div className="relative min-h-screen grain">
      <SmoothScroll />
      <ScrollProgress />
      <CursorGlow />
      <ParticleField density={95} />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <MarqueeStrip />
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Beyond />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="sticky top-0 z-40 border-b hairline backdrop-blur-xl bg-background/70">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 sm:py-4 md:px-10">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 text-xs sm:text-sm tracking-widest uppercase"
        >
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--color-primary)]" />
          <span className="truncate text-muted-foreground">Saurav</span>
          <span className="truncate text-foreground">Gaur</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-muted-foreground">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="hover:text-foreground transition-colors relative group"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
        </nav>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border hairline bg-background/60 text-foreground"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open ? (
        <nav className="md:hidden border-t hairline bg-background/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b hairline py-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {n.label}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3 text-sm font-medium text-primary hover:opacity-80 transition-opacity"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4" />
                View Resume
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function MarqueeStrip() {
  return (
    <div className="relative z-10 border-y hairline bg-background/40 py-6 sm:py-8 backdrop-blur-sm">
      <Marquee3D
        items={[
          "MERN Stack",
          "React",
          "Node.js",
          "MongoDB",
          "Supabase",
          "C++ · DSA",
          "Python",
          "AI-Native",
          "TypeScript",
        ]}
        speed={44}
      />
    </div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-24 md:pb-32"
    >
      {/* Ambient orbs */}
      <div
        aria-hidden
        className="float-slow pointer-events-none absolute -top-40 -left-40 h-[320px] w-[320px] md:h-[520px] md:w-[520px] rounded-full bg-primary/15 blur-[120px]"
      />
      <div
        aria-hidden
        className="float-slower pointer-events-none absolute top-40 right-0 h-[260px] w-[260px] md:h-[420px] md:w-[420px] rounded-full bg-primary/10 blur-[100px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7 order-2 md:order-1 min-w-0">
            <Reveal delay={0} className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] sm:text-xs uppercase tracking-[0.24em] sm:tracking-[0.28em] text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Available
              <span className="text-hairline">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> Pune, India
              </span>
            </Reveal>

            <Reveal as="p" delay={80} className="mt-6 sm:mt-8 text-xl sm:text-2xl md:text-3xl font-display text-muted-foreground">
              Hi, I&apos;m
            </Reveal>
            <h1 className="font-display mt-2 text-[clamp(3rem,13vw,7.5rem)] leading-[0.9] tracking-tight break-words">
              <SplitText text="Saurav" delay={140} />
              <br />
              <span className="italic text-primary">
                <SplitText text="Gaur." delay={420} />
              </span>
            </h1>

            <Reveal as="p" delay={220} className="mt-5 sm:mt-6 text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.28em] text-muted-foreground">
              Full-Stack Developer · AI-Native Builder · SDE in the making
            </Reveal>

            <Reveal as="p" delay={300} className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Building AI-powered products with the{" "}
              <span className="text-foreground">MERN stack</span>, learning{" "}
              <span className="text-foreground">DSA in C++</span>, and shipping
              small, useful software with modern AI tooling.
            </Reveal>

            <Reveal delay={380} className="mt-8 sm:mt-10 flex flex-wrap gap-3">
              <Magnetic strength={0.25}>
                <a
                  href="#projects"
                  className="group shine press inline-flex items-center gap-2 rounded-full bg-primary px-5 sm:px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-95 transition-all shadow-[0_10px_40px_-10px_var(--color-primary)]"
                >
                  Explore My Work
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group press inline-flex items-center gap-2 rounded-full border border-primary/40 bg-background/50 px-5 sm:px-6 py-3 text-sm font-medium text-foreground backdrop-blur hover:border-primary hover:bg-primary/10 transition-colors"
                >
                  <FileText className="h-4 w-4 text-primary" />
                  View Resume
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              </Magnetic>
            </Reveal>
          </div>

          {/* Portrait */}
          <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative flex w-full max-w-[280px] sm:max-w-[320px] md:max-w-none flex-col items-center md:items-end">
              <div
                aria-hidden
                className="absolute -inset-4 sm:-inset-6 rounded-[2rem] bg-gradient-to-br from-primary/40 via-primary/10 to-transparent blur-2xl"
              />
              <Parallax speed={0.06} className="relative w-full md:w-[360px]">
                <Tilt max={9} className="rounded-[1.75rem]">
                  <div className="relative w-full rounded-[1.75rem] p-[2px] bg-gradient-to-br from-primary/60 via-primary/20 to-transparent shadow-[0_40px_90px_-40px_var(--color-primary)]">
                    <div className="rounded-[1.65rem] overflow-hidden bg-surface">
                      <img
                        src={sauravAsset.url}
                        alt="Saurav Gaur — Full Stack Developer"
                        className="block h-full w-full aspect-[4/5] object-cover object-[50%_25%] transition-transform duration-700 hover:scale-[1.04]"
                      />
                    </div>
                  </div>
                </Tilt>
              </Parallax>

              <div
                data-hero-badge="cgpa"
                className="relative mt-4 max-w-full truncate rounded-full border hairline bg-background/95 backdrop-blur px-4 py-2 text-[11px] sm:text-xs font-mono text-muted-foreground shadow-lg"
              >
                <span className="text-primary">●</span> VIT Pune · CGPA 8.98
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

  );
}

function SectionLabel({
  eyebrow,
  title,
  index,
}: {
  eyebrow: string;
  title: string;
  index: string;
}) {
  return (
    <Reveal variant="blur" className="mb-10 sm:mb-14 flex items-baseline justify-between gap-6 sm:gap-8 border-b hairline pb-5 sm:pb-6">
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {eyebrow}
        </div>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-6xl">{title}</h2>
      </div>
      <div className="hidden md:block text-xs text-muted-foreground font-mono">
        — {index}
      </div>
    </Reveal>
  );
}

function About() {
  return (
    <section id="about" className="py-16 sm:py-24 md:py-32">
      <SectionLabel
        eyebrow="The Journey"
        title="About me."
        index="01"
      />
      <div className="grid md:grid-cols-12 gap-10 md:gap-12">
        <div className="md:col-span-5 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I&apos;m Saurav — a first-principles thinker who loves turning ideas
            into working products. My journey moved from{" "}
            <span className="text-foreground">C, Python and JavaScript</span> to
            shipping full-stack apps with the{" "}
            <span className="text-foreground">MERN stack</span> and Supabase.
          </p>
          <p>
            Right now I&apos;m deep into{" "}
            <span className="text-foreground">DSA with C++</span> and learning{" "}
            <span className="text-foreground">App Development</span>, preparing
            for <span className="text-foreground">SDE interviews</span>. I will
            be learning{" "}
            <span className="text-foreground">DevOps fundamentals next</span> —
            I&apos;m not claiming it as a current skill yet.
          </p>
          <p>
            On campus, I serve as{" "}
            <span className="text-foreground">Web Development Head</span> at{" "}
            <span className="text-foreground">IEEE CIS VIT Pune</span> and{" "}
            <span className="text-foreground">
              Publicity &amp; Outreach Co-Head
            </span>{" "}
            at <span className="text-foreground">AWS SBG VIT Pune</span>.
          </p>
          <p>
            I use AI tools — Claude, Gemini, Lovable, Cursor — daily. Not as a
            shortcut, but as leverage to ship faster and learn deeper.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-6">
            <StatCard k="CGPA" v="8.98" />
            <StatCard k="MHT-CET" v="98.7 %ile" />
            <StatCard k="Stack" v="MERN + AI" />
            <StatCard k="Based in" v="Pune, IN" />
          </div>
        </div>

        {/* Timeline */}
        <div className="md:col-span-7">
          <ol className="relative border-l hairline pl-6 sm:pl-8 space-y-8 sm:space-y-10">
            {timeline.map((t) => (
              <li key={t.title} className="relative">
                <span className="absolute -left-[29px] sm:-left-[37px] top-2 flex h-4 w-4 items-center justify-center rounded-full bg-background border hairline">
                  <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)]" />
                </span>
                <div className="text-xs uppercase tracking-[0.25em] text-primary font-mono">
                  {t.year}
                </div>
                <h3 className="font-display text-xl sm:text-2xl md:text-3xl mt-1">
                  {t.title}
                </h3>
                <p className="text-muted-foreground mt-2 max-w-xl">
                  {t.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function StatCard({ k, v }: { k: string; v: string }) {
  return (
    <div className="lift rounded-xl border hairline bg-surface/60 px-4 py-3 hover:border-primary/40">
      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
        {k}
      </div>
      <div className="text-foreground text-lg mt-1 font-display">{v}</div>
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32">
      <SectionLabel
        eyebrow="What I've built"
        title="Systems, not projects."
        index="02"
      />
      <div className="space-y-8">
        {projects.map((p, i) => {
          const Icon = p.icon;
          return (
            <Reveal key={p.name} variant="scale" delay={i * 80}>
            <Tilt max={3} className="rounded-3xl">
            <article
              className="group lift relative overflow-hidden rounded-3xl border hairline bg-surface/40 hover:bg-surface transition-all duration-500"
            >
              {/* Glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -left-32 -bottom-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl"
              />

              <div className="relative grid md:grid-cols-12 gap-8 md:gap-10 p-5 sm:p-8 md:p-12">
                {/* Left */}
                <div className="md:col-span-7 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full border hairline bg-background/50 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-primary font-mono">
                      {p.tag}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      · 0{i + 1}
                    </span>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="mt-2 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border hairline bg-background/50">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-[clamp(2.25rem,9vw,3.75rem)] leading-none break-words">
                        {p.name}
                        <span className="text-primary">.</span>
                      </h3>
                      <p className="mt-3 text-lg text-foreground/90">
                        {p.tagline}
                      </p>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed max-w-xl">
                    {p.description}
                  </p>

                  <p className="text-foreground/85 leading-relaxed max-w-2xl">
                    {p.longDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border hairline bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-primary font-mono"
                      >
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {p.tech.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border hairline bg-background/40 px-3 py-1 text-xs text-muted-foreground font-mono"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn shine press inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
                    >
                      View Project
                      <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>
                    <a
                      href={p.detailsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="press inline-flex items-center gap-2 rounded-full border hairline px-5 py-2.5 text-sm text-foreground hover:bg-background/40 hover:border-primary/50 transition-colors"
                    >
                      View Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Right: features */}
                <div className="md:col-span-5 md:border-l md:pl-10 hairline">
                  <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-5 flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-primary" /> Key
                    features
                  </div>
                  <ul className="space-y-4">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-12 border-t hairline pt-8 space-y-8">
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {p.sections.map((section) => (
                      <section
                        key={section.heading}
                        className="rounded-2xl border hairline bg-background/35 p-5"
                      >
                        <h4 className="font-display text-2xl text-foreground">
                          {section.heading}
                        </h4>
                        {section.body ? (
                          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                            {section.body}
                          </p>
                        ) : null}
                        {section.bullets ? (
                          <ul className="mt-4 space-y-3">
                            {section.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </section>
                    ))}
                  </div>

                  {p.images.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                      {p.images.map((image) => (
                        <figure
                          key={image.src}
                          className="overflow-hidden rounded-2xl border hairline bg-background/35"
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          <figcaption className="border-t hairline px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                            {image.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
            </Tilt>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 md:py-32">
      <SectionLabel
        eyebrow="Tech Arsenal"
        title="Skills & tools."
        index="03"
      />
      <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
        {skillGroups.map((g) => {
          const Icon = g.icon;
          return (
            <div
              key={g.label}
              className="group rounded-2xl border hairline bg-surface/40 p-5 sm:p-7 hover:bg-surface transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border hairline bg-background/50">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  {g.label}
                </div>
              </div>
              <div className="space-y-4">
                {g.items.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="text-sm text-foreground">{s.name}</span>
                      <span className="text-xs font-mono text-muted-foreground">
                        {s.level}%
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-background/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary transition-all duration-700"
                        style={{ width: `${s.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border hairline bg-surface/40 p-5 sm:p-7">
        <div className="text-xs uppercase tracking-[0.28em] text-muted-foreground mb-4">
          Currently learning
        </div>
        <div className="flex flex-wrap gap-2">
          {learning.map((l) => (
            <span
              key={l}
              className="rounded-full border hairline bg-background/40 px-4 py-1.5 text-sm text-foreground"
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 md:py-32">
      <SectionLabel
        eyebrow="Impact & Activities"
        title="Experience."
        index="04"
      />
      <div className="mb-10 sm:mb-12">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-5">
          Leadership &amp; campus roles
        </div>
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
          {leadership.map((l) => {
            const Icon = l.icon;
            return (
              <div
                key={l.role}
                className="group lift relative overflow-hidden rounded-2xl border border-primary/30 bg-surface/60 p-6 sm:p-8 hover:bg-surface hover:border-primary/50 transition-all"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl opacity-60 group-hover:opacity-100 transition-opacity"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-primary font-mono">
                      Leadership
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl">
                    {l.role}
                  </h3>
                  <div className="text-sm font-mono text-primary mt-1.5">
                    {l.org}
                  </div>
                  <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
                    {l.detail}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {l.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border hairline bg-background/40 px-2.5 py-1 text-[11px] text-muted-foreground font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {experience.map((e) => {
          const Icon = e.icon;
          return (
            <div
              key={e.title}
              className="rounded-2xl border hairline bg-surface/40 p-5 sm:p-7 hover:bg-surface transition-colors"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border hairline bg-background/50 mb-5">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-2xl">{e.title}</h3>
              <div className="text-xs font-mono text-primary mt-1">
                {e.role}
              </div>
              <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
                {e.detail}
              </p>
              <div className="flex flex-wrap gap-2 mt-5">
                {e.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border hairline bg-background/40 px-2.5 py-1 text-[11px] text-muted-foreground font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div id="education" className="mt-16">
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
          Academic record
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { y: "2024 — Present", t: "B.Tech CSE, VIT Pune", d: "CGPA 8.98" },
            { y: "2024", t: "MHT-CET", d: "98.7 percentile" },
            { y: "2024", t: "HSC — Class XII", d: "92.33%" },
            { y: "2022", t: "SSC — Class X", d: "90.00%" },
          ].map((e) => (
            <div
              key={e.t}
              className="rounded-xl border hairline bg-surface/40 p-5"
            >
              <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground font-mono">
                {e.y}
              </div>
              <div className="font-display text-lg mt-1">{e.t}</div>
              <div className="text-sm text-primary mt-1 font-mono">{e.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section id="beyond" className="py-16 sm:py-24 md:py-32">
      <SectionLabel
        eyebrow="Beyond Code"
        title="Off the keyboard."
        index="05"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {beyond.map((b) => (
          <div
            key={b.title}
            className="rounded-2xl border hairline bg-surface/40 p-6 sm:p-8 hover:bg-surface transition-colors"
          >
            <div className="font-display text-3xl">{b.title}</div>
            <div className="text-xs font-mono text-primary mt-1">{b.meta}</div>
            <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
              {b.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32">
      <div className="relative overflow-hidden rounded-3xl border hairline bg-surface p-6 sm:p-10 md:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="relative">
          <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Let&apos;s connect
          </div>
          <h2 className="font-display text-[clamp(2.25rem,8vw,4.5rem)] mt-4 max-w-3xl">
            Ready to build something{" "}
            <span className="italic text-primary">meaningful.</span>
          </h2>
          <p className="mt-6 max-w-xl text-muted-foreground text-lg">
            Open to SDE roles, internships and interesting collaborations. The
            fastest way to reach me is email.
          </p>
          <div className="mt-8 sm:mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ContactCard
              icon={<Mail className="h-4 w-4" />}
              label="Email"
              value={EMAIL}
              href={`mailto:${EMAIL}`}
            />
            <ContactCard
              icon={<Linkedin className="h-4 w-4" />}
              label="LinkedIn"
              value="Saurav Gaur"
              href={LINKEDIN}
            />
            <ContactCard
              icon={<Github className="h-4 w-4" />}
              label="GitHub"
              value="@Sauravgaur2006"
              href={GITHUB}
            />
            <ContactCard
              icon={<FileText className="h-4 w-4" />}
              label="Resume"
              value="View PDF"
              href={RESUME_URL}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  const opensInNewTab = href.startsWith("http") || href.endsWith(".pdf");
  return (
    <a
      href={href}
      target={opensInNewTab ? "_blank" : undefined}
      rel={opensInNewTab ? "noreferrer" : undefined}
      className="group lift press shine flex items-center justify-between rounded-2xl border hairline bg-background/40 px-5 py-4 hover:bg-background hover:border-primary/40"
    >
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground flex items-center gap-2">
          {icon} {label}
        </div>
        <div className="mt-1 text-foreground truncate">{value}</div>
      </div>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t hairline mt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-10 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Saurav Gaur. Crafted in Pune.</div>
        <div className="font-mono">MERN · DSA · AI-native</div>
      </div>
    </footer>
  );
}
