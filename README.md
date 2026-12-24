# CYBER-CAVERN // Subterranean Cybersecurity Portfolio & Single-User CMS

A high-performance personal cybersecurity portfolio and single-user blog CMS built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS v4**, and an **Express + SQLite (`better-sqlite3`)** backend, themed around a modernized, cyber-infused subterranean cavern world inspired by **Slugterra**.

Developed for **Lakshya** (Cybersecurity Student & Security Researcher).

---

## 🌟 Visual Theme & Cyber-Cavern Mechanics

- **Color Palette:**
  - Deep Cavern Obsidian (`#07090E`) & Basalt Slate (`#111622`)
  - Bioluminescent Crystal Cyan (`#00F0FF`) & Electric Volt (`#FACC15`)
  - Kinetic Infurnus Amber-Orange (`#FF5500`)
  - Corrupted Dark Water Violet (`#8B5CF6`)
  - Geoshard Crystalline Emerald (`#10B981`)
- **Portal Activation Hero Transition:**
  - Ancient cavern stone aperture (`src/assets/ancient-gateway-refined.webp`) acts as the initial full-screen gateway hero.
  - Clicking **"ACTIVATE PORTAL"** (or scrolling down) launches the full-screen cinematic portal sequence (`/portal-video.mp4`) with `scale-[1.22]` and `object-cover` to crop letterboxing and seamlessly match the gateway stone structure.
  - At the peak energy burst (~10.75s) or on clicking **"SKIP INTRO"**, the view smoothly cross-fades into the deep Wild Spores Cavern portfolio.
- **Kinetic Blaster Cursor & Projectile System:**
  - Custom bluing cybernetic blaster cursor (`blaster-cursor.webp`) tracking mouse coordinates.
  - Left-clicking triggers recoil feedback and fires elemental slug projectiles (`infurnus`, `tazerling`, `arachnet`, `rammstone`, `stunts`, `green`) across the screen with kinetic glow trails.
- **Velocimorph Card Launch:**
  - Clicking any Field Log or Cavern Vault Project card fires a targeted plasma blast directly into the card before expanding into an elemental detail modal.
- **Accessibility:**
  - Audio and video controls with quick "SKIP INTRO" trigger.

---

## 🛡️ Public Portfolio Sections

1. **Ancient Gateway Intro:**
   - Full-screen ancient subterranean stone aperture.
   - Interactive **"ACTIVATE PORTAL"** trigger with live operational telemetry.
2. **About Lakshya (The Arsenal):**
   - Digital field dossier featuring operative bio, cybersecurity domains, and toolsets.
   - Core skill breakdown covering WebSec, VAPT, Network Forensics, Linux Hardening, and Malware Triage.
3. **Cybersecurity Learning Blog (Field Logs):**
   - Clean, distraction-free reading hub for study notes, CTF write-ups, and vulnerability breakdowns.
   - Filter by categories (`All`, `WebSec`, `Forensics`, `Networking`, `Linux`, `Crypto`) and real-time keyword search.
   - Live Markdown rendering with syntax highlighting and read-time estimates.
4. **Projects (Cavern Vault):**
   - Interactive grid of security tools, packet analyzers, and reverse engineering scripts.
   - Direct links to GitHub repositories and live demos.
5. **Contact (Comms Uplink):**
   - Encrypted subterranean relay terminal.
   - Rate-limited contact transmission form with live validation.
   - Direct links to GitHub, LinkedIn, and encrypted email.

---

## ⚙️ Single-User Admin Dashboard (`/admin` via Navbar Lock)

Access the admin control center by clicking the lock icon (`🔒`) in the navigation bar:

- **Strict Single-User Authentication:**
  - Credentials stored in `.env` (`ADMIN_USERNAME` and bcrypt-hashed `ADMIN_PASSWORD_HASH`).
  - Issues secure `HttpOnly` cookie session token (`admin_token`).
  - Protects all `POST`, `PUT`, and `DELETE` endpoints.
- **Blog Manager (Field Logs):**
  - Split-screen live Markdown editor with instant preview.
  - Syntax highlighting via `highlight.js` and sanitization via `DOMPurify` to eliminate stored XSS.
  - Slug archetype selector (`infurnus`, `tazerling`, `arachnet`, `rammstone`, `stunts`, `green`) determining the card launch animation.
  - Publish / Draft toggle, title, slug auto-generation, summary, and tag editor.
- **Project Manager (Cavern Vault):**
  - Create, edit, and delete portfolio projects.
  - Reorder featured order, assign tech stack tags, and configure GitHub / demo URLs.
- **Profile & Bio Editor:**
  - Dynamically update operative name, tagline, bio, and social links in SQLite without touching source code.
- **Comms Relay Inbox:**
  - Read visitor contact transmissions, toggle read/unread status, and delete messages.

---

## 🔒 Security Architecture

- **Protected API Mutations:** Middleware verifies JWT cookie on all modifying routes (`/api/posts`, `/api/projects`, `/api/profile`, `/api/messages`).
- **XSS Defense:** Client and server Markdown processing sanitizes HTML through `DOMPurify` before injecting into the DOM.
- **IP Rate Limiting:** Public `/api/messages` endpoint limits contact transmissions to 5 messages per 10 minutes per IP.
- **Bcrypt Hash CLI:** Password hashes are generated using bcrypt with salt rounds = 10.

---

## 🚀 Quickstart & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` (or verify existing `.env`):
```env
PORT=5000
DATABASE_PATH="./server/cybercavern.db"
ADMIN_USERNAME="lakshya"
ADMIN_PASSWORD_PLAIN="Lakshya2026!"
ADMIN_PASSWORD_HASH="$2a$10$wEkgT8p94UqYl0b9O0a3I.z0bVz88pQ67pQW1y36r4jZ.4qV8sK6W"
JWT_SECRET="cavern_slug_infurnus_hyper_kinetic_secret_key_99_lakshya_jwt"
```

### 3. Change Admin Password (CLI)
To set or change your password at any time, run:
```bash
npm run set-password "YourNewSecurePassword!"
```
This updates the bcrypt hash in `.env` automatically.

### 4. Start Development Server
```bash
npm run dev
```
This runs both:
- **Express API** on `http://localhost:5000` (auto-creates and seeds SQLite database if needed)
- **Vite Frontend** on `http://localhost:5173` with proxy routing `/api/*` to Express

Visit `http://localhost:5173` in your browser.

---

## 📁 Repository Structure

```
├── public/
│   ├── portal-video.mp4      # Cinematic portal activation MP4
│   ├── portal-poster.jpg     # Video poster fallback
│   └── favicon.png
├── server/
│   ├── routes/
│   │   ├── auth.js           # Login, logout, session check
│   │   ├── posts.js          # Blog CRUD endpoints
│   │   ├── projects.js       # Projects CRUD endpoints
│   │   ├── profile.js        # Profile GET / PUT
│   │   └── messages.js       # Contact form public POST & admin inbox
│   ├── auth.js               # JWT signing/verification & bcrypt auth middleware
│   ├── db.js                 # SQLite database initialization, schemas & auto-seed
│   ├── index.js              # Express app entrypoint & API proxy target
│   └── cybercavern.db        # SQLite database file (WAL mode)
├── src/
│   ├── assets/               # Slug sprites, gateway, cavern background, blaster
│   ├── utils/
│   │   └── markdown.ts       # Marked + Highlight.js + DOMPurify sanitizer
│   ├── App.tsx               # Main portfolio UI, portal video, & Admin Studio
│   ├── index.css             # Tailwind CSS v4 & custom cavern styling
│   └── main.tsx              # React entrypoint
├── scripts/
│   └── set-password.js       # CLI utility to generate bcrypt password hash
├── vite.config.ts            # Vite 6 config with React, Tailwind v4, & API proxy
└── package.json              # Concurrently dev scripts & dependencies
```
