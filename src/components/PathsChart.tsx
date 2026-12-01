"use client";

import { useEffect, useRef, useState } from "react";

/*
  Monte Carlo fan: 48 simulated one-year price paths under geometric Brownian motion, one highlighted.
  This is the same model family behind an options pricer, drawn live. It is a simulation with fixed
  parameters and a fixed seed, not market data, and the card says so.
*/
const S0 = 100, MU = 0.12, SIGMA = 0.22, STEPS = 126, N = 48, HI = 7;

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function normal(r: () => number) {
  return Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
}
function makePaths() {
  const r = rng(20261201);
  const dt = 1 / STEPS;
  return Array.from({ length: N }, () => {
    const p = [S0];
    for (let i = 1; i <= STEPS; i++) p.push(p[i - 1] * Math.exp((MU - 0.5 * SIGMA ** 2) * dt + SIGMA * Math.sqrt(dt) * normal(r)));
    return p;
  });
}
const paths = makePaths();
const median = Array.from({ length: STEPS + 1 }, (_, i) => {
  const v = paths.map((p) => p[i]).sort((a, b) => a - b);
  return (v[N / 2 - 1] + v[N / 2]) / 2;
});
const lo = Math.min(...paths.flat()), hi = Math.max(...paths.flat());

export function PathsChart() {
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [readout, setReadout] = useState<number | null>(null);
  const cursor = useRef<number | null>(null);
  const draw = useRef<(p: number) => void>(() => {});
  const prog = useRef(0);

  useEffect(() => {
    const canvas = cv.current, box = wrap.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, started = false;
    const pad = { t: 10, b: 10, l: 0, r: 0 };
    const cs = () => getComputedStyle(document.documentElement);
    const col = (n: string, a: number) => `rgb(${cs().getPropertyValue(n).trim()} / ${a})`;
    const X = (i: number) => pad.l + (i / STEPS) * (w - pad.l - pad.r);
    const Y = (v: number) => pad.t + (1 - (v - lo) / (hi - lo)) * (h - pad.t - pad.b);

    const render = (p: number) => {
      prog.current = p;
      ctx.clearRect(0, 0, w, h);
      const upto = Math.max(1, Math.floor(p * STEPS));
      ctx.lineWidth = 1;
      ctx.strokeStyle = col("--rule", 0.9);
      ctx.setLineDash([3, 4]);
      ctx.beginPath(); ctx.moveTo(0, Y(S0)); ctx.lineTo(w, Y(S0)); ctx.stroke();
      ctx.setLineDash([]);
      paths.forEach((path, k) => {
        if (k === HI) return;
        ctx.strokeStyle = col("--ink", 0.13);
        ctx.beginPath();
        for (let i = 0; i <= upto; i++) i ? ctx.lineTo(X(i), Y(path[i])) : ctx.moveTo(X(i), Y(path[i]));
        ctx.stroke();
      });
      ctx.strokeStyle = col("--ink", 0.6); ctx.lineWidth = 1.25;
      ctx.beginPath();
      for (let i = 0; i <= upto; i++) i ? ctx.lineTo(X(i), Y(median[i])) : ctx.moveTo(X(i), Y(median[i]));
      ctx.stroke();
      ctx.strokeStyle = col("--accent", 1); ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i <= upto; i++) i ? ctx.lineTo(X(i), Y(paths[HI][i])) : ctx.moveTo(X(i), Y(paths[HI][i]));
      ctx.stroke();
      ctx.fillStyle = col("--accent", 1);
      ctx.beginPath(); ctx.arc(X(upto), Y(paths[HI][upto]), 3.5, 0, 7); ctx.fill();
      const c = cursor.current;
      if (c !== null && p >= 1) {
        const i = Math.round(c * STEPS);
        ctx.strokeStyle = col("--ink", 0.35); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(X(i), 0); ctx.lineTo(X(i), h); ctx.stroke();
        ctx.fillStyle = col("--accent", 1);
        ctx.beginPath(); ctx.arc(X(i), Y(paths[HI][i]), 4, 0, 7); ctx.fill();
      }
    };
    draw.current = render;

    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = box.clientWidth; h = box.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(prog.current || (reduce ? 1 : 0.001));
    };
    const play = () => {
      if (started) return; started = true;
      if (reduce) return render(1);
      const t0 = performance.now(), dur = 2400;
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / dur);
        render(1 - Math.pow(1 - t, 3));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(box);
    const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && play(), { threshold: 0.3 });
    io.observe(box);
    const mo = new MutationObserver(() => render(prog.current)); mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); mo.disconnect(); };
  }, []);

  const move = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    const c = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    cursor.current = c; draw.current(prog.current);
    setReadout(paths[HI][Math.round(c * STEPS)]);
  };
  const leave = () => { cursor.current = null; draw.current(prog.current); setReadout(null); };

  const end = paths[HI][STEPS];
  const shown = readout ?? end;
  const pct = ((shown / S0 - 1) * 100).toFixed(1);

  return (
    <div className="mt-4 rounded-md border border-rule bg-surface/85 backdrop-blur">
      <div className="flex items-center justify-between gap-4 border-b border-rule px-4 py-2.5 hud">
        <span className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />Simulated price paths</span>
        <span className={`tabular-nums ${shown >= S0 ? "text-ok" : "text-ink"}`}>{shown >= S0 ? "+" : ""}{pct}%</span>
      </div>
      <div
        ref={wrap}
        className="relative h-36 touch-pan-y"
        role="img"
        aria-label={`Monte Carlo chart of ${N} simulated one-year price paths, with one path highlighted. The highlighted path ends ${pct} percent from its start. This is a simulation, not market data.`}
        onPointerMove={move}
        onPointerLeave={leave}
      >
        <canvas ref={cv} className="absolute inset-0 h-full w-full" />
      </div>
      <p className="hud border-t border-rule px-4 py-2.5">
        {N} paths, geometric Brownian motion, drift {Math.round(MU * 100)}%, volatility {Math.round(SIGMA * 100)}%. A simulation, not market data.
      </p>
    </div>
  );
}
