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
    const { provider, apiKey, model, systemInstruction, prompt, temperature, responseMimeType } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Missing required parameter: prompt" });
    }

    const aiProvider = provider || "gemini";

    // 1. Google Gemini or Server-side Gemini Proxy
    if (aiProvider === "gemini" || aiProvider === "server") {
      const activeApiKey = apiKey || process.env.GEMINI_API_KEY;
      if (!activeApiKey) {
        return res.status(400).json({ error: "Gemini API Key is not set." });
      }
      
      const aiClient = new GoogleGenAI({
        apiKey: activeApiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const response = await aiClient.models.generateContent({
        model: model || "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType,
          temperature,
        }
      });
      return res.status(200).json({ text: response.text?.trim() || "" });
    }

    // 2. OpenAI ChatGPT
    if (aiProvider === "openai") {
      if (!apiKey) {
        return res.status(400).json({ error: "OpenAI API Key is required." });
      }

      let messages = [
        { role: "system", content: systemInstruction || "You are a helpful assistant." },
        { role: "user", content: prompt }
      ];

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: model || "gpt-4o-mini",
          messages,
          temperature: temperature ?? 0.5
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(response.status).json({ error: `OpenAI API failed: ${errText}` });
      }

      const data: any = await response.json();
      return res.status(200).json({ text: data.choices?.[0]?.message?.content?.trim() || "" });
    }

    // 3. Claude (Anthropic)
    if (aiProvider === "claude") {
      if (!apiKey) {
        return res.status(400).json({ error: "Claude API Key is required." });
      }

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: model || "claude-3-5-sonnet-20241022",
          max_tokens: 4000,
          system: systemInstruction || "You are a helpful assistant.",
          messages: [{ role: "user", content: prompt }],
          temperature: temperature ?? 0.5
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(response.status).json({ error: `Claude API failed: ${errText}` });
      }

      const data: any = await response.json();
      return res.status(200).json({ text: data.content?.[0]?.text?.trim() || "" });
    }

    // 4. DeepSeek
    if (aiProvider === "deepseek") {
      if (!apiKey) {
        return res.status(400).json({ error: "DeepSeek API Key is required." });
      }

      const response = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: model || "deepseek-chat",
          messages: [
            { role: "system", content: systemInstruction || "You are a helpful assistant." },
            { role: "user", content: prompt }
          ],
          temperature: temperature ?? 0.5
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(response.status).json({ error: `DeepSeek API failed: ${errText}` });
      }

      const data: any = await response.json();
      return res.status(200).json({ text: data.choices?.[0]?.message?.content?.trim() || "" });
    }

    // 5. Cohere
    if (aiProvider === "cohere") {
      if (!apiKey) {
        return res.status(400).json({ error: "Cohere API Key is required." });
      }

      const response = await fetch("https://api.cohere.ai/v1/chat", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: model || "command-r-plus",
          preamble: systemInstruction || "You are a helpful assistant.",
          message: prompt,
          temperature: temperature ?? 0.5
        })
      });

      if (!response.ok) {
        const errText = await response.text();
        return res.status(response.status).json({ error: `Cohere API failed: ${errText}` });
      }

      const data: any = await response.json();
      return res.status(200).json({ text: data.text?.trim() || "" });
    }

    return res.status(400).json({ error: `Unsupported provider: ${aiProvider}` });
  } catch (err: any) {
    console.error("Vercel AI proxy function execution error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
}
