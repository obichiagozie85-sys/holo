/**
 * Unified AI provider abstraction.
 * Set AI_PROVIDER in .env to switch between providers:
 *   AI_PROVIDER=anthropic  → ANTHROPIC_API_KEY   (default)
 *   AI_PROVIDER=groq       → GROQ_API_KEY
 *   AI_PROVIDER=gemini     → GEMINI_API_KEY
 */

const SYSTEM_PROMPT =
  'You are an elite football analytics AI specializing in betting markets. ' +
  'Always respond with valid JSON only — no markdown fences, no extra text. ' +
  'Where probabilities cover all outcomes they must sum to 100.';

// ── Anthropic ────────────────────────────────────────────────────────────────
async function callAnthropic(prompt) {
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  const response = await client.messages.create({
    model: 'claude-opus-4-7',
    max_tokens: 2000,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: prompt }],
  });
  return response.content[0].text.trim();
}

// ── Groq (OpenAI-compatible REST) ────────────────────────────────────────────
async function callGroq(prompt) {
  const key = process.env.GROQ_API_KEY;
  if (!key) throw new Error('GROQ_API_KEY is not set');

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${key}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
      temperature: 0.3,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user',   content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text().catch(() => '');
    throw new Error(`Groq API error ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  return data.choices[0].message.content.trim();
}

// ── Google Gemini ─────────────────────────────────────────────────────────────
async function callGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error('GEMINI_API_KEY is not set');

  const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const err = await res.text().catch(() => '');
    throw new Error(`Gemini API error ${res.status}: ${err.slice(0, 200)}`);
  }

  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned empty response');
  return text.trim();
}

// ── Dispatcher ────────────────────────────────────────────────────────────────
export async function callAI(prompt) {
  const provider = (process.env.AI_PROVIDER || 'anthropic').toLowerCase();

  let raw;
  switch (provider) {
    case 'groq':     raw = await callGroq(prompt);     break;
    case 'gemini':   raw = await callGemini(prompt);   break;
    case 'anthropic':
    default:         raw = await callAnthropic(prompt); break;
  }

  // Strip markdown code fences if any provider wraps output
  return raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
}

export function getProviderInfo() {
  const provider = (process.env.AI_PROVIDER || 'anthropic').toLowerCase();
  const models = {
    anthropic: { name: 'Anthropic Claude', model: 'claude-opus-4-7',         keyVar: 'ANTHROPIC_API_KEY' },
    groq:      { name: 'Groq',             model: process.env.GROQ_MODEL   || 'llama-3.3-70b-versatile', keyVar: 'GROQ_API_KEY' },
    gemini:    { name: 'Google Gemini',    model: process.env.GEMINI_MODEL || 'gemini-2.0-flash',        keyVar: 'GEMINI_API_KEY' },
  };
  const info = models[provider] || models.anthropic;
  return {
    provider,
    ...info,
    configured: !!process.env[info.keyVar],
  };
}
