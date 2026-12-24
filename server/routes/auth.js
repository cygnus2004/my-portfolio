import { Router } from "express";
import { generateToken, verifyAdminCredentials, verifyToken, COOKIE_NAME } from "../auth.js";

const router = Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  const isValid = verifyAdminCredentials(username, password);
  if (!isValid) {
    return res.status(401).json({ error: "Access Denied: Invalid credentials." });
  }

  const token = generateToken(username);

  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
  });

  return res.json({
    success: true,
    message: "Welcome to Creator Studio, Lakshya.",
    user: { username, name: "Lakshya" },
  });
});

router.post("/logout", (req, res) => {
  res.clearCookie(COOKIE_NAME, { path: "/" });
  return res.json({ success: true, message: "Logged out successfully." });
});

router.get("/me", (req, res) => {
  const token = req.cookies[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/, "");
  if (!token) {
    return res.json({ authenticated: false });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.json({ authenticated: false });
  }

  return res.json({
    authenticated: true,
    user: { username: decoded.sub, name: decoded.name || "Lakshya" },
  });
});

export default router;
