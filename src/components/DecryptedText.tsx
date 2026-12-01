"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/*
  Adapted from the React Bits "Decrypted Text" idea: characters resolve left to right out of noise.
  The real text is always in the DOM for screen readers and for first paint (no layout jump, no flash of noise).
  Each glyph sits in a fixed cell, so the line never changes width while it scrambles.
*/
const POOL = "0123456789ABCDEF$%#+=<>/";

export function DecryptedText({
  text,
  className = "",
  speed = 38,
  replayOnHover = true,
}: {
  text: string;
  className?: string;
  speed?: number;
  replayOnHover?: boolean;
}) {
  const chars = useMemo(() => Array.from(text), [text]);
  const [revealed, setRevealed] = useState(chars.length); // fully revealed until the effect starts
  const [noise, setNoise] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setInterval>>();
  const ref = useRef<HTMLSpanElement>(null);
  const played = useRef(false);

  const run = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(timer.current);
    let n = 0;
    setRevealed(0);
    timer.current = setInterval(() => {
      n += 1;
      setRevealed(n);
      setNoise(chars.map(() => POOL[Math.floor(Math.random() * POOL.length)]));
      if (n >= chars.length) clearInterval(timer.current);
    }, speed);
  }, [chars, speed]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !played.current) {
          played.current = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer.current);
    };
  }, [run]);

  return (
    <span ref={ref} className={`inline-block ${className}`} onMouseEnter={replayOnHover ? run : undefined}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {chars.map((c, i) =>
          i < revealed || c === " " ? (
            <span key={i}>{c}</span>
          ) : (
            <span key={i} className="relative inline-block text-accent/80">
              <span className="invisible">{c}</span>
              <span className="absolute left-1/2 top-0 -translate-x-1/2">{noise[i] ?? c}</span>
            </span>
          ),
        )}
      </span>
    </span>
  );
}
