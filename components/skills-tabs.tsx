"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

type SkillGroup = { group: string; items: string[] };

export function SkillsTabs({ groups }: { groups: SkillGroup[] }) {
  const [active, setActive] = useState(groups[0]?.group ?? "");

  const items = useMemo(() => groups.find((group) => group.group === active)?.items ?? [], [active, groups]);

  if (!groups.length) {
    return null;
  }

  return (
    <div className="rounded-card border bg-card p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {groups.map((group) => (
          <Button
            key={group.group}
            variant={group.group === active ? "primary" : "secondary"}
            onClick={() => setActive(group.group)}
            className="rounded-full px-3 py-1.5 text-xs"
          >
            {group.group}
          </Button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="grid gap-2 sm:grid-cols-2"
        >
          {items.map((item) => (
            <li key={item} className="rounded-lg border bg-background px-3 py-2 text-sm text-foreground/85">
              {item}
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </div>
  );
}
