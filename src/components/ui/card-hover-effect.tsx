"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { LuArrowUpRight, LuAward } from "react-icons/lu";
import { cn } from "@/lib/utils";

export type AwardItem = { place: string; event: string; project: string; proof?: string };

// Aceternity "card hover effect": a shared highlight slides between cards as the pointer moves.
export const HoverEffect = ({ items, className }: { items: AwardItem[]; className?: string }) => {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {items.map((item, idx) => {
        const Tag = item.proof ? "a" : "div";
        return (
          <Tag
            key={item.event}
            {...(item.proof ? { href: item.proof, target: "_blank", rel: "noreferrer" } : {})}
            className="group relative block h-full w-full p-2"
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          >
            <AnimatePresence>
              {hovered === idx && (
                <motion.span
                  className="absolute inset-0 block h-full w-full rounded-[26px] bg-[#d9d3c4]"
                  layoutId="awardHover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.15 } }}
                  exit={{ opacity: 0, transition: { duration: 0.15, delay: 0.2 } }}
                />
              )}
            </AnimatePresence>
            <div className="relative z-10 flex h-full min-h-[200px] flex-col rounded-[20px] border border-transparent bg-ink p-6 text-white transition-colors group-hover:border-white/15">
              <div className="flex items-center justify-between">
                <span className="text-[32px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{item.place}</span>
                <LuAward className="size-5 text-honey" aria-hidden />
              </div>
              <h3 className="mt-5 text-[16.5px] font-semibold tracking-[-0.01em]">{item.event}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/65">{item.project}</p>
              <p className="mt-auto pt-5 font-mono text-xs">
                {item.proof ? (
                  <span className="inline-flex items-center gap-1 text-[#7fd39b]">
                    View certificate <LuArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                ) : (
                  <span />
                )}
              </p>
            </div>
          </Tag>
        );
      })}
    </div>
  );
};
