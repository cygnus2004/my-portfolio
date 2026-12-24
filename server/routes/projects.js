import { Router } from "express";
import { db } from "../db.js";
import { requireAuth } from "../auth.js";

const router = Router();

function formatProject(row) {
  if (!row) return null;
  let parsedStack = [];
  try {
    parsedStack = JSON.parse(row.tech_stack);
  } catch {
    parsedStack = row.tech_stack ? row.tech_stack.split(",").map((s) => s.trim()) : [];
  }

  return {
    ...row,
    tech_stack: parsedStack,
    tags: parsedStack, // for frontend compatibility
    desc: row.description, // for frontend compatibility
  };
}

// GET all projects
router.get("/", (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM projects ORDER BY featured_order ASC, created_at DESC").all();
    res.json(rows.map(formatProject));
  } catch (error) {
    console.error("GET /api/projects error:", error);
    res.status(500).json({ error: "Failed to retrieve projects." });
  }
});

// POST create project (Protected)
router.post("/", requireAuth, (req, res) => {
  try {
    const { title, description, desc, tech_stack, tags, github_url, live_url, slug_element, featured_order } = req.body;

    if (!title) {
      return res.status(400).json({ error: "Project title is required." });
    }

    const finalDesc = description || desc || "";
    const stack = tech_stack || tags || ["Security"];
    const finalStack = Array.isArray(stack) ? JSON.stringify(stack) : JSON.stringify([stack]);
    const now = new Date().toISOString();

    const insert = db.prepare(`
      INSERT INTO projects (title, description, tech_stack, github_url, live_url, slug_element, featured_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insert.run(
      title,
      finalDesc,
      finalStack,
      github_url || null,
      live_url || null,
      slug_element || "tazerling",
      featured_order !== undefined ? Number(featured_order) : 0,
      now
    );

    const created = db.prepare("SELECT * FROM projects WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json(formatProject(created));
  } catch (error) {
    console.error("POST /api/projects error:", error);
    res.status(500).json({ error: "Failed to create project." });
  }
});

// PUT update project (Protected)
router.put("/:id", requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, desc, tech_stack, tags, github_url, live_url, slug_element, featured_order } = req.body;

    const existing = db.prepare("SELECT * FROM projects WHERE id = ?").get(id);
    if (!existing) {
      return res.status(404).json({ error: "Project not found." });
    }

    const finalDesc = description !== undefined ? description : (desc !== undefined ? desc : existing.description);
    const stack = tech_stack !== undefined ? tech_stack : (tags !== undefined ? tags : undefined);
    const finalStack = stack !== undefined ? (Array.isArray(stack) ? JSON.stringify(stack) : JSON.stringify([stack])) : existing.tech_stack;

    db.prepare(`
      UPDATE projects
      SET title = ?, description = ?, tech_stack = ?, github_url = ?, live_url = ?, slug_element = ?, featured_order = ?
      WHERE id = ?
    `).run(
      title !== undefined ? title : existing.title,
      finalDesc,
      finalStack,
      github_url !== undefined ? github_url : existing.github_url,
      live_url !== undefined ? live_url : existing.live_url,
      slug_element !== undefined ? slug_element : existing.slug_element,
      featured_order !== undefined ? Number(featured_order) : existing.featured_order,
      id
    );

    const updated = db.prepare("SELECT * FROM projects WHERE id = ?").get(id);
    res.json(formatProject(updated));
  } catch (error) {
    console.error("PUT /api/projects/:id error:", error);
    res.status(500).json({ error: "Failed to update project." });
  }
});

// DELETE project (Protected)
router.delete("/:id", requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const result = db.prepare("DELETE FROM projects WHERE id = ?").run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Project not found." });
    }

    res.json({ success: true, message: "Project purged from arsenal." });
  } catch (error) {
    console.error("DELETE /api/projects/:id error:", error);
    res.status(500).json({ error: "Failed to delete project." });
  }
});

export default router;
