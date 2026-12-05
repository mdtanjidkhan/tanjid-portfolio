"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const MAX_RIPPLES = 5;
const RIPPLE_LIFETIME = 1900; // ms before a finished ripple is removed
const RING_SIZE = 320;
const GLOW_SIZE = 420;
const INTERACTIVE = "a, button, input, textarea, select, label, [role='button']";

/**
 * Calm, decorative layer for a section.
 * - Click or tap on an empty area: a dot with three soft rings spreads out.
 * - Mouse devices: a very soft glow slowly follows the cursor.
 * Put it as the first child of a `relative overflow-hidden` section and pass
 * the section's ref as `targetRef`. Keep the real content in a `relative z-10` wrapper.
 */
export default function TouchRipple({ targetRef }) {
  const reduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState([]);
  const idRef = useRef(0);
  const timers = useRef([]);

  // Mouse position lives in motion values, so moving the mouse never re-renders React
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowOpacity = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20, mass: 0.8 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20, mass: 0.8 });
  const glowOpacitySpring = useSpring(glowOpacity, { stiffness: 80, damping: 25 });
  const glowX = useTransform(springX, (v) => v - GLOW_SIZE / 2);
  const glowY = useTransform(springY, (v) => v - GLOW_SIZE / 2);

  useEffect(() => {
    const el = targetRef.current;
    if (!el || reduceMotion) return;

    const addRipple = (x, y) => {
      const id = ++idRef.current;
      setRipples((prev) => [...prev.slice(-(MAX_RIPPLES - 1)), { id, x, y }]);
      const timer = setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, RIPPLE_LIFETIME);
      timers.current.push(timer);
    };

    // "click" is not fired when the finger scrolls, so scrolling never makes ripples
    const onClick = (e) => {
      if (e.target.closest(INTERACTIVE)) return;
      const rect = el.getBoundingClientRect();
      addRipple(e.clientX - rect.left, e.clientY - rect.top);
    };

    const onEnter = (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mouseX.set(x);
      mouseY.set(y);
      // start the glow at the cursor instead of sliding in from the corner
      springX.jump?.(x);
      springY.jump?.(y);
      glowOpacity.set(1);
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };

    const onLeave = () => glowOpacity.set(0);

    el.addEventListener("click", onClick);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    // One hint ripple the first time the section comes into view,
    // so visitors can see that it reacts to a tap or click.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const hintTimer = setTimeout(() => {
          const rect = el.getBoundingClientRect();
          addRipple(rect.width / 2, Math.min(rect.height * 0.3, 360));
        }, 800);
        timers.current.push(hintTimer);
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      el.removeEventListener("click", onClick);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      observer.disconnect();
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [targetRef, reduceMotion, mouseX, mouseY, springX, springY, glowOpacity]);

  if (reduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Soft glow that follows the mouse (mouse devices only, very light) */}
      <motion.div
        className="absolute left-0 top-0 rounded-full bg-primary/20 blur-3xl"
        style={{
          width: GLOW_SIZE,
          height: GLOW_SIZE,
          x: glowX,
          y: glowY,
          opacity: glowOpacitySpring,
        }}
      />

      {/* Click / tap ripples */}
      {ripples.map(({ id, x, y }) => (
        <span key={id} className="absolute h-0 w-0" style={{ left: x, top: y }}>
          {/* center dot */}
          <motion.span
            className="absolute rounded-full bg-primary"
            style={{ width: 10, height: 10, left: -5, top: -5 }}
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: [0.4, 1.4, 0], opacity: [0.9, 0.55, 0] }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />

          {/* three thin rings, one after another */}
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute rounded-full border border-primary"
              style={{
                width: RING_SIZE,
                height: RING_SIZE,
                left: -RING_SIZE / 2,
                top: -RING_SIZE / 2,
              }}
              initial={{ scale: 0, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 0 }}
              transition={{ duration: 1.3, delay: i * 0.18, ease: "easeOut" }}
            />
          ))}
        </span>
      ))}
    </div>
  );
}