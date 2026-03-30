# Synthetic Stakeholder

AI-powered user feedback for innovation teams. Simulates realistic end-user perspectives using two distinct voices — an Early Adopter and a Skeptical Adopter — to help teams validate and refine their concepts.

## Setup

1. Clone and install:
   ```bash
   cd synthetic-stakeholder
   npm install
   ```

2. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

3. Add your Anthropic API key to `.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

4. Run the app:
   ```bash
   npm run dev
   ```

   The frontend runs on `http://localhost:5173` and the backend on `http://localhost:3001`.

## Features

- Define a stakeholder profile (profession, age, city) in free text
- Describe your concept or paste your pitch
- Upload PDF documents for additional context
- Include a link to your demo or prototype
- Get dual-perspective feedback (Early Adopter + Skeptical Adopter)
- Follow-up conversations with context preservation

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS
- **Backend:** Node.js, Express
- **AI:** Anthropic Claude API (claude-sonnet-4-5-20250514)
- **PDF parsing:** pdf-parse
