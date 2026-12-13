"use client";

import { useEffect, useRef, useState } from "react";
import { LuArrowUpRight, LuFileText } from "react-icons/lu";
import BorderGlow from "@/components/BorderGlow";
import type { research as Research } from "@/content";

export function ResearchCard({ r }: { r: typeof Research }) {
  const preview = r.link.replace(/\/view.*$/, "/preview");
  // Drive's viewer is ~8s of third-party loading; start it only when the reader is near.
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <BorderGlow
      backgroundColor="#0b0b0a"
      borderRadius={30}
      glowColor="145 55 65"
      colors={["#7fd39b", "#f6c56b", "#e07a4f"]}
      glowRadius={44}
      edgeSensitivity={26}
      fillOpacity={0.35}
      className="w-full"
    >
      <div className="grid gap-6 p-6 text-white sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
        <div className="flex flex-col">
          <p className="font-mono text-xs text-[#7fd39b]">
            {r.role} · {r.dates}
          </p>
          <h3 className="mt-3 text-[22px] leading-[1.2] font-semibold tracking-[-0.02em] text-balance sm:text-[25px]">{r.title}</h3>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/75">{r.summary}</p>
          <dl className="mt-6 grid grid-cols-2 gap-3 text-[14px]">
            <div className="rounded-2xl bg-white/[0.06] p-4">
              <dt className="text-white/55">Accuracy</dt>
              <dd className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">95.39%</dd>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-4">
              <dt className="text-white/55">Macro F1</dt>
              <dd className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">94.86</dd>
            </div>
          </dl>
          <p className="mt-4 text-[14px] text-white/60">Co-authored with Muhammad Hassan Butt (HITEC University), Khalid Iqbal Khattak and Abdul Hadee Anwaar.</p>
          <a
            href={r.link}
            target="_blank"
            rel="noreferrer"
            className="mt-6 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[15px] font-semibold text-ink hover:bg-white/90 lg:mt-auto"
          >
            <LuFileText className="size-4" /> Read the paper <LuArrowUpRight className="size-4" />
          </a>
        </div>
        <div ref={box} className="h-[420px] overflow-hidden rounded-[22px] border border-white/10 bg-white sm:h-[520px]">
          {near && <iframe src={preview} title={`Paper: ${r.title}`} className="h-full w-full" allow="autoplay" />}
        </div>
      </div>
    </BorderGlow>
  );
}
