import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 60; // Allow up to 60s for longer generations on Vercel

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    system: `You are an expert web developer. Generate a complete, responsive, single-file HTML document using Tailwind CSS via CDN (<script src="https://tailwindcss.com"></script>). 
    Return ONLY raw HTML code. Do not include markdown formatting like \`\`\`html or explanations.`,
    prompt: `Build a modern website based on this description: ${prompt}`,
  });

  return result.toTextStreamResponse();
}/*import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export const maxDuration = 60; // Allow up to 60s for longer generations on Vercel

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    system: `You are an expert web developer. Generate a complete, responsive, single-file HTML document using Tailwind CSS via CDN (<script src="https://tailwindcss.com"></script>). 
    Return ONLY raw HTML code. Do not include markdown formatting like \`\`\`html or explanations.`,
    prompt: `Build a modern website based on this description: ${prompt}`,
  });

  return result.toTextStreamResponse();
}export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = streamText({
    model: openai('gpt-4o'),
    system: `You are an expert web developer. Generate a complete, responsive, single-file HTML document using Tailwind CSS via CDN (<script src="https://tailwindcss.com"></script>). 
    Return ONLY raw HTML code. Do not include markdown formatting like \`\`\`html or explanations.`,
    prompt: `Build a modern website based on this description: ${prompt}`,
  });

  return result.toTextStreamResponse();
}*/


