'use client';

import { useMemo } from "react";

type Contributions = Record<string, number>;

const LEVELS = [
  "bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline",
  "bg-light-primary-container dark:bg-dark-primary-container",
  "bg-electric-blue/60",
  "bg-electric-blue",
];

function levelForCount(count: number) {
  if (count <= 0) return 0;
  if (count === 1) return 1;
  if (count === 2) return 2;
  return 3;
}

export function GithubHeatmap({ contributions }: { contributions?: Contributions }) {
  const cells = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const list: { date: string; count: number; level: number }[] = [];
    for (let i = 364; i >= 0; i -= 1) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const date = d.toISOString().slice(0, 10);
      const count = contributions?.[date] ?? 0;
      list.push({ date, count, level: levelForCount(count) });
    }
    return list;
  }, [contributions]);

  return (
    <div
      className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto py-gutter-xs"
      aria-label="GitHub contribution heatmap"
    >
      {cells.map((cell) => (
        <span
          key={cell.date}
          title={`${cell.date}: ${cell.count} contribution${cell.count !== 1 ? "s" : ""}`}
          className={`w-2.5 h-2.5 rounded-[2px] ${LEVELS[cell.level]}`}
        />
      ))}
    </div>
  );
}
