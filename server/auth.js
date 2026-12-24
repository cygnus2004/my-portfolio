import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "cavern_slug_infurnus_hyper_kinetic_secret_key_99_lakshya_jwt";
export const COOKIE_NAME = "admin_token";

export function generateToken(username) {
  return jwt.sign(
    { sub: username, role: "admin", name: "Lakshya" },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

export function verifyAdminCredentials(user, pass) {
  const envUser = process.env.ADMIN_USERNAME || "lakshya";
  const envHash = process.env.ADMIN_PASSWORD_HASH;
  const envPlain = process.env.ADMIN_PASSWORD_PLAIN || "Lakshya2026!";

  if (!user || !pass) return false;
  if (user.toLowerCase() !== envUser.toLowerCase()) return false;

  // Check plain password fallback
  if (envPlain && pass === envPlain) {
    return true;
  }

  // Check bcrypt hash
  if (envHash) {
    try {
      if (bcrypt.compareSync(pass, envHash)) {
        return true;
      }
    } catch {
      // ignore
    }
  }

  return false;
}

export function requireAuth(req, res, next) {
  const token = req.cookies[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/, "");

  if (!token) {
    return res.status(401).json({ error: "Unauthorized: Admin session required." });
  }

  const decoded = verifyToken(token);
  if (!decoded || decoded.role !== "admin") {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired admin credentials." });
  }

  req.user = decoded;
  next();
}

export function checkAuth(req) {
  const token = req.cookies[COOKIE_NAME] || req.headers.authorization?.replace(/^Bearer\s+/, "");
  if (!token) return false;
  const decoded = verifyToken(token);
  return Boolean(decoded && decoded.role === "admin");
}
