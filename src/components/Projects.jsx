import { ArrowUpRight, ExternalLink } from 'lucide-react';

const projects = [
  {
    "name": "myMentor",
    "tagline": "AI-assisted learning roadmaps and study workspace.",
    "description": "A full-stack learning platform for personalized goals, daily study tasks, progress tracking and AI-assisted guidance.",
    "tags": [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Gemini"
    ],
    "accent": "rose",
    "deployment": "https://mymentor-dot.vercel.app/",
    "repository": "https://github.com/Uraj777/myMentor",
    "emoji": "🧑‍🏫",
    "features": [
      "Roadmap and milestone tracking",
      "FastAPI routers, services and database models",
      "Study sessions, analytics and AI integration"
    ]
  },
  {
    "name": "TerraVault",
    "tagline": "Community knowledge platform and revision-aware CMS.",
    "description": "A Flask-based encyclopedia with articles, editor roles, revision history and analytics, backed by PostgreSQL.",
    "tags": [
      "Python",
      "Flask",
      "SQLAlchemy",
      "PostgreSQL",
      "Docker"
    ],
    "accent": "sky",
    "deployment": "https://terravault.onrender.com/",
    "repository": "https://github.com/Uraj777/TerraVault",
    "emoji": "🌍",
    "features": [
      "Knowledge articles and category discovery",
      "Article editing, version history and permissions",
      "PostgreSQL migrations and container setup"
    ]
  },
  {
    "name": "StoreBook",
    "tagline": "Inventory and stationery management system.",
    "description": "A Java Spring Boot and React project for inventory tracking, student requests, and service-based backend workflows.",
    "tags": [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "Docker"
    ],
    "accent": "lime",
    "deployment": "https://storebook-theta.vercel.app",
    "repository": null,
    "emoji": "📦",
    "features": [
      "Inventory CRUD and role-based access",
      "Spring Cloud Gateway and Eureka",
      "Spring Security, JWT and JPA"
    ]
  },
  {
    "name": "ClickHead",
    "tagline": "HTTP load testing and performance diagnostics.",
    "description": "A developer tool for controlled HTTP traffic testing with pacing, concurrency configuration and latency telemetry.",
    "tags": [
      "Go",
      "TypeScript",
      "HTTP",
      "Performance"
    ],
    "accent": "yellow",
    "deployment": "https://clickhead.vercel.app/",
    "repository": "https://github.com/Uraj777/ClickHead",
    "emoji": "⚡",
    "features": [
      "Concurrent worker-based load engine",
      "P50/P90/P95/P99 latency analysis",
      "Local test bench and browser dashboard"
    ]
  },
  {
    "name": "The Bloom",
    "tagline": "Isometric browser survival-horror game.",
    "description": "A story-led browser game exploring enemy encounters, companion protection, infection, combat and branching endings.",
    "tags": [
      "JavaScript",
      "HTML5 Canvas",
      "Web Audio",
      "Game Dev"
    ],
    "accent": "purple",
    "deployment": "https://bloom-dot.vercel.app/",
    "repository": "https://github.com/Uraj777/The-Bloom",
    "emoji": "🧟",
    "status": "in development",
    "features": [
      "Five-chapter story progression",
      "Companion, infection and combat systems",
      "Atmospheric lighting, sound and mobile controls"
    ]
  },
  {
    "name": "Castframe Pro",
    "tagline": "AI creator studio and video pipeline experiments.",
    "description": "A React/TypeScript studio with an Express backend exploring AI-assisted personas, scripts, visuals and creator workflows.",
    "tags": [
      "React",
      "TypeScript",
      "Express",
      "Gemini"
    ],
    "accent": "rose",
    "deployment": null,
    "repository": "https://github.com/Uraj777/Castframe-Pro",
    "emoji": "🎬",
    "status": "experimental",
    "features": [
      "Studio dashboard and API gateway",
      "AI-assisted creator workflow design",
      "Express backend and typed input validation"
    ]
  },
  {
    "name": "goPanda",
    "tagline": "Local-first focus timer and desktop productivity companion.",
    "description": "A Tauri desktop productivity workspace built with React and TypeScript. Includes Pomodoro, countdown and stopwatch modes, task time targets, sticky notes and an optional always-on-top circular panda widget.",
    "tags": ["React", "TypeScript", "Tauri 2", "Rust", "localStorage"],
    "accent": "lime",
    "deployment": "https://gopanda-dot.vercel.app/",
    "repository": "https://github.com/cser-utkarsh-raj/goPanda",
    "emoji": "🐼",
    "features": [
      "Elapsed wall-clock timer updates to reduce timing drift",
      "Persistent task goals, progress, notes and checklists",
      "Tauri desktop bridge for a floating, borderless always-on-top widget"
    ]
  },
  {
    "name": "Typing Ninja",
    "tagline": "Desktop typing-speed practice game.",
    "description": "A Python desktop project for practicing typing, tracking speed and scoring performance.",
    "tags": [
      "Python",
      "Desktop",
      "Typing",
      "Games"
    ],
    "accent": "lime",
    "deployment": null,
    "repository": "https://github.com/Uraj777/Typing-Ninja2",
    "emoji": "⌨️",
    "features": [
      "Typing exercises and input handling",
      "Speed and scoring feedback",
      "Desktop game interface"
    ]
  }
];

const accentMap = { lime: { color: '#a3e635', glow: 'rgba(163,230,53,0.16)' }, sky: { color: '#38bdf8', glow: 'rgba(56,189,248,0.16)' }, yellow: { color: '#fbbf24', glow: 'rgba(251,191,36,0.16)' }, rose: { color: '#fb7185', glow: 'rgba(251,113,133,0.16)' }, purple: { color: '#c084fc', glow: 'rgba(192,132,252,0.16)' } };

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="reveal"><span className="section-label">selected work</span><h2 className="section-title">projects I'm proud of</h2><p className="section-subtitle">Selected work across Python backends, full-stack platforms, desktop productivity, developer tools and games. Explore the source code behind each project.</p></div>
        <div className="projects-list">
          {projects.map((p, i) => { const a = accentMap[p.accent]; return (
            <article key={p.name} className="project-card reveal" style={{ '--accent': a.color, '--accent-glow': a.glow, transitionDelay: `${i * 80}ms` }}>
              <div className="project-card-glow" /><div className="project-head"><div className="project-emoji">{p.emoji}</div>{p.status && <span className="project-status">{p.status}</span>}</div>
              <h3 className="project-name">{p.name}</h3><p className="project-tagline">{p.tagline}</p>
              <div className="project-details"><div className="project-section"><span className="project-section-title">What it does</span><p className="project-desc">{p.description}</p></div><div className="project-section"><span className="project-section-title">Key highlights</span><ul className="project-features">{p.features.map((f) => <li key={f}><span className="project-bullet" style={{ background: a.color }} />{f}</li>)}</ul></div></div>
              <div className="project-tags">{p.tags.map((t) => <span key={t} className="project-tag">{t}</span>)}</div><div className="project-links">{p.repository && <a className="project-cta" href={p.repository} target="_blank" rel="noopener noreferrer">Source code <ExternalLink size={15} /></a>}{p.deployment && <a className="project-cta" href={p.deployment} target="_blank" rel="noopener noreferrer">Live demo <ExternalLink size={15} /></a>}</div>
            </article>
          ); })}
        </div>
      </div>
      <style>{`
        .projects-list { display:grid; grid-template-columns:repeat(2,1fr); gap:22px; }.project-card { position:relative; display:flex; flex-direction:column; padding:30px 28px 28px; border:1px solid var(--border); border-radius:20px; background:var(--bg-card); overflow:hidden; transition:transform .35s ease,border-color .35s ease; }.project-card:hover { transform:translateY(-6px); border-color:var(--accent); }.project-card-glow { position:absolute; top:-60px; right:-60px; width:180px; height:180px; border-radius:50%; background:var(--accent-glow); filter:blur(40px); opacity:0; transition:opacity .4s; }.project-card:hover .project-card-glow { opacity:1; }.project-head { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:24px; }.project-emoji { font-size:2rem; line-height:1; width:56px; height:56px; display:grid; place-items:center; border-radius:14px; background:rgba(255,255,255,.04); border:1px solid var(--border); }.project-status { font-family:var(--font-mono); font-size:.65rem; padding:3px 8px; border-radius:6px; background:rgba(192,132,252,.12); border:1px solid rgba(192,132,252,.3); color:#c084fc; text-transform:uppercase; letter-spacing:.05em; }.project-name { font-size:1.45rem; margin-bottom:8px; }.project-tagline { color:var(--accent); font-family:var(--font-mono); font-size:.82rem; margin-bottom:16px; line-height:1.5; }.project-details { display:flex; flex-direction:column; gap:20px; margin-bottom:24px; }.project-section { display:flex; flex-direction:column; gap:6px; }.project-section-title { font-family:var(--font-mono); font-size:.72rem; color:var(--accent); text-transform:uppercase; letter-spacing:.05em; opacity:.85; }.project-desc { color:var(--text-muted); font-size:.88rem; line-height:1.55; }.project-features { list-style:none; display:grid; gap:7px; }.project-features li { display:flex; align-items:flex-start; gap:10px; font-size:.84rem; color:var(--text-muted); line-height:1.45; }.project-bullet { width:5px; height:5px; border-radius:50%; flex-shrink:0; margin-top:6px; }.project-tags { display:flex; flex-wrap:wrap; gap:7px; margin-bottom:24px; }.project-tag { padding:4px 10px; border-radius:6px; background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.06); font-size:.76rem; font-family:var(--font-mono); color:var(--text-dim); }.project-links { display:flex; flex-wrap:wrap; gap:14px; margin-top:auto; } .project-cta { margin-top:auto; display:inline-flex; align-items:center; gap:6px; font-weight:600; font-size:.92rem; color:var(--accent); transition:gap .2s; }.project-cta:hover { gap:10px; }.project-cta-disabled { color:var(--text-dim); cursor:default; }.project-cta-disabled:hover { gap:6px; }
        @media (max-width:860px) { .projects-list { grid-template-columns:1fr; } }
      `}</style>
    </section>
  );
}
