"use client";

import type { CSSProperties } from "react";
import { useNarrow } from "@/lib/useNarrow";
import CircularCarousel from "@/components/CircularCarousel";
import icons from "@/data/stack-icons.json";

type Icon = { name: string; slug: string; hex: string; path: string };
const bySlug = Object.fromEntries((icons as Icon[]).map((i) => [i.name, i]));

const groups: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "Java"] },
  { label: "Web & APIs", items: ["React", "Next.js", "FastAPI", "Tailwind CSS"] },
  { label: "Data", items: ["PostgreSQL", "Supabase", "MySQL", "Pandas", "NumPy"] },
  { label: "AI / ML", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Hugging Face", "LangChain", "Streamlit"] },
  { label: "Ship & automate", items: ["Docker", "Vercel", "Git", "n8n"] },
];

// Monochrome logos that take their brand colour on hover (the LogoLoop treatment, without the loop).
function Logo({ icon }: { icon: Icon }) {
  return (
    <span
      className="group flex items-center gap-2 rounded-full border border-line bg-card/70 py-1.5 pr-3.5 pl-2.5 text-[14.5px] transition-[border-color,background-color] duration-300 hover:border-ink/20 hover:bg-white"
      style={{ "--brand": icon.hex } as CSSProperties}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-[18px] fill-muted transition-[fill,transform] duration-300 ease-out-expo group-hover:scale-110 group-hover:fill-(--brand)">
        <path d={icon.path} />
      </svg>
      {icon.name}
    </span>
  );
}

export function StackSection() {
  const all = icons as Icon[];
  const narrow = useNarrow();
  return (
    <>
      <div className="relative -mx-5 h-[340px] overflow-hidden sm:mx-0 sm:h-[380px]">
        <CircularCarousel
          key={narrow ? "n" : "w"}
          items={all.map((i) => ({ src: `/img/stack/${i.slug}.svg`, alt: i.name, title: i.name }))}
          preset="cylinder"
          intro="assemble"
          cardWidth={narrow ? 110 : 150}
          aspectRatio={1.2}
          gap={18}
          autoplay="drift"
          speed={0.6}
          pauseOnHover
          draggable
          depthFade={0.55}
          fadeColor="#efece4"
          cornerRadius={16}
          captions
        />
      </div>
      <dl className="mx-auto mt-8 grid max-w-[900px] gap-4">
        {groups.map((g) => (
          <div key={g.label} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:items-start sm:gap-3">
            <dt className="pt-1.5 text-[15px] text-muted">{g.label}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((n) => bySlug[n] && <Logo key={n} icon={bySlug[n]} />)}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}
