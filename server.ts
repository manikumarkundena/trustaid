import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

  // AI Trust Score Endpoint
  app.post("/api/analyze-request", async (req, res) => {
    try {
      const { title, description, category, requiredAmount, urgency, usageBreakdown } = req.body;
      
      const prompt = `Analyze this aid request for authenticity and trust. 
      Title: ${title}
      Description: ${description}
      Category: ${category}
      Required Amount: ${requiredAmount}
      Urgency: ${urgency}
      Fund Usage Breakdown: ${usageBreakdown}
      
      Provide a JSON response with:
      - trustScore: (0-100)
      - trustBadge: ("Verified", "Risky", "Suspicious")
      - aiAnalysis: (A brief explanation of the score)
      - fraudRisk: (Low, Medium, High)
      
      Be critical. Look for emotional manipulation, vague details, or unrealistic amounts.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      res.json(JSON.parse(response.text || "{}"));
    } catch (error) {
      console.error("AI Analysis Error:", error);
      res.status(500).json({ error: "Failed to analyze request" });
    }
  });

  // AI Fund Usage Insights
  app.post("/api/analyze-spending", async (req, res) => {
    try {
      const { updates, requestTitle } = req.body;
      
      const prompt = `Analyze these fund usage updates for a request titled "${requestTitle}".
      Updates: ${JSON.stringify(updates)}
      
      Provide a JSON response with:
      - effectivenessScore: (0-100)
      - insights: (Brief analysis of how funds are being used)
      - suspiciousActivity: (Boolean)
      - suggestion: (What donors should know)`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      res.json(JSON.parse(response.text || "{}"));
    } catch (error) {
      console.error("AI Spending Analysis Error:", error);
      res.status(500).json({ error: "Failed to analyze spending" });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
