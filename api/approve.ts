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
  const { user, email, key } = req.query;

  if (!user || !email || !key) {
    return res.status(400).send(`
      <div style="font-family: sans-serif; max-width: 500px; margin: 50px auto; padding: 30px; border: 1px solid #E2B6B6; border-radius: 16px; background-color: #FAF1F1; text-align: center; color: #9C2E2E;">
        <h2>Error: Missing approval parameters.</h2>
        <p>Ensure the URL contains the user, email, and key details.</p>
      </div>
    `);
  }

  const apiKey = process.env.RESEND_API_KEY;
  let autoEmailSent = false;
  let autoEmailError = "";

  if (apiKey) {
    const userEmailHtml = `
      <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #D1CEC7; border-radius: 12px; background-color: #FAF8F5; color: #1A365D;">
        <h2 style="font-family: serif; font-style: italic; color: #1A365D; border-bottom: 1px solid #D1CEC7; padding-bottom: 10px;">Scholar Workspace Approved</h2>
        <p>Hello Scholar,</p>
        <p>Your registration request for the <strong>Scholar Agentic</strong> research workspace has been approved by the Administrator.</p>
        <p>Please enter the following Activation Key in your login portal to unlock your workspace:</p>
        <p align="center" style="margin: 24px 0;">
          <span style="font-size: 24px; font-weight: bold; font-family: monospace; color: #C08A3E; letter-spacing: 2px; background: white; padding: 12px 24px; border: 1px dashed #D1CEC7; border-radius: 8px; display: inline-block;">
            ${key}
          </span>
        </p>
        <p>Welcome to the workspace! You can now access research agents, compile manuscripts, and manage citations.</p>
        <p style="font-size: 11px; color: #8C887F; border-top: 1px solid #D1CEC7; padding-top: 10px; margin-top: 20px;">
          Secure local profile storage active. This key unlocks your device's cached credentials.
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
          subject: "Your Scholar Workspace Has Been Approved!",
          html: userEmailHtml
        })
      });
      if (response.ok) {
        autoEmailSent = true;
      } else {
        autoEmailError = await response.text();
      }
    } catch (err: any) {
      console.error("Failed to send email to scholar:", err);
      autoEmailError = err.message || "Network error sending email via Resend";
    }
  }

  // Pre-fill the mailto link parameters
  const mailtoSubject = encodeURIComponent("Your Scholar Agentic Workspace Approval Key");
  const mailtoBody = encodeURIComponent(
    `Hello Scholar,\n\n` +
    `Your registration request for the Scholar Agentic AI-Powered Research Workspace has been approved!\n\n` +
    `Please enter the following Activation Key in your login portal to unlock your workspace:\n\n` +
    `Activation Key: ${key}\n\n` +
    `Welcome to the workspace! You can now access research agents, compile manuscripts, and manage citations.\n\n` +
    `Best regards,\n` +
    `Scholar Agentic Administrator`
  );
  const mailtoUrl = `mailto:${email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  // Render a styled success web page for the Admin
  res.setHeader("Content-Type", "text/html");
  return res.status(200).send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Scholar Approved | Workspace Admin</title>
        <style>
          body {
            background-color: #FAF8F5;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            margin: 0;
            color: #1A365D;
            padding: 20px;
            box-sizing: border-box;
          }
          .card {
            max-width: 500px;
            width: 100%;
            background: white;
            border: 1px solid #D1CEC7;
            border-radius: 24px;
            padding: 40px;
            text-align: center;
            box-shadow: 0 12px 30px rgba(26,54,93,0.06);
            animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          }
          .icon {
            font-size: 52px;
            margin-bottom: 20px;
            display: inline-block;
            animation: scaleIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.15s both;
          }
          h2 {
            font-family: Georgia, serif;
            font-style: italic;
            margin-top: 0;
            font-size: 26px;
            font-weight: 500;
            color: #1A365D;
          }
          p {
            font-size: 14px;
            color: #5C564E;
            line-height: 1.6;
            margin: 8px 0 16px 0;
          }
          .details-table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            font-size: 13px;
            border: 1px solid #FAF8F5;
            border-radius: 12px;
            overflow: hidden;
          }
          .details-table td {
            padding: 10px 14px;
            border: 1px solid #EAE7DF;
            text-align: left;
          }
          .details-table td.label {
            font-weight: bold;
            color: #6B665E;
            background: #FAF8F5;
            width: 35%;
          }
          .code-box {
            position: relative;
            background: #FAF8F5;
            border: 1px dashed #C08A3E;
            border-radius: 12px;
            padding: 18px;
            margin: 24px 0;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
          }
          .code {
            font-family: Menlo, Monaco, Consolas, "Courier New", monospace;
            font-size: 24px;
            color: #C08A3E;
            font-weight: bold;
            letter-spacing: 2px;
          }
          .copy-btn {
            background: white;
            border: 1px solid #D1CEC7;
            padding: 6px 12px;
            font-size: 11px;
            border-radius: 6px;
            color: #1A365D;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.2s ease;
          }
          .copy-btn:hover {
            border-color: #1A365D;
            background: #FAF8F5;
          }
          .status-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 14px;
            border-radius: 100px;
            font-size: 11px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 24px;
          }
          .status-badge.success {
            background-color: #E6F6ED;
            color: #137333;
            border: 1px solid #C2E7D9;
          }
          .status-badge.warning {
            background-color: #FEF3D6;
            color: #B06000;
            border: 1px solid #FCE2A6;
          }
          .actions {
            display: flex;
            flex-direction: column;
            gap: 12px;
            margin-top: 24px;
          }
          .btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px 24px;
            border-radius: 10px;
            font-size: 13px;
            font-weight: bold;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.2s ease;
            box-sizing: border-box;
          }
          .btn-primary {
            background: #1A365D;
            color: white;
            border: none;
            box-shadow: 0 4px 12px rgba(26,54,93,0.15);
          }
          .btn-primary:hover {
            background: #122847;
            box-shadow: 0 6px 16px rgba(26,54,93,0.22);
            transform: translateY(-1px);
          }
          .btn-secondary {
            background: white;
            color: #1A365D;
            border: 1px solid #D1CEC7;
          }
          .btn-secondary:hover {
            border-color: #1A365D;
            background: #FAF8F5;
          }
          .footer {
            font-size: 11px;
            color: #8C887F;
            margin-top: 35px;
            border-top: 1px solid #EAE7DF;
            padding-top: 20px;
          }
          .tooltip {
            position: absolute;
            bottom: 100%;
            left: 50%;
            transform: translateX(-50%) translateY(-8px);
            background: #1A365D;
            color: white;
            padding: 4px 8px;
            font-size: 10px;
            border-radius: 4px;
            opacity: 0;
            transition: opacity 0.2s ease;
            pointer-events: none;
            white-space: nowrap;
          }
          .tooltip.show {
            opacity: 1;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(12px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes scaleIn {
            from { transform: scale(0.6); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="icon">🎓</div>
          <h2>Scholar Approved</h2>
          
          ${
            autoEmailSent
              ? `<div class="status-badge success">✓ Automated Email Dispatched</div>`
              : `<div class="status-badge warning">⚠ Manual Email Dispatch Advised</div>`
          }
          
          <p>The researcher profile for <strong>${user}</strong> has been verified and approved.</p>
          
          <table class="details-table">
            <tr>
              <td class="label">Scholar Username</td>
              <td>${user}</td>
            </tr>
            <tr>
              <td class="label">Scholar Email</td>
              <td>${email}</td>
            </tr>
          </table>

          <p style="font-size: 12px; margin-top: 15px;">Copy the activation key to send it to the scholar:</p>
          <div class="code-box">
            <span class="code" id="key-text">${key}</span>
            <button class="copy-btn" onclick="copyKey()" id="copy-btn-el">Copy Key</button>
            <div class="tooltip" id="tooltip-el">Copied!</div>
          </div>

          <div class="actions">
            <a href="${mailtoUrl}" class="btn btn-primary" id="mailto-btn">
              ✉ Open Mail Client & Send Key
            </a>
            <button class="btn btn-secondary" onclick="copyTemplate()">
              📋 Copy Pre-formatted Email Text
            </button>
          </div>

          <div class="footer">
            Scholar Agentic Workspace • Secure Academic Gateway
          </div>
        </div>

        <script>
          const key = "${key}";
          const email = "${email}";
          const user = "${user}";
          
          function copyKey() {
            navigator.clipboard.writeText(key).then(() => {
              const tooltip = document.getElementById("tooltip-el");
              tooltip.classList.add("show");
              setTimeout(() => {
                tooltip.classList.remove("show");
              }, 1500);
            });
          }

          function copyTemplate() {
            const templateText = 
              \`Hello Scholar,\\n\\n\` +
              \`Your registration request for the Scholar Agentic AI-Powered Research Workspace has been approved!\\n\\n\` +
              \`Please enter the following Activation Key in your login portal to unlock your workspace:\\n\` +
              \`Activation Key: \${key}\\n\\n\` +
              \`Welcome to the workspace! You can now access research agents, compile manuscripts, and manage citations.\\n\\n\` +
              \`Best regards,\\n\` +
              \`Scholar Agentic Administrator\`;
            
            navigator.clipboard.writeText(templateText).then(() => {
              alert("Pre-formatted email body copied to clipboard! You can now paste it directly into your email client.");
            });
          }
        </script>
      </body>
    </html>
  `);
}
