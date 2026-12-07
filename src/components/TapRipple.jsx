"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE =
  "a, button, input, textarea, select, label, summary, [role='button']";
const LIFE_MS = 1100;

/**
 * Page-wide, very light tap effect: a soft ring and a few small sparks for about
 * one second. There are no resting dots, and nothing runs between taps.
 * Buttons, links and form fields do not react. Any area marked with
 * `data-tap-ignore` (the hero, which has its own effect) is skipped too.
 * Put it once in the root layout.
 */
export default function TapRipple() {
  const canvasRef = useRef(null);
  const primaryRef = useRef(null);
  const secondaryRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let taps = [];
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      const primary = getComputedStyle(primaryRef.current).color;
      const secondary = getComputedStyle(secondaryRef.current).color;

      for (const t of taps) {
        const age = now - t.start;
        if (age < 0) continue;
        const p = Math.min(1, age / LIFE_MS);
        const ease = 1 - Math.pow(1 - p, 3);

        // two thin rings, the second one a little later
        ctx.strokeStyle = primary;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.38 * (1 - p);
        ctx.beginPath();
        ctx.arc(t.x, t.y, 8 + ease * 110, 0, Math.PI * 2);
        ctx.stroke();

        const p2 = Math.max(0, (age - 150) / LIFE_MS);
        if (p2 > 0 && p2 < 1) {
          ctx.globalAlpha = 0.25 * (1 - p2);
          ctx.beginPath();
          ctx.arc(t.x, t.y, 8 + (1 - Math.pow(1 - p2, 3)) * 80, 0, Math.PI * 2);
          ctx.stroke();
        }

        // small dot at the touch point
        ctx.fillStyle = secondary;
        ctx.globalAlpha = Math.max(0, 0.85 * (1 - p * 1.5));
        ctx.beginPath();
        ctx.arc(t.x, t.y, 4 * (1 - p * 0.5), 0, Math.PI * 2);
        ctx.fill();

        // a few sparks drifting outwards
        ctx.globalAlpha = 0.7 * (1 - p);
        for (const s of t.sparks) {
          ctx.beginPath();
          ctx.arc(
            t.x + Math.cos(s.angle) * s.dist * ease,
            t.y + Math.sin(s.angle) * s.dist * ease,
            1.8,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      taps = taps.filter((t) => now - t.start < LIFE_MS);
      draw(now);
      if (taps.length) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const onClick = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest(INTERACTIVE) || target.closest("[data-tap-ignore]")) {
        return;
      }
      const sparks = Array.from({ length: 6 }, (_, i) => ({
        angle: (i / 6) * Math.PI * 2 + Math.random() * 0.8,
        dist: 40 + Math.random() * 50,
      }));
      taps = [
        ...taps.slice(-3),
        { x: e.clientX, y: e.clientY, start: performance.now(), sparks },
      ];
      if (!raf) raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("resize", resize);
      document.removeEventListener("click", onClick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />
      {/* hidden helpers, used only to read the theme colors */}
      <span ref={primaryRef} className="hidden text-primary" />
      <span ref={secondaryRef} className="hidden text-secondary" />
    </>
  );
}