import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for body parsing
  app.use(express.json());

  // Log requests
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  // Lyzr AI Calling Agent proxy route
  app.post("/api/lyzr/chat", async (req, res) => {
    try {
      const apiKey = process.env.LYZR_API_KEY || "sk-default-2valfn7x6my5xerLk0lO1QpOjerXa9e6";
      const agentId = process.env.LYZR_AGENT_ID || "6a291b715c42017a59bc3636";
      const userId = process.env.LYZR_USER_ID || "kr.94sonu@gmail.com";

      const { message, session_id } = req.body;

      console.log(`Proxying message to Lyzr AI agent ${agentId} for session ${session_id}...`);

      const response = await fetch("https://agent-prod.studio.lyzr.ai/v3/inference/chat/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
        },
        body: JSON.stringify({
          user_id: userId,
          agent_id: agentId,
          session_id: session_id || `${agentId}-i9afsj1xv1c`,
          message: message || ""
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        console.error(`LYZR API Error (${response.status}):`, errText);
        return res.status(response.status).json({ error: errText });
      }

      const data = await response.json();
      return res.json(data);
    } catch (error: any) {
      console.error("Error in Lyzr API proxy:", error);
      return res.status(500).json({ error: error.message || "Failed to contact Lyzr API" });
    }
  });

  // Serve static assets OR use Vite Dev Middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from dist/.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running and accessible at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
