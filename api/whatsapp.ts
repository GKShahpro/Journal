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
    const { to, body, customSid, customToken, customFrom } = req.body;

    if (!to || !body) {
      return res.status(400).json({ error: "Missing required parameters: to, body" });
    }

    // Retrieve credentials from request body (custom frontend inputs) or Vercel environment variables
    const twilioSid = customSid || process.env.VITE_TWILIO_SID || "";
    const twilioToken = customToken || process.env.VITE_TWILIO_TOKEN || "";
    const twilioFrom = customFrom || process.env.VITE_TWILIO_FROM || "";

    if (!twilioSid || !twilioToken || !twilioFrom) {
      return res.status(400).json({ error: "Twilio credentials are not configured on the server or in browser settings." });
    }

    const authHeader = "Basic " + Buffer.from(`${twilioSid}:${twilioToken}`).toString("base64");
    const params = new URLSearchParams();
    params.append("To", to);
    params.append("From", twilioFrom);
    params.append("Body", body);

    const twilioRes = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
      method: "POST",
      headers: {
        "Authorization": authHeader,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params.toString()
    });

    if (twilioRes.ok) {
      const data = await twilioRes.json();
      return res.status(200).json({ success: true, sid: data.sid });
    } else {
      const errText = await twilioRes.text();
      console.error("Twilio API failed:", errText);
      return res.status(twilioRes.status).json({ error: `Twilio API returned: ${errText}` });
    }
  } catch (err: any) {
    console.error("Twilio serverless function execution error:", err);
    return res.status(500).json({ error: err.message || "Internal Server Error" });
  }
}
