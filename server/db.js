import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const dbPath = process.env.DATABASE_PATH || "./server/cybercavern.db";
const dbDir = path.dirname(path.resolve(process.cwd(), dbPath));

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

export const db = new Database(dbPath);

// Enable WAL mode for high concurrency
db.pragma("journal_mode = WAL");

export function initDatabase() {
  // 1. Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      summary TEXT,
      content TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '["WebSec"]',
      slug_element TEXT DEFAULT 'infurnus',
      published INTEGER DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      tech_stack TEXT NOT NULL DEFAULT '["Python"]',
      github_url TEXT,
      live_url TEXT,
      slug_element TEXT DEFAULT 'tazerling',
      featured_order INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY DEFAULT 1,
      name TEXT NOT NULL DEFAULT 'Lakshya',
      tagline TEXT NOT NULL DEFAULT 'Cybersecurity Student & Security Researcher',
      bio TEXT NOT NULL,
      skills TEXT NOT NULL DEFAULT '[]',
      github_url TEXT DEFAULT 'https://github.com',
      linkedin_url TEXT DEFAULT 'https://linkedin.com',
      email TEXT DEFAULT 'hello@lakshya.dev'
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      read INTEGER DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  // 2. Check and seed Profile
  const existingProfile = db.prepare("SELECT id FROM profile WHERE id = 1").get();
  if (!existingProfile) {
    const defaultBio = "Cybersecurity student at National Forensic Sciences University (NFSU), Gandhinagar, specializing in threat detection for cloud identity logs, automated threat intelligence, and vulnerability assessment. Built a risk-based access control pipeline on AWS CloudTrail data; interned with Rajasthan Police on web vulnerability assessment (VAPT) and browser automation, and with C-DAC on ethical hacking and network reconnaissance.";
    const defaultSkills = JSON.stringify([
      "CloudTrail Threat Detection & MITRE ATT&CK Mapping",
      "Web Application VAPT (Burp Suite, OWASP ZAP, MobSF)",
      "Anomaly Detection with Isolation Forest & LightGBM",
      "Network Protocol Interception & Triage (Wireshark, Nmap)",
      "Selenium & Chrome DevTools Protocol (CDP) Automation",
      "Backend & API Security (FastAPI, PostgreSQL/PostGIS, Docker)",
      "Data Analysis & Pipeline Engineering (pandas, NumPy, scikit-learn)",
      "Linux Systems & Hardening (Bash, Git, Docker)"
    ]);

    db.prepare(`
      INSERT INTO profile (id, name, tagline, bio, skills, github_url, linkedin_url, email)
      VALUES (1, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      "Lakshya Samay Singh",
      "Cybersecurity Student & Threat Detection Researcher",
      defaultBio,
      defaultSkills,
      "https://github.com/cygnus2004",
      "https://linkedin.com/in/lakshya-samay-singh-18320b286",
      "lakshyasamaysingh2002@gmail.com"
    );
  }

  // 3. Check and seed Posts
  const postCount = db.prepare("SELECT COUNT(*) AS count FROM posts").get().count;
  if (postCount === 0) {
    const seedPosts = [
      {
        title: "Detecting Cloud Credential Abuse in AWS CloudTrail with Isolation Forest",
        slug: "cloudtrail-isolation-forest-threat-detection",
        summary: "Designing an unsupervised anomaly detection pipeline on AWS CloudTrail logs using 6 engineered features, Isolation Forest, and MITRE ATT&CK mapping.",
        tags: JSON.stringify(["CloudSec", "ThreatIntel", "ML"]),
        slug_element: "infurnus",
        published: 1,
        content: `## 0x01 The Problem: Cloud Identity Telemetry
AWS CloudTrail logs provide an unvarnished record of API activity across management and data planes. However, identifying adversary persistence and privilege escalation within millions of high-frequency events requires moving beyond static signature alerts.

---

## 0x02 Architecture: Rule-Based Heuristics + Anomaly Scoring
Our pipeline combines deterministic rules mapped directly to MITRE ATT&CK (e.g., T1078 Valid Accounts, T1098 Account Manipulation) with an Isolation Forest ensemble (100 trees, 6 features):

1. **Feature Engineering**: Request volume velocity, unusual geolocation delta, entropy of API call sequences, off-hours access ratio, error code frequency, and new service invocation.
2. **Composite Risk Formulation**:
   \`risk_score = (0.4 * rule_weight) + (0.3 * anomaly_score) + (0.3 * threat_intel_ip_match)\`
3. **Adaptive Enforcement**: Cutoffs at 95th (Challenge / Step-up MFA) and 99th percentiles (Deny + Automated Incident Alert).

---

## 0x03 Validation Results
Evaluated against 25,417 held-out events from a 100,000-event baseline, with 50 injected attacks across 10 distinct adversary playbooks and 15 normal baseline controls.
- **Attack Detection**: 50 of 50 attacks flagged (18 denied outright, 32 challenged).
- **False Positive Control**: 14 of 15 normal controls allowed with zero friction.`
      },
      {
        title: "Driving Authenticated Chrome Sessions over CDP (Port 9222) for VAPT",
        slug: "driving-authenticated-chrome-cdp-vapt",
        summary: "Attaching Selenium WebDriver over Chrome DevTools Protocol to inspect authenticated session state, automate modal traversal, and extract forensic data.",
        tags: JSON.stringify(["WebSec", "VAPT", "Automation"]),
        slug_element: "arachnet",
        published: 1,
        content: `## 0x01 The Challenge with Stateful Modern Web Portals
During external vulnerability assessments of complex public-sector portals for Rajasthan Police, automated scanners frequently stumble on multi-stage authentication. Starting fresh browser instances invalidates session context.

---

## 0x02 Attaching to an Active Session via CDP
By starting Chrome with remote debugging on port \`9222\`, we can authenticate interactively once, then connect Selenium directly to the running instance via the Chrome DevTools Protocol (CDP).

---

## 0x03 Resumable Modal Traversal & Structured Extraction
Values are parsed into Pandas DataFrames and written to formatted Excel workbooks using OpenPyXL, maintaining audit trails for reporting.`
      },
      {
        title: "Spatial Crime Hotspot Forecasting: LightGBM & PostGIS Pipeline",
        slug: "spatial-crime-hotspot-forecasting-lightgbm",
        summary: "Modeling zone-to-state temporal crime trends 4 weeks to 6 months out using gradient boosting and seasonal-naive baselines on FIR & emergency call feeds.",
        tags: JSON.stringify(["Analytics", "ML", "GIS"]),
        slug_element: "tazerling",
        published: 1,
        content: `## 0x01 Aggregating Fragmented Law Enforcement Datasets
Law enforcement agencies handle disparate, unstandardized data streams: FIR spreadsheets, Dial 100 emergency calls, and 1930 cyber fraud complaints.

---

## 0x02 The SafeGrid Pipeline Architecture
Hybrid **LightGBM** and **Holt-Winters** models forecast crime counts per spatial zone and category 4 weeks to 6 months ahead, backtested against a seasonal-naive baseline to verify genuine predictive lift over historical periodicity.`
      },
      {
        title: "Protocol Interception & Traffic Triage in Ethical Hacking Labs",
        slug: "protocol-interception-traffic-triage",
        summary: "Methodology and findings from C-DAC sandboxed labs: Nmap reconnaissance, protocol analysis with Wireshark, and identifying credential brute-forcing traces.",
        tags: JSON.stringify(["Forensics", "Networking", "PenTesting"]),
        slug_element: "rammstone",
        published: 1,
        content: `## 0x01 Sandboxed Reconnaissance & Footprinting
In ethical hacking and penetration testing exercises at C-DAC, initial reconnaissance started with fine-grained Nmap scans configured to balance speed with stealth.

---

## 0x02 Wireshark Protocol Dissection & Covert Channels
Analyzing packet traces revealed clear signatures differentiating automated scanning tools from manual adversary actions, including SYN scan signatures and rapid RST bursts during credential testing.`
      }
    ];

    const insertPost = db.prepare(`
      INSERT INTO posts (title, slug, summary, content, tags, slug_element, published, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const now = new Date().toISOString();
    for (const p of seedPosts) {
      insertPost.run(p.title, p.slug, p.summary, p.content, p.tags, p.slug_element, p.published, now, now);
    }
  }

  // 4. Check and seed Projects
  const projectCount = db.prepare("SELECT COUNT(*) AS count FROM projects").get().count;
  if (projectCount === 0) {
    const seedProjects = [
      {
        title: "Risk-Based Adaptive Access Control for Cloud Identity Logs",
        description: "Production-ready access control pipeline processing AWS CloudTrail identity events (flaws.cloud). Integrates 8 MITRE ATT&CK-mapped detection rules, Isolation Forest anomaly scoring (100 trees, 6 features), and IP threat blocklist lookups. Dynamically enforces Allow / Challenge / Deny decisions with cutoffs derived from 95th/99th training percentiles. Successfully validated on 25,417 held-out events, flagging all 50 injected attacks with 14/15 normal controls allowed.",
        tech_stack: JSON.stringify(["Python", "pandas", "NumPy", "scikit-learn", "AWS CloudTrail", "MITRE ATT&CK", "Git"]),
        github_url: "https://github.com/cygnus2004/cloudtrail-risk-access-control",
        live_url: "https://github.com/cygnus2004",
        slug_element: "infurnus",
        featured_order: 1,
      },
      {
        title: "SafeGrid: Crime Hotspot Forecasting Platform",
        description: "Predictive crime analytics platform forecasting crime counts per zone and category 4 weeks to 6 months ahead using LightGBM and Holt-Winters backtested against seasonal-naive baselines. Features automated ingestion of FIR, Dial 100, and 1930 spreadsheets with geocoding, cross-source de-duplication, and an anonymous tip portal with rate limiting (5 submissions/hour) and 30-day auto-deletion. Integrates with police CCTNS exports and state command feeds.",
        tech_stack: JSON.stringify(["Python", "FastAPI", "LightGBM", "PostgreSQL", "PostGIS", "React", "Leaflet", "Docker"]),
        github_url: "https://github.com/cygnus2004/safegrid-crime-forecasting",
        live_url: "https://github.com/cygnus2004",
        slug_element: "tazerling",
        featured_order: 2,
      },
      {
        title: "CDP Automated Web Reconnaissance & Portal Extraction Tool",
        description: "Specialized Python automation tool engineered for Rajasthan Police cyber crime division during public-sector web vulnerability assessments. Attaches to active, authenticated Chrome sessions via Chrome DevTools Protocol (CDP, port 9222) to navigate complex multi-step portals, bypass stateful modals, and automate structured Excel data extraction with configurable JSON rules.",
        tech_stack: JSON.stringify(["Python", "Selenium", "Chrome DevTools Protocol", "Pandas", "OpenPyXL", "JSON"]),
        github_url: "https://github.com/cygnus2004/cdp-portal-automation",
        live_url: "https://github.com/cygnus2004",
        slug_element: "arachnet",
        featured_order: 3,
      },
      {
        title: "Sandboxed Protocol Interception & Recon Suite",
        description: "Ethical hacking and penetration testing lab toolkit built at C-DAC. Automates comprehensive Nmap network reconnaissance, service fingerprinting, credential brute-forcing exercises, and protocol interception in a controlled sandbox environment.",
        tech_stack: JSON.stringify(["Bash", "Nmap", "Wireshark", "Burp Suite", "Linux"]),
        github_url: "https://github.com/cygnus2004/sandboxed-recon-suite",
        live_url: "https://github.com/cygnus2004",
        slug_element: "rammstone",
        featured_order: 4,
      }
    ];

    const insertProject = db.prepare(`
      INSERT INTO projects (title, description, tech_stack, github_url, live_url, slug_element, featured_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const now = new Date().toISOString();
    for (const proj of seedProjects) {
      insertProject.run(
        proj.title,
        proj.description,
        proj.tech_stack,
        proj.github_url,
        proj.live_url,
        proj.slug_element,
        proj.featured_order,
        now
      );
    }
  }

  // 5. Check and seed sample message
  const msgCount = db.prepare("SELECT COUNT(*) AS count FROM messages").get().count;
  if (msgCount === 0) {
    db.prepare(`
      INSERT INTO messages (sender_name, sender_email, subject, message, read, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      "Maya Chen",
      "maya.chen@cyber-threats.org",
      "Research collaboration on JWT confused-deputy findings",
      "Hello Lakshya, I reviewed your writeup on RS256/HS256 algorithm confusion and would love to collaborate on an expanded CTF lab.",
      0,
      new Date().toISOString()
    );
  }

  console.log("⚡ [CYBER-CAVERN] SQLite database initialized and verified.");
}
