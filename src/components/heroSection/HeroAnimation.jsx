

"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, input, textarea, select, label, [role='button']";
const FRAME_MS = 33; // about 30 frames per second
const WAVE_SPEED = 0.38; // pixels per millisecond
const WAVE_MS = 1300;
const CHAIN_MS = 2400;
const LINK_DELAY = 150; // time between one rope link and the next
const GLOW_MS = 1100;
const TRI_REFRESH_MS = 600;
const MAX_TRIANGLES = 12;

// Small seeded random generator, so the layout is the same on every visit
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function nodeCount(w, h) {
  const cap = w < 640 ? 40 : w < 1024 ? 56 : 80;
  return Math.max(30, Math.min(cap, Math.round((w * h) / 12000)));
}

function makeNodes(w, h) {
  const rand = mulberry32(11);
  const n = nodeCount(w, h);
  const nodes = [];
  for (let i = 0; i < n; i++) {
    const angle = rand() * Math.PI * 2;
    const speed = 0.004 + rand() * 0.006; // 4 to 10 pixels per second: slow and calm
    nodes.push({
      x: rand() * w,
      y: rand() * h,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 1.6 + rand() * 1.4, // 3 to 6px wide
      litAt: -1,
    });
  }
  return nodes;
}

// A soft glow made from a few stacked circles (no heavy blur or shadow)
function makeSprite(color) {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const g = c.getContext("2d");
  g.fillStyle = color;
  for (let i = 0; i < 12; i++) {
    g.globalAlpha = 0.07;
    g.beginPath();
    g.arc(s / 2, s / 2, (s / 2) * (1 - i / 12), 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 0.9;
  g.beginPath();
  g.arc(s / 2, s / 2, 3, 0, Math.PI * 2);
  g.fill();
  return c;
}

/**
 * Calm, living hero background for every screen size (replaces the 3D scene).
 * - A slow network of dots joined by thin lines and a few faint triangles.
 * - Tap or click an empty area: a wave spreads, nearby dots glow, and a hanging
 *   rope connects from the tap to one dot after another.
 * - Mouse: the dots near the cursor connect to it with soft lines.
 * It stops when the hero is off screen, and is a still picture when the visitor
 * prefers reduced motion or Data Saver. Render it inside a `relative` hero container.
 */
export default function HeroAnimation() {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const primaryRef = useRef(null);
  const secondaryRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const host = wrapper ? wrapper.parentElement : null;
    if (!wrapper || !canvas || !host) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const staticMode =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.connection?.saveData === true;

    let w = 0;
    let h = 0;
    let nodes = [];
    let tris = [];
    let waves = [];
    let chains = [];
    let colors = { primary: "#888", secondary: "#888" };
    let sprite = null;
    let raf = 0;
    let last = 0;
    let lastTri = 0;
    let triOffset = 0;
    let hintTimer = 0;
    const mouse = { x: 0, y: 0, on: false };

    const refreshColors = () => {
      colors = {
        primary: getComputedStyle(primaryRef.current).color,
        secondary: getComputedStyle(secondaryRef.current).color,
      };
      sprite = makeSprite(colors.secondary);
    };

    const linkDistance = () => Math.max(90, Math.min(140, Math.min(w, h) * 0.22));

    const glowOf = (n, now) => {
      if (n.litAt < 0) return 0;
      const age = now - n.litAt;
      if (age < 0 || age > GLOW_MS) return 0;
      return age < 160 ? age / 160 : 1 - (age - 160) / (GLOW_MS - 160);
    };

    const recomputeTriangles = () => {
      const ld = linkDistance();
      const ld2 = ld * ld;
      const adj = nodes.map(() => []);
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          if (dx * dx + dy * dy < ld2) {
            adj[i].push(j);
            adj[j].push(i);
          }
        }
      }
      const out = [];
      triOffset = (triOffset + 5) % Math.max(1, nodes.length);
      for (let s = 0; s < nodes.length && out.length < MAX_TRIANGLES; s++) {
        const i = (s * 7 + triOffset) % nodes.length;
        let found = false;
        for (const j of adj[i]) {
          if (found) break;
          for (const k of adj[j]) {
            if (k !== i && adj[i].includes(k)) {
              out.push([i, j, k]);
              found = true;
              break;
            }
          }
        }
      }
      tris = out;
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      const ld = linkDistance();
      const ld2 = ld * ld;

      // faint triangles
      ctx.fillStyle = colors.primary;
      ctx.globalAlpha = 0.045;
      for (const [a, b, c] of tris) {
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.lineTo(nodes[c].x, nodes[c].y);
        ctx.closePath();
        ctx.fill();
      }

      // thin links between close dots
      ctx.strokeStyle = colors.primary;
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < ld2) {
            ctx.globalAlpha = (1 - Math.sqrt(d2) / ld) * 0.28;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // dots and their glow
      ctx.fillStyle = colors.primary;
      for (const n of nodes) {
        const g = glowOf(n, now);
        ctx.globalAlpha = 0.32 + 0.6 * g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 2.2 * g, 0, Math.PI * 2);
        ctx.fill();
        if (g > 0.03 && sprite) {
          const size = 22 + 26 * g;
          ctx.globalAlpha = 0.85 * g;
          ctx.drawImage(sprite, n.x - size / 2, n.y - size / 2, size, size);
        }
      }

      // waves: a thin ring and a 10px dot at the tap point
      for (const wv of waves) {
        const age = now - wv.start;
        if (age < 0) continue;
        ctx.strokeStyle = colors.secondary;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.4 * (1 - age / WAVE_MS);
        ctx.beginPath();
        ctx.arc(wv.x, wv.y, age * WAVE_SPEED, 0, Math.PI * 2);
        ctx.stroke();

        const o = Math.max(0, 1 - age / 700);
        if (o > 0) {
          ctx.fillStyle = colors.secondary;
          ctx.globalAlpha = 0.9 * o;
          ctx.beginPath();
          ctx.arc(wv.x, wv.y, 5 * (0.6 + 0.4 * o), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // hanging ropes that follow the slowly moving dots
      ctx.lineCap = "round";
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = colors.secondary;
      for (const ch of chains) {
        const chainAge = now - ch.start;
        const fade =
          chainAge > 1500 ? Math.max(0, 1 - (chainAge - 1500) / 900) : 1;
        let prev = { x: ch.x, y: ch.y };
        for (let i = 0; i < ch.ids.length; i++) {
          const linkAge = chainAge - i * LINK_DELAY;
          const target = nodes[ch.ids[i]];
          if (linkAge <= 0 || !target) break;
          const grow = Math.min(1, linkAge / 180);
          const ex = prev.x + (target.x - prev.x) * grow;
          const ey = prev.y + (target.y - prev.y) * grow;
          const len = Math.hypot(target.x - prev.x, target.y - prev.y);
          const sag = (len * 0.22 + Math.sin(now / 280 + i) * 2.5) * grow;
          ctx.globalAlpha = 0.6 * fade;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.quadraticCurveTo((prev.x + ex) / 2, (prev.y + ey) / 2 + sag, ex, ey);
          ctx.stroke();
          prev = target;
        }
      }

      // mouse: close dots connect to the cursor
      if (mouse.on) {
        ctx.strokeStyle = colors.secondary;
        ctx.lineWidth = 1;
        for (const n of nodes) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < ld) {
            const k = 1 - d / ld;
            ctx.globalAlpha = k * 0.5;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
            if (sprite) {
              ctx.globalAlpha = k * 0.5;
              ctx.drawImage(sprite, n.x - 9, n.y - 9, 18, 18);
            }
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    const step = (dt) => {
      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) {
          n.vx = -n.vx;
          n.x = Math.max(0, Math.min(w, n.x));
        }
        if (n.y < 0 || n.y > h) {
          n.vy = -n.vy;
          n.y = Math.max(0, Math.min(h, n.y));
        }
      }
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      const dt = Math.min(now - last, 60);
      last = now;
      waves = waves.filter((wv) => now - wv.start < WAVE_MS);
      chains = chains.filter((ch) => now - ch.start < CHAIN_MS);
      step(dt);
      if (now - lastTri > TRI_REFRESH_MS) {
        recomputeTriangles();
        lastTri = now;
      }
      draw(now);
    };

    const start = () => {
      if (raf || staticMode) return;
      last = performance.now() - FRAME_MS;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const trigger = (x, y) => {
      if (!nodes.length) return;
      const now = performance.now();

      waves = [...waves.slice(-2), { x, y, start: now }];
      for (const n of nodes) {
        const delay = Math.hypot(n.x - x, n.y - y) / WAVE_SPEED;
        if (delay < WAVE_MS) n.litAt = now + delay;
      }

      // rope: from the tap to the nearest dot, then to the next nearest, and so on
      const used = new Set();
      let cur = { x, y };
      const ids = [];
      for (let i = 0; i < 9; i++) {
        let best = -1;
        let bestDist = Infinity;
        nodes.forEach((n, idx) => {
          if (used.has(idx)) return;
          const d = Math.hypot(n.x - cur.x, n.y - cur.y);
          if (d < bestDist) {
            bestDist = d;
            best = idx;
          }
        });
        if (best < 0 || (i > 0 && bestDist > 120)) break;
        used.add(best);
        ids.push(best);
        cur = nodes[best];
      }
      chains = [...chains.slice(-1), { x, y, start: now, ids }];
      ids.forEach((id, i) => {
        nodes[id].litAt = now + i * LINK_DELAY + 180;
      });
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const oldW = w;
      const oldH = h;
      // phone address bars change the height a little: keep the same dots
      if (
        nodes.length &&
        Math.abs(rect.width - oldW) < 1 &&
        Math.abs(rect.height - oldH) < 80
      ) {
        h = rect.height;
        for (const n of nodes) n.y *= h / oldH;
      } else {
        w = rect.width;
        h = rect.height;
        nodes = makeNodes(w, h);
        waves = [];
        chains = [];
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      recomputeTriangles();
      draw(performance.now());
    };

    // Only an empty area reacts; buttons and links keep working normally
    const onClick = (e) => {
      if (staticMode) return;
      if (e.target.closest(INTERACTIVE)) return;
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      trigger(x, y);
    };

    const onMove = (e) => {
      if (staticMode || e.pointerType !== "mouse") return;
      const rect = wrapper.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.on = true;
    };

    const onLeave = () => {
      mouse.on = false;
    };

    // tell the page-wide tap effect to stay quiet here (the hero has its own)
    host.dataset.tapIgnore = "true";

    refreshColors();
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);

    const themeObserver = new MutationObserver(() => {
      refreshColors();
      if (!raf) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    host.addEventListener("click", onClick);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    // run only while the hero is on screen
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });
    visibilityObserver.observe(host);

    // one hint wave the first time the hero is clearly visible
    const hintObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        hintObserver.disconnect();
        if (staticMode) return;
        hintTimer = window.setTimeout(() => trigger(w * 0.5, h * 0.3), 900);
      },
      { threshold: 0.4 }
    );
    hintObserver.observe(host);

    return () => {
      stop();
      delete host.dataset.tapIgnore;
      host.removeEventListener("click", onClick);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibilityObserver.disconnect();
      hintObserver.disconnect();
      window.clearTimeout(hintTimer);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden"
    >
      {/* soft light at the top (a gradient, not a blur) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--color-primary)_20%,transparent),transparent_65%)]" />

      {/* hidden helpers, used only to read the theme colors */}
      <span ref={primaryRef} className="hidden text-primary" />
      <span ref={secondaryRef} className="hidden text-secondary" />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

