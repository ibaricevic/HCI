"use client";

import { useEffect, useRef } from "react";

/**
 * A small bee that drifts after the cursor — a purely decorative delight
 * touch, not an interactive control. Position is driven entirely by a
 * requestAnimationFrame loop mutating a ref'd element's transform directly
 * (no React state), so mouse movement never triggers a re-render.
 *
 * Skips itself on touch/coarse-pointer devices (no cursor to follow) and
 * when the OS-level reduced-motion preference is set, matching every other
 * motion treatment on the site.
 */
export default function CursorBee() {
  const beeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarsePointer || reducedMotion) return;

    const bee = beeRef.current;
    if (!bee) return;

    // Target = cursor position, offset up-and-left so the bee trails
    // beside the pointer rather than sitting directly under it.
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let x = targetX;
    let y = targetY;
    let angle = 0;
    let visible = false;
    let frame = 0;
    let rafId = 0;

    function handleMouseMove(e: MouseEvent) {
      targetX = e.clientX - 22;
      targetY = e.clientY - 22;
      if (!visible) {
        visible = true;
        x = targetX;
        y = targetY;
        if (bee) bee.style.opacity = "1";
      }
    }

    function handleLeave() {
      visible = false;
      if (bee) bee.style.opacity = "0";
    }

    function tick() {
      frame += 1;

      const dx = targetX - x;
      const dy = targetY - y;
      x += dx * 0.14;
      y += dy * 0.14;

      // Only re-aim heading when actually moving — atan2 of a near-zero
      // vector is unstable and would make the bee jitter in place.
      const speed = Math.hypot(dx, dy);
      if (speed > 1.5) {
        const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI);
        let delta = targetAngle - angle;
        // shortest-path angle interpolation, avoids a 350deg spin
        delta = ((delta + 180) % 360 + 360) % 360 - 180;
        angle += delta * 0.18;
      }

      const bob = Math.sin(frame * 0.09) * 3;
      const wobble = Math.sin(frame * 0.05) * 4;

      if (bee) {
        bee.style.transform = `translate3d(${x + wobble}px, ${y + bob}px, 0) rotate(${angle}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={beeRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] opacity-0 transition-opacity duration-300 will-change-transform"
    >
      <BeeIcon />
    </div>
  );
}

function BeeIcon() {
  return (
    <svg width="38" height="34" viewBox="0 0 40 34" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="bee-body-clip">
          <ellipse cx="19" cy="19" rx="11.5" ry="8.5" />
        </clipPath>
      </defs>

      {/* Wings, hinged near the body so the flutter keyframes read as a flap */}
      <g className="bee-wing bee-wing-left">
        <ellipse cx="13.5" cy="10.5" rx="6" ry="8.5" fill="#EAF6F4" fillOpacity="0.75" />
      </g>
      <g className="bee-wing">
        <ellipse cx="24.5" cy="10.5" rx="6" ry="8.5" fill="#EAF6F4" fillOpacity="0.75" />
      </g>

      {/* Body */}
      <ellipse cx="19" cy="19" rx="11.5" ry="8.5" fill="#F2B705" />
      <g clipPath="url(#bee-body-clip)">
        <rect x="9.5" y="10" width="3.6" height="18" fill="#241708" />
        <rect x="17.5" y="10" width="3.6" height="18" fill="#241708" />
        <rect x="25.5" y="10" width="3.6" height="18" fill="#241708" />
      </g>
      <ellipse cx="19" cy="19" rx="11.5" ry="8.5" fill="none" stroke="#241708" strokeWidth="1.2" />

      {/* Stinger */}
      <path d="M7.5 19 L2 17.4 L2 20.6 Z" fill="#241708" />

      {/* Head */}
      <circle cx="31" cy="17" r="4.6" fill="#241708" />
      <circle cx="32.3" cy="16" r="1" fill="#ffffff" />
      <path d="M29.5 13.2 q-1.5 -3.4 -3.6 -4.4" stroke="#241708" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      <path d="M33 13 q0.4 -3.6 -0.6 -5.4" stroke="#241708" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </svg>
  );
}
