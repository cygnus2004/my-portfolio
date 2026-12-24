import { Router } from "express";
import { db } from "../db.js";
import { requireAuth } from "../auth.js";

const router = Router();

function formatProfile(row) {
  if (!row) return null;
  let parsedSkills = [];
  try {
    parsedSkills = JSON.parse(row.skills);
  } catch {
    parsedSkills = row.skills ? row.skills.split("\n").filter(Boolean) : [];
  }

  return {
    ...row,
    skills: parsedSkills,
  };
}

// GET profile
router.get("/", (req, res) => {
  try {
    let row = db.prepare("SELECT * FROM profile WHERE id = 1").get();
    if (!row) {
      row = db.prepare("SELECT * FROM profile LIMIT 1").get();
    }
    if (!row) {
      return res.status(404).json({ error: "Profile not found." });
    }
    res.json(formatProfile(row));
  } catch (error) {
    console.error("GET /api/profile error:", error);
    res.status(500).json({ error: "Failed to retrieve profile." });
  }
});

// PUT update profile (Protected)
router.put("/", requireAuth, (req, res) => {
  try {
    const { name, tagline, bio, skills, github_url, linkedin_url, email } = req.body;

    const existing = db.prepare("SELECT * FROM profile WHERE id = 1").get();

    const finalSkills = skills !== undefined
      ? (Array.isArray(skills) ? JSON.stringify(skills) : JSON.stringify([skills]))
      : (existing ? existing.skills : "[]");

    if (existing) {
      db.prepare(`
        UPDATE profile
        SET name = ?, tagline = ?, bio = ?, skills = ?, github_url = ?, linkedin_url = ?, email = ?
        WHERE id = 1
      `).run(
        name !== undefined ? name : existing.name,
        tagline !== undefined ? tagline : existing.tagline,
        bio !== undefined ? bio : existing.bio,
        finalSkills,
        github_url !== undefined ? github_url : existing.github_url,
        linkedin_url !== undefined ? linkedin_url : existing.linkedin_url,
        email !== undefined ? email : existing.email
      );
    } else {
      db.prepare(`
        INSERT INTO profile (id, name, tagline, bio, skills, github_url, linkedin_url, email)
        VALUES (1, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        name || "Lakshya",
        tagline || "Cybersecurity Student & Security Researcher",
        bio || "",
        finalSkills,
        github_url || "https://github.com",
        linkedin_url || "https://linkedin.com",
        email || "hello@lakshya.dev"
      );
    }

    const updated = db.prepare("SELECT * FROM profile WHERE id = 1").get();
    res.json(formatProfile(updated));
  } catch (error) {
    console.error("PUT /api/profile error:", error);
    res.status(500).json({ error: "Failed to update profile." });
  }
});

export default router;
