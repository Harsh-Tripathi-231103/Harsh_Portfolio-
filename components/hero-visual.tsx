"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-hero">
      <div className="hero-grid absolute inset-0" />
      <motion.div
        className="absolute -left-24 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
        animate={reduce ? {} : { x: [0, 20, -10, 0], y: [0, 15, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-24 right-4 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        animate={reduce ? {} : { x: [0, -18, 0], y: [0, -16, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="noise absolute inset-0" />
    </div>
  );
}
