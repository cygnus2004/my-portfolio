import Database from "better-sqlite3";
import path from "path";

const db = new Database("./server/cybercavern.db");

// 1. Update Profile
const bio = "Cybersecurity student at National Forensic Sciences University (NFSU), Gandhinagar, specializing in threat detection for cloud identity logs, automated threat intelligence, and vulnerability assessment. Built a risk-based access control pipeline on AWS CloudTrail data; interned with Rajasthan Police on web vulnerability assessment (VAPT) and browser automation, and with C-DAC on ethical hacking and network reconnaissance.";
const skills = JSON.stringify([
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
  INSERT OR REPLACE INTO profile (id, name, tagline, bio, skills, github_url, linkedin_url, email)
  VALUES (1, ?, ?, ?, ?, ?, ?, ?)
`).run(
  "Lakshya Samay Singh",
  "Cybersecurity Student & Threat Detection Researcher",
  bio,
  skills,
  "https://github.com/cygnus2004",
  "https://linkedin.com/in/lakshya-samay-singh-18320b286",
  "lakshyasamaysingh2002@gmail.com"
);

// 2. Clear old demo projects and insert real CV projects
db.prepare("DELETE FROM projects").run();

const projects = [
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

const insertProj = db.prepare(`
  INSERT INTO projects (title, description, tech_stack, github_url, live_url, slug_element, featured_order, created_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
`);

for (const p of projects) {
  insertProj.run(p.title, p.description, p.tech_stack, p.github_url, p.live_url, p.slug_element, p.featured_order);
}

// 3. Clear old demo posts and insert authentic research field notes
db.prepare("DELETE FROM posts").run();

const posts = [
  {
    title: "Detecting Cloud Credential Abuse in AWS CloudTrail with Isolation Forest",
    slug: "cloudtrail-isolation-forest-threat-detection",
    summary: "Designing an unsupervised anomaly detection pipeline on AWS CloudTrail logs using 6 engineered features, Isolation Forest, and MITRE ATT&CK mapping.",
    tags: JSON.stringify(["CloudSec", "ThreatIntel", "ML"]),
    slug_element: "infurnus",
    published: 1,
    content: `## 0x01 The Problem: Cloud Identity Telemetry
AWS CloudTrail logs provide an unvarnished record of API activity across management and data planes. However, identifying adversary persistence and privilege escalation within millions of high-frequency events requires moving beyond static signature alerts.

\`\`\`json
{
  "eventSource": "iam.amazonaws.com",
  "eventName": "CreateAccessKey",
  "userIdentity": {
    "type": "IAMUser",
    "userName": "backup-service-account"
  },
  "sourceIPAddress": "198.51.100.42"
}
\`\`\`

---

## 0x02 Architecture: Rule-Based Heuristics + Anomaly Scoring
Our pipeline combines deterministic rules mapped directly to MITRE ATT&CK (e.g., T1078 Valid Accounts, T1098 Account Manipulation) with an Isolation Forest ensemble (100 trees, 6 features):

1. **Feature Engineering**: Request volume velocity, unusual geolocation delta, entropy of API call sequences, off-hours access ratio, error code frequency (e.g. AccessDenied cascades), and new service invocation.
2. **Composite Risk Formulation**:
   \`\`\`python
   # Risk score calculation
   risk_score = (0.4 * rule_weight) + (0.3 * anomaly_score) + (0.3 * threat_intel_ip_match)
   \`\`\`
3. **Adaptive Enforcement**: Cutoffs at 95th (Challenge / Step-up MFA) and 99th percentiles (Deny + Automated Incident Alert).

---

## 0x03 Validation Results
Evaluated against 25,417 held-out events from a 100,000-event baseline, with 50 injected attacks across 10 distinct adversary playbooks and 15 normal baseline controls.
- **Attack Detection**: 50 of 50 attacks flagged (18 denied outright, 32 challenged).
- **False Positive Control**: 14 of 15 normal controls allowed with zero friction.
- **Drift Measurement**: Quantified data drift over time to schedule periodic re-fitting of isolation estimators.`
  },
  {
    title: "Driving Authenticated Chrome Sessions over CDP (Port 9222) for VAPT",
    slug: "driving-authenticated-chrome-cdp-vapt",
    summary: "Attaching Selenium WebDriver over Chrome DevTools Protocol to inspect authenticated session state, automate modal traversal, and extract forensic data.",
    tags: JSON.stringify(["WebSec", "VAPT", "Automation"]),
    slug_element: "arachnet",
    published: 1,
    content: `## 0x01 The Challenge with Stateful Modern Web Portals
During external vulnerability assessments of complex public-sector portals for Rajasthan Police, automated scanners frequently stumble on multi-stage authentication (CAPTCHAs, SSO tokens, short-lived session cookies). Starting fresh automated browser instances invalidates session context.

---

## 0x02 Attaching to an Active Session via CDP
By starting Chrome with remote debugging enabled on port \`9222\`, we can authenticate interactively once, then connect Selenium directly to the running instance via the Chrome DevTools Protocol (CDP):

\`\`\`bash
# Launch target Chrome instance with remote debugging
google-chrome --remote-debugging-port=9222 --user-data-dir="/tmp/vapt_session"
\`\`\`

\`\`\`python
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

chrome_options = Options()
chrome_options.add_experimental_option("debuggerAddress", "127.0.0.1:9222")

# Attach to live, authenticated browser
driver = webdriver.Chrome(options=chrome_options)
print(f"Attached to live window: {driver.title}")
\`\`\`

---

## 0x03 Resumable Modal Traversal & Structured Extraction
- **Dynamic Modal Handling**: Configurable JSON selectors and timeouts allow the script to cycle through confirmation modals, paginated grids, and nested iframes without losing state.
- **Extraction & Serialization**: Values are parsed into Pandas DataFrames and written to formatted Excel workbooks using OpenPyXL, maintaining audit trails for reporting.`
  },
  {
    title: "Spatial Crime Hotspot Forecasting: LightGBM & PostGIS Pipeline",
    slug: "spatial-crime-hotspot-forecasting-lightgbm",
    summary: "Modeling zone-to-state temporal crime trends 4 weeks to 6 months out using gradient boosting and seasonal-naive baselines on FIR & emergency call feeds.",
    tags: JSON.stringify(["Analytics", "ML", "GIS"]),
    slug_element: "tazerling",
    published: 1,
    content: `## 0x01 Aggregating Fragmented Law Enforcement Datasets
Law enforcement agencies handle disparate, unstandardized data streams: FIR spreadsheets, Dial 100 emergency calls, and 1930 cyber fraud complaints. Building an effective predictive system requires automated ingestion, normalization, and deduplication.

---

## 0x02 The SafeGrid Pipeline Architecture
1. **Ingestion & Geocoding**: Automated column mapping, spatial georeferencing, and cross-source record deduplication with unusable row isolation.
2. **Predictive Modeling**:
   - Hybrid **LightGBM** and **Holt-Winters** models forecast crime counts per spatial zone and category 4 weeks to 6 months ahead.
   - Rigorously backtested against a seasonal-naive baseline to verify genuine predictive lift over historical periodicity.
3. **Hierarchical Rollup**: Forecasts roll up seamlessly from zone to district to state levels, surfaced via FastAPI endpoints and visualized on React + Leaflet maps.`
  },
  {
    title: "Protocol Interception & Traffic Triage in Ethical Hacking Labs",
    slug: "protocol-interception-traffic-triage",
    summary: "Methodology and findings from C-DAC sandboxed labs: Nmap reconnaissance, protocol analysis with Wireshark, and identifying credential brute-forcing traces.",
    tags: JSON.stringify(["Forensics", "Networking", "PenTesting"]),
    slug_element: "rammstone",
    published: 1,
    content: `## 0x01 Sandboxed Reconnaissance & Footprinting
In our ethical hacking and penetration testing exercises at C-DAC, initial reconnaissance started with fine-grained Nmap scans configured to balance speed with stealth:

\`\`\`bash
# Service version detection, default safe NSE scripts, timing template T4
nmap -sV -sC -T4 -p- -oA /tmp/cdac_recon 192.168.10.0/24
\`\`\`

---

## 0x02 Wireshark Protocol Dissection & Covert Channels
Analyzing network packet traces revealed clear signatures differentiating automated scanning tools from manual adversary actions:
- **SYN Scans vs. Full Connect**: Identifying half-open scanning patterns.
- **Credential Brute-forcing Fingerprints**: Rapid RST packet bursts and failure status codes across SSH and HTTP POST endpoints.
- **Traffic Interception**: Inspecting plaintext protocol transmissions (HTTP, FTP, Telnet) and demonstrating the importance of end-to-end TLS encryption.`
  }
];

const insertPost = db.prepare(`
  INSERT INTO posts (title, slug, summary, content, tags, slug_element, published, created_at, updated_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
`);

for (const post of posts) {
  insertPost.run(post.title, post.slug, post.summary, post.content, post.tags, post.slug_element, post.published);
}

console.log("✅ [DB] Successfully updated cybercavern.db with Lakshya Samay Singh's authentic CV data!");
