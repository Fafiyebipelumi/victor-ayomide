"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

function Row({ items, className }: { items: string[]; className?: string }) {
  // Repeat so the row is always wider than the viewport while it slides.
  const repeated = [...items, ...items, ...items];
  return (
    <div className={className}>
      {repeated.map((item, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span>{item}</span>
          <span className="mx-[0.45em] inline-block h-[0.14em] w-[0.14em] rounded-full bg-current opacity-40" />
        </span>
      ))}
    </div>
  );
}

/** Two oversized lines of text that slide in opposite directions as the page scrolls. */
export function ScrollMarquee({ top, bottom }: { top: string[]; bottom: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const xTop = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const xBottom = useTransform(scrollYProgress, [0, 1], ["-28%", "0%"]);

  const rowClass =
    "flex w-max whitespace-nowrap text-[clamp(3rem,9vw,8.5rem)] leading-[1] tracking-[-0.045em]";

  return (
    <div ref={ref} aria-hidden className="overflow-hidden pt-24 md:pt-40">
      <motion.div style={reduce ? undefined : { x: xTop }}>
        <Row items={top} className={rowClass} />
      </motion.div>
      <motion.div style={reduce ? undefined : { x: xBottom }} className="mt-2 md:mt-4">
        <Row items={bottom} className={`${rowClass} text-muted/60`} />
      </motion.div>
    </div>
  );
}
