import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saurav Gaur — Software Developer & Full Stack Engineer" },
      {
        name: "description",
        content:
          "Saurav Gaur — CSE student at VIT Pune. MERN stack developer, DSA in C++, AI-native builder pursuing SDE roles.",
      },
    ],
  }),
  component: Portfolio,
});

const EMAIL = "sauravgaur1354@gmail.com";
const GITHUB = "https://github.com/Sauravgaur2006";
const LINKEDIN =
  "https://www.linkedin.com/in/saurav-gaur-612386326?utm_source=share_via&utm_content=profile&utm_medium=member_ios";

const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    tag: "AI Student OS — First Year Project",
    name: "FocusAI",
    tagline: "An AI focus & productivity companion for students",
    description:
      "An AI-powered focus system that helps students plan deep-work sessions, block distractions and reflect on productivity with personalised nudges from an LLM.",
    stack: ["React", "Node.js", "Supabase", "LLM APIs", "Tailwind"],
    features: [
      "Adaptive focus timer with LLM coaching",
      "Personalised session planner",
      "Distraction analytics & streaks",
      "Reflection journal with AI summaries",
    ],
  },
  {
    tag: "AI Interview Prep — First Year Project",
    name: "VivaAI",
    tagline: "AI-driven viva & interview preparation platform",
    description:
      "A conversational viva simulator that generates subject-aware questions, evaluates spoken answers in real time and returns structured feedback on clarity, depth and correctness.",
    stack: ["React", "Node.js", "Express", "MongoDB", "LLM APIs"],
    features: [
      "Subject-aware AI question generation",
      "Real-time answer evaluation",
      "Voice-first Q&A flow",
      "Session reports with weak-area drills",
    ],
  },
];

const skillGroups = [
  {
    label: "Languages",
    items: ["C", "C++", "Python", "JavaScript"],
  },
  {
    label: "Full Stack — MERN",
    items: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
  },
  {
    label: "Backend & Data",
    items: ["Supabase", "REST APIs", "Auth & RLS", "PostgreSQL"],
  },
  {
    label: "Currently Learning",
    items: ["DSA in C++", "System Design basics", "DevOps fundamentals"],
  },
  {
    label: "AI Tools",
    items: ["Claude", "Gemini", "Lovable", "Cursor"],
  },
];

const education = [
  {
    year: "2024 — Present",
    title: "B.Tech, Computer Engineering",
    place: "Vishwakarma Institute of Technology, Pune",
    detail: "SGPA 9.00 · CGPA 8.98",
  },
  {
    year: "2024",
    title: "MHT-CET",
    place: "Maharashtra State CET",
    detail: "98.7 percentile",
  },
  {
    year: "2024",
    title: "Class XII — HSC",
    place: "Higher Secondary Board",
    detail: "92.33%",
  },
  {
    year: "2022",
    title: "Class X — SSC",
    place: "Secondary Board",
    detail: "90.00%",
  },
];

function Portfolio() {
  return (
    <div className="min-h-screen grain">
      <Nav />
      <main className="mx-auto max-w-6xl px-6 md:px-10">
        <Hero />
        <About />
        <Work />
        <Skills />
        <Education />
        <Extracurriculars />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b hairline backdrop-blur-xl bg-background/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-sm tracking-widest uppercase">
          <span className="inline-block h-2 w-2 rounded-full bg-primary" />
          <span className="text-muted-foreground">Saurav</span>
          <span className="text-foreground">Gaur</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-foreground transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${EMAIL}`}
          className="group inline-flex items-center gap-2 rounded-full border hairline px-4 py-2 text-xs uppercase tracking-widest text-foreground hover:bg-surface transition-colors"
        >
          Get in touch
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="pt-24 pb-32 md:pt-36 md:pb-44">
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
        </span>
        Available for SDE roles
        <span className="text-hairline">·</span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="h-3 w-3" /> Pune, India
        </span>
      </div>

      <h1 className="font-display mt-8 text-[13vw] leading-[0.95] md:text-[8.5rem] tracking-tight">
        Saurav
        <br />
        <span className="italic text-primary">Gaur.</span>
      </h1>

      <div className="mt-10 grid md:grid-cols-12 gap-8 items-end">
        <p className="md:col-span-7 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          A Computer Engineering student at{" "}
          <span className="text-foreground">VIT Pune</span>, building full-stack
          products with the <span className="text-foreground">MERN stack</span>,
          sharpening <span className="text-foreground">DSA in C++</span> and
          shipping small, useful software with modern AI tools.
        </p>
        <div className="md:col-span-5 md:justify-self-end flex flex-wrap gap-3">
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            See selected work <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border hairline px-5 py-3 text-sm text-foreground hover:bg-surface transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-14 flex items-baseline justify-between gap-8 border-b hairline pb-6">
      <div>
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          {eyebrow}
        </div>
        <h2 className="font-display mt-3 text-4xl md:text-6xl">{title}</h2>
      </div>
      <div className="hidden md:block text-xs text-muted-foreground font-mono">
        — 0{eyebrow === "About" ? "1" : eyebrow === "Work" ? "2" : eyebrow === "Skills" ? "3" : eyebrow === "Education" ? "4" : eyebrow === "Beyond code" ? "5" : "6"}
      </div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <SectionLabel eyebrow="About" title="Engineer in the making." />
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            I&apos;m Saurav — a first-principles thinker who loves turning ideas
            into working products. I&apos;ve worked through{" "}
            <span className="text-foreground">C, Python and JavaScript</span>,
            and now spend most of my time building full-stack apps with the{" "}
            <span className="text-foreground">MERN stack</span> and Supabase.
          </p>
          <p>
            Right now I&apos;m deep into{" "}
            <span className="text-foreground">DSA with C++</span>, preparing for{" "}
            <span className="text-foreground">SDE interviews</span> and
            gradually picking up{" "}
            <span className="text-foreground">DevOps fundamentals</span> to
            round out my engineering craft.
          </p>
          <p>
            I use AI tools like Claude, Gemini, Lovable and Cursor daily — not
            as a shortcut, but as leverage to ship faster and learn deeper.
          </p>
        </div>
        <aside className="md:col-span-4 space-y-4 text-sm">
          <StatRow k="Focus" v="SDE · Full-Stack" />
          <StatRow k="Stack" v="MERN + Supabase" />
          <StatRow k="Learning" v="DSA · C++ · DevOps" />
          <StatRow k="Based in" v="Pune, India" />
        </aside>
      </div>
    </section>
  );
}

function StatRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b hairline py-3">
      <span className="text-muted-foreground uppercase tracking-widest text-xs">
        {k}
      </span>
      <span className="text-foreground">{v}</span>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="py-24 md:py-32">
      <SectionLabel eyebrow="Work" title="Selected projects." />
      <div className="space-y-8">
        {projects.map((p, i) => (
          <article
            key={p.name}
            className="group relative overflow-hidden rounded-3xl border hairline bg-surface/50 hover:bg-surface transition-colors"
          >
            <div className="grid md:grid-cols-12 gap-8 p-8 md:p-12">
              <div className="md:col-span-7 space-y-6">
                <div className="text-xs uppercase tracking-[0.25em] text-primary">
                  {p.tag}
                </div>
                <div>
                  <h3 className="font-display text-5xl md:text-6xl">
                    {p.name}
                    <span className="text-primary">.</span>
                  </h3>
                  <p className="mt-3 text-lg text-foreground">{p.tagline}</p>
                </div>
                <p className="text-muted-foreground leading-relaxed max-w-xl">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border hairline px-3 py-1 text-xs text-muted-foreground font-mono"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="md:col-span-5 md:border-l md:pl-10 hairline">
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground mb-4 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" /> Key features
                </div>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-foreground/90"
                    >
                      <span className="mt-2 h-1 w-4 shrink-0 bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl transition-opacity opacity-0 group-hover:opacity-100"
            />
            <div className="absolute left-8 top-8 md:left-12 md:top-12 text-xs font-mono text-muted-foreground">
              0{i + 1}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <SectionLabel eyebrow="Skills" title="Tools of the trade." />
      <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
        {skillGroups.map((g) => (
          <div key={g.label} className="border-t hairline pt-6">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {g.label}
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <span
                  key={i}
                  className="rounded-md border hairline bg-surface px-3 py-1.5 text-sm text-foreground"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="py-24 md:py-32">
      <SectionLabel eyebrow="Education" title="Academic record." />
      <ol className="relative border-l hairline">
        {education.map((e) => (
          <li key={e.title} className="mb-10 ml-6">
            <span className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full bg-primary" />
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {e.year}
                </div>
                <h3 className="font-display text-2xl md:text-3xl mt-1">
                  {e.title}
                </h3>
                <p className="text-muted-foreground mt-1">{e.place}</p>
              </div>
              <div className="font-mono text-sm text-primary">{e.detail}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Extracurriculars() {
  const items = [
    { title: "Football", detail: "Weekend games, midfield." },
    { title: "Badminton", detail: "Doubles regular." },
    { title: "Travelling", detail: "New cities, new perspectives." },
  ];
  return (
    <section id="beyond" className="py-24 md:py-32">
      <SectionLabel eyebrow="Beyond code" title="Off the keyboard." />
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((i) => (
          <div
            key={i.title}
            className="rounded-2xl border hairline bg-surface p-8 hover:bg-surface-2 transition-colors"
          >
            <div className="font-display text-3xl">{i.title}</div>
            <p className="text-muted-foreground mt-2 text-sm">{i.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 md:py-40">
      <div className="rounded-3xl border hairline bg-surface p-10 md:p-16 relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
        />
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Contact
        </div>
        <h2 className="font-display text-5xl md:text-7xl mt-4 max-w-3xl">
          Let&apos;s build something{" "}
          <span className="italic text-primary">meaningful.</span>
        </h2>
        <p className="mt-6 max-w-xl text-muted-foreground text-lg">
          Open to SDE roles, internships and interesting collaborations. The
          fastest way to reach me is email.
        </p>
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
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
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="group flex items-center justify-between rounded-2xl border hairline bg-background/40 px-5 py-4 hover:bg-background transition-colors"
    >
      <div>
        <div className="text-xs uppercase tracking-[0.25em] text-muted-foreground flex items-center gap-2">
          {icon} {label}
        </div>
        <div className="mt-1 text-foreground truncate max-w-[16rem]">{value}</div>
      </div>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

function Footer() {
  return (
    <footer className="border-t hairline mt-10">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-8 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
        <div>© {new Date().getFullYear()} Saurav Gaur. Crafted in Pune.</div>
        <div className="font-mono">MERN · DSA · AI-native</div>
      </div>
    </footer>
  );
}
