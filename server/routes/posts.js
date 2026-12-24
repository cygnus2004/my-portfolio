import { Router } from "express";
import { db } from "../db.js";
import { requireAuth, checkAuth } from "../auth.js";

const router = Router();

function formatPost(row) {
  if (!row) return null;
  let parsedTags = ["WebSec"];
  try {
    parsedTags = JSON.parse(row.tags);
  } catch {
    parsedTags = row.tags ? row.tags.split(",").map((t) => t.trim()) : ["WebSec"];
  }

  // Calculate reading time roughly from word count
  const wordCount = (row.content || "").trim().split(/\s+/).length;
  const time = `${Math.max(1, Math.ceil(wordCount / 200))} min`;

  return {
    ...row,
    tags: parsedTags,
    published: Boolean(row.published),
    time,
  };
}

// GET all posts
router.get("/", (req, res) => {
  try {
    const isAdmin = checkAuth(req);
    const { category, search } = req.query;

    let query = "SELECT * FROM posts";
    const conditions = [];
    const params = [];

    if (!isAdmin) {
      conditions.push("published = 1");
    }

    if (category && category !== "All") {
      conditions.push("tags LIKE ?");
      params.push(`%"${category}"%`);
    }

    if (search) {
      conditions.push("(title LIKE ? OR summary LIKE ? OR content LIKE ?)");
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (conditions.length > 0) {
      query += " WHERE " + conditions.join(" AND ");
    }

    query += " ORDER BY created_at DESC";

    const rows = db.prepare(query).all(...params);
    res.json(rows.map(formatPost));
  } catch (error) {
    console.error("GET /api/posts error:", error);
    res.status(500).json({ error: "Failed to retrieve field notes." });
  }
});

// GET single post by slug or ID
router.get("/:slugOrId", (req, res) => {
  try {
    const { slugOrId } = req.params;
    const isNumeric = /^\d+$/.test(slugOrId);

    let row;
    if (isNumeric) {
      row = db.prepare("SELECT * FROM posts WHERE id = ?").get(slugOrId);
    } else {
      row = db.prepare("SELECT * FROM posts WHERE slug = ?").get(slugOrId);
    }

    if (!row) {
      return res.status(404).json({ error: "Field note not found." });
    }

    const isAdmin = checkAuth(req);
    if (!row.published && !isAdmin) {
      return res.status(404).json({ error: "Field note not found." });
    }

    res.json(formatPost(row));
  } catch (error) {
    console.error("GET /api/posts/:slugOrId error:", error);
    res.status(500).json({ error: "Failed to retrieve field note." });
  }
});

// POST create post (Protected)
router.post("/", requireAuth, (req, res) => {
  try {
    const { title, slug, summary, content, tags, slug_element, published } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: "Title and content are required." });
    }

    const finalSlug = (slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    const finalTags = Array.isArray(tags) ? JSON.stringify(tags) : JSON.stringify(["WebSec"]);
    const now = new Date().toISOString();

    const insert = db.prepare(`
      INSERT INTO posts (title, slug, summary, content, tags, slug_element, published, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insert.run(
      title,
      finalSlug,
      summary || title,
      content,
      finalTags,
      slug_element || "infurnus",
      published !== undefined ? (published ? 1 : 0) : 1,
      now,
      now
    );

    const created = db.prepare("SELECT * FROM posts WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json(formatPost(created));
  } catch (error) {
    console.error("POST /api/posts error:", error);
    if (error.message?.includes("UNIQUE constraint failed: posts.slug")) {
      return res.status(400).json({ error: "A field note with this slug already exists." });
    }
    res.status(500).json({ error: "Failed to create field note." });
  }
});

// PUT update post (Protected)
router.put("/:id", requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const { title, slug, summary, content, tags, slug_element, published } = req.body;

    const existing = db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
    if (!existing) {
      return res.status(404).json({ error: "Field note not found." });
    }

    const finalSlug = slug ? slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "") : existing.slug;
    const finalTags = tags !== undefined ? (Array.isArray(tags) ? JSON.stringify(tags) : JSON.stringify([tags])) : existing.tags;
    const now = new Date().toISOString();

    db.prepare(`
      UPDATE posts
      SET title = ?, slug = ?, summary = ?, content = ?, tags = ?, slug_element = ?, published = ?, updated_at = ?
      WHERE id = ?
    `).run(
      title !== undefined ? title : existing.title,
      finalSlug,
      summary !== undefined ? summary : existing.summary,
      content !== undefined ? content : existing.content,
      finalTags,
      slug_element !== undefined ? slug_element : existing.slug_element,
      published !== undefined ? (published ? 1 : 0) : existing.published,
      now,
      id
    );

    const updated = db.prepare("SELECT * FROM posts WHERE id = ?").get(id);
    res.json(formatPost(updated));
  } catch (error) {
    console.error("PUT /api/posts/:id error:", error);
    res.status(500).json({ error: "Failed to update field note." });
  }
});

// DELETE post (Protected)
router.delete("/:id", requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const result = db.prepare("DELETE FROM posts WHERE id = ?").run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Field note not found." });
    }

    res.json({ success: true, message: "Field note archived and deleted." });
  } catch (error) {
    console.error("DELETE /api/posts/:id error:", error);
    res.status(500).json({ error: "Failed to delete field note." });
  }
});

export default router;
