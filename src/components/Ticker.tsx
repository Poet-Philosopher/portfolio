"use client";

import { useState } from "react";

const items = [
  "Comparable companies",
  "DCF",
  "LBO",
  "Options pricing",
  "Greeks",
  "Credit-risk scoring",
  "Repo-rate sensitivity",
  "Currency fair value",
  "Philosophy and political history",
];

export function Ticker() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="ticker relative border-y border-rule bg-surface/60" data-paused={paused} role="region" aria-label="Areas of work">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 md:px-10">
        <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
          <div className="ticker-track py-3.5">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {items.map((t) => (
                  <li key={t} className="flex items-center whitespace-nowrap font-mono text-sm text-muted">
                    <span className="px-6">{t}</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="btn-icon shrink-0"
          aria-label={paused ? "Play ticker" : "Pause ticker"}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
