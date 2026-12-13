import type { CSSProperties } from "react";
import { LuArrowRight, LuCheck, LuCpu, LuMail, LuMapPin } from "react-icons/lu";
import { InkPortrait } from "@/components/InkPortrait";
import { site } from "@/content";

const facts = [
  { Icon: LuMapPin, title: "Wah Cantt, Pakistan", sub: "UTC+5, remote-friendly" },
  { Icon: LuCpu, title: "AI systems, APIs, product UI", sub: "From models to shipped apps" },
  { Icon: LuCheck, title: "Open to internships & research", sub: "Software & AI roles · AI research collaborations worldwide" },
];

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero({ contributions }: { contributions: number }) {
  const stats = [
    { value: "2nd / 30", label: "HackData V2" },
    { value: contributions.toLocaleString("en"), label: "commits this year" },
    { value: "3.70", label: "CGPA, BS SE" },
  ];

  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-b-[40px] bg-[#0b0b0a] text-white [background-image:radial-gradient(700px_420px_at_78%_88%,rgb(31_111_70/0.22),transparent_70%)]"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-[1fr_460px] lg:gap-16 lg:pt-36 lg:pb-24">
        <div>
          <p className="rise text-[13px] font-medium tracking-[0.12em] text-white/60 uppercase" style={rise(0)}>
            AI &amp; Full-stack Engineer
          </p>
          <h1
            className="rise mt-4 text-[clamp(64px,9vw,112px)] leading-[0.95] font-bold tracking-[-0.04em]"
            style={rise(1)}
          >
            Akif
            <br />
            Naveed
          </h1>
          <p className="rise mt-7 max-w-[540px] text-[19px] leading-[1.55] text-white/70" style={rise(2)}>
            I&apos;m Muhammad Akif Naveed. I build full-stack products and the AI systems inside them: FastAPI
            backends, React frontends and the models in between. I also do applied AI research and am open to
            collaborating on it.
          </p>

          <div className="rise mt-8 flex flex-wrap gap-3" style={rise(3)}>
            <a
              href="#projects"
              className="group flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[15px] font-semibold text-ink shadow-[0_8px_30px_-8px_rgb(255_255_255/0.35)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              See selected work
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-[15px] font-medium transition-colors hover:bg-white/[0.12]"
            >
              <LuMail className="size-4" />
              {site.email}
            </a>
          </div>

          <ul className="rise mt-12 grid gap-6 sm:grid-cols-3 sm:gap-5" style={rise(4)}>
            {facts.map(({ Icon, title, sub }) => (
              <li key={title} className="flex gap-3 border-t border-white/10 pt-5">
                <Icon className="mt-0.5 size-[18px] shrink-0 text-white/70" />
                <span>
                  <span className="block text-[15px] font-medium">{title}</span>
                  <span className="mt-0.5 block text-[13px] text-white/55">{sub}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rise mx-auto w-full max-w-[460px]" style={rise(2)}>
          <div className="rounded-[36px] border border-white/10 bg-white/[0.03] p-1.5 shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)]">
            <InkPortrait mono="/img/portrait-mono.webp" color="/img/portrait-color.webp" alt="Portrait of Muhammad Akif Naveed">
              <ul className="pointer-events-none absolute inset-x-3 bottom-3 grid grid-cols-3 gap-2">
                {stats.map((s) => (
                  <li
                    key={s.label}
                    className="rounded-[18px] border border-white/15 bg-black/45 px-3 py-2.5 backdrop-blur-md"
                  >
                    <span className="flex items-center gap-1.5 text-[17px] font-semibold tracking-[-0.02em] tabular-nums sm:text-[19px]">
                      <i className="size-1.5 shrink-0 rounded-full bg-[#7fd39b]" />
                      {s.value}
                    </span>
                    <span className="mt-0.5 block text-xs leading-tight text-white/70">{s.label}</span>
                  </li>
                ))}
              </ul>
            </InkPortrait>
          </div>
        </div>
      </div>
    </section>
  );
}
