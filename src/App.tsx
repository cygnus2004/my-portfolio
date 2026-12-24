import { FormEvent, MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from "react";
import gateway from "./assets/ancient-gateway-refined.webp";
import cavern from "./assets/wild-spores-cavern-refined.webp";
import portalVideo from "./assets/portal-activation.mp4";
import portalPoster from "./assets/portal-poster.jpg";
import blaster from "./assets/blaster-cursor.webp";
import logo from "./assets/l-star-logo.webp";
import infurnus from "./assets/infurnus.webp";
import tazerling from "./assets/tazerling.webp";
import arachnet from "./assets/arachnet.webp";
import rammstone from "./assets/rammstone.webp";
import green from "./assets/green.webp";
import stunts from "./assets/stunts.webp";

type IconName =
  | "arrow"
  | "bolt"
  | "book"
  | "check"
  | "chevron"
  | "close"
  | "code"
  | "external"
  | "github"
  | "layers"
  | "linkedin"
  | "mail"
  | "menu"
  | "phone"
  | "send"
  | "terminal";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    code: <><path d="m8 9-3 3 3 3" /><path d="m16 9 3 3-3 3" /><path d="m14 5-4 14" /></>,
    external: <><path d="M15 3h6v6" /><path d="m10 14 11-11" /><path d="M18 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h7" /></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4" />,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
    terminal: <><path d="m4 17 6-5-6-5" /><path d="M12 19h8" /></>,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export const slugs = [
  { name: "Infurnus", element: "infurnus", image: infurnus, color: "#ff7b32", className: "" },
  { name: "Tazerling", element: "tazerling", image: tazerling, color: "#38bdf8", className: "" },
  { name: "Arachnet", element: "arachnet", image: arachnet, color: "#a855f7", className: "" },
  { name: "Rammstone", element: "rammstone", image: rammstone, color: "#f87171", className: "" },
  { name: "Stunts", element: "stunts", image: stunts, color: "#ec4899", className: "" },
  { name: "Boon Doc", element: "doc", image: green, color: "#4ade80", className: "" },
];

export interface ProjectItem {
  id: number;
  title: string;
  type: string;
  desc: string;
  highlights: { label: string; text: string }[];
  tags: string[];
  slug_idx: number;
  stat: string;
  github_url: string;
}

interface ExperienceItem {
  role: string;
  period: string;
  bullets: string[];
}

type Shot = { id: number; slug: number; x: number; y: number; sx: number; sy: number; cursor?: boolean };

const RESUME_URL = `${import.meta.env.BASE_URL}Lakshya_Samay_Singh_Resume.pdf`;

const CV_PROFILE = {
  name: "Lakshya Samay Singh",
  phone: "+91-9461382106",
  phoneHref: "tel:+919461382106",
  email: "lakshyasamaysingh2002@gmail.com",
  github_url: "https://github.com/cygnus2004",
  github_handle: "github.com/cygnus2004",
  linkedin_url: "https://linkedin.com/in/lakshya-samay-singh-18320b286",
  linkedin_handle: "linkedin.com/in/lakshya-samay-singh-18320b286",
  summary:
    "Cybersecurity student focused on threat detection for cloud identity logs. Built a risk-based access control pipeline on AWS CloudTrail data; interned with Rajasthan Police on web vulnerability assessment.",
  education: {
    institution: "National Forensic Sciences University (NFSU), Gandhinagar",
    period: "Aug 2023 – May 2028",
    degree: "Integrated B.Tech + M.Tech in Computer Science and Engineering (Cyber Security)",
    cpi: "8.77/10",
  },
  experience: [
    {
      role: "Cyber Crime Intern – Rajasthan Police",
      period: "May 2026 – Jun 2026",
      bullets: [
        "Worked in a team conducting external vulnerability assessments on multiple public-sector websites and contributing to threat assessment reports.",
        "Built a Python automation tool that drives an already-authenticated Chrome session (Selenium WebDriver over Chrome DevTools Protocol, port 9222) to fill portal forms, click through modals and extract values, reading and writing Excel records with Pandas and OpenPyXL, with resumable runs and selectors and timeouts configurable via JSON.",
      ],
    },
    {
      role: "Virtual Intern, Ethical Hacking & Penetration Testing – C-DAC",
      period: "May 2024 – Jun 2024",
      bullets: [
        "Ran Nmap reconnaissance and lab exercises (credential brute-forcing, phishing, protocol interception) in a sandboxed environment.",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: 1,
      title: "Risk-Based Adaptive Access Control for Cloud Identity Logs",
      type: "CLOUD IDENTITY THREAT DETECTION",
      desc: "CloudTrail identity events pipeline combining 8 MITRE ATT&CK-mapped rules, Isolation Forest (100 trees, 6 features), and IP blocklist lookup to enforce Allow / Challenge / Deny decisions.",
      highlights: [
        {
          label: "Pipeline",
          text: "CloudTrail identity events → detection → risk score → Allow / Challenge / Deny decision → simulated enforcement and incident log.",
        },
        {
          label: "Detection",
          text: "8 MITRE ATT&CK-mapped rules, Isolation Forest (100 trees, 6 features) and IP blocklist lookup; configurable risk score (default weights 0.4 rules / 0.3 anomaly / 0.3 threat intel).",
        },
        {
          label: "Decisions",
          text: "Cutoffs from 95th / 99th percentiles of training scores; time-based 70/30 train/test split; one per-event function serves both batch and live-stream modes.",
        },
        {
          label: "Validation",
          text: "25,417 held-out events from a 100,000-event sample, plus 50 injected attacks (10 types) and 15 normal controls. All 50 attacks flagged (18 denied); 14 of 15 controls allowed; measured data drift between time periods.",
        },
      ],
      tags: ["Python", "pandas", "NumPy", "scikit-learn", "AWS CloudTrail (flaws.cloud)", "MITRE ATT&CK", "Git"],
      slug_idx: 0,
      stat: "50/50 Attacks Flagged",
      github_url: "https://github.com/cygnus2004",
    },
    {
      id: 2,
      title: "SafeGrid: Crime Hotspot Forecasting Platform",
      type: "CRIME HOTSPOT FORECASTING",
      desc: "Forecasts crime counts per zone and category 4 weeks to 6 months ahead using LightGBM and Holt-Winters, with multi-source spreadsheet parsing, anonymous tip portal, and police CCTNS / Dial 112 & 1930 integration.",
      highlights: [
        {
          label: "Forecasting",
          text: "Forecasts crime counts per zone and category 4 weeks to 6 months ahead (LightGBM, Holt-Winters), rolled up from zone to district to state and backtested against a seasonal-naive baseline.",
        },
        {
          label: "Ingestion",
          text: "Parses FIR, Dial 100 and 1930 spreadsheets: column mapping, geocoding, cross-source de-duplication, and flagging of unusable rows.",
        },
        {
          label: "Tip Portal",
          text: "Anonymous tip portal with rate limiting (5 submissions/hour), CAPTCHA and 30-day deletion; only officer-verified tips count.",
        },
        {
          label: "Integration",
          text: "Designed for police integration via CCTNS exports/APIs, Dial 112/1930 feeds, and forecasts pushed to existing state dashboards.",
        },
      ],
      tags: ["Python", "FastAPI", "LightGBM", "PostgreSQL/PostGIS", "React", "Leaflet", "Docker"],
      slug_idx: 1,
      stat: "4 Weeks – 6 Months Forecast",
      github_url: "https://github.com/cygnus2004",
    },
  ] as ProjectItem[],
  skills: [
    { category: "Languages", items: ["Python", "JavaScript/Typescript", "SQL", "C/C++", "Bash"] },
    {
      category: "Security",
      items: ["Web app VAPT (Burp Suite, OWASP ZAP, MobSF)", "Nmap", "Wireshark", "CloudTrail analysis", "MITRE ATT&CK mapping"],
    },
    {
      category: "ML & Backend",
      items: ["scikit-learn", "LightGBM", "pandas", "NumPy", "FastAPI", "PostgreSQL", "Selenium", "OpenPyXL"],
    },
    { category: "Tools", items: ["Git", "Docker", "Linux"] },
  ],
  certifications: [
    "Google Cybersecurity Professional Certificate",
    "AWS Academy Cloud Foundations",
    "Fortinet NSE 1–3",
  ],
  activities: [
    "Core Team Member, GDG on Campus NFSU (2025-2026)",
    "Core Team Member, AI-ML Club, NFSU (2025-2026)",
  ],
};

function App() {
  const [intro, setIntro] = useState<"gate" | "video" | "fading" | "done">("gate");
  const [animations, setAnimations] = useState(true);
  const [activeSlug, setActiveSlug] = useState(0);
  const [shots, setShots] = useState<Shot[]>([]);
  const [detail, setDetail] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const blasterRef = useRef<HTMLDivElement>(null);
  const activeSlugRef = useRef(activeSlug);
  const crossfadeStarted = useRef(false);
  const mouseCoordsRef = useRef({
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 200,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 200,
  });

  const finishIntro = () => setIntro("done");
  const beginCrossfade = () => {
    if (crossfadeStarted.current) return;
    crossfadeStarted.current = true;
    setIntro("fading");
    window.setTimeout(finishIntro, 1050);
  };
  const activate = () => {
    if (intro !== "gate") return;
    setIntro("video");
    window.setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(finishIntro);
      }
    }, 60);
  };

  useEffect(() => {
    if (intro !== "gate") return;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY > 10) activate();
    };
    window.addEventListener("wheel", onWheel, { passive: true, once: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [intro]);

  useEffect(() => {
    if (intro !== "done") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
          }
        });
      },
      { threshold: 0.22 }
    );
    document.querySelectorAll(".world-section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [intro]);

  const fireAt = (
    target: HTMLElement,
    slug: number,
    callback?: () => void,
    clickX?: number,
    clickY?: number
  ) => {
    if (!animations) {
      callback?.();
      return;
    }
    const rect = target.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setActiveSlug(slug);
    const sx = clickX ?? mouseCoordsRef.current.x;
    const sy = clickY ?? mouseCoordsRef.current.y;
    const targetX = rect.left + rect.width / 2;
    const targetY = rect.top + rect.height / 2;
    setShots((current) => [...current, { id, slug, x: targetX, y: targetY, sx, sy }]);
    blasterRef.current?.classList.remove("recoil");
    requestAnimationFrame(() => blasterRef.current?.classList.add("recoil"));
    target.classList.remove("impact");
    window.setTimeout(() => target.classList.add("impact"), 420);
    window.setTimeout(() => {
      setShots((current) => current.filter((shot) => shot.id !== id));
      target.classList.remove("impact");
      callback?.();
    }, 680);
  };

  useEffect(() => {
    activeSlugRef.current = activeSlug;
  }, [activeSlug]);

  useEffect(() => {
    if (intro !== "done") return;
    const move = (event: PointerEvent) => {
      mouseCoordsRef.current = { x: event.clientX, y: event.clientY };
      if (!blasterRef.current || event.pointerType === "touch") return;
      blasterRef.current.style.setProperty("--mouse-x", `${event.clientX}px`);
      blasterRef.current.style.setProperty("--mouse-y", `${event.clientY}px`);
      blasterRef.current.classList.add("visible");
    };
    const leave = () => blasterRef.current?.classList.remove("visible");

    const fireButton = (event: globalThis.MouseEvent) => {
      const target = (event.target as HTMLElement).closest("button, a");
      if (!target || target.closest(".skip-fire") || target.closest(".content-card")) return;
      const id = Date.now() + Math.random();
      const slug = activeSlugRef.current;
      const x = event.clientX;
      const y = event.clientY;
      setShots((current) => [...current, { id, slug, sx: x, sy: y, x: x - 55, y, cursor: true }]);
      blasterRef.current?.classList.remove("recoil");
      requestAnimationFrame(() => blasterRef.current?.classList.add("recoil"));
      window.setTimeout(() => {
        setShots((current) => current.filter((shot) => shot.id !== id));
        blasterRef.current?.classList.remove("recoil");
      }, 600);
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("click", fireButton, true);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("click", fireButton, true);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [intro]);

  const openProjectCard = (event: ReactMouseEvent<HTMLElement>, item: ProjectItem) => {
    const card = event.currentTarget;
    fireAt(card, item.slug_idx, () => setDetail(item), event.clientX, event.clientY);
  };

  const handleSelectSlugFromSidebar = (e: ReactMouseEvent, idx: number) => {
    setActiveSlug(idx);
    const id = Date.now() + Math.random();
    const x = e.clientX;
    const y = e.clientY;
    setShots((current) => [...current, { id, slug: idx, sx: x, sy: y, x: x - 55, y, cursor: true }]);
    blasterRef.current?.classList.remove("recoil");
    requestAnimationFrame(() => blasterRef.current?.classList.add("recoil"));
    window.setTimeout(() => {
      setShots((current) => current.filter((shot) => shot.id !== id));
      blasterRef.current?.classList.remove("recoil");
    }, 600);
  };

  return (
    <div className={`app-shell ${intro === "done" ? "gun-active" : ""}`}>
      <main
        className={`portfolio-world ${intro === "done" || intro === "fading" ? "world-live" : ""}`}
        style={{ "--cavern": `url(${cavern})` } as React.CSSProperties}
      >
        <div className="cavern-mobile-bg md:hidden" aria-hidden="true">
          <img src={cavern} alt="" className="w-full h-[55vh] object-cover object-top" />
          <div className="cavern-mobile-fade" />
        </div>

        <Navigation
          profileName={CV_PROFILE.name}
          animations={animations}
          setAnimations={setAnimations}
          mobileNav={mobileNav}
          setMobileNav={setMobileNav}
        />
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <About onOpenResume={() => setResumeOpen(true)} />
        <Experience />
        <Projects projects={CV_PROFILE.projects} onOpen={openProjectCard} />
        <Contact />
        <Footer profileName={CV_PROFILE.name} />
        <SlugArsenal
          active={activeSlug}
          setActive={setActiveSlug}
          onSelectSlug={handleSelectSlugFromSidebar}
        />
      </main>

      {intro !== "done" && (
        <div className={`intro intro-${intro}`}>
          <div className="portal-ambient-layer md:hidden" aria-hidden="true">
            <img
              src={gateway}
              alt=""
              className="w-full h-full object-cover blur-2xl scale-150 brightness-50"
            />
          </div>

          <div className="portal-stage">
            <div className="gateway-bg" style={{ backgroundImage: `url(${gateway})` }} />
            <video
              ref={videoRef}
              className="portal-video w-full aspect-video object-cover md:w-full md:h-full"
              src={portalVideo}
              poster={portalPoster}
              muted
              playsInline
              onTimeUpdate={(event) => {
                if (event.currentTarget.currentTime >= 10.75) beginCrossfade();
              }}
              onEnded={beginCrossfade}
            />
          </div>

          {intro === "gate" && (
            <div className="intro-content">
              <div className="eyebrow"><span /> NFSU GANDHINAGAR // CYBER SECURITY</div>
              <h1>Lakshya</h1>
              <h2>Threat Detection <span>&</span> Web VAPT</h2>
              <p>
                Cybersecurity student focused on threat detection for cloud identity logs.<br />
                AWS CloudTrail risk pipelines & web vulnerability assessment.
              </p>
              <button className="portal-cta" onClick={activate}>
                <span className="cta-orb"><Icon name="bolt" /></span>
                <span>Activate Portal<small>ENTER PORTFOLIO</small></span>
                <Icon name="arrow" />
              </button>
            </div>
          )}
          {intro === "video" && <div className="activation-status"><span /> PORTAL SEQUENCE ACTIVE</div>}
          <button className="skip-intro" onClick={finishIntro}>Skip intro <Icon name="arrow" size={15} /></button>
          <div className="intro-coordinates">NFSU GANDHINAGAR<br />B.TECH + M.TECH · CYBER SECURITY</div>
        </div>
      )}

      {shots.map((shot) => <Projectile key={shot.id} shot={shot} />)}
      {(intro === "done" || intro === "fading") && (
        <div ref={blasterRef} className="blaster-pointer"><img src={blaster} alt="" /></div>
      )}
      {detail && <ProjectModal project={detail} onClose={() => setDetail(null)} />}
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </div>
  );
}

function Navigation({
  profileName,
  animations,
  setAnimations,
  mobileNav,
  setMobileNav,
}: {
  profileName: string;
  animations: boolean;
  setAnimations: (v: boolean) => void;
  mobileNav: boolean;
  setMobileNav: (v: boolean) => void;
}) {
  const navItems = ["About", "Experience", "Projects", "Contact"];
  return (
    <header className="nav-wrap">
      <nav className="top-nav">
        <a className="brand" href="#top">
          <img className="brand-logo" src={logo} alt="L-Star logo" />
          <span><b>{profileName}</b><small>CYBER SECURITY</small></span>
        </a>
        <div className={`nav-links ${mobileNav ? "nav-open" : ""}`}>
          {navItems.map((item, i) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileNav(false)}>
              <span>0{i + 1}</span>{item}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="animation-toggle" onClick={() => setAnimations(!animations)} aria-label="Toggle slug animations">
            <span className={animations ? "on" : ""}><i /></span>
            <small>SLUG FX</small>
          </button>
          <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Menu">
            <Icon name={mobileNav ? "close" : "menu"} />
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  return (
    <section className="world-hero" id="top">
      <div className="hero-status"><span className="pulse-dot" /> NFSU GANDHINAGAR <i /> INTEGRATED B.TECH + M.TECH (CYBER SECURITY)</div>
      <p className="hero-kicker">LAKSHYA SAMAY SINGH · CYBERSECURITY STUDENT</p>
      <h1>Cloud threat detection<br /><span>& web security.</span></h1>
      <p className="hero-copy">{CV_PROFILE.summary}</p>
      <div className="hero-actions">
        <button onClick={onOpenResume} className="primary-action resume-hero-btn">
          <Icon name="book" size={17} />
          <span>View My Resume</span>
        </button>
        <a href="#experience" className="text-action">View experience <Icon name="arrow" /></a>
        <a href="#projects" className="text-action">View projects <Icon name="chevron" size={16} /></a>
      </div>
      <div className="scroll-cue"><span>SCROLL TO DESCEND</span><i /></div>
    </section>
  );
}

function SectionHeading({ number, kicker, title, copy }: { number: string; kicker: string; title: string; copy?: string }) {
  return (
    <div className="section-heading" data-impact>
      <div className="section-index">{number}</div>
      <div><p>{kicker}</p><h2>{title}</h2>{copy && <span>{copy}</span>}</div>
    </div>
  );
}

function About({ onOpenResume }: { onOpenResume: () => void }) {
  const initial = CV_PROFILE.name.charAt(0).toUpperCase();
  return (
    <section id="about" className="world-section">
      <SectionHeading number="01" kicker="SUMMARY // EDUCATION & CREDENTIALS" title="About me" />
      <div className="about-grid">
        <article className="glass-card profile-card">
          <div className="profile-top">
            <div className="avatar"><span>{initial}</span><i /></div>
            <div>
              <span className="availability"><i /> INTEGRATED B.TECH + M.TECH · CPI 8.77/10</span>
              <h3>{CV_PROFILE.name}</h3>
            </div>
          </div>
          <p>{CV_PROFILE.summary}</p>

          <div className="dossier-section">
            <div className="dossier-heading"><Icon name="book" size={14} /> EDUCATION</div>
            <div className="timeline-item">
              <div className="timeline-item-header">
                <b>{CV_PROFILE.education.institution}</b>
                <span>{CV_PROFILE.education.period}</span>
              </div>
              <div className="timeline-sub">{CV_PROFILE.education.degree}</div>
              <div className="timeline-sub">CPI: {CV_PROFILE.education.cpi}</div>
            </div>
          </div>

          <div className="profile-stats">
            <div><b>8.77/10</b><span>NFSU CPI</span></div>
            <div><b>02</b><span>INTERNSHIPS</span></div>
            <div><b>03</b><span>CERTIFICATIONS</span></div>
          </div>

          <div className="resume-action-box">
            <button className="primary-action resume-view-btn" onClick={onOpenResume}>
              <Icon name="book" size={17} />
              <span>View My Resume</span>
              <Icon name="external" size={14} />
            </button>
            <a
              href={RESUME_URL}
              download="Lakshya_Samay_Singh_Resume.pdf"
              className="resume-dl-btn"
            >
              <Icon name="arrow" size={14} />
              <span>Download PDF</span>
            </a>
          </div>
        </article>

        <article className="glass-card arsenal-card">
          <div className="card-label">
            <Icon name="layers" size={17} /> TECHNICAL SKILLS, CERTIFICATIONS & ACTIVITIES
          </div>

          <div className="p-3 border-b border-[rgba(118,220,194,0.1)]">
            <div className="skills-block">
              {CV_PROFILE.skills.map((group) => (
                <div key={group.category} className="mt-2 first:mt-0">
                  <div className="skill-cat">{group.category}</div>
                  <div className="skill-chips">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-chip">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dossier-section !mt-4 !pt-4 !border-t-0 px-3">
            <div className="dossier-heading"><Icon name="bolt" size={14} /> CERTIFICATIONS</div>
            <div className="cert-grid">
              {CV_PROFILE.certifications.map((cert) => (
                <span key={cert} className="cert-pill"><i /> {cert}</span>
              ))}
            </div>
          </div>

          <div className="dossier-section !mt-4 !pt-4 px-3">
            <div className="dossier-heading"><Icon name="layers" size={14} /> ACTIVITIES</div>
            <div className="cert-grid">
              {CV_PROFILE.activities.map((activity) => (
                <span key={activity} className="cert-pill"><i /> {activity}</span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="world-section">
      <SectionHeading
        number="02"
        kicker="INTERNSHIPS"
        title="Experience"
        copy="Vulnerability assessment, Chrome DevTools Protocol automation, and sandboxed reconnaissance."
      />
      <div className="experience-grid">
        {CV_PROFILE.experience.map((exp) => (
          <article key={exp.role} className="glass-card experience-card">
            <div className="timeline-item-header">
              <h3>{exp.role}</h3>
              <span>{exp.period}</span>
            </div>
            <ul className="timeline-list">
              {exp.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects({
  projects,
  onOpen,
}: {
  projects: ProjectItem[];
  onOpen: (e: ReactMouseEvent<HTMLElement>, item: ProjectItem) => void;
}) {
  return (
    <section id="projects" className="world-section">
      <SectionHeading
        number="03"
        kicker="IMPLEMENTATIONS"
        title="Projects"
        copy="Cloud identity threat detection and spatial crime hotspot forecasting."
      />
      <div className="project-grid">
        {projects.map((project, i) => {
          const slugColor = slugs[project.slug_idx]?.color || "#38bdf8";
          return (
            <article
              key={project.id}
              className="glass-card content-card project-card"
              onClick={(e) => onOpen(e, project)}
            >
              <div className="project-visual" style={{ "--project-color": slugColor } as React.CSSProperties}>
                <span>0{i + 1}</span>
                <Icon name={i % 2 ? "code" : "terminal"} size={38} />
                <i />
              </div>
              <div className="project-info">
                <span>{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="tag-row">
                  {project.tags.map((tag) => <b key={tag}>{tag}</b>)}
                </div>
              </div>
              <div className="project-footer">
                <span>{project.stat}</span>
                <span>Inspect details <Icon name="arrow" size={16} /></span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [lastMailto, setLastMailto] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const href = `mailto:${CV_PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setLastMailto(href);
    window.location.href = href;
    setSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section id="contact" className="world-section">
      <SectionHeading
        number="04"
        kicker="OPEN A CHANNEL"
        title="Contact me"
        copy="Direct channels for cybersecurity internships, threat detection research, and engineering opportunities."
      />
      <div className="contact-grid">
        <article className="glass-card contact-copy">
          <span className="signal"><i /> DIRECT CHANNELS</span>
          <h3>Get in<br /><em>touch.</em></h3>
          <p>{CV_PROFILE.summary}</p>
          <div className="social-links">
            <a href={CV_PROFILE.github_url} target="_blank" rel="noreferrer">
              <Icon name="github" />
              <span><b>GitHub</b><small>{CV_PROFILE.github_handle}</small></span>
              <Icon name="external" size={15} />
            </a>
            <a href={CV_PROFILE.linkedin_url} target="_blank" rel="noreferrer">
              <Icon name="linkedin" />
              <span><b>LinkedIn</b><small>{CV_PROFILE.linkedin_handle}</small></span>
              <Icon name="external" size={15} />
            </a>
            <a href={`mailto:${CV_PROFILE.email}`}>
              <Icon name="mail" />
              <span><b>Email</b><small>{CV_PROFILE.email}</small></span>
              <Icon name="external" size={15} />
            </a>
            <a href={CV_PROFILE.phoneHref}>
              <Icon name="phone" />
              <span><b>Phone</b><small>{CV_PROFILE.phone}</small></span>
              <Icon name="external" size={15} />
            </a>
          </div>
          <img className="contact-slug" src={green} alt="Boon Doc slug" />
        </article>

        <form className="glass-card contact-form" onSubmit={submit}>
          {sent ? (
            <div className="sent-state">
              <span><Icon name="check" size={28} /></span>
              <p>EMAIL COMPOSER OPENED</p>
              <h3>Ready to send via your mail app.</h3>
              <small>
                If your email client did not open automatically,{" "}
                <a href={lastMailto || `mailto:${CV_PROFILE.email}`} className="text-[#55d0af] underline">
                  click here to email {CV_PROFILE.email}
                </a>.
              </small>
              <button type="button" onClick={() => setSent(false)}>Compose another message</button>
            </div>
          ) : (
            <>
              <div className="two-fields">
                <label>
                  Your name
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                </label>
                <label>
                  Email address
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                </label>
              </div>
              <label>
                Subject
                <input required value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject of your message" />
              </label>
              <label>
                Message
                <textarea required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message..." />
              </label>
              <button className="submit-button">
                Compose email <Icon name="send" size={17} />
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function SlugArsenal({
  active,
  setActive,
  onSelectSlug,
}: {
  active: number;
  setActive: (n: number) => void;
  onSelectSlug?: (e: ReactMouseEvent, idx: number) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);
  const activeSlugItem = slugs[active] || slugs[0];

  const toggleExpand = (e: ReactMouseEvent) => {
    e.stopPropagation();
    setIsExpanded((prev) => !prev);
  };

  const handleSelect = (e: ReactMouseEvent, idx: number) => {
    setActive(idx);
    onSelectSlug?.(e, idx);
    setIsExpanded(false);
  };

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsExpanded(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div
      ref={dockRef}
      className="slug-arsenal-dock skip-fire max-md:scale-75 max-md:origin-bottom-left"
      style={{ "--active-color": activeSlugItem.color } as React.CSSProperties}
    >
      <button
        type="button"
        className={`slug-generic-icon-btn ${isExpanded ? "active-open" : ""}`}
        onClick={toggleExpand}
        aria-label={isExpanded ? "Collapse slug arsenal" : "Expand slug arsenal"}
        title={isExpanded ? "Click to collapse arsenal" : "Click to expand slug arsenal"}
      >
        <div className="generic-slug-emblem">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="slug-silhouette-svg"
            aria-hidden="true"
          >
            <circle cx="12" cy="7.5" r="3.2" fill="currentColor" fillOpacity="0.25" />
            <path d="M7 19h10l-1.6-7.2a3.4 3.4 0 0 0-6.8 0L7 19Z" fill="currentColor" fillOpacity="0.25" />
            <line x1="5.5" y1="20.5" x2="18.5" y2="20.5" />
          </svg>
          <span
            className="chamber-glow-dot"
            style={{ backgroundColor: activeSlugItem.color, color: activeSlugItem.color }}
          />
        </div>
      </button>

      <div className={`slug-segmented-track ${isExpanded ? "expanded" : ""}`}>
        {slugs.map((slug, i) => {
          const isSelected = active === i;
          const segmentNumber = i + 1;
          return (
            <button
              key={slug.name}
              type="button"
              className={`slug-segment slug-seg-${segmentNumber} ${isSelected ? "selected" : ""}`}
              onClick={(e) => handleSelect(e, i)}
              aria-label={`Select slug ${segmentNumber}: ${slug.name}`}
              title={`Slug ${segmentNumber}: ${slug.name}`}
            >
              {isSelected && <span className="slug-seg-indicator" />}
              <div className="slug-seg-content">
                <img src={slug.image} alt={slug.name} className="slug-seg-img" />
                <span className="slug-seg-label">slug {segmentNumber}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Projectile({ shot }: { shot: Shot }) {
  const slug = slugs[shot.slug] || slugs[0];
  return (
    <div
      className={`projectile ${shot.cursor ? "cursor-shot" : ""}`}
      style={{
        left: shot.sx,
        top: shot.sy,
        "--tx": `${shot.x - shot.sx}px`,
        "--ty": `${shot.y - shot.sy}px`,
        "--shot": slug.color,
      } as React.CSSProperties}
    >
      <div className="projectile-inner max-md:scale-75 max-md:origin-center">
        <span className="speed-ring" />
        <span className="trail" />
        <img src={slug.image} className={slug.className} alt="" />
        <i className="impact-burst" />
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.currentTarget === e.target) onClose(); }}>
      <article className="detail-modal glass-card">
        <button className="modal-close" onClick={onClose} aria-label="Close project details"><Icon name="close" /></button>
        <div className="modal-rune"><Icon name="terminal" size={24} /></div>
        <span className="modal-kicker">{project.type} // {project.stat}</span>
        <h2>{project.title}</h2>
        <p className="modal-lead">{project.desc}</p>

        <div className="tag-row modal-tags">
          {project.tags.map((tag) => <b key={tag}>{tag}</b>)}
        </div>

        <div className="project-details-box">
          <h3>Implementation Details</h3>
          <ul className="project-details-list">
            {project.highlights.map((item) => (
              <li key={item.label}>
                <strong>{item.label}:</strong> {item.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-links">
          <a href={project.github_url} target="_blank" rel="noreferrer">
            <Icon name="github" /> View GitHub Profile
          </a>
        </div>
      </article>
    </div>
  );
}

function ResumeModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.currentTarget === e.target) onClose(); }}>
      <article className="glass-card resume-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close resume viewer">
          <Icon name="close" />
        </button>

        <div className="resume-modal-header">
          <div>
            <span className="modal-kicker">CURRICULUM VITAE</span>
            <h2>{CV_PROFILE.name}</h2>
            <p>{CV_PROFILE.education.institution} · {CV_PROFILE.education.degree}</p>
          </div>

          <div className="resume-actions-row">
            <a
              href={RESUME_URL}
              download="Lakshya_Samay_Singh_Resume.pdf"
              className="primary-action !py-2 !px-3.5 !text-[11px]"
            >
              <Icon name="arrow" size={14} /> Download PDF
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="text-action !py-2 !px-3.5 !text-[11px]"
            >
              <Icon name="external" size={14} /> Open in Tab
            </a>
          </div>
        </div>

        <div className="resume-frame-container">
          <iframe
            src={`${RESUME_URL}#toolbar=1&navpanes=0`}
            title="Lakshya Samay Singh Resume"
            className="resume-frame"
          />
        </div>

        <div className="mt-3 flex items-center justify-between text-[#688a82] font-mono text-[10px]">
          <span>PDF Resume</span>
          <a
            href={RESUME_URL}
            download="Lakshya_Samay_Singh_Resume.pdf"
            className="text-[#55d0af] hover:underline"
          >
            Direct download link
          </a>
        </div>
      </article>
    </div>
  );
}

function Footer({ profileName }: { profileName: string }) {
  return (
    <footer>
      <div className="brand">
        <img className="brand-logo" src={logo} alt="L-Star logo" />
        <span><b>{profileName}</b><small>CYBER SECURITY · NFSU GANDHINAGAR</small></span>
      </div>
      <p>{CV_PROFILE.email}</p>
      <a href="#top">RETURN TO SURFACE ↑</a>
    </footer>
  );
}

export default App;
