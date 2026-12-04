import { systemPrompt } from "@/lib/profile";

type Msg = { role: "user" | "assistant"; content: string };

const MODELS = ["gemini-flash-latest", "gemini-2.5-flash", "gemini-flash-lite-latest", "gemini-2.5-flash-lite"];
const MAX_INPUT = 500;
const MAX_TURNS = 8;

// Per-instance sliding-window limits. Enough to stop casual abuse of a free-tier key;
// shortcut: in-memory, so each serverless instance counts separately.
const hits = new Map<string, number[]>();
let globalHits: number[] = [];
function limited(ip: string) {
  const now = Date.now();
  const mine = (hits.get(ip) ?? []).filter((t) => now - t < 86_400_000);
  globalHits = globalHits.filter((t) => now - t < 3_600_000);
  const lastMinute = mine.filter((t) => now - t < 60_000).length;
  if (lastMinute >= 6 || mine.length >= 40 || globalHits.length >= 400) return true;
  mine.push(now);
  globalHits.push(now);
  hits.set(ip, mine);
  if (hits.size > 5000) hits.clear();
  return false;
}

const reply = (answer: string, status = 200) => Response.json({ answer }, { status });

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return reply("I'm offline right now. Email me at hello.akifnaveed@gmail.com and I'll reply within a day.", 503);

  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return reply("Not allowed.", 403);

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "anon";
  if (limited(ip)) return reply("You've asked a lot in a short time. Give it a minute, or email me at hello.akifnaveed@gmail.com.", 429);

  let messages: Msg[];
  try {
    const body = await req.json();
    messages = (Array.isArray(body?.messages) ? body.messages : [])
      .filter((m: Msg) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
      .slice(-MAX_TURNS)
      .map((m: Msg) => ({ role: m.role, content: m.content.slice(0, m.role === "user" ? MAX_INPUT : 1500) }));
  } catch {
    return reply("Something went wrong with that question. Try again?", 400);
  }
  if (!messages.length || messages.at(-1)!.role !== "user" || !messages.at(-1)!.content.trim()) {
    return reply("Ask me anything about my work, projects or availability.", 400);
  }

  const payload = {
    systemInstruction: { parts: [{ text: systemPrompt() }] },
    contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
    generationConfig: { temperature: 0.4, maxOutputTokens: 1200 },
    safetySettings: ["HARASSMENT", "HATE_SPEECH", "SEXUALLY_EXPLICIT", "DANGEROUS_CONTENT"].map((c) => ({
      category: `HARM_CATEGORY_${c}`,
      threshold: "BLOCK_MEDIUM_AND_ABOVE",
    })),
  };

  let blocked = false;
  for (const model of MODELS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20_000),
      });
      if (!res.ok) continue;
      const data = await res.json();
      const text: string | undefined = data?.candidates?.[0]?.content?.parts
        ?.map((p: { text?: string }) => p.text ?? "")
        .join("")
        .trim();
      if (text) return reply(text);
      blocked = true;
    } catch {
      // try the next model
    }
  }
  if (blocked) return reply("I'd rather keep this about my work. Ask me about my projects, skills or how to reach me.");
  return reply("I couldn't answer just now. Try again in a moment, or email me at hello.akifnaveed@gmail.com.", 502);
}
