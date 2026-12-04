"use client";

import { LuArrowUpRight } from "react-icons/lu";
import { Timeline } from "@/components/ui/timeline";
import type { JourneyItem } from "@/content";

export function Journey({ items }: { items: JourneyItem[] }) {
  return (
    <Timeline
      data={items.map((j) => ({
        title: j.when,
        content: (
          <article className="rounded-[22px] border border-line bg-card p-1.5">
            <div className="rounded-2xl bg-white p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-mono text-[11px] font-semibold text-white">{j.mark}</span>
                <div className="min-w-0">
                  <h4 className="text-[18px] leading-snug font-semibold tracking-[-0.01em]">{j.title}</h4>
                  <p className="text-[14px] text-muted">{j.org}</p>
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{j.detail}</p>
              {j.chips && (
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {j.chips.map((c) => (
                    <li key={c} className="rounded-full bg-chip px-2.5 py-1 text-[12.5px] text-body">{c}</li>
                  ))}
                </ul>
              )}
              {j.certs && (
                <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-1.5 border-t border-line pt-3">
                  {j.certs.map((c) => (
                    <li key={c.name}>
                      <a href={c.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-3 text-[14px] text-link">
                        <span className="min-w-0 truncate">{c.name}</span>
                        <span className="flex shrink-0 items-center gap-0.5 font-mono text-xs">
                          {c.verb} <LuArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ),
      }))}
    />
  );
}
