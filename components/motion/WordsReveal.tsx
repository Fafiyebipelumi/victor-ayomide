"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type WordsRevealProps = {
  text: string;
  /** Words (exact match, punctuation included) to render in the muted colour. */
  muted?: string[];
  mutedClassName?: string;
  className?: string;
  as?: "h2" | "h3" | "p";
  delay?: number;
};

/** Heading whose words slide up from a mask, one after another, when it enters the viewport. */
export function WordsReveal({
  text,
  muted = [],
  mutedClassName = "text-muted",
  className,
  as = "h2",
  delay = 0,
}: WordsRevealProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className={cn("inline-block", muted.includes(word) && mutedClassName)}
            variants={{
              hidden: { y: "105%" },
              visible: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00a0" : null}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
