import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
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
  | "clock"
  | "close"
  | "code"
  | "external"
  | "github"
  | "layers"
  | "linkedin"
  | "lock"
  | "mail"
  | "menu"
  | "pause"
  | "play"
  | "plus"
  | "search"
  | "send"
  | "terminal";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8Z" />,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    close: <><path d="m6 6 12 12" /><path d="m18 6-12 12" /></>,
    code: <><path d="m8 9-3 3 3 3" /><path d="m16 9 3 3-3 3" /><path d="m14 5-4 14" /></>,
    external: <><path d="M15 3h6v6" /><path d="m10 14 11-11" /><path d="M18 13v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h7" /></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5 0 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.5 6.8 7A4.8 4.8 0 0 0 8 18v4" />,
    layers: <><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 17 9 5 9-5" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" /><path d="M2 9h4v12H2z" /><path d="M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    pause: <><path d="M8 5v14" /><path d="M16 5v14" /></>,
    play: <path d="m8 5 11 7-11 7V5Z" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4 20-7Z" /><path d="M22 2 11 13" /></>,
    terminal: <><path d="m4 17 6-5-6-5" /><path d="M12 19h8" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

const slugs = [
  { name: "Infurnus", domain: "Offensive Security", detail: "Pentesting & CTFs", image: infurnus, color: "#ff7b32", className: "" },
  { name: "Tazerling", domain: "Network Security", detail: "Digital Forensics", image: tazerling, color: "#38bdf8", className: "" },
  { name: "Arachnet", domain: "Web Application", detail: "Security & Recon", image: arachnet, color: "#a855f7", className: "" },
  { name: "Rammstone", domain: "Linux & Systems", detail: "Hardening & Infra", image: rammstone, color: "#f87171", className: "" },
  { name: "Stunts", domain: "Cryptography", detail: "Reverse Engineering", image: stunts, color: "#ec4899", className: "" },
  { name: "Boon Doc", domain: "Incident Response", detail: "Remediation", image: green, color: "#4ade80", className: "" },
];

const posts = [
  { title: "Breaking JWTs: A Practical Field Guide", category: "WebSec", date: "MAY 18, 2025", time: "8 min", intro: "From weak secrets to algorithm confusion—notes from a deliberately vulnerable lab.", slug: 2, featured: true },
  { title: "Reading the Wire with Wireshark", category: "Networking", date: "MAY 11, 2025", time: "6 min", intro: "A repeatable workflow for turning noisy packet captures into a clean incident timeline.", slug: 1 },
  { title: "Linux PrivEsc: SUID Hunting", category: "Linux", date: "MAY 04, 2025", time: "10 min", intro: "Enumeration habits, dangerous binaries, and the tiny clues that unlock root.", slug: 3 },
  { title: "Memory Forensics with Volatility", category: "Forensics", date: "APR 27, 2025", time: "12 min", intro: "Finding processes, sockets, and injected code inside a compromised memory image.", slug: 1 },
  { title: "Cracking the Caesar Box", category: "Crypto", date: "APR 16, 2025", time: "5 min", intro: "Classical cipher patterns and a Python-assisted route through layered encodings.", slug: 4 },
  { title: "Burp Suite Recon Checklist", category: "WebSec", date: "APR 02, 2025", time: "7 min", intro: "The compact request-by-request checklist I use before touching a web exploit.", slug: 2 },
];

const projects = [
  { title: "CavernScan", type: "NETWORK TOOL", desc: "Async network reconnaissance with service fingerprinting and clean JSON exports.", tags: ["Python", "Nmap", "AsyncIO"], slug: 1, stat: "1.2k scans" },
  { title: "SporeScope", type: "WEB SECURITY", desc: "A passive web recon dashboard for headers, endpoints, DNS, and technology signals.", tags: ["React", "FastAPI", "Docker"], slug: 2, stat: "42 checks" },
  { title: "RuneVault", type: "CRYPTOGRAPHY", desc: "Local-first secrets vault exploring modern key derivation and authenticated encryption.", tags: ["Rust", "Argon2", "AES-GCM"], slug: 4, stat: "Audited" },
  { title: "BastionKit", type: "HARDENING", desc: "Opinionated Linux audit scripts mapped to practical CIS-inspired controls.", tags: ["Bash", "Linux", "YAML"], slug: 3, stat: "68 rules" },
];

type Detail = { kind: "post" | "project"; item: (typeof posts)[number] | (typeof projects)[number] } | null;
type Shot = { id: number; slug: number; x: number; y: number; sx: number; sy: number; cursor?: boolean };

function App() {
  const [intro, setIntro] = useState<"gate" | "video" | "fading" | "done">("gate");
  const [animations, setAnimations] = useState(true);
  const [activeSlug, setActiveSlug] = useState(0);
  const [shots, setShots] = useState<Shot[]>([]);
  const [detail, setDetail] = useState<Detail>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const blasterRef = useRef<HTMLDivElement>(null);
  const activeSlugRef = useRef(activeSlug);
  const crossfadeStarted = useRef(false);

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
    window.setTimeout(() => videoRef.current?.play().catch(finishIntro), 60);
  };

  useEffect(() => {
    if (intro !== "gate") return;
    const onWheel = (event: WheelEvent) => { if (event.deltaY > 10) activate(); };
    window.addEventListener("wheel", onWheel, { passive: true, once: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [intro]);

  useEffect(() => {
    if (intro !== "done" || !animations) return;
    const seen = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id;
        if (entry.isIntersecting && !seen.has(id)) {
          seen.add(id);
          const title = entry.target.querySelector("[data-impact]") as HTMLElement | null;
          if (title) fireAt(title, ["about", "blog", "projects", "contact"].indexOf(id) % slugs.length);
          entry.target.classList.add("section-visible");
        }
      });
    }, { threshold: 0.22 });
    document.querySelectorAll(".world-section").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [intro, animations]);

  const fireAt = (target: HTMLElement, slug: number, callback?: () => void) => {
    if (!animations) { callback?.(); return; }
    const rect = target.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setActiveSlug(slug);
    setShots((current) => [...current, { id, slug, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, sx: 55, sy: window.innerHeight - 55 }]);
    target.classList.remove("impact");
    window.setTimeout(() => target.classList.add("impact"), 560);
    window.setTimeout(() => {
      setShots((current) => current.filter((shot) => shot.id !== id));
      target.classList.remove("impact");
      callback?.();
    }, 820);
  };

  useEffect(() => {
    activeSlugRef.current = activeSlug;
  }, [activeSlug]);

  useEffect(() => {
    if (intro !== "done") return;
    const move = (event: PointerEvent) => {
      if (!blasterRef.current || event.pointerType === "touch") return;
      blasterRef.current.style.setProperty("--mouse-x", `${event.clientX}px`);
      blasterRef.current.style.setProperty("--mouse-y", `${event.clientY}px`);
      blasterRef.current.classList.add("visible");
    };
    const leave = () => blasterRef.current?.classList.remove("visible");
    const fireButton = (event: MouseEvent) => {
      const target = (event.target as HTMLElement).closest("button");
      if (!target || target.closest(".skip-fire")) return;
      const id = Date.now() + Math.random();
      const slug = activeSlugRef.current;
      const x = event.clientX;
      const y = event.clientY;
      setShots((current) => [...current, { id, slug, sx: x + 7, sy: y - 2, x: x - 72, y, cursor: true }]);
      blasterRef.current?.classList.remove("recoil");
      requestAnimationFrame(() => blasterRef.current?.classList.add("recoil"));
      window.setTimeout(() => {
        setShots((current) => current.filter((shot) => shot.id !== id));
        blasterRef.current?.classList.remove("recoil");
      }, 820);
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

  const openCard = (event: MouseEvent<HTMLElement>, kind: "post" | "project", item: any) => {
    const card = event.currentTarget;
    fireAt(card, item.slug, () => setDetail({ kind, item }));
  };

  return (
    <div className={`app-shell ${intro === "done" ? "gun-active" : ""}`}>
      <main className={`portfolio-world ${intro === "done" || intro === "fading" ? "world-live" : ""}`} style={{ "--cavern": `url(${cavern})` } as React.CSSProperties}>
        <Navigation animations={animations} setAnimations={setAnimations} onAdmin={() => setAdminOpen(true)} mobileNav={mobileNav} setMobileNav={setMobileNav} />
        <Hero />
        <About />
        <Blog onOpen={openCard} />
        <Projects onOpen={openCard} />
        <Contact />
        <Footer />
        <SlugDock active={activeSlug} setActive={setActiveSlug} animations={animations} />
      </main>

      {intro !== "done" && (
        <div className={`intro intro-${intro}`}>
          <div className="gateway-bg" style={{ backgroundImage: `url(${gateway})` }} />
          <video ref={videoRef} className="portal-video" src={portalVideo} poster={portalPoster} muted playsInline onTimeUpdate={(event) => { if (event.currentTarget.currentTime >= 10.75) beginCrossfade(); }} onEnded={beginCrossfade} />
          {intro === "gate" && (
            <div className="intro-content">
              <div className="eyebrow"><span /> TRANSMISSION // 001</div>
              <h1>Alex <em>Mercer</em></h1>
              <h2>Cybersecurity Student <span>&</span> Security Researcher</h2>
              <p>Mapping the unknown. Breaking what can be broken.<br />Documenting every discovery from the deep.</p>
              <button className="portal-cta" onClick={activate}><span className="cta-orb"><Icon name="bolt" /></span><span>Activate Portal<small>ENTER THE CAVERNS</small></span><Icon name="arrow" /></button>
            </div>
          )}
          {intro === "video" && <div className="activation-status"><span /> PORTAL SEQUENCE ACTIVE</div>}
          <button className="skip-intro" onClick={finishIntro}>Skip intro <Icon name="arrow" size={15} /></button>
          <div className="intro-coordinates">CAVERN NODE 07<br />34° 11' 08" N</div>
        </div>
      )}

      {shots.map((shot) => <Projectile key={shot.id} shot={shot} />)}
      {(intro === "done" || intro === "fading") && <div ref={blasterRef} className="blaster-pointer"><img src={blaster} alt="" /></div>}
      {detail && <DetailModal detail={detail} onClose={() => setDetail(null)} />}
      {adminOpen && <AdminDrawer onClose={() => setAdminOpen(false)} />}
    </div>
  );
}

function Navigation({ animations, setAnimations, onAdmin, mobileNav, setMobileNav }: { animations: boolean; setAnimations: (v: boolean) => void; onAdmin: () => void; mobileNav: boolean; setMobileNav: (v: boolean) => void }) {
  return <header className="nav-wrap">
    <nav className="top-nav">
      <a className="brand" href="#top"><img className="brand-logo" src={logo} alt="" /><span><b>Alex Mercer</b><small>SECURITY RESEARCHER</small></span></a>
      <div className={`nav-links ${mobileNav ? "nav-open" : ""}`}>
        {["About", "Blog", "Projects", "Contact"].map((item, i) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileNav(false)}><span>0{i + 1}</span>{item === "Blog" ? "Field Notes" : item}</a>)}
      </div>
      <div className="nav-actions">
        <button className="animation-toggle" onClick={() => setAnimations(!animations)} aria-label="Toggle slug animations"><span className={animations ? "on" : ""}><i /></span><small>SLUG FX</small></button>
        <button className="login-button" onClick={onAdmin}><Icon name="lock" size={16} /><span>Writer Login</span></button>
        <button className="mobile-menu" onClick={() => setMobileNav(!mobileNav)} aria-label="Menu"><Icon name={mobileNav ? "close" : "menu"} /></button>
      </div>
    </nav>
  </header>;
}

function Hero() {
  return <section className="world-hero" id="top">
    <div className="hero-status"><span className="pulse-dot" /> SYSTEM ONLINE <i /> FIELD LOG 2025</div>
    <p className="hero-kicker">WELCOME TO THE UNDERGROUND</p>
    <h1>I explore the<br /><span>attack surface.</span></h1>
    <p className="hero-copy">Cybersecurity student, builder, and relentless learner. I turn late-night labs into field notes for the next explorer.</p>
    <div className="hero-actions">
      <a href="#blog" className="primary-action">Explore field notes <Icon name="arrow" /></a>
      <a href="#projects" className="text-action">View my arsenal <Icon name="chevron" size={16} /></a>
    </div>
    <div className="scroll-cue"><span>SCROLL TO DESCEND</span><i /></div>
  </section>;
}

function SectionHeading({ number, kicker, title, copy }: { number: string; kicker: string; title: string; copy?: string }) {
  return <div className="section-heading" data-impact>
    <div className="section-index">{number}</div>
    <div><p>{kicker}</p><h2>{title}</h2>{copy && <span>{copy}</span>}</div>
  </div>;
}

function About() {
  return <section id="about" className="world-section">
    <SectionHeading number="01" kicker="IDENTITY // FIELD OPERATIVE" title="About me" />
    <div className="about-grid">
      <article className="glass-card profile-card">
        <div className="profile-top">
          <div className="avatar"><span>AM</span><i /></div>
          <div><span className="availability"><i /> OPEN TO OPPORTUNITIES</span><h3>Curious by nature.<br /><em>Defender by choice.</em></h3></div>
        </div>
        <p>I’m a cybersecurity student documenting everything I learn across offensive and defensive security. My work lives at the intersection of methodical research, hands-on experimentation, and clear communication.</p>
        <p>When I’m not inside a lab, I’m building small tools, chasing flags, or turning messy findings into field notes that make the next attempt easier.</p>
        <div className="profile-stats"><div><b>42</b><span>LABS CLEARED</span></div><div><b>18</b><span>FIELD NOTES</span></div><div><b>06</b><span>ACTIVE SLUGS</span></div></div>
      </article>
      <article className="glass-card arsenal-card">
        <div className="card-label"><Icon name="layers" size={17} /> SLUG ARSENAL <span>06 ACTIVE</span></div>
        <div className="arsenal-grid">
          {slugs.map((slug, i) => <div className="arsenal-item" key={slug.name} style={{ "--slug-color": slug.color } as React.CSSProperties}>
            <div className="slug-portrait"><img src={slug.image} className={slug.className} alt={slug.name} /></div>
            <div><b>{slug.name}</b><span>{slug.domain}</span><small>{slug.detail}</small></div>
            <i>0{i + 1}</i>
          </div>)}
        </div>
      </article>
    </div>
  </section>;
}

function Blog({ onOpen }: { onOpen: (e: MouseEvent<HTMLElement>, kind: "post", item: (typeof posts)[number]) => void }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const categories = ["All", "WebSec", "Forensics", "Networking", "Linux", "Crypto"];
  const filtered = posts.filter((post) => (filter === "All" || post.category === filter) && `${post.title} ${post.intro}`.toLowerCase().includes(search.toLowerCase()));
  return <section id="blog" className="world-section">
    <SectionHeading number="02" kicker="KNOWLEDGE ARCHIVE" title="Field notes" copy="Study notes, lab write-ups, and hard-won lessons from below the surface." />
    <div className="filter-bar glass-card">
      <div className="pills">{categories.map((category) => <button key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>#{category}</button>)}</div>
      <label className="search-box"><Icon name="search" size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search the archive..." /></label>
    </div>
    <div className="post-grid">
      {filtered.map((post, i) => <article key={post.title} className={`glass-card content-card post-card ${post.featured ? "featured-post" : ""}`} onClick={(e) => onOpen(e, "post", post)}>
        <div className="card-top"><span className="category-dot" style={{ "--dot": slugs[post.slug].color } as React.CSSProperties}>{post.category}</span><span>{String(i + 1).padStart(2, "0")} / NOTE</span></div>
        <div className="post-body">
          {post.featured && <span className="featured-label"><Icon name="bolt" size={13} /> FEATURED ENTRY</span>}
          <h3>{post.title}</h3><p>{post.intro}</p>
          <div className="card-meta"><span>{post.date}</span><span><Icon name="clock" size={14} /> {post.time} read</span></div>
        </div>
        <div className="card-arrow"><Icon name="arrow" /></div>
      </article>)}
      {!filtered.length && <div className="empty-state glass-card"><Icon name="search" /><h3>No signals found</h3><p>Try a different category or search phrase.</p></div>}
    </div>
  </section>;
}

function Projects({ onOpen }: { onOpen: (e: MouseEvent<HTMLElement>, kind: "project", item: (typeof projects)[number]) => void }) {
  return <section id="projects" className="world-section">
    <SectionHeading number="03" kicker="BUILT IN THE CAVERNS" title="Projects" copy="Tools, scripts, and experiments built to understand systems by taking them apart." />
    <div className="project-grid">
      {projects.map((project, i) => <article key={project.title} className="glass-card content-card project-card" onClick={(e) => onOpen(e, "project", project)}>
        <div className="project-visual" style={{ "--project-color": slugs[project.slug].color } as React.CSSProperties}>
          <span>0{i + 1}</span><Icon name={i % 2 ? "code" : "terminal"} size={38} /><i />
        </div>
        <div className="project-info"><span>{project.type}</span><h3>{project.title}</h3><p>{project.desc}</p><div className="tag-row">{project.tags.map((tag) => <b key={tag}>{tag}</b>)}</div></div>
        <div className="project-footer"><span>{project.stat}</span><span>Inspect project <Icon name="arrow" size={16} /></span></div>
      </article>)}
    </div>
  </section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  return <section id="contact" className="world-section">
    <SectionHeading number="04" kicker="OPEN A CHANNEL" title="Contact me" copy="Have a challenge, collaboration, or interesting target in mind? Send a transmission." />
    <div className="contact-grid">
      <article className="glass-card contact-copy">
        <span className="signal"><i /> SIGNAL STRENGTH: EXCELLENT</span>
        <h3>Let’s explore the<br /><em>unknown together.</em></h3>
        <p>I’m always interested in security research, new learning opportunities, and projects that make the internet a little safer.</p>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noreferrer"><Icon name="github" /><span><b>GitHub</b><small>@alexmercsec</small></span><Icon name="external" size={15} /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><Icon name="linkedin" /><span><b>LinkedIn</b><small>/in/alexmercsec</small></span><Icon name="external" size={15} /></a>
          <a href="mailto:hello@alexmercer.dev"><Icon name="mail" /><span><b>Email</b><small>hello@alexmercer.dev</small></span><Icon name="external" size={15} /></a>
        </div>
        <img className="contact-slug" src={green} alt="Boon Doc slug" />
      </article>
      <form className="glass-card contact-form" onSubmit={submit}>
        {sent ? <div className="sent-state"><span><Icon name="check" size={28} /></span><p>TRANSMISSION RECEIVED</p><h3>Your message made it through.</h3><small>I’ll respond as soon as I resurface.</small><button type="button" onClick={() => setSent(false)}>Send another</button></div> : <>
          <div className="two-fields"><label>Your name<input required placeholder="How should I address you?" /></label><label>Email address<input required type="email" placeholder="you@example.com" /></label></div>
          <label>Subject<input required placeholder="What are we investigating?" /></label>
          <label>Message<textarea required rows={6} placeholder="Share the details of your transmission..." /></label>
          <button className="submit-button">Send transmission <Icon name="send" size={17} /></button>
        </>}
      </form>
    </div>
  </section>;
}

function SlugDock({ active, setActive, animations }: { active: number; setActive: (n: number) => void; animations: boolean }) {
  return <aside className="slug-dock">
    <div className="dock-label"><span>ACTIVE LINEUP</span><i>{animations ? "FX ON" : "FX OFF"}</i></div>
    <div className="slug-lineup">{slugs.map((slug, i) => <button key={slug.name} className={active === i ? "active" : ""} onClick={() => setActive(i)} title={`${slug.name}: ${slug.domain}`} style={{ "--slug-color": slug.color } as React.CSSProperties}><img src={slug.image} className={slug.className} alt={slug.name} /><span>0{i + 1}</span></button>)}</div>
    <div className="active-readout"><span style={{ background: slugs[active].color }} /><div><small>CHAMBERED</small><b>{slugs[active].name}</b></div></div>
  </aside>;
}

function Projectile({ shot }: { shot: Shot }) {
  const slug = slugs[shot.slug];
  return <div className={`projectile ${shot.cursor ? "cursor-shot" : ""}`} style={{ left: shot.sx, top: shot.sy, "--tx": `${shot.x - shot.sx}px`, "--ty": `${shot.y - shot.sy}px`, "--shot": slug.color } as React.CSSProperties}>
    <span className="speed-ring" /><span className="trail" /><img src={slug.image} className={slug.className} alt="" /><i className="impact-burst" />
  </div>;
}

function DetailModal({ detail, onClose }: { detail: NonNullable<Detail>; onClose: () => void }) {
  const isPost = detail.kind === "post";
  const item: any = detail.item;
  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.currentTarget === e.target) onClose(); }}>
    <article className="detail-modal glass-card">
      <button className="modal-close" onClick={onClose}><Icon name="close" /></button>
      <div className="modal-rune"><Icon name={isPost ? "book" : "terminal"} size={24} /></div>
      <span className="modal-kicker">{isPost ? `${item.category} // FIELD NOTE` : `${item.type} // PROJECT`}</span>
      <h2>{item.title}</h2>
      <p className="modal-lead">{isPost ? item.intro : item.desc}</p>
      {isPost ? <>
        <div className="article-meta"><span>{item.date}</span><span>{item.time} READ</span><span>ENTRY VERIFIED</span></div>
        <h3>Reconnaissance first</h3>
        <p>The fastest route to a finding is rarely the loudest. Start by mapping assumptions, boundaries, and trust relationships. A careful baseline turns every later anomaly into useful evidence.</p>
        <pre><code><span>$</span> nmap -sV -sC --min-rate 1000 target.local{"\n"}<i>[+] 80/tcp  open  http</i>{"\n"}<i>[+] 443/tcp open  https</i>{"\n"}<b># Document before you disrupt.</b></code></pre>
        <h3>What I learned</h3>
        <p>Repeatable methodology beats a lucky exploit. Capture the exact request, expected behavior, observed deviation, and impact—then make the path reproducible.</p>
      </> : <>
        <div className="tag-row modal-tags">{item.tags.map((tag: string) => <b key={tag}>{tag}</b>)}</div>
        <div className="project-preview"><div><Icon name="terminal" size={36} /><span>LIVE MODULE PREVIEW</span></div><pre><code><span>scan@cavern:~$</span> ./run --target lab.local{"\n"}<i>Mapping services...</i>{"\n"}<b>3 signals identified ✓</b></code></pre></div>
        <div className="modal-links"><a href="https://github.com" target="_blank" rel="noreferrer"><Icon name="github" /> View source</a><a href="https://example.com" target="_blank" rel="noreferrer"><Icon name="external" /> Live preview</a></div>
      </>}
    </article>
  </div>;
}

function AdminDrawer({ onClose }: { onClose: () => void }) {
  const [loggedIn, setLoggedIn] = useState(false);
  const [tab, setTab] = useState("Posts");
  const login = (e: FormEvent) => { e.preventDefault(); setLoggedIn(true); };
  return <div className="admin-backdrop" onMouseDown={(e) => { if (e.currentTarget === e.target) onClose(); }}>
    <aside className="admin-drawer">
      <button className="admin-close" onClick={onClose}><Icon name="close" /></button>
      {!loggedIn ? <div className="login-view">
        <div className="login-rune"><Icon name="lock" size={27} /></div>
        <p>RESTRICTED CAVERN</p><h2>Writer access</h2><span>Enter your field credentials to open Creator Studio.</span>
        <form onSubmit={login}><label>Operator email<input required type="email" defaultValue="writer@fieldnotes.dev" /></label><label>Passphrase<input required type="password" defaultValue="demopass" /></label><button>Unlock studio <Icon name="arrow" /></button></form>
        <small><Icon name="lock" size={13} /> Single-author demo interface · ready for backend auth</small>
      </div> : <div className="studio">
        <header><div><p>CREATOR STUDIO</p><h2>Good evening, Alex.</h2></div><span><i /> LOCAL DRAFTS SYNCED</span></header>
        <div className="studio-layout">
          <nav>{["Posts", "New Post", "Projects", "Inbox"].map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}><Icon name={item === "Posts" ? "book" : item === "New Post" ? "plus" : item === "Projects" ? "code" : "mail"} />{item}<span>{item === "Inbox" ? "3" : ""}</span></button>)}</nav>
          <div className="studio-content">
            {tab === "Posts" && <><div className="studio-title"><div><span>ARCHIVE</span><h3>Manage posts</h3></div><button onClick={() => setTab("New Post")}><Icon name="plus" size={15} /> New post</button></div><div className="admin-list">{posts.slice(0, 4).map((post) => <div key={post.title}><span className="draft-dot" /><div><b>{post.title}</b><small>{post.category} · {post.date}</small></div><i>PUBLISHED</i><button>•••</button></div>)}</div></>}
            {tab === "New Post" && <Editor />}
            {tab === "Projects" && <><div className="studio-title"><div><span>ARSENAL</span><h3>Manage projects</h3></div><button><Icon name="plus" size={15} /> Add project</button></div><div className="admin-list">{projects.map((p) => <div key={p.title}><span className="draft-dot" /><div><b>{p.title}</b><small>{p.type} · {p.tags.join(", ")}</small></div><i>LIVE</i><button>•••</button></div>)}</div></>}
            {tab === "Inbox" && <><div className="studio-title"><div><span>TRANSMISSIONS</span><h3>Contact inbox</h3></div></div><div className="admin-list inbox">{["Maya Chen — Research collaboration", "Jordan Lee — CTF team invite", "R. Singh — Question about JWT notes"].map((m, i) => <div key={m}><span className={i < 2 ? "unread-dot" : "read-dot"} /><div><b>{m}</b><small>{i + 1} day{i ? "s" : ""} ago · Message received</small></div><button><Icon name="chevron" size={16} /></button></div>)}</div></>}
          </div>
        </div>
      </div>}
    </aside>
  </div>;
}

function Editor() {
  const [selected, setSelected] = useState(0);
  return <div className="editor"><div className="studio-title"><div><span>NEW TRANSMISSION</span><h3>Markdown post editor</h3></div><button>Save draft</button></div>
    <label>Post title<input defaultValue="Understanding DNS tunneling" /></label>
    <div className="editor-fields"><label>Category<select defaultValue="Networking"><option>Networking</option><option>WebSec</option><option>Forensics</option><option>Linux</option><option>Crypto</option></select></label><label>Reading time<input defaultValue="7 min" /></label></div>
    <label>Slug animation<span className="slug-select">{slugs.map((slug, i) => <button type="button" key={slug.name} className={selected === i ? "active" : ""} onClick={() => setSelected(i)} style={{ "--slug-color": slug.color } as React.CSSProperties}><img src={slug.image} className={slug.className} alt="" /><span>{slug.name}</span></button>)}</span></label>
    <label>Markdown body<textarea rows={8} defaultValue={"## Establishing a baseline\n\nDNS is expected to be noisy—but not random. Start with query length, frequency, and entropy.\n\n```bash\nzeek -r capture.pcap local\n```"} /></label>
    <button className="publish-button">Publish field note <Icon name="send" size={15} /></button>
  </div>;
}

function Footer() {
  return <footer><div className="brand"><img className="brand-logo" src={logo} alt="" /><span><b>Alex Mercer</b><small>SECURITY RESEARCHER</small></span></div><p>Built in the deep · Secured by curiosity</p><a href="#top">RETURN TO SURFACE ↑</a></footer>;
}

export default App;
