import { z } from 'zod';
import { publicFn, ZiteError } from 'zitejs/start';

const EFFORT = {
  low: { max_tokens: 1024, hint: 'Answer briefly and directly.' },
  standard: { max_tokens: 4096, hint: 'Answer clearly with useful detail.' },
  high: { max_tokens: 8192, hint: 'Think carefully step by step and give a thorough, precise answer.' },
} as const;

export const chat = publicFn({ method: 'POST', description: 'Streams a GPT-6 Luna reply for a conversation' })
  .validator(
    z.object({
      effort: z.enum(['low', 'standard', 'high']),
      messages: z
        .array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().max(20000) }))
        .min(1)
        .max(60),
    }),
  )
  .handler(async function* ({ data }) {
    const cfg = EFFORT[data.effort];
    const res = await fetch('https://coarena.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.ZITE_COARENA_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-6-luna',
        reasoning_effort: { low: 'low', standard: 'medium', high: 'high' }[data.effort],
        stream: true,
        max_tokens: cfg.max_tokens,
        messages: [
          { role: 'system', content: `You are PlexOne, powered by GPT-6 Luna, an AI assistant for game servers, side jobs and automation. Use Markdown. Never use em dashes. ${cfg.hint}` },
          ...data.messages,
        ],
      }),
    });
    if (!res.ok || !res.body) {
      console.error('Coarena error', res.status, await res.text().catch(() => ''));
      throw new ZiteError('BAD_REQUEST', 'Luna is unavailable right now. Please try again.');
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split('\n');
      buf = lines.pop() ?? '';
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith('data:')) continue;
        const payload = t.slice(5).trim();
        if (payload === '[DONE]') return;
        try {
          const delta = JSON.parse(payload).choices?.[0]?.delta?.content;
          if (delta) yield delta as string;
        } catch {}
      }
    }
  });
