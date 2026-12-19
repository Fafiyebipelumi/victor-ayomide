"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { LocalTime } from "@/components/ui/LocalTime";

const ease = [0.22, 1, 0.36, 1] as const;

const line: Variants = {
  hidden: { y: "110%" },
  visible: (i: number) => ({ y: "0%", transition: { duration: 1.1, ease, delay: 0.15 + i * 0.09 } }),
};

const fade: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease, delay: d } }),
};

const headline = [
  <>Designing calm,</>,
  <>
    <span className="text-muted">considered</span> products
  </>,
  <>for mobile &amp; web.</>,
];

export default function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";

  // As the hero scrolls away, the headline drifts up and fades a little.
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  return (
    <section ref={ref} className="relative pt-28 md:pt-36">
      <Container>
        <motion.div
          initial={initial}
          animate="visible"
          custom={0.05}
          variants={fade}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted"
        >
          <span className="flex items-center gap-2 text-ink">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
            </span>
            Available for full-time roles
          </span>
          <span>{profile.location}</span>
          <LocalTime className="tabular-nums" />
        </motion.div>

        <motion.h1
          style={reduce ? undefined : { y: headlineY, opacity: headlineOpacity }}
          className="mt-10 text-[clamp(2.9rem,9.2vw,8.75rem)] font-normal leading-[0.92] tracking-[-0.045em] md:mt-14"
        >
          {headline.map((content, i) => (
            <span key={i} className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" custom={i} variants={line} initial={initial} animate="visible">
                {content}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className="mt-12 grid gap-10 border-t pt-8 md:mt-20 md:grid-cols-12 md:gap-6">
          <motion.p
            initial={initial}
            animate="visible"
            custom={0.55}
            variants={fade}
            className="max-w-md text-[17px] leading-relaxed text-ink-soft text-pretty md:col-span-5"
          >
            I&apos;m Victor Ayomide Awesu, a product designer with {profile.years} years of experience
            turning complex ideas into clear, intuitive interfaces, from fintech and travel to productivity tools.
          </motion.p>

          <motion.dl
            initial={initial}
            animate="visible"
            custom={0.65}
            variants={fade}
            className="grid grid-cols-3 gap-6 md:col-span-4 md:col-start-7"
          >
            {[
              { k: "Experience", v: `${profile.years} years` },
              { k: "Products", v: "6 designed" },
              { k: "Platforms", v: "Mobile · Web" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="eyebrow">{s.k}</dt>
                <dd className="mt-2 text-[15px]">{s.v}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={initial}
            animate="visible"
            custom={0.75}
            variants={fade}
            className="flex items-start gap-3 md:col-span-2 md:col-start-11 md:flex-col md:items-end"
          >
            <Link
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] text-paper transition-transform hover:scale-[1.02]"
            >
              View work
              <ArrowDownRight size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
            </Link>
            <a
              href={profile.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-1 py-2.5 text-[14px] text-ink-soft hover:text-ink"
            >
              <span className="link-underline">Behance</span>
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
