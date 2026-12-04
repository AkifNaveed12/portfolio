"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FlexCarousel from "@/components/FlexCarousel";

gsap.registerPlugin(ScrollTrigger);

type Step = { title: string; text: string };

// The section pins while the page scroll walks the carousel through each step.
export function Approach({ steps }: { steps: Step[] }) {
  const pin = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = pin.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: () => `+=${steps.length * 380}`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setProgress(self.progress);
        setActive(Math.min(steps.length - 1, Math.round(self.progress * (steps.length - 1))));
      },
    });
    return () => st.kill();
  }, [steps.length]);

  return (
    <div ref={pin} className="flex min-h-svh flex-col justify-center py-16">
      <div className="mx-auto w-full max-w-[1100px] px-5 sm:px-6">
        <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] sm:text-[30px]">How I build</h2>
        <p className="mt-1.5 text-muted">From the first conversation to the shipped system. Scroll to move through the steps.</p>
      </div>
      <div className="relative mt-6 h-[min(62vh,560px)] w-full">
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
