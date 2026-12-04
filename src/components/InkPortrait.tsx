"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

// Monochrome portrait; the colour version bleeds through wherever the cursor drags ink.
// Ink = a chain of springs (each blob chases the previous one), merged by a goo filter
// and roughened by turbulence so the edge reads as wet ink, not a clean circle.

const W = 1080;
const H = 1310;
const RADII = [190, 165, 140, 118, 98, 80, 64];

type Props = { mono: string; color: string; alt: string; children?: ReactNode };

export function InkPortrait({ mono, color, alt, children }: Props) {
  const id = useId().replace(/:/g, "");
  const box = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);

  const px = useMotionValue(W / 2);
  const py = useMotionValue(H * 0.4);
  const amount = useSpring(0, { stiffness: 90, damping: 20 });

  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * W);
    py.set(((e.clientY - r.top) / r.height) * H);
  };
  const enter = (e: React.PointerEvent) => {
    move(e);
    amount.set(1);
    setOn(true);
  };
  const leave = () => {
    amount.set(0);
    setOn(false);
  };

  return (
    <div
      ref={box}
      onPointerEnter={enter}
      onPointerDown={enter}
      onPointerMove={move}
      onPointerLeave={leave}
      className="relative aspect-[1080/1310] w-full touch-pan-y overflow-hidden rounded-[30px] bg-[#1a1a18] select-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={mono} alt={alt} draggable={false} className="absolute inset-0 size-full object-cover" fetchPriority="high" />

      {reduce ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={color}
          alt=""
          draggable={false}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`}
        />
      ) : (
        <svg aria-hidden viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 size-full">
          <defs>
            <filter id={`ink${id}`} x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="70" xChannelSelector="R" yChannelSelector="G" result="rough" />
              <feGaussianBlur in="rough" stdDeviation="14" result="soft" />
              <feColorMatrix in="soft" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
            </filter>
            <mask id={`m${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <g filter={`url(#ink${id})`}>
                <Blob x={px} y={py} amount={amount} depth={0} />
              </g>
            </mask>
          </defs>
          <image href={color} width={W} height={H} preserveAspectRatio="xMidYMid slice" mask={`url(#m${id})`} />
        </svg>
      )}

      {children}
    </div>
  );
}

function Blob({ x, y, amount, depth }: { x: MotionValue<number>; y: MotionValue<number>; amount: MotionValue<number>; depth: number }) {
  const cfg = { stiffness: 260 - depth * 30, damping: 26 + depth * 2, mass: 0.6 + depth * 0.15 };
  const sx = useSpring(x, cfg);
  const sy = useSpring(y, cfg);
  const r = useTransform(amount, (v) => v * RADII[depth]);
  return (
    <>
      <motion.circle cx={sx} cy={sy} r={r} fill="#fff" />
      {depth < RADII.length - 1 && <Blob x={sx} y={sy} amount={amount} depth={depth + 1} />}
    </>
  );
}
