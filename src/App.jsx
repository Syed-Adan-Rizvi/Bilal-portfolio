import { useState, useEffect, useRef } from "react";

// ─── Utility: useInView hook (replaces Framer Motion for portability) ───────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Services", "Stack", "Projects", "Experience", "Contact"];

const SERVICES = [
  {
    icon: "🤖",
    title: "Custom AI Agents & Voice Bots",
    desc: "Deploy intelligent agents that handle customer queries, qualify leads, and execute tasks autonomously — 24/7, zero overhead. Powered by GPT-4 with memory, tools, and voice interfaces.",
    accent: "#00f5d4",
  },
  {
    icon: "🔗",
    title: "Automated Workflow Architecture",
    desc: "End-to-end RAG pipelines and n8n automation that eliminate manual bottlenecks. From document ingestion to intelligent responses — your ops run themselves.",
    accent: "#3b82f6",
  },
  {
    icon: "🎯",
    title: "Lead Intelligence & Outreach Engines",
    desc: "AI-driven outreach systems that research, personalize, and send at scale. Turn cold pipelines into warm conversations without lifting a finger.",
    accent: "#a855f7",
  },
];

const STACK = [
  { name: "FastAPI", category: "Backend", icon: "⚡", color: "#00f5d4" },
  { name: "n8n", category: "Automation", icon: "🔄", color: "#ea580c" },
  { name: "LangChain", category: "AI/RAG", icon: "🧠", color: "#3b82f6" },
  { name: "GPT-4", category: "LLM", icon: "✨", color: "#a855f7" },
  { name: "MongoDB", category: "Database", icon: "🗄️", color: "#16a34a" },
  { name: "Python", category: "Language", icon: "🐍", color: "#facc15" },
  { name: "Cloudinary", category: "Cloud", icon: "☁️", color: "#3b82f6" },
  { name: "Vector DB", category: "AI/RAG", icon: "📐", color: "#00f5d4" },
  { name: "REST APIs", category: "Backend", icon: "🔌", color: "#f43f5e" },
  { name: "Git", category: "Tools", icon: "🌿", color: "#16a34a" },
  { name: "Prompt Eng.", category: "AI", icon: "💬", color: "#a855f7" },
  { name: "AI Agents", category: "AI", icon: "🤖", color: "#00f5d4" },
];

const PROJECTS = [
  {
    tag: "SaaS Product",
    title: "AI Product Photography Engine",
    problem: "E-commerce brands spent thousands on studio shoots for every product variant, creating bottlenecks that slowed launch cycles by weeks.",
    solution: "Architected a full-stack SaaS that ingests raw product photos and outputs studio-quality marketing assets in under 60 seconds — AI background removal, environment generation, and brand-consistent styling, fully automated.",
    impact: "Reduced photography costs by ~85% per client. Scalable to 1,000s of SKUs.",
    tech: ["FastAPI", "n8n", "Cloudinary", "MongoDB", "Python"],
    accent: "#00f5d4",
  },
  {
    tag: "RAG System",
    title: "Private Document Intelligence (RAG Bot)",
    problem: "Companies drowning in internal docs, SOPs, and knowledge bases had no way to query them intelligently — support teams wasted hours on repetitive lookups.",
    solution: "Built a Retrieval-Augmented Generation system using LangChain and vector databases that lets teams ask plain-English questions and get pinpoint answers from private datasets — with source citations and near-zero hallucinations.",
    impact: "Eliminated 70%+ of repetitive support queries. Deployed for internal and client-facing use.",
    tech: ["LangChain", "Python", "Vector Databases", "GPT-4"],
    accent: "#3b82f6",
  },
  {
    tag: "Automation",
    title: "AI Video Ad Production Pipeline",
    problem: "Marketing teams producing video ads faced high agency costs and multi-week turnaround for every creative iteration.",
    solution: "Designed a structured AI production pipeline integrating text-to-video tools (KlingAI, Google Veo) with automated scripting and brand asset management — delivering campaign-ready video ads in hours.",
    impact: "Cut production time from weeks to hours. Enabled rapid A/B testing at scale.",
    tech: ["KlingAI", "Google Veo", "Canva", "n8n"],
    accent: "#a855f7",
  },
];

const TIMELINE = [
  {
    year: "2025 – Present",
    role: "Backend & Automation Developer",
    org: "Snapfit",
    type: "work",
    desc: "Engineering AI-driven SaaS products — from image automation backends to full RAG deployment pipelines.",
  },
  {
    year: "2024 – Present",
    role: "AI Automation Specialist",
    org: "Himmatkaar",
    type: "work",
    desc: "Building custom AI chatbots, automation workflows, and agent systems that cut operational costs for business clients.",
  },
  {
    year: "2023 – 2027",
    role: "BS Computer Science",
    org: "University of Agriculture, Faisalabad",
    type: "edu",
    desc: "Focused on AI, data systems, and software engineering fundamentals.",
  },
];

const CERTS = [
  { name: "Prompt Engineering", issuer: "Google", year: "2025", color: "#00f5d4" },
  { name: "AI Essentials", issuer: "Google", year: "2025", color: "#3b82f6" },
  { name: "Data Analyst", issuer: "Certiport", year: "2024", color: "#a855f7" },
  { name: "Graphic Design", issuer: "Saylani", year: "2023", color: "#facc15" },
];

// ─── Components ───────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(9,11,17,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,245,212,0.08)" : "none",
        transition: "all 0.3s ease",
        padding: "0 5vw",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", color: "#00f5d4", fontSize: 18, fontWeight: 700, letterSpacing: 2 }}>
          MB<span style={{ color: "#3b82f6" }}>.</span>
        </span>
        {/* Desktop */}
        <div style={{ display: "flex", gap: 36 }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`}
              style={{ color: "#94a3b8", textDecoration: "none", fontSize: 13, letterSpacing: 1.5, fontFamily: "'Space Mono', monospace", textTransform: "uppercase", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#00f5d4"}
              onMouseLeave={e => e.target.style.color = "#94a3b8"}
            >{l}</a>
          ))}
        </div>
        <a href="https://calendly.com/ba4893751" target="_blank" rel="noreferrer"
          style={{ background: "linear-gradient(135deg,#00f5d4,#3b82f6)", color: "#090b11", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 12, letterSpacing: 1, padding: "10px 22px", borderRadius: 6, textDecoration: "none", textTransform: "uppercase" }}>
          Book a Call
        </a>
      </div>
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const phrases = ["AI Automation Systems.", "RAG Pipelines.", "Intelligent Agents.", "SaaS Backends."];
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setTyped(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) setTimeout(() => setDeleting(true), 1800);
        else setCharIdx(c => c + 1);
      } else {
        setTyped(current.slice(0, charIdx - 1));
        if (charIdx === 0) { setDeleting(false); setPhraseIdx(i => (i + 1) % phrases.length); }
        else setCharIdx(c => c - 1);
      }
    }, deleting ? 40 : 70);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, phraseIdx]);

  return (
    <section id="hero" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
      background: "radial-gradient(ellipse at 20% 50%, rgba(0,245,212,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(59,130,246,0.07) 0%, transparent 50%), #090b11",
      padding: "0 5vw",
    }}>
      {/* Grid lines bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(0,245,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.03) 1px, transparent 1px)",
        backgroundSize: "80px 80px", pointerEvents: "none",
      }} />
      {/* Glow orb */}
      <div style={{
        position: "absolute", width: 600, height: 600, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(0,245,212,0.07) 0%, transparent 70%)",
        top: "50%", left: "50%", transform: "translate(-50%, -60%)", pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", paddingTop: 80 }}>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 800 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00f5d4", boxShadow: "0 0 12px #00f5d4", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "'Space Mono', monospace", color: "#00f5d4", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>Available for Projects</span>
          </div>

          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(38px, 7vw, 80px)", lineHeight: 1.05, color: "#f1f5f9", margin: 0, marginBottom: 12 }}>
            I Build AI Systems<br />
            <span style={{ background: "linear-gradient(90deg,#00f5d4,#3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              That Replace Overhead.
            </span>
          </h1>

          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "clamp(16px, 2.5vw, 22px)", color: "#64748b", marginBottom: 28, minHeight: 36 }}>
            Shipping production-ready{" "}
            <span style={{ color: "#00f5d4" }}>{typed}<span style={{ animation: "blink 1s infinite", opacity: 1 }}>|</span></span>
          </div>

          <p style={{ color: "#94a3b8", fontSize: 17, lineHeight: 1.8, maxWidth: 560, marginBottom: 48, fontFamily: "'DM Sans', sans-serif" }}>
            Muhammad Bilal — AI Automation Developer based in Faisalabad. I help SaaS founders and agencies eliminate manual workflows with FastAPI backends, RAG architectures, and intelligent agent systems that work while you sleep.
          </p>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <a href="https://calendly.com/ba4893751" target="_blank" rel="noreferrer"
              style={{ background: "linear-gradient(135deg,#00f5d4,#3b82f6)", color: "#090b11", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 14, letterSpacing: 1, padding: "16px 36px", borderRadius: 8, textDecoration: "none", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 10, transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 4px 30px rgba(0,245,212,0.25)" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,245,212,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 30px rgba(0,245,212,0.25)"; }}
            >
              📅 Book a Discovery Call
            </a>
            <a href="#projects"
              style={{ border: "1px solid rgba(0,245,212,0.3)", color: "#00f5d4", fontFamily: "'Space Mono', monospace", fontWeight: 600, fontSize: 14, letterSpacing: 1, padding: "16px 36px", borderRadius: 8, textDecoration: "none", textTransform: "uppercase", background: "transparent", transition: "border-color 0.2s, background 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,245,212,0.06)"; e.currentTarget.style.borderColor = "#00f5d4"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(0,245,212,0.3)"; }}
            >
              View Case Studies →
            </a>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 48, marginTop: 72, paddingTop: 40, borderTop: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap" }}>
            {[["2+", "Years Building AI Systems"], ["10+", "Workflows Automated"], ["3", "Live SaaS Products"], ["4", "Google Certifications"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 800, color: "#00f5d4", lineHeight: 1 }}>{n}</div>
                <div style={{ color: "#475569", fontSize: 13, fontFamily: "'DM Sans', sans-serif", marginTop: 6 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" style={{ padding: "120px 5vw", background: "#090b11" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", color: "#00f5d4", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>// Core Services</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>
              What I Build For You
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 2 }}>
          {SERVICES.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.12}>
              <div
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 16, padding: "40px 36px",
                  position: "relative", overflow: "hidden",
                  transition: "border-color 0.3s, transform 0.3s",
                  cursor: "default",
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = s.accent + "60"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${s.accent}80, transparent)` }} />
                <div style={{ fontSize: 36, marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 700, color: "#f1f5f9", marginBottom: 16, lineHeight: 1.3 }}>{s.title}</h3>
                <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: 15, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{s.desc}</p>
                <div style={{ marginTop: 28, display: "inline-flex", alignItems: "center", gap: 8, color: s.accent, fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: 1 }}>
                  Learn more →
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id="stack" style={{ padding: "120px 5vw", background: "radial-gradient(ellipse at center, rgba(59,130,246,0.04) 0%, transparent 70%), #090b11" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ marginBottom: 64, display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
            <div>
              <p style={{ fontFamily: "'Space Mono', monospace", color: "#3b82f6", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>// Tech Ecosystem</p>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>
                My Production Stack
              </h2>
            </div>
            <p style={{ color: "#475569", maxWidth: 340, fontSize: 15, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.7 }}>
              Every tool selected for one reason: it ships faster and runs cheaper than the alternative.
            </p>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))", gap: 12 }}>
          {STACK.map((item, i) => (
            <FadeIn key={item.name} delay={i * 0.05}>
              <div
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 12, padding: "24px 20px",
                  textAlign: "center", transition: "all 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = `${item.color}10`;
                  e.currentTarget.style.borderColor = `${item.color}50`;
                  e.currentTarget.style.transform = "scale(1.04)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#e2e8f0", fontSize: 14, marginBottom: 6 }}>{item.name}</div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 1, color: item.color, textTransform: "uppercase" }}>{item.category}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [active, setActive] = useState(0);
  const p = PROJECTS[active];

  return (
    <section id="projects" style={{ padding: "120px 5vw", background: "#090b11" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", color: "#a855f7", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>// Selected Work</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>
              Case Studies
            </h2>
          </div>
        </FadeIn>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 40, flexWrap: "wrap" }}>
          {PROJECTS.map((proj, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{
                fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: 1,
                padding: "10px 20px", borderRadius: 6, border: "1px solid",
                borderColor: active === i ? proj.accent : "rgba(255,255,255,0.08)",
                background: active === i ? `${proj.accent}15` : "transparent",
                color: active === i ? proj.accent : "#64748b",
                cursor: "pointer", transition: "all 0.2s",
                textTransform: "uppercase",
              }}>
              {proj.tag}
            </button>
          ))}
        </div>

        <FadeIn key={active}>
          <div style={{
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 20, overflow: "hidden",
            background: "linear-gradient(135deg, rgba(255,255,255,0.025), rgba(255,255,255,0.01))",
            position: "relative",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${p.accent}, transparent)` }} />
            <div style={{ padding: "48px 48px 48px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }} className="case-study-grid">
              <div>
                <div style={{ display: "inline-block", background: `${p.accent}20`, color: p.accent, fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 2, padding: "6px 14px", borderRadius: 4, marginBottom: 20, textTransform: "uppercase" }}>{p.tag}</div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.2, marginBottom: 32 }}>{p.title}</h3>
                <div style={{ marginBottom: 24 }}>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#f43f5e", letterSpacing: 2, marginBottom: 10, textTransform: "uppercase" }}>The Problem</p>
                  <p style={{ color: "#64748b", lineHeight: 1.8, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{p.problem}</p>
                </div>
                <div>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#00f5d4", letterSpacing: 2, marginBottom: 10, textTransform: "uppercase" }}>The Solution</p>
                  <p style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: 15, fontFamily: "'DM Sans', sans-serif" }}>{p.solution}</p>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ background: `${p.accent}08`, border: `1px solid ${p.accent}25`, borderRadius: 12, padding: "28px" }}>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: p.accent, letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Impact</p>
                  <p style={{ color: "#e2e8f0", fontSize: 16, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{p.impact}</p>
                </div>
                <div>
                  <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#475569", letterSpacing: 2, marginBottom: 16, textTransform: "uppercase" }}>Tech Stack</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {p.tech.map(t => (
                      <span key={t} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 6, padding: "6px 14px", color: "#94a3b8", fontFamily: "'Space Mono', monospace", fontSize: 11 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ padding: "120px 5vw", background: "#070910" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <FadeIn>
          <div style={{ marginBottom: 64 }}>
            <p style={{ fontFamily: "'Space Mono', monospace", color: "#facc15", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16 }}>// Background</p>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, color: "#f1f5f9", margin: 0 }}>
              Experience & Education
            </h2>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }} className="exp-grid">
          {/* Timeline */}
          <div>
            {TIMELINE.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ display: "flex", gap: 24, marginBottom: 40, position: "relative" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 20 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: t.type === "work" ? "#00f5d4" : "#3b82f6", marginTop: 6, flexShrink: 0, boxShadow: `0 0 10px ${t.type === "work" ? "#00f5d4" : "#3b82f6"}` }} />
                    {i < TIMELINE.length - 1 && <div style={{ flex: 1, width: 1, background: "rgba(255,255,255,0.06)", marginTop: 8 }} />}
                  </div>
                  <div style={{ paddingBottom: 16 }}>
                    <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#475569", letterSpacing: 1, marginBottom: 8 }}>{t.year}</div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700, color: "#e2e8f0", marginBottom: 4 }}>{t.role}</div>
                    <div style={{ color: t.type === "work" ? "#00f5d4" : "#3b82f6", fontFamily: "'Space Mono', monospace", fontSize: 12, marginBottom: 12 }}>{t.org}</div>
                    <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif", margin: 0 }}>{t.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Certs */}
          <div>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 28 }}>Certifications</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {CERTS.map((c, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div style={{
                    background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: 12, padding: "20px", transition: "border-color 0.2s",
                  }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = c.color + "50"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}
                  >
                    <div style={{ width: 28, height: 4, borderRadius: 2, background: c.color, marginBottom: 14 }} />
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14, color: "#e2e8f0", marginBottom: 6 }}>{c.name}</div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "#475569", fontFamily: "'Space Mono', monospace", fontSize: 11 }}>{c.issuer}</span>
                      <span style={{ color: c.color, fontFamily: "'Space Mono', monospace", fontSize: 11 }}>{c.year}</span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "120px 5vw 80px", background: "#090b11", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(0,245,212,0.06) 0%, transparent 60%)", pointerEvents: "none" }} />
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative" }}>
        <FadeIn>
          <p style={{ fontFamily: "'Space Mono', monospace", color: "#00f5d4", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginBottom: 20 }}>// Let's Work Together</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(32px, 5vw, 60px)", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.1, marginBottom: 24 }}>
            Ready to Automate<br />
            <span style={{ background: "linear-gradient(90deg,#00f5d4,#3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Your Growth Engine?</span>
          </h2>
          <p style={{ color: "#64748b", fontSize: 17, lineHeight: 1.8, maxWidth: 500, margin: "0 auto 48px", fontFamily: "'DM Sans', sans-serif" }}>
            Book a free 30-min discovery call. We'll map out exactly what an AI automation system would look like for your business.
          </p>
          <a href="https://calendly.com/ba4893751" target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "linear-gradient(135deg,#00f5d4,#3b82f6)", color: "#090b11", fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 14, letterSpacing: 1, padding: "18px 44px", borderRadius: 10, textDecoration: "none", textTransform: "uppercase", boxShadow: "0 8px 40px rgba(0,245,212,0.3)", transition: "transform 0.2s, box-shadow 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 16px 60px rgba(0,245,212,0.45)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,245,212,0.3)"; }}
          >
            📅 Book Discovery Call
          </a>
        </FadeIn>

        {/* Contact links */}
        <FadeIn delay={0.2}>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginTop: 72, paddingTop: 48, borderTop: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap" }}>
            {[
              { label: "Email", value: "ba4893751@gmail.com", href: "mailto:ba4893751@gmail.com", icon: "✉️" },
              { label: "Phone", value: "+92 307 474 3475", href: "tel:+923074743475", icon: "📱" },
              { label: "LinkedIn", value: "muhammad-bilal", href: "https://www.linkedin.com/in/muhammad-bilal-927753282/", icon: "🔗" },
            ].map(c => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
                style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
              >
                <span style={{ fontSize: 24 }}>{c.icon}</span>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, color: "#475569", letterSpacing: 2, textTransform: "uppercase" }}>{c.label}</span>
                <span style={{ color: "#94a3b8", fontSize: 14, fontFamily: "'DM Sans', sans-serif" }}>{c.value}</span>
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Footer */}
        <div style={{ marginTop: 64, paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <span style={{ fontFamily: "'Space Mono', monospace", color: "#1e293b", fontSize: 12 }}>
            © 2025 Muhammad Bilal — AI Automation Developer
          </span>
          <span style={{ fontFamily: "'Space Mono', monospace", color: "#1e293b", fontSize: 12 }}>
            Built with React · Faisalabad, PK
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;500;600&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #090b11; color: #f1f5f9; -webkit-font-smoothing: antialiased; }

        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 8px #00f5d4; opacity: 1; }
          50% { box-shadow: 0 0 20px #00f5d4; opacity: 0.7; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        /* Responsive overrides */
        @media (max-width: 768px) {
          .case-study-grid { grid-template-columns: 1fr !important; }
          .exp-grid { grid-template-columns: 1fr !important; }
          .desktop-nav { display: none !important; }
        }
        @media (max-width: 480px) {
          section { padding-left: 5vw !important; padding-right: 5vw !important; }
        }
      `}</style>

      <Navbar />
      <Hero />
      <Services />
      <Stack />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
