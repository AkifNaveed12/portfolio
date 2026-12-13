"use client";

import { useEffect, useState } from "react";
import type Lenis from "lenis";
import LineSidebar from "@/components/LineSidebar";

const sections = [
  ["projects", "Projects"],
  ["approach", "Approach"],
  ["research", "Research"],
  ["journey", "Journey"],
  ["awards", "Awards"],
  ["stack", "Stack"],
  ["sessions", "Sessions"],
  ["testimonials", "Testimonials"],
  ["contact", "Contact"],
  ["ask", "Ask Akif"],
] as const;

export function SideNav() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const i = sections.findIndex(([id]) => id === e.target.id);
          setActive(i);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const hero = document.getElementById("top");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: "-50% 0px -50% 0px" });
    if (hero) heroIo.observe(hero);
    sections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  const go = (i: number) => {
    const id = `#${sections[i][0]}`;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) lenis.scrollTo(id, { offset: -24 });
    else document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className={`fixed top-1/2 left-2 z-30 hidden -translate-y-1/2 transition-[opacity,translate] duration-700 ease-out-expo min-[1440px]:block ${active === null ? "pointer-events-none -translate-x-4 opacity-0" : "opacity-100"}`}
    >
      <LineSidebar
        items={sections.map(([, label]) => label)}
        active={active}
        onItemClick={go}
        accentColor="#1F6F46"
        textColor="#69655c"
        markerColor="#c3bdb0"
        markerLength={36}
        maxShift={16}
        itemGap={14}
        fontSize={0.86}
        proximityRadius={70}
      />
    </div>
  );
}
