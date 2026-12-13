"use client";

import ChromaGrid from "@/components/ChromaGrid";
import type { Session } from "@/content";

export function Sessions({ items }: { items: Session[] }) {
  return (
    <ChromaGrid
      theme="light"
      columns={3}
      minCardWidth={280}
      gap={16}
      aspectRatio="4 / 3"
      cardRadius={24}
      radius={300}
      grayscale={1}
      dim={0.05}
      items={items.map((s) => ({
        image: s.image,
        alt: s.alt,
        title: s.title,
        accent: s.accent,
        content: <SessionBody s={s} />,
      }))}
    />
  );
}

function SessionBody({ s }: { s: Session }) {
  const total = s.parts.reduce((n, p) => n + p.people, 0);
  return (
    <div className="text-ink">
      <p className="flex items-center gap-2 text-[12.5px] text-muted">
        <i className="size-2 rounded-full" style={{ background: s.accent }} aria-hidden />
        {s.format}
      </p>
      <h3 className="mt-1.5 text-[19px] leading-snug font-semibold tracking-[-0.01em]">{s.title}</h3>
      <p className="text-[13.5px] text-muted">
        {s.org} · {total} attendees
      </p>
      <ul className="mt-3 grid gap-3 border-t border-line pt-3">
        {s.parts.map((p) => (
          <li key={p.topic}>
            <p className="flex items-baseline justify-between gap-3 text-[14.5px] font-semibold">
              <span>{p.topic}</span>
              {s.parts.length > 1 && <span className="shrink-0 font-mono text-[11.5px] font-medium text-muted">{p.people} people</span>}
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-body">{p.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
