"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FlexCarousel from "@/components/FlexCarousel";

gsap.registerPlugin(ScrollTrigger);

type Step = { title: string; text: string };

// Scrolling past the section walks the carousel through each step; dragging still works.
export function Approach({ steps }: { steps: Step[] }) {
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = pin.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // No pin: the page never stops scrolling; the cards just slide while the section passes.
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 25%",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setProgress(self.progress);
        setActive(Math.min(steps.length - 1, Math.round(self.progress * (steps.length - 1))));
      },
    });
    return () => st.kill();
  }, [steps.length]);

  return (
    <div ref={pin} className="flex flex-col py-8">
      <div className="mx-auto w-full max-w-[1100px] px-5 sm:px-6">
        <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] sm:text-[30px]">How I build</h2>
        <p className="mt-1.5 text-muted">From the first conversation to the shipped system. The steps move as you scroll.</p>
      </div>
      {/* Touch screens: scroll alone drives the cards, so a swipe here always scrolls the page. */}
      <div className="relative mx-auto mt-6 h-[min(58vh,520px)] w-full max-w-[1100px] overflow-hidden px-5 sm:px-6 [@media(pointer:coarse)]:pointer-events-none">
        <FlexCarousel
          items={steps.map((s, i) => ({ src: `/img/approach/${i + 1}.webp`, alt: `${s.title}: ${s.text}`, title: s.title, subtitle: `Step ${i + 1} of ${steps.length}` }))}
          preset="liquid"
          intro="rise"
          cardHeight={0.82}
          gap={18}
          radius={0}
          captions={false}
          captureWheel={false}
          progress={progress}
        />
      </div>
      <ol className="mx-auto mt-6 flex max-w-full gap-1.5 px-5" aria-label="Steps">
        {steps.map((s, i) => (
          <li
            key={s.title}
            aria-current={i === active ? "step" : undefined}
            className={`h-1.5 rounded-full transition-all duration-500 ease-out-expo ${i === active ? "w-8 bg-link" : "w-1.5 bg-line"}`}
          >
            <span className="sr-only">{s.title}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
