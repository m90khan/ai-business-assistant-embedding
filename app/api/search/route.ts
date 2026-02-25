// app/api/search/route.ts
import { createClient, PostgrestError } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import fetch from 'node-fetch';

// ────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────

interface OllamaEmbedResponse {
  embeddings: number[][];
  // model?: string;    // optional fields you can add if needed
}

type FaqMatch = {
  id: number;
  question: string;
  answer: string;
  similarity: number;
};

type SearchResponse = {
  answer: string;
  sources: FaqMatch[];
};

type ErrorResponse = {
  error: string;
};

// ────────────────────────────────────────────────
// Environment & Supabase client
// ────────────────────────────────────────────────

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const ollamaUrl = process.env.OLLAMA_URL || 'http://localhost:11434';

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// ────────────────────────────────────────────────
// Embedding helper
// ────────────────────────────────────────────────

async function getEmbedding(text: string): Promise<number[]> {
  const res = await fetch(`${ollamaUrl}/api/embed`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'nomic-embed-text',
      input: text.trim(),
    }),
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => 'Unknown error');
    throw new Error(`Ollama embedding request failed: ${res.status} - ${errorText}`);
  }

  const data = (await res.json()) as OllamaEmbedResponse;

  if (!data.embeddings?.[0] || !Array.isArray(data.embeddings[0])) {
    console.error('Invalid Ollama response:', data);
    throw new Error('Ollama returned invalid or empty embeddings');
  }

  return data.embeddings[0];
}

// ────────────────────────────────────────────────
// API Handler
// ────────────────────────────────────────────────

export async function POST(
  req: NextRequest,
): Promise<NextResponse<SearchResponse | ErrorResponse>> {
  try {
    const body = await req.json();
    const { query } = body;

    if (typeof query !== 'string' || query.trim() === '') {
      return NextResponse.json(
        { error: 'Valid query string is required' },
        { status: 400 },
      );
    }

    const queryEmbedding = await getEmbedding(query);

    const { data: results, error } = (await supabase.rpc('match_faqs', {
      query_embedding: queryEmbedding,
      match_count: 3,
    })) as {
      data: FaqMatch[] | null;
      error: PostgrestError | null;
    };
    // results is FaqMatch[] | null
    const matches = results ?? [];

    let answer = "I couldn't find any matching information.";
    if (matches.length > 0) {
      answer = matches.map((r) => r.answer.trim()).join('\n\n');
    }

    return NextResponse.json<SearchResponse>({
      answer,
      sources: matches,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    console.error('Search API error:', err);
    return NextResponse.json<ErrorResponse>({ error: message }, { status: 500 });
  }
}
