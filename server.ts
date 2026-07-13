import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini API Client securely on the server
// User-Agent must be set to 'aistudio-build' for tracking
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Middleware for parsing JSON
app.use(express.json());

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// API: Gemini AI Copywriting Comparison
app.post("/api/gemini/generate", async (req, res) => {
  try {
    const { prompt, mode, category } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY environment variable is not configured. Please configure it in Settings > Secrets."
      });
    }

    let systemInstruction = "";
    let contents = "";

    if (mode === "compare") {
      systemInstruction = `You are a high-end AI Copywriter competing with an English Honours graduate. 
Your tone is sophisticated, polished, and contemporary, but inherently structured and data-optimized.
Write a bookstore campaign slogan, a 2-sentence description, and 3 SEO keywords for the bookstore Nook & Quill based on this topic: "${prompt}".
Format your output as a clean JSON object with these exact keys: "slogan", "description", "keywords" (an array of strings). Do not wrap in markdown code blocks.`;
      contents = `Generate the luxury bookstore content for the theme: ${prompt}`;
    } else if (mode === "seo") {
      systemInstruction = `You are an expert SEO Content Strategist. 
Generate a high-performance SEO bundle for a luxury independent bookstore's webpage section: "${category}".
Based on this detail: "${prompt}", create a webpage title (under 60 chars), a rich meta description (under 155 chars), and 5 high-converting semantic search terms.
Format as a JSON object with keys: "title", "metaDescription", "keywords" (array of 5 strings). Do not wrap in markdown code blocks.`;
      contents = `Generate SEO strategy bundle for: ${prompt}`;
    } else {
      systemInstruction = `You are a luxury brand storyteller. 
Write an evocative, poetic paragraph (about 80-100 words) for a premium literary venue called Nook & Quill. Theme: "${prompt}".
Make it feel intellectual, cozy, and sensory (referencing scents of aged paper, polished wood, rain outside, or espresso).`;
      contents = `Write a brand narrative for: ${prompt}`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        responseMimeType: (mode === "compare" || mode === "seo") ? "application/json" : "text/plain",
        temperature: 0.8,
      },
    });

    const resultText = response.text || "";

    if (mode === "compare" || mode === "seo") {
      try {
        // Clean JSON formatting from markdown blocks if any
        let cleanJson = resultText.trim();
        if (cleanJson.startsWith("```json")) {
          cleanJson = cleanJson.substring(7);
        }
        if (cleanJson.startsWith("```")) {
          cleanJson = cleanJson.substring(3);
        }
        if (cleanJson.endsWith("```")) {
          cleanJson = cleanJson.substring(0, cleanJson.length - 3);
        }
        const jsonResult = JSON.parse(cleanJson.trim());
        return res.json({ result: jsonResult, raw: resultText });
      } catch (jsonErr) {
        return res.json({ result: { error: "Failed to parse JSON response from AI" }, raw: resultText });
      }
    }

    return res.json({ result: resultText });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error in Gemini processing" });
  }
});

// Setup Vite Dev Server Middleware or static hosting
async function initServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

initServer().catch((err) => {
  console.error("Failed to start server:", err);
});
