'use client';

import { useEffect } from "react";

export function GithubHeatmap() {
  useEffect(() => {
    const heatmap = document.getElementById("github-heatmap");
    if (!heatmap) return;
    const levels = [
      "bg-light-surface-subtle dark:bg-dark-surface-subtle border border-light-outline dark:border-dark-outline",
      "bg-light-primary-container dark:bg-dark-primary-container",
      "bg-electric-blue/60",
      "bg-electric-blue",
    ];
    heatmap.innerHTML = "";
    for (let i = 0; i < 364; i++) {
      const cell = document.createElement("span");
      const level =
        (i * 7 + (i % 5) * 3) % 11 === 0
          ? 3
          : (i * 3 + (i % 7)) % 5 === 0
            ? 2
            : (i + (i % 3)) % 3 === 0
              ? 1
              : 0;
      cell.className = `w-2.5 h-2.5 rounded-[2px] ${levels[level]}`;
      heatmap.appendChild(cell);
    }
  }, []);

  return (
    <div
      id="github-heatmap"
      className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto py-gutter-xs"
      aria-label="GitHub contribution heatmap placeholder"
    ></div>
  );
}
