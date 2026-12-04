import Image from "next/image";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { site } from "@/content";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#journey", label: "Journey" },
  { href: "#awards", label: "Awards" },
  { href: "#contact", label: "Contact" },
];

const iconBtn =
  "grid size-9 place-items-center rounded-full bg-white text-ink shadow-[0_1px_2px_rgb(70_55_25/0.15)] transition-transform duration-300 ease-out-expo hover:-translate-y-0.5";

export function Header() {
  return (
    <header className="sticky top-3 z-40 mx-auto mt-3 flex w-[calc(100%-24px)] max-w-[820px] items-center gap-3 rounded-full border border-white/80 bg-card/80 py-2 pr-2 pl-2.5 shadow-pill backdrop-blur-md sm:top-3.5 sm:mt-3.5 sm:gap-5">
      <a href="#top" className="flex items-center gap-2.5 rounded-full font-semibold">
        <Image src="/img/avatar-mono.webp" alt="" width={30} height={30} className="size-[30px] rounded-full bg-ink" />
        {site.short}
      </a>
      <nav aria-label="Sections" className="ml-auto hidden gap-6 text-[15px] text-muted md:flex">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="transition-colors hover:text-ink">
            {l.label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2 md:ml-0">
        <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={iconBtn}>
          <FaGithub className="size-4" />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconBtn}>
          <FaLinkedinIn className="size-4" />
        </a>
        <a
          href={site.cv}
          download
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-black"
        >
          <span className="hidden sm:inline">Download </span>CV
        </a>
      </div>
    </header>
  );
}
