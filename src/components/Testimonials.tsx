"use client";

import { LuArrowUpRight, LuQuote } from "react-icons/lu";
import DepthCarousel from "@/components/DepthCarousel";
import type { Testimonial } from "@/content";
import { useNarrow } from "@/lib/useNarrow";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const narrow = useNarrow();
  return (
    <div className="relative -mx-5 h-[500px] overflow-hidden sm:mx-0 sm:h-[480px] sm:overflow-visible">
      <DepthCarousel
        key={narrow ? "n" : "w"}
        cardWidth={narrow ? 310 : 420}
        cardHeight={narrow ? 420 : 360}
        radius={28}
        tint="#efece4"
        showIndicators
        showControls={!narrow}
        autoplay
        autoplayDelay={6000}
        loop
        items={items.map((t) => ({
          alt: `${t.name}, ${t.role}`,
          content: <Card t={t} />,
        }))}
      />
    </div>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="flex size-full flex-col bg-card p-6 text-ink sm:p-7">
      <LuQuote className="size-7 text-link" aria-hidden />
      <blockquote className="mt-4 text-[15.5px] leading-[1.6] text-body sm:text-[16.5px]">{t.quote}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-line pt-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-mono text-xs font-semibold text-white">
          {t.initials}
        </span>
        <span className="min-w-0">
          <span className="block font-semibold">{t.name}</span>
          <span className="block text-[13px] text-muted">{t.role}</span>
        </span>
        {t.link && (
          <a
            href={t.link.href}
            target="_blank"
            rel="noreferrer"
            onPointerDown={(e) => e.stopPropagation()}
            className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-link-tint px-3 py-1.5 text-[12.5px] font-medium text-link hover:bg-link hover:text-white"
          >
            View letter <LuArrowUpRight className="size-3.5" />
          </a>
        )}
      </figcaption>
    </figure>
  );
}
