"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  index: string;
  title: string;
  aside?: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
};

const ease = [0.22, 1, 0.36, 1] as const;

/** Section label with a hairline that draws across the page as it enters. */
export function SectionHeader({ index, title, aside, className, tone = "light" }: SectionHeaderProps) {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";
  const dark = tone === "dark";

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      <motion.div
        className={cn("h-px origin-left", dark ? "bg-paper/15" : "bg-line")}
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.4, ease } } }}
      />
      <div className="flex items-baseline justify-between gap-6 overflow-hidden pt-5">
        <motion.div
          className="flex items-baseline gap-5"
          variants={{ hidden: { y: "110%" }, visible: { y: "0%", transition: { duration: 0.9, ease, delay: 0.2 } } }}
        >
          <span className={cn("eyebrow tabular-nums", dark && "!text-paper/50")}>({index})</span>
          <h2 className={cn("eyebrow", dark ? "!text-paper" : "!text-ink")}>{title}</h2>
        </motion.div>
        {aside ? (
          <motion.div
            className={cn("eyebrow hidden sm:block", dark && "!text-paper/50")}
            variants={{ hidden: { y: "110%" }, visible: { y: "0%", transition: { duration: 0.9, ease, delay: 0.3 } } }}
          >
            {aside}
          </motion.div>
        ) : null}
      </div>
    </motion.div>
  );
}
