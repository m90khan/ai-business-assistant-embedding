# Kr8v IQ – Semantic FAQ & Business Q&A

**A fast, private, local-first semantic search Q&A app for your agency knowledge base.**

Built with **Next.js 14+ (App Router)** + **Supabase (pgvector)** + **Ollama (local embeddings)**.

This project powers a clean, modern interface where users (clients or team) can ask natural-language business questions like:

- "What services do you offer?"
- "How long does a website take?"
- "Do you build mobile apps?"

...and get accurate, context-aware answers pulled from your FAQ/embeddings — **100% locally runnable, no OpenAI API costs**.

https://github.com/yourusername/kr8v-iq/assets/123456/abcdef-1234-5678-90ab-cdef12345678 <!-- optional: add a demo GIF/screenshot later -->

## ✨ Features

- Semantic search (meaning-based, not keyword)
- Fully local embeddings via Ollama + nomic-embed-text
- Supabase pgvector for fast similarity search
- Simple, beautiful chat-like UI (Textarea + Button)
- Returns top matches + concatenated AI-style answer
- Easy to extend: add more FAQs, switch models, or pipe to full LLM generation
- Environment-variable driven (`.env.local`)
- TypeScript throughout

## 🛠 Tech Stack

| Layer              | Technology                       | Purpose                        |
| ------------------ | -------------------------------- | ------------------------------ |
| Frontend           | Next.js 16 (App Router) + React  | UI + client-side logic         |
| Backend / API      | Next.js API Routes               | Query embedding + Supabase RPC |
| Database / Vectors | Supabase (PostgreSQL + pgvector) | Store FAQs + embeddings        |
| Embeddings         | Ollama + nomic-embed-text        | Local, fast 768-dim vectors    |
| Styling            | Tailwind CSS + shadcn/ui         | Clean, customizable components |

## 🚀 Quick Start

### 1. Prerequisites

- Node.js ≥ 18
- [Ollama](https://ollama.com) running locally
- Pull embedding model:
  ```bash
  ollama pull nomic-embed-text
  ```

### 2. Supabase SetupRun in Supabase SQL Editor:sql

sql

<!-- -- Enable vectors (run once)
create extension if not exists vector;

-- FAQ table
create table faqs (
  id          bigserial primary key,
  question    text not null,
  answer      text not null,
  embedding   vector(768)
);

-- RPC function for clean similarity search (returns full rows + similarity score)
create or replace function match_faqs(
  query_embedding vector(768),
  match_count int default 3
)
returns table (
  id bigint,
  question text,
  answer text,
  similarity float
)
language sql
as $$
  select
    id,
    question,
    answer,
    1 - (embedding <=> query_embedding) as similarity
  from faqs
  order by embedding <=> query_embedding
  limit match_count;
$$; -->

### 3. Clone & Install

git clone https://github.com/yourusername/kr8v-iq.git
cd kr8v-iq
npm install

### 4. Environment (.env.local)env

SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-or-service-key
OLLAMA_URL=http://localhost:11434 # or wherever Ollama runs

5. Embed your FAQsAdd your real FAQs in scripts/embedFAQs.js, then:bash

npx tsx scripts/embedFAQs.js

# or: node --loader ts-node/esm scripts/embedFAQs.js (if using ts-node)

6. Run the app

npm run dev

Open http://localhost:3000 → start asking questions!

# Project Structure

kr8v-iq/
├── app/
│ ├── api/
│ │ └── search/
│ │ └── route.ts # semantic search endpoint
│ └── page.tsx # main UI (AiBox component)
├── scripts/
│ └── embedFAQs.js # one-time FAQ → embedding script
├── components/
│ └── ui/ # shadcn/ui components
├── lib/
│ └── supabase.ts # (optional) typed client
├── .env.local.example
└── README.md

# Customization Ideast

- Replace simple answer concatenation with real LLM generation:Call Ollama /api/chat with retrieved contex
- dd hybrid search (semantic + full-text)
- Support file uploads → chunk + embed PDFs/docs
- Auth (Supabase Auth) for private FAQs
- Switch embedding model (mxbai-embed-large:1024, bge-m3, etc.)
- Deploy to Vercel (set env vars + Supabase connection)

Local-first NotesEverything runs on your machine/network → zero data leaves unless you choose to.
nomic-embed-text is fast (~768 dim) and good quality for English business content.
If you want multilingual → try bge-m3 or snowflake-arctic-embed.

LLM alone = forgetful → needs memory (vector DB).

Vector search = smarter than keyword search → finds meaning.

Embedding + vector DB + LLM = full business AI assistant.

Works for: FAQs, knowledge bases, customer support, product manuals, internal docs.

## 📜 License

MIT

Built with ❤️ for **[kr8v.agency](https://www.kr8v.agency/)** – feel free to fork & adapt!
