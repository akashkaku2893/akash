import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Portfolio API is live" });
  });

  app.get("/api/projects", (req, res) => {
    res.json([
      { id: 1, title: "3D World Explorer", description: "A vast procedural world built with Three.js", tags: ["Three.js", "React"] },
      { id: 2, title: "AI Portrait Studio", description: "Generating artistic portraits using Gemini", tags: ["Gemini", "Node.js"] },
      { id: 3, title: "Motion UI Kit", description: "A collection of high-performance animations", tags: ["Framer Motion", "Tailwind"] },
    ]);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
