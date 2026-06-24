const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, 'docs');
if (!fs.existsSync(docsDir)) {
  fs.mkdirSync(docsDir);
}

const files = {
  "architecture.md": "# System Architecture\nThe platform uses a hybrid deployment model with a React frontend (Vite), Express backend for local development, and Vercel serverless functions for production. The system features a unified AIGateway for multi-provider routing.",
  "frontend_stack.md": "# Frontend Stack\nReact 18, Vite, TailwindCSS v4, Lucide React icons. State management relies on localStorage and top-level React state passed via props. The UI employs glassmorphism and modern dashboard aesthetics.",
  "backend_stack.md": "# Backend Stack\nExpress.js handles local dev and proxying. `api/generate.ts` provides serverless proxying on Vercel. Both use an identical `fetchWithRetry` pattern for resilience.",
  "database_schema.md": "# Database Schema\nCurrently uses `localStorage` for profiles (`phd_profile_state_username`). A proposed migration to PostgreSQL/Prisma is recommended for multi-device sync.",
  "authentication.md": "# Authentication\nLocal profile gate using a passcode. API keys are XOR-encrypted in localStorage using the passcode hash as the symmetric key.",
  "ai_integrations.md": "# AI Integrations\nNine workflow phases use AI (e.g., Drafting, Quality Control, Data Discovery). AIGateway routes to 8 supported providers including local servers (Ollama/Custom).",
  "api_architecture.md": "# API Architecture\nUnified `AIGateway.ts` abstracts fetch logic, handles usage tracking, fallback chains, and dynamic model fetching for local servers.",
  "user_management.md": "# User Management\nProfiles are standalone. The app supports switching users but all data remains in the browser's local storage until a backend DB is implemented.",
  "research_modules.md": "# Research Modules\nPhase B: Grounding (DeepSeek), Phase C: Data Discovery (Gemini), Phase F: Drafting (Qwen), Phase G: Quality Control (DeepSeek). Each module has specific system instructions.",
  "agent_design.md": "# Agent Design\nThe system uses task-specific prompts that act as pseudo-agents (e.g., 'Quality Control Agent', 'Drafting Agent') wrapped in service functions.",
  "deployment.md": "# Deployment\nConfigured for Vercel. Local dev uses `npm run dev` with Express on port 3000 and Vite proxying API requests.",
  "system_redesign_proposal.md": "# System Redesign Proposal\nImplemented an AI Setup Wizard, unified AIGateway, resilient backend proxies with retry logic, and first-class Ollama support for offline generation.",
  "ai_gateway_spec.md": "# AI Gateway Spec\n`AIGateway.generate(params, settings)` returns `{ text, provider, model, inputWords, outputWords, latencyMs }`. Supports health checks via `AIGateway.healthCheckAll()`.",
  "local_ai_guide.md": "# Local AI Guide\nInstall Ollama. Run `ollama run llama3`. Enter `http://localhost:11434` in the Setup Wizard. The system auto-detects running local servers.",
  "security_audit.md": "# Security Audit\nAPI keys are encrypted at rest using XOR cipher. Keys are decrypted only when making requests. Proxying hides keys from client network payloads when using server proxy.",
  "future_roadmap.md": "# Future Roadmap\n1. Real Database (PostgreSQL)\n2. Cloud Sync\n3. Multi-Agent RAG (Retrieval-Augmented Generation)\n4. Real-time Collaboration"
};

for (const [filename, content] of Object.entries(files)) {
  fs.writeFileSync(path.join(docsDir, filename), content);
}
console.log("Generated 16 documentation files in the docs directory.");
