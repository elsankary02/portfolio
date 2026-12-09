"use client";

import { skillCategories } from "@/data/skills";
import { motion, useReducedMotion } from "framer-motion";

const SHOWN = [
  "Mobile Development",
  "State Management & Architecture",
  "API & Backend Integration",
  "Tools & Platforms",
  "Local Storage",
];

const items = Array.from(
  new Set(
    skillCategories
      .filter((c) => SHOWN.includes(c.title))
      .flatMap((c) => c.skills)
      .filter((s) => (s.level ?? 0) >= 3)
      .map((s) => s.name),
  ),
);

const rowA = items.filter((_, i) => i % 2 === 0);
const rowB = items.filter((_, i) => i % 2 === 1);

function Row({
  list,
  reverse,
  duration,
}: {
  list: string[];
  reverse?: boolean;
  duration: number;
}) {
  const reduce = useReducedMotion();
  const loop = [...list, ...list];

  return (
    <motion.div
      className="flex w-max gap-3"
      animate={reduce ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      {loop.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="whitespace-nowrap rounded-full border border-overlay/10 bg-overlay/[0.05] px-4 py-2 text-sm font-medium text-foreground/70"
        >
          {item}
        </span>
      ))}
    </motion.div>
  );
}

export default function SkillsMarquee() {
  const mask =
    "linear-gradient(to right, transparent, black 10%, black 90%, transparent)";

  return (
    <div
      className="relative space-y-3 overflow-hidden border-y border-overlay/[0.06] py-6"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
      aria-label="Skills and technologies"
    >
      <Row list={rowA} duration={40} />
      <Row list={rowB} duration={46} reverse />
    </div>
  );
}
