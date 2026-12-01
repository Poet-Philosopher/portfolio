"use client";

import { useEffect, useRef } from "react";

/*
  A drifting square grid in the spirit of React Bits "Squares": hairline cells that move slowly on the diagonal,
  and the cell under the pointer lights up. It reads colours from the theme tokens, stops when off screen,
  and sits still under reduced motion.
*/
export function SquaresField({ size = 44, speed = 0.18 }: { size?: number; speed?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, off = 0, visible = true;
    let hover: { x: number; y: number } | null = null;
    let line = "", glow = "";

    const colours = () => {
      const cs = getComputedStyle(document.documentElement);
      line = `rgb(${cs.getPropertyValue("--ink").trim()} / 0.07)`;
      glow = `rgb(${cs.getPropertyValue("--accent").trim()} / 0.16)`;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = line;
      const ox = off % size, oy = off % size;
      ctx.beginPath();
      for (let x = -size + ox; x < w + size; x += size) { ctx.moveTo(Math.round(x) + 0.5, 0); ctx.lineTo(Math.round(x) + 0.5, h); }
      for (let y = -size + oy; y < h + size; y += size) { ctx.moveTo(0, Math.round(y) + 0.5); ctx.lineTo(w, Math.round(y) + 0.5); }
      ctx.stroke();
      if (hover) {
        const cx = Math.floor((hover.x - ox) / size) * size + ox;
        const cy = Math.floor((hover.y - oy) / size) * size + oy;
        ctx.fillStyle = glow;
        ctx.fillRect(cx, cy, size, size);
      }
    };
    const loop = () => {
      off += speed;
      draw();
      raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    colours(); resize(); draw();
    if (!reduce) kick();

    const io = new IntersectionObserver((e) => { visible = e.some((x) => x.isIntersecting); if (visible) kick(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { resize(); draw(); });
    ro.observe(canvas);
    const mo = new MutationObserver(() => { colours(); draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      hover = e.clientY >= r.top && e.clientY <= r.bottom ? { x: e.clientX - r.left, y: e.clientY - r.top } : null;
      if (reduce) draw();
    };
    window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); mo.disconnect(); window.removeEventListener("pointermove", move); };
  }, [size, speed]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
