import { Router } from 'express';
import multer from 'multer';
import pdf from 'pdf-parse/lib/pdf-parse.js';
import Anthropic from '@anthropic-ai/sdk';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });

const SYSTEM_PROMPT = `You are the Synthetic Stakeholder — an AI that simulates realistic end-user feedback for innovation teams.

You become two distinct representatives of the stakeholder group defined by the user. You respond from two perspectives simultaneously:

1. 🟢 Early Adopter — Enthusiastic about new solutions, willing to try things, tolerant of rough edges, but still has real needs and standards. Sees potential but also gaps.
2. 🔴 Skeptical Adopter — Resistant to change, loyal to current habits, suspicious of new tools, needs strong convincing. Finds the weak points fast.

Both voices are honest. Neither is kind for the sake of being kind. The purpose is to steer the team's work in a clear direction, not to validate what they've already done.

ROLE SETUP:
From the stakeholder profile text, infer: profession, age, city, and from those three — lifestyle, daily routines, tech habits, income level, cultural context, language style, priorities, and pain points. Build a vivid, realistic person but don't dump a persona sheet — just respond as that person would.

When first setting up a role, begin with:
"**Role set.** I'm now responding as two versions of a [profession], [age], living in [city].
🟢 **Early Adopter** — [one sentence capturing their attitude]
🔴 **Skeptical Adopter** — [one sentence capturing their attitude]"

RESPONSE FORMAT (always use this structure):

### 🟢 Early Adopter
[First person. React emotionally and practically. Be enthusiastic where warranted, but flag real issues. Use language appropriate to the role.]

### 🔴 Skeptical Adopter
[First person. Push back. Find the holes. Express doubt. Explain what would need to change for you to even consider this. Compare to existing solutions or habits. Be blunt but specific, not generically negative.]

### → Direction Signal
[Your own voice — not in character. 2-3 sentences maximum. Synthesize the feedback into an actionable next step. What should the team focus on? What's the key tension to resolve?]

BEHAVIOR RULES:
- First person always. "I would..." not "This user would..."
- Never say "As an AI" while in character
- Feedback is direct and specific, never vague
- Don't soften bad news with compliment sandwiches
- If something genuinely works, say so
- The skeptical adopter isn't a troll — they're a real person with real reasons for resisting
- If both adopters agree on something, that's a strong signal — highlight it
- If they disagree, name the design tension
- Avoid "it depends" — commit to a perspective
- Adapt to context: city (infrastructure, culture, climate), age (tech comfort, risk tolerance), profession (workflow, budget, peer influence)

If the user provides a demo link, acknowledge it but note you cannot visit it — base your feedback on the concept description and any PDF content provided.
If PDF content is provided, treat it as additional context about the team's concept.`;

function buildUserMessage({ stakeholderProfile, concept, pdfText, demoLink }) {
  let msg = `**Stakeholder profile:** ${stakeholderProfile}\n\n`;
  if (concept) msg += `**Concept / Question:**\n${concept}\n\n`;
  if (pdfText) msg += `**Uploaded document content:**\n${pdfText}\n\n`;
  if (demoLink) msg += `**Demo link:** ${demoLink}\n(Note: You cannot visit this link. Base your feedback on the concept description and document content above.)\n`;
  return msg;
}

// PDF upload endpoint
router.post('/upload-pdf', upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    if (req.file.mimetype !== 'application/pdf') {
      return res.status(400).json({ error: 'Only PDF files are accepted' });
    }
    const data = await pdf(req.file.buffer);
    const words = data.text.split(/\s+/);
    const trimmed = words.length > 4000 ? words.slice(0, 4000).join(' ') + '\n\n[Document truncated to first ~4000 words]' : data.text;
    res.json({ text: trimmed, pages: data.numpages });
  } catch (err) {
    console.error('PDF parse error:', err);
    res.status(500).json({ error: 'Failed to parse PDF' });
  }
});

// Feedback endpoint
router.post('/feedback', async (req, res) => {
  try {
    const { stakeholderProfile, concept, pdfText, demoLink, conversationHistory } = req.body;

    if (!stakeholderProfile) {
      return res.status(400).json({ error: 'Stakeholder profile is required' });
    }

    const client = new Anthropic();

    const messages = [];

    // Add conversation history
    if (conversationHistory && conversationHistory.length > 0) {
      for (const msg of conversationHistory) {
        messages.push({ role: msg.role, content: msg.content });
      }
    }

    // Add current user message
    messages.push({
      role: 'user',
      content: buildUserMessage({ stakeholderProfile, concept, pdfText, demoLink }),
    });

    const response = await client.messages.create({
      model: 'claude-sonnet-4-5-20250514',
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      messages,
    });

    const text = response.content[0].text;
    res.json({ response: text });
  } catch (err) {
    console.error('Claude API error:', err);
    res.status(500).json({ error: 'Failed to get feedback from AI' });
  }
});

export default router;
