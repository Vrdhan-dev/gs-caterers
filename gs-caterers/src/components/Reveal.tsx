"use client";

import { motion, useReducedMotion } from "motion/react";
import { createElement, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const tags = { div: motion.div, li: motion.li, figure: motion.figure } as const;
type Tag = keyof typeof tags;

type Props = { children: ReactNode; className?: string; delay?: number; y?: number; as?: Tag };

/**
 * Fades and lifts content in as it scrolls into view.
 * The content is in the server HTML, so search engines and visitors without JavaScript see it.
 * Content that is already on screen when the page opens is left alone, so nothing flashes.
 */
export default function Reveal({ children, className, delay = 0, y = 24, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [animate, setAnimate] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) setAnimate(true);
  }, [reduce]);

  if (!animate) return createElement(as, { ref, className }, children);

  const Tag = tags[as] as typeof motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Tag>
  );
}
