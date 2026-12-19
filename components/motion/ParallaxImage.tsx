"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Classes for the frame, e.g. aspect ratio and radius. */
  className?: string;
  imageClassName?: string;
  /** How small the frame starts before it settles to full size. */
  from?: number;
  children?: React.ReactNode;
};

/**
 * Image frame that grows from slightly smaller to full size while the image
 * inside zooms out and settles, both driven by scroll position.
 */
export function ParallaxImage({
  src,
  alt,
  sizes,
  priority,
  className,
  imageClassName,
  from = 0.9,
  children,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });

  const frameScale = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "0%"]);

  return (
    <motion.div
      ref={ref}
      style={reduce ? undefined : { scale: frameScale }}
      className={cn("relative overflow-hidden bg-surface will-change-transform", className)}
    >
      <motion.div style={reduce ? undefined : { scale: imageScale, y }} className="absolute inset-0">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={cn("object-cover", imageClassName)} />
      </motion.div>
      {children}
    </motion.div>
  );
}

/** Scales any block (e.g. a gallery image with intrinsic size) into place on scroll. */
export function ScrollScale({
  children,
  className,
  from = 0.92,
}: {
  children: React.ReactNode;
  className?: string;
  from?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const scale = useTransform(scrollYProgress, [0, 1], [from, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1]);

  return (
    <motion.div ref={ref} style={reduce ? undefined : { scale, opacity }} className={cn("will-change-transform", className)}>
      {children}
    </motion.div>
  );
}
