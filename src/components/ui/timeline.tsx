"use client";
import { useScroll, useTransform, motion } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

// Aceternity timeline, restyled: the green line fills as you scroll and each title sticks beside its entry.
export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.getBoundingClientRect().height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 10%", "end 50%"] });
  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full" ref={containerRef}>
      <div ref={ref} className="relative pb-6">
        {data.map((item, index) => (
          <div key={index} className="flex justify-start pt-8 md:gap-8 md:pt-24 first:md:pt-8">
            <div className="sticky top-28 z-10 flex max-w-xs flex-col items-center self-start md:w-full md:max-w-[220px] md:flex-row">
              <div className="absolute left-1 flex size-10 items-center justify-center rounded-full bg-ground">
                <div className="relative z-10 size-4 rounded-full border-2 border-link/40 bg-card" />
              </div>
              <h3 className="hidden text-[28px] leading-none font-semibold tracking-[-0.03em] text-muted md:block md:pl-16">{item.title}</h3>
            </div>
            <div className="relative w-full min-w-0 pl-16 md:pl-0">
              <h3 className="mb-3 block text-[22px] font-semibold tracking-[-0.02em] text-muted md:hidden">{item.title}</h3>
              {item.content}
            </div>
          </div>
        ))}
        <div
          style={{ height: height + "px" }}
          className="absolute top-0 left-[22.5px] w-[3px] overflow-hidden bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-line to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-[3px] rounded-full bg-[linear-gradient(to_bottom,transparent_0%,#1F6F46_8%,#1F6F46_88%,#7fd39b_100%)] shadow-[0_0_0_0_transparent]"
          />
        </div>
      </div>
    </div>
  );
};
