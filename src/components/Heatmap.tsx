"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type Day = { date: string; count: number; level: number };

const levelBg = ["bg-[#DEDAD0]", "bg-[#A6E2B4]", "bg-[#5CC27A]", "bg-[#2F9A55]", "bg-[#1B6B3A]"];
const fmt = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });

export function Heatmap({ days, total, user }: { days: Day[]; total: number; user: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ day: Day; x: number; y: number } | null>(null);

  // Pad the front so the first column starts on Sunday, like GitHub.
  const lead = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells: (Day | null)[] = [...Array(lead).fill(null), ...days];
  const weeks = Math.ceil(cells.length / 7);
  const months: { col: number; label: string }[] = [];
  for (let w = 0; w < weeks; w++) {
    const d = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    if (!d) continue;
    const m = monthFmt.format(new Date(d.date + "T00:00:00Z"));
    if (months.at(-1)?.label !== m) months.push({ col: w, label: m });
  }

  // On narrow screens the grid scrolls; start at the most recent weeks.
  useEffect(() => {
    const s = scroller.current;
    if (s) s.scrollLeft = s.scrollWidth;
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-cell]"), {
        scale: 0.2,
        opacity: 0,
        duration: 0.5,
        ease: "expo.out",
        stagger: { each: 0.0035, from: "start", grid: [7, weeks], axis: "x" },
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [weeks]);

  return (
    <figure className="relative">
      <figcaption className="mb-2 flex justify-between gap-4 font-mono text-[12.5px] text-muted">
        <a href={`https://github.com/${user}`} target="_blank" rel="noreferrer" className="hover:text-link">
          github.com/{user}
        </a>
        <span>
          <b className="font-medium text-ink">{total.toLocaleString("en")}</b> contributions in the last year
        </span>
      </figcaption>
      <div ref={scroller} className="overflow-x-auto pb-1 [scrollbar-width:thin]">
        <div className="min-w-[640px]">
          <div className="relative mb-1 h-4 font-mono text-[11px] text-faint" aria-hidden>
            {months.filter((m, i, a) => !a[i + 1] || a[i + 1].col - m.col >= 3).map((m) => (
              <span key={m.col + m.label} className="absolute" style={{ left: `${(m.col / weeks) * 100}%` }}>
                {m.label}
              </span>
            ))}
          </div>
          <div
            ref={ref}
            role="img"
            aria-label={`${total} GitHub contributions in the last year`}
            className="grid grid-flow-col gap-[3px]"
            style={{ gridTemplateRows: "repeat(7, 1fr)", gridTemplateColumns: `repeat(${weeks}, 1fr)` }}
            onMouseLeave={() => setTip(null)}
          >
            {cells.map((d, i) =>
              d ? (
                <i
                  key={d.date}
                  data-cell
                  className={`aspect-square rounded-[2.5px] ${levelBg[d.level]} transition-[outline] hover:outline hover:outline-1 hover:outline-ink/40`}
                  onMouseEnter={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    const p = e.currentTarget.closest("figure")!.getBoundingClientRect();
                    setTip({ day: d, x: r.left - p.left + r.width / 2, y: r.top - p.top });
                  }}
                />
              ) : (
                <i key={`pad${i}`} />
              ),
            )}
          </div>
        </div>
      </div>
      {tip && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-ink px-2.5 py-1.5 text-xs whitespace-nowrap text-white shadow-lg"
          style={{ left: tip.x, top: tip.y - 6 }}
        >
          <b className="font-medium">{tip.day.count || "No"} contributions</b> on {fmt.format(new Date(tip.day.date + "T00:00:00Z"))}
        </div>
      )}
    </figure>
  );
}
