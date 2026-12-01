"use client";

import type { ReactNode } from "react";

/* Adapted from React Bits "Spotlight Card": a surface lit by the pointer. The light itself is CSS (.spot in globals.css). */
export function SpotlightPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`spot ${className}`}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
