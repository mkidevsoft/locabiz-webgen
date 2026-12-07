'use client';

import { useState } from 'react';

export default function WebsiteGenerator() {
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setCode('');

    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });

    const reader = res.body?.getReader();
    const decoder = new TextDecoder();

    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      setCode((prev) => prev + decoder.decode(value));
    }

    setLoading(false);
  };

  return (
    <div className="flex h-screen flex-col bg-gray-950 text-white">
      {/* Top Prompt Bar */}
      <form onSubmit={handleGenerate} className="flex gap-3 border-b border-gray-800 p-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe the website you want to build (e.g., A dark-mode SaaS landing page)..."
          className="flex-1 rounded-lg bg-gray-900 px-4 py-2 text-sm border border-gray-700 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium hover:bg-blue-500 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </form>

      {/* Split Workspace: Code vs. Live Preview */}
      <div className="grid flex-1 grid-cols-1 md:grid-cols-2 overflow-hidden">
        <textarea
          readOnly
          value={code}
          placeholder="Generated HTML + Tailwind code will stream here..."
          className="h-full w-full resize-none bg-gray-900 p-4 font-mono text-xs text-green-400 focus:outline-none border-r border-gray-800"
        />
        <iframe
          title="Live Preview"
          srcDoc={code}
          sandbox="allow-scripts"
          className="h-full w-full bg-white"
        />
      </div>
    </div>
  );
}
