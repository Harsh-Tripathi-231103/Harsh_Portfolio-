"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  magnetic?: boolean;
};

const baseStyles =
  "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-accent text-white shadow-soft hover:bg-accent-soft",
  secondary: "bg-card border border-border hover:border-accent/50",
  ghost: "hover:bg-muted"
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", asChild = false, magnetic = false, onMouseMove, onMouseLeave, ...props },
  ref
) {
  const reduce = useReducedMotion();
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  function handleMove(event: React.MouseEvent<HTMLButtonElement>) {
    onMouseMove?.(event);

    if (!magnetic || reduce) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.18;

    setOffset({ x, y });
  }

  function handleLeave(event: React.MouseEvent<HTMLButtonElement>) {
    onMouseLeave?.(event);
    setOffset({ x: 0, y: 0 });
  }

  if (asChild) {
    return <Slot className={cn(baseStyles, variants[variant], className)} {...props} />;
  }

  return (
    <motion.button
      ref={ref}
      className={cn(baseStyles, variants[variant], className)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={magnetic && !reduce ? { x: offset.x, y: offset.y } : undefined}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      {...props}
    />
  );
});

