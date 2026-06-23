import { GoogleGenAI } from "@google/genai";

interface VercelRequest {
  method: string;
  body: any;
  headers: any;
}
interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: any) => VercelResponse;
  send: (body: any) => VercelResponse;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { systemInstruction, prompt, temperature, responseMimeType } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Missing required parameter: prompt" });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY environment variable is not defined on the server." });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType,
        temperature,
      },
    });

    return res.status(200).json({ text: response.text?.trim() || "" });
  } catch (err: any) {
    console.error("Vercel AI proxy function execution error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
}
