export type ElementalType = 
  | 'infurnus'     // Amber-Orange: Red Team, Penetration Testing, Binary Exploitation
  | 'tazerling'    // Cyan-Yellow Electric: Network Forensics, Packet Analysis, Wireless
  | 'geoshard'     // Emerald-Green: Defensive Architecture, Cryptography, Hardening
  | 'darkwater'    // Violet-Corrupt: Malware Analysis, Reverse Engineering, Threat Intel
  | 'aquabeek'     // Deep Blue: OSINT, Cloud Security, Reconnaissance
  | 'forgesmelter'; // Molten Gold: DevSecOps, CI/CD Hardening, Secure Code

export interface ElementalArchetype {
  id: ElementalType;
  name: string;
  slugName: string; // The reimagined slug counterpart
  color: string;
  glowColor: string;
  borderColor: string;
  bgGradient: string;
  particleColor: string;
  description: string;
  domain: string;
  shockwaveShape: 'radial-burst' | 'electric-arcs' | 'crystalline-shards' | 'vortex-ripple';
}

export interface SkillItem {
  id: string;
  name: string;
  category: string; // "Offensive", "Defensive", "Forensics", "Tools & Frameworks", "Languages"
  proficiency: number; // 0 - 100
  elementalType: ElementalType;
  tools: string[];
  description: string;
}

export interface ProfileData {
  id: string;
  name: string;
  title: string;
  handle: string;
  bio: string;
  status: string;
  location: string;
  pgpPublicKey?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  email?: string | null;
  skills: SkillItem[];
  certifications: {
    title: string;
    issuer: string;
    year: string;
    badgeUrl?: string;
    verifiedUrl?: string;
  }[];
}

export interface BlogPostItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  elementalType: ElementalType;
  category: string;
  tags: string[];
  published: boolean;
  readTime: string;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  elementalType: ElementalType;
  category: string;
  techStack: string[];
  githubUrl?: string | null;
  demoUrl?: string | null;
  metrics?: string | null;
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessageItem {
  id: string;
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}
