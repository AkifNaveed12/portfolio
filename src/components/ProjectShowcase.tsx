"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaGithub } from "react-icons/fa6";
import { LuArrowUpRight, LuChevronDown, LuDownload, LuPlay, LuX } from "react-icons/lu";
import AccordionGallery from "@/components/AccordionGallery";
import { langColor, type Project } from "@/content";

const ease = [0.16, 1, 0.3, 1] as const;
const linkBtn =
  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors";

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const flagships = projects.filter((p) => p.flagship);
  const rest = projects.filter((p) => !p.flagship);
  const [more, setMore] = useState(false);
  const [demo, setDemo] = useState<Project["demo"]>();
  const dialog = useRef<HTMLDialogElement>(null);

  const openDemo = (d: Project["demo"]) => {
    setDemo(d);
    dialog.current?.showModal();
  };

  return (
    <>
      {/* Phones: the accordion is too cramped to read, so each project gets a full card. */}
      <ul className="mt-8 grid gap-4 min-[521px]:hidden">
        {flagships.map((p) => (
          <li key={p.name} className="overflow-hidden rounded-[24px] bg-ink">
            <img src={p.thumb} alt={`${p.name} landing page`} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top" />
            <FlagshipOverlay p={p} onDemo={openDemo} plain />
          </li>
        ))}
      </ul>

      <AccordionGallery
        className="mt-8 max-[520px]:!hidden"
        height={500}
        radius={24}
        gap={10}
        expandRatio={0.62}
        defaultIndex={0}
        grayscale
        tilt={6}
        overlayColor="#0b0b0a"
        items={flagships.map((p) => ({
          image: p.thumb!,
          video: p.video ?? p.demo?.loop,
          label: p.name,
          alt: `${p.name} landing page`,
          content: <FlagshipOverlay p={p} onDemo={openDemo} />,
        }))}
      />

      <button
        type="button"
        onClick={() => setMore((v) => !v)}
        aria-expanded={more}
        className="mx-auto mt-8 flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-ink/30 hover:bg-card"
      >
        {more ? "Hide other projects" : `View ${rest.length} more projects`}
        <LuChevronDown className={`size-4 transition-transform duration-500 ease-out-expo ${more ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence initial={false}>
        {more && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.7, ease }}
            className="overflow-hidden"
          >
            <ul className="mt-8 grid grid-cols-1 gap-4 pb-2 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p, i) => (
                <motion.li
                  key={p.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.1 + i * 0.06 }}
                >
                  <MoreCard p={p} />
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <dialog
        ref={dialog}
        onClose={() => setDemo(undefined)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(1100px,calc(100%-32px))] rounded-[22px] bg-ink p-2 backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        {demo && (
          <div className="relative">
            <video src={demo.src} poster={demo.poster} controls autoPlay playsInline className="aspect-video w-full rounded-[14px] bg-black" />
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close demo"
              className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-white/90 text-ink hover:bg-white"
            >
              <LuX className="size-4" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}

function FlagshipOverlay({ p, onDemo, plain }: { p: Project; onDemo: (d: Project["demo"]) => void; plain?: boolean }) {
  return (
    <span
      className={`block text-white ${plain ? "p-5" : "bg-gradient-to-t from-black/85 via-black/60 to-transparent p-5 pt-16 sm:p-7 sm:pt-24"}`}
    >
      <span className="flex flex-wrap items-center gap-2">
        <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] sm:text-[30px]">{p.name}</h3>
        {p.badge && (
          <span className="rounded-md bg-honey px-1.5 py-0.5 font-mono text-xs text-honey-ink">{p.badge}</span>
        )}
      </span>
      <span className="mt-1 block text-[13px] text-white/65">{p.category}</span>
      <span className={`mt-3 block max-w-[600px] text-[15px] leading-relaxed text-white/85 ${plain ? "" : "line-clamp-4"}`}>{p.summary}</span>
      <span className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-2 flex items-center gap-1.5 text-[13px] text-white/75">
          <i className="size-2 rounded-full" style={{ background: langColor[p.lang] }} />
          {p.stack}
        </span>
        {p.demo && (
          <button type="button" onClick={() => onDemo(p.demo)} className={`${linkBtn} bg-white text-ink hover:bg-white/90`}>
            <LuPlay className="size-3.5" /> Watch demo
          </button>
        )}
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer" className={`${linkBtn} bg-white/15 backdrop-blur hover:bg-white/25`}>
            Live <LuArrowUpRight className="size-3.5" />
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noreferrer" className={`${linkBtn} bg-white/15 backdrop-blur hover:bg-white/25`}>
            <FaGithub className="size-3.5" /> Code
          </a>
        )}
        {p.apk && (
          <a href={p.apk} target="_blank" rel="noreferrer" className={`${linkBtn} bg-white/15 backdrop-blur hover:bg-white/25`}>
            <LuDownload className="size-3.5" /> Download APK
          </a>
        )}
      </span>
    </span>
  );
}

function MoreCard({ p }: { p: Project }) {
  const line = p.summary.split(/(?<=\.)\s/)[0];
  return (
    <article className="group flex h-full min-h-[210px] flex-col rounded-[22px] bg-ink p-6 text-white transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift">
      <p className="flex items-center gap-2 text-[13px] text-white/60">
        <i className="size-2 rounded-full" style={{ background: langColor[p.lang] }} />
        {p.category}
        {p.badge && <span className="ml-auto rounded-md bg-honey px-1.5 py-0.5 font-mono text-[11px] text-honey-ink">{p.badge}</span>}
      </p>
      <h3 className="mt-3 text-[22px] leading-tight font-semibold tracking-[-0.02em]">{p.name}</h3>
      <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{line}</p>
      <div className="mt-auto flex items-center gap-2 pt-5">
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noreferrer" className={`${linkBtn} bg-white text-ink hover:bg-white/90`}>
            <FaGithub className="size-3.5" /> Code
          </a>
        )}
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer" className={`${linkBtn} bg-white/15 hover:bg-white/25`}>
            Live <LuArrowUpRight className="size-3.5" />
          </a>
        )}
        <span className="ml-auto truncate font-mono text-[11.5px] text-white/50">{p.stack}</span>
      </div>
    </article>
  );
}
