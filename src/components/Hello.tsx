"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// The giant "Hello" drifts sideways and settles behind the contact bar as it scrolls in.
export function Hello({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        word.current,
        { xPercent: 18, opacity: 0.35 },
        { xPercent: -4, opacity: 1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "center center", scrub: 0.6 } },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className="relative grid h-[240px] place-items-center overflow-hidden sm:h-[300px]">
      <span
        ref={word}
        aria-hidden
        className="pointer-events-none absolute text-[clamp(120px,30vw,230px)] leading-none font-bold tracking-[-0.06em] text-[#ddd8cc] select-none"
      >
        Hello
      </span>
      <div className="relative w-full max-w-[600px]">{children}</div>
    </div>
  );
}
