"use client";

import { useEffect, useState } from "react";
import {
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiExpress,
  SiMongodb,
  SiJsonwebtokens,
} from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { MdSecurity } from "react-icons/md";

const techs = [
  { name: "React", icon: SiReact, color: "text-cyan-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
  { name: "Express", icon: SiExpress, color: "text-gray-300" },
  { name: "MongoDB", icon: SiMongodb, color: "text-emerald-500" },
  { name: "JWT", icon: SiJsonwebtokens, color: "text-purple-400" },
  { name: "Better Auth", icon: MdSecurity, color: "text-indigo-400" },
];

/**
 * Tech icons slowly circling around the photo, on every screen size.
 * No blur, so it stays light. Tap an icon to pause and see its name.
 * Place it inside a `relative` box that is a bit bigger than the photo.
 */
export default function TechOrbit({ className = "" }) {
  const [active, setActive] = useState(null);

  // resume turning after a short time
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => setActive(null), 2500);
    return () => clearTimeout(timer);
  }, [active]);

  const playState = { animationPlayState: active ? "paused" : "running" };

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      {/* faint orbit path */}
      <div
        aria-hidden="true"
        className="absolute inset-[5%] rounded-full border border-primary/20"
      />

      <div
        className="relative h-full w-full animate-[spin_40s_linear_infinite] motion-reduce:animate-none"
        style={playState}
      >
        {techs.map((tech, i) => {
          const angle = (i / techs.length) * Math.PI * 2 - Math.PI / 2;
          const left = 50 + 45 * Math.cos(angle);
          const top = 50 + 45 * Math.sin(angle);
          const Icon = tech.icon;
          const isActive = active === tech.name;

          return (
            <div
              key={tech.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left.toFixed(2)}%`, top: `${top.toFixed(2)}%` }}
            >
              {/* turns the opposite way, so the icon always stays upright */}
              <div
                className="animate-[spin_40s_linear_infinite_reverse] motion-reduce:animate-none"
                style={playState}
              >
                <button
                  type="button"
                  aria-label={tech.name}
                  aria-pressed={isActive}
                  onClick={() => setActive(isActive ? null : tech.name)}
                  className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-lg border bg-slate-900 shadow-md transition-colors md:h-10 md:w-10 lg:h-11 lg:w-11 ${
                    isActive ? "border-primary" : "border-white/15"
                  }`}
                >
                  <Icon
                    className={`text-lg md:text-xl ${tech.color}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* name of the tapped technology */}
      <div
        aria-live="polite"
        className="absolute -bottom-9 left-1/2 -translate-x-1/2"
      >
        {active && (
          <span className="rounded-full border border-primary/40 bg-base-200 px-3 py-1 text-xs font-medium text-base-content">
            {active}
          </span>
        )}
      </div>
    </div>
  );
}