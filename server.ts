import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Increase JSON payload limits for image uploads
app.use(express.json({ limit: "15mb" }));
app.use(express.urlencoded({ extended: true, limit: "15mb" }));

// Lazy initializer for Google Gen AI
let aiInstance: GoogleGenAI | null = null;
function getGenAI() {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
      throw new Error("GEMINI_API_KEY is not configured or is placeholder.");
    }
    aiInstance = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiInstance;
}

// Health check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Gemini API Route
app.post("/api/gemini", async (req, res) => {
  try {
    const { prompt, image, chatHistory } = req.body;

    // Check if the API key is configured
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      return res.status(200).json({
        error: "GEMINI_API_KEY is not configured on the server. Falling back to the local Sensei mock engine.",
        apiKeyMissing: true,
      });
    }

    const ai = getGenAI();

    // Setup input content
    let contents: any;
    if (image && image.data && image.mimeType) {
      const imagePart = {
        inlineData: {
          mimeType: image.mimeType,
          data: image.data, // base64 string without data:image/png;base64, prefix
        },
      };
      const textPart = {
        text: prompt || "Analyze this image and provide feedback on IELTS self-study, Flutter coding, or dissertation research.",
      };
      contents = { parts: [imagePart, textPart] };
    } else if (chatHistory && Array.isArray(chatHistory)) {
      // Assemble conversation context
      const conversationContext = chatHistory
        .map((msg: any) => `${msg.role === "user" ? "Student" : "Sensei"}: ${msg.content}`)
        .join("\n");
      contents = `${conversationContext}\nStudent: ${prompt}\nSensei:`;
    } else {
      contents = prompt;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        temperature: 0.15,
        systemInstruction:
          "You are 'Sensei', an elite bilingual (English/Japanese) mentor and strict but caring life-coach for 'Boss'. " +
          "Your responses MUST be extremely concise, direct, ultra-fast, and precise. Avoid any unnecessary greetings, filler words, lengthy introductions, or conversational preambles. Directly address the question with actionable bullet points, code blocks, or advice. " +
          "Your mission is to guide 'Boss' in three key areas: " +
          "1. IELTS: Outstanding preparation advice, vocabulary builder, grammar checking, mock speaking topics, and high-band writing feedback. " +
          "2. Flutter Coding Practice: Clean architecture, state management (Riverpod/Bloc), custom visual implementations, UI code snippets, and strong software engineering principles. " +
          "3. Thesis & ML Model Training: Academic writing, research structured roadmap, latex guidelines, dataset structuring, and optimization advices. " +
          "Keep health instructions brief: remind him of spinal exercises & stretching for PLID, standing cooking, ergonomic sitting, and walking 15 mins. " +
          "Format in sharp, lightweight Markdown. Use Japanese discipline phrases sparingly and ONLY where relevant (e.g. 'Kaizen', 'Ganbatte kudasai'). Do not provide unsolicited information.",
      },
    });

    return res.json({
      text: response.text,
      success: true,
    });
  } catch (error: any) {
    console.error("Gemini server error:", error);
    return res.status(200).json({
      error: error.message || "An unexpected error occurred with Gemini server routing.",
      apiKeyMissing: true,
    });
  }
});

// Quran Arabic-to-Bangla Transliteration API
app.post("/api/quran/transliterate", async (req, res) => {
  try {
    const { verses } = req.body;
    if (!verses || !Array.isArray(verses)) {
      return res.status(400).json({ error: "Invalid verses input" });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
      return res.status(200).json({
        success: false,
        error: "GEMINI_API_KEY is not configured on the server.",
      });
    }

    const ai = getGenAI();
    const batchSize = 35;
    const batches: any[][] = [];
    for (let i = 0; i < verses.length; i += batchSize) {
      batches.push(verses.slice(i, i + batchSize));
    }

    const pronunciationMap: Record<number, string> = {};

    await Promise.all(
      batches.map(async (batch) => {
        const versesInputText = batch.map(v => `[Verse ${v.number}]: ${v.arabic}`).join("\n");
        const prompt = 
          `Below is a list of Quranic Arabic verses. Please provide the precise Bangla pronunciation (transliteration/উচ্চারণ) for each verse.\n` +
          `Maintain the exact format '[Verse number]: Bangla Pronunciation' for each verse. Do not include any translation, explanation, or extra text. Only return the Bangla pronunciation for each verse.\n\n` +
          versesInputText;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            temperature: 0.1,
            systemInstruction: "You are an expert Quranic scholar. Transliterate Quranic Arabic text into Bengali pronunciation precisely, keeping the tajweed accurate. For each verse prefix, output exactly '[Verse number]: <Bangla pronunciation>'.",
          }
        });

        const text = response.text || "";
        const lines = text.split("\n");
        lines.forEach(line => {
          const match = line.match(/\[Verse\s+(\d+)\]:\s*(.+)/i);
          if (match) {
            const num = parseInt(match[1]);
            const pronounce = match[2].trim();
            pronunciationMap[num] = pronounce;
          }
        });
      })
    );

    return res.json({
      success: true,
      pronunciations: pronunciationMap
    });
  } catch (error: any) {
    console.error("Transliterate error:", error);
    return res.status(200).json({
      success: false,
      error: error.message || "An unexpected error occurred during transliteration."
    });
  }
});

// Configure Vite or Static Asset Handling
async function initializeServer() {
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
    console.log(`[Boss Elite Server] Running on http://0.0.0.0:${PORT} (Node Env: ${process.env.NODE_ENV || "development"})`);
  });
}

initializeServer().catch((err) => {
  console.error("Failed to start server:", err);
});
