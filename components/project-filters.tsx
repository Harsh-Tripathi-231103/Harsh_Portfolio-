"use client";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

type FiltersProps = {
  categories: string[];
  active: string;
  onChange: (value: string) => void;
};

export function ProjectFilters({ categories, active, onChange }: FiltersProps) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-2">
      {categories.map((category) => {
        const isActive = category === active;

        return (
          <Button
            key={category}
            variant="secondary"
            onClick={() => onChange(category)}
            className="relative overflow-hidden rounded-full px-4"
          >
            {isActive ? (
              <motion.span
                layoutId="active-pill"
                className="absolute inset-0 rounded-full bg-accent/15"
                transition={{ type: "spring", stiffness: 280, damping: 28 }}
              />
            ) : null}
            <span className="relative z-10 text-xs sm:text-sm">{category}</span>
          </Button>
        );
      })}
    </div>
  );
}
