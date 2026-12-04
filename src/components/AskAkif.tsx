"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { LuArrowUp, LuX } from "react-icons/lu";

type Msg = { role: "user" | "assistant"; content: string };

const ease = [0.16, 1, 0.3, 1] as const;
const starters = ["What have you built?", "Are you open to internships?", "What's your strongest stack?", "How do I reach you?"];

// Turns **bold** and bare URLs into elements; everything else stays plain text.
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part)) {
      const clean = part.replace(/[.,]$/, "");
      return (
        <a key={i} href={clean} target="_blank" rel="noreferrer" className="text-[#7fd39b] underline decoration-[#7fd39b]/40 underline-offset-2 hover:decoration-[#7fd39b]">
          {clean.replace(/^https?:\/\/(www\.)?/, "")}
        </a>
      );
    }
    return part;
  });
}

export function AskAkif() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  async function ask(q: string) {
    const question = q.trim().slice(0, 500);
    if (!question || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: question }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-8) }),
      });
      const { answer } = await res.json();
      setMsgs((m) => [...m, { role: "assistant", content: answer }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", content: "I couldn't connect just now. Email me at hello.akifnaveed@gmail.com." }]);
    } finally {
      setBusy(false);
      field.current?.focus();
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };
  const open = msgs.length > 0;

  return (
    <section id="ask" aria-label="Ask Akif" className="mx-auto mt-24 w-full max-w-[1100px] px-3 sm:px-6">
      <div className="relative overflow-hidden rounded-[32px] bg-[#0b0b0a] p-2 text-white [background-image:radial-gradient(600px_260px_at_50%_120%,rgb(31_111_70/0.28),transparent_70%)]">
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="thread"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 pt-3 pb-1">
                <p className="font-mono text-xs text-white/50">AI version of Akif · answers about his work only</p>
                <button
                  type="button"
                  onClick={() => setMsgs([])}
                  aria-label="Clear conversation"
                  className="grid size-8 place-items-center rounded-full text-white/60 hover:bg-white/10 hover:text-white"
                >
                  <LuX className="size-4" />
                </button>
              </div>
              <div ref={scroller} className="max-h-[min(440px,55vh)] overflow-y-auto overscroll-contain px-4 pb-4" data-lenis-prevent aria-live="polite">
                {msgs.map((m, i) =>
                  m.role === "user" ? (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease }}
                      className="mt-5 text-[13.5px] text-white/50 first:mt-2"
                    >
                      <span className="mr-2 font-mono text-[11px] tracking-wider text-white/35 uppercase">You</span>
                      {m.content}
                    </motion.p>
                  ) : (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.6, ease }}
                      className="mt-2 flex gap-3"
                    >
                      <Image src="/img/avatar-mono.webp" alt="" width={28} height={28} className="mt-0.5 size-7 shrink-0 rounded-full" />
                      <p className="text-[16px] leading-[1.65] whitespace-pre-line text-white/85">{rich(m.content)}</p>
                    </motion.div>
                  ),
                )}
                {busy && (
                  <div className="mt-3 flex items-center gap-3" aria-label="Akif is answering">
                    <Image src="/img/avatar-mono.webp" alt="" width={28} height={28} className="size-7 rounded-full" />
                    <span className="flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <motion.i
                          key={d}
                          className="size-1.5 rounded-full bg-white/60"
                          animate={{ opacity: [0.25, 1, 0.25] }}
                          transition={{ duration: 1.1, repeat: Infinity, delay: d * 0.18 }}
                        />
                      ))}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={submit} className="flex items-center gap-2 rounded-[26px] border border-white/10 bg-white/[0.06] p-2 pl-3 focus-within:border-white/25">
          <Image src="/img/avatar-mono.webp" alt="" width={36} height={36} className="size-9 shrink-0 rounded-full" />
          <label htmlFor="ask-input" className="sr-only">Ask Akif a question</label>
          <input
            id="ask-input"
            ref={field}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={500}
            autoComplete="off"
            placeholder="Ask Akif anything about his work, projects or availability…"
            className="min-w-0 flex-1 bg-transparent py-3 text-[16px] text-white placeholder:text-white/45 focus:outline-none focus-visible:outline-none"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Ask"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition-[opacity,transform] hover:scale-105 disabled:opacity-35 disabled:hover:scale-100"
          >
            <LuArrowUp className="size-5" />
          </button>
        </form>

        <AnimatePresence initial={false}>
          {!open && (
            <motion.ul
              key="starters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="flex flex-wrap gap-2 overflow-hidden px-2 pt-2 pb-1"
            >
              {starters.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => ask(s)}
                    className="rounded-full border border-white/12 px-3.5 py-1.5 text-[13.5px] text-white/70 transition-colors hover:border-white/30 hover:text-white"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
