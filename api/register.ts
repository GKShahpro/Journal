import crypto from "crypto";

interface VercelRequest {
  method: string;
  body: any;
  headers: any;
  query: any;
}
interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: any) => VercelResponse;
  send: (body: any) => VercelResponse;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { username, fullName, email, phone, affiliation, authenticId, otp } = req.body;

    // Handle verification OTP dispatch if otp parameter is passed
    if (otp) {
      if (!email) {
        return res.status(400).json({ error: "Missing email address for OTP dispatch." });
      }

      const apiKey = process.env.RESEND_API_KEY;
      let emailSent = false;
      let errorDetails = "";

      if (apiKey) {
        const emailHtml = `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #D1CEC7; border-radius: 12px; background-color: #FAF8F5; color: #1A365D;">
            <h2 style="font-family: serif; font-style: italic; color: #1A365D; border-bottom: 1px solid #D1CEC7; padding-bottom: 10px;">Scholar OS Email Verification</h2>
            <p>Hello,</p>
            <p>Thank you for registering a Scholar Identity with <strong>Scholar Agentic OS</strong>.</p>
            <p>Your 6-digit email verification OTP code is:</p>
            <div style="font-size: 24px; font-weight: bold; letter-spacing: 4px; text-align: center; padding: 15px; margin: 20px 0; background-color: #1A365D; color: white; border-radius: 8px;">
              ${otp}
            </div>
            <p>Please enter this code in the registration screen to verify your email address and unlock your workspace.</p>
            <p style="font-size: 11px; color: #6B665E; margin-top: 30px; border-top: 1px solid #E2E8F0; padding-top: 10px;">
              This code was requested for the registration of username: <strong>${username || "New Scholar"}</strong>.
            </p>
          </div>
        `;

        try {
          const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
              from: "Scholar Agentic <onboarding@resend.dev>",
              to: email,
              subject: `[Verification Code] Scholar Registration OTP`,
              html: emailHtml
            })
          });

          if (response.ok) {
            emailSent = true;
          } else {
            const errText = await response.text();
            errorDetails = `Resend Error: ${errText}`;
          }
        } catch (err: any) {
          errorDetails = err.message || "Network error sending email";
        }
      }

      if (emailSent) {
        return res.status(200).json({ success: true, emailSent: true });
      }

      return res.status(200).json({
        success: true,
        emailSent: false,
        requiresClientEmail: true,
        msg: apiKey ? `Resend failed: ${errorDetails}` : "Resend not configured on server."
      });
    }

    if (!username || !fullName || !email || !phone || !affiliation || !authenticId) {
      return res.status(400).json({ error: "Missing required registration fields." });
    }

    // Generate random 6-digit key (e.g., SA-381920)
    const activationKey = `SA-${Math.floor(100000 + Math.random() * 900000)}`;
    const activationKeyHash = crypto.createHash("sha256").update(activationKey).digest("hex");

    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = "doc.govinda@gmail.com";
    const host = req.headers.host || "scholar-agentic.vercel.app";
    const protocol = req.headers["x-forwarded-proto"] || "https";
    
    const approveUrl = `${protocol}://${host}/api/approve?user=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&key=${activationKey}`;

    let emailSent = false;
    let errorDetails = "";

    if (apiKey) {
      const emailHtml = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #D1CEC7; border-radius: 12px; background-color: #FAF8F5; color: #1A365D;">
          <h2 style="font-family: serif; font-style: italic; color: #1A365D; border-bottom: 1px solid #D1CEC7; padding-bottom: 10px;">Scholar Access Request</h2>
          <p>A new researcher has requested access to the <strong>Scholar Agentic</strong> workspace.</p>
          <table border="1" cellpadding="8" style="width: 100%; border-collapse: collapse; border-color: #D1CEC7; background-color: white; border-radius: 8px; overflow: hidden;">
            <tr style="background-color: #1A365D; color: white;">
              <th align="left">Field</th>
              <th align="left">Details</th>
            </tr>
            <tr><td><strong>Scholar Username</strong></td><td>${username}</td></tr>
            <tr><td><strong>Full Name</strong></td><td>${fullName}</td></tr>
            <tr><td><strong>Email Address</strong></td><td>${email}</td></tr>
            <tr><td><strong>Phone Number</strong></td><td>${phone}</td></tr>
            <tr><td><strong>Affiliation / University</strong></td><td>${affiliation}</td></tr>
            <tr><td><strong>Authentic ID Type/No.</strong></td><td>${authenticId}</td></tr>
          </table>
          <br/>
          <p>If you approve this scholar, click the button below to automatically email them their Activation Key:</p>
          <p align="center" style="margin: 24px 0;">
            <a href="${approveUrl}" style="background-color: #C08A3E; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
              Approve & Email Key
            </a>
          </p>
          <p style="font-size: 11px; color: #6B665E;">
            Manual Activation Key backup: <strong>${activationKey}</strong>
          </p>
        </div>
      `;

      try {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            from: "Scholar Agentic <onboarding@resend.dev>",
            to: adminEmail,
            subject: `[Access Request] Scholar Identity: ${username}`,
            html: emailHtml
          })
        });

        if (response.ok) {
          emailSent = true;
        } else {
          const errText = await response.text();
          errorDetails = `Resend Error: ${errText}`;
        }
      } catch (err: any) {
        errorDetails = err.message || "Network error sending email";
      }
    }

    if (emailSent) {
      return res.status(200).json({
        success: true,
        activationKeyHash,
        emailSent: true,
        msg: "Access request sent to admin."
      });
    }

    // If Resend is missing or failed, return parameters to let client send via FormSubmit browser-side
    return res.status(200).json({
      success: true,
      activationKeyHash,
      emailSent: false,
      requiresClientEmail: true,
      activationKey,
      approveUrl,
      msg: apiKey ? `Resend failed: ${errorDetails}. Falling back to browser-side dispatch.` : "Resend not configured. Dispatching email client-side."
    });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: err.message || "Server Error" });
  }
}
