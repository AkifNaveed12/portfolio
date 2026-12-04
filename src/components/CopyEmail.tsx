"use client";

import { useState } from "react";
import { LuCheck, LuCopy, LuMail } from "react-icons/lu";
import { site } from "@/content";

export function CopyEmail({ size = "md" }: { size?: "md" | "lg" }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const lg = size === "lg";
  return (
    <div
      className={`flex items-center rounded-full border border-white/80 bg-card/85 shadow-pill backdrop-blur-sm ${lg ? "gap-3 py-2.5 pr-2.5 pl-6" : "gap-3 py-2 pr-2 pl-4"}`}
    >
      <a href={`mailto:${site.email}`} className={`flex min-w-0 items-center gap-2.5 font-medium hover:text-link ${lg ? "text-[17px]" : "text-[15px]"}`}>
        {!lg && <LuMail className="size-4 shrink-0 text-muted" />}
        <span className="truncate">{site.email}</span>
      </a>
      <button
        type="button"
        onClick={copy}
        className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] text-muted transition-colors hover:bg-white hover:text-ink"
      >
        {copied ? <LuCheck className="size-3.5 text-link" /> : <LuCopy className="size-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
