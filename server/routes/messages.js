import { Router } from "express";
import { db } from "../db.js";
import { requireAuth } from "../auth.js";

const router = Router();

// In-memory rate limiting: max 5 messages per 10 minutes per IP
const ipMap = new Map();

// POST new contact message (Public)
router.post("/", (req, res) => {
  try {
    const ip = req.ip || req.headers["x-forwarded-for"] || "unknown";
    const nowMs = Date.now();
    const rate = ipMap.get(ip);

    if (rate && rate.expiresAt > nowMs) {
      if (rate.count >= 5) {
        return res.status(429).json({ error: "Transmission rate limit exceeded. Please wait 10 minutes." });
      }
      rate.count++;
    } else {
      ipMap.set(ip, { count: 1, expiresAt: nowMs + 10 * 60 * 1000 });
    }

    const { sender_name, sender_email, subject, message } = req.body;

    if (!sender_name || !sender_email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(sender_email)) {
      return res.status(400).json({ error: "Invalid email format." });
    }

    const now = new Date().toISOString();

    const insert = db.prepare(`
      INSERT INTO messages (sender_name, sender_email, subject, message, read, created_at)
      VALUES (?, ?, ?, ?, 0, ?)
    `);

    const result = insert.run(
      sender_name.trim(),
      sender_email.trim(),
      (subject || "Transmission").trim(),
      message.trim(),
      now
    );

    res.status(201).json({
      success: true,
      message: "Transmission received. I will respond as soon as I resurface.",
      id: result.lastInsertRowid,
    });
  } catch (error) {
    console.error("POST /api/messages error:", error);
    res.status(500).json({ error: "Failed to dispatch message." });
  }
});

// GET all contact messages (Protected)
router.get("/", requireAuth, (req, res) => {
  try {
    const rows = db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all();
    res.json(rows.map((r) => ({ ...r, read: Boolean(r.read) })));
  } catch (error) {
    console.error("GET /api/messages error:", error);
    res.status(500).json({ error: "Failed to retrieve messages." });
  }
});

// PATCH toggle read status (Protected)
router.patch("/:id/read", requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const { read } = req.body;

    const existing = db.prepare("SELECT * FROM messages WHERE id = ?").get(id);
    if (!existing) {
      return res.status(404).json({ error: "Message not found." });
    }

    const newRead = read !== undefined ? (read ? 1 : 0) : (existing.read ? 0 : 1);
    db.prepare("UPDATE messages SET read = ? WHERE id = ?").run(newRead, id);

    res.json({ success: true, id, read: Boolean(newRead) });
  } catch (error) {
    console.error("PATCH /api/messages/:id/read error:", error);
    res.status(500).json({ error: "Failed to update message status." });
  }
});

// DELETE message (Protected)
router.delete("/:id", requireAuth, (req, res) => {
  try {
    const { id } = req.params;
    const result = db.prepare("DELETE FROM messages WHERE id = ?").run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: "Message not found." });
    }

    res.json({ success: true, message: "Transmission deleted." });
  } catch (error) {
    console.error("DELETE /api/messages/:id error:", error);
    res.status(500).json({ error: "Failed to delete message." });
  }
});

export default router;
