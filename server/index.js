import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { initDatabase } from "./db.js";
import authRoutes from "./routes/auth.js";
import postsRoutes from "./routes/posts.js";
import projectsRoutes from "./routes/projects.js";
import profileRoutes from "./routes/profile.js";
import messagesRoutes from "./routes/messages.js";

dotenv.config();

// Initialize SQLite database and seed initial data
initDatabase();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true, limit: "5mb" }));

// Mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/messages", messagesRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", system: "CYBER-CAVERN", time: new Date().toISOString() });
});

// Start Express API server
const server = app.listen(PORT, () => {
  console.log(`⚡ [CYBER-CAVERN] Express API listening on http://localhost:${PORT}`);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`❌ [CYBER-CAVERN] Port ${PORT} is already in use. Stop the existing process using port ${PORT} or change PORT in .env and vite.config.ts.`);
    process.exit(1);
  }
  throw err;
});

export default app;
export { server };
