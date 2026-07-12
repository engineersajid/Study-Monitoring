import { GoogleGenAI } from "@google/genai";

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

export default async function handler(req: any, res: any) {
  // Handle CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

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

    return res.status(200).json({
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
}
