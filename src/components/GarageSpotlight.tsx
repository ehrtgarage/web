"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle warm halogen garage spotlight tracking desktop mouse movement
 * without triggering React state updates on pointermove.
 */
export default function GarageSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let targetX = -999;
    let targetY = -999;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          el.style.setProperty("--spot-x", `${targetX}px`);
          el.style.setProperty("--spot-y", `${targetY}px`);
          el.style.opacity = "1";
          rafId = 0;
        });
      }
    };

    const onMouseLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] hidden lg:block opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(540px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 138, 43, 0.075), rgba(200, 30, 30, 0.025) 42%, transparent 72%)",
      }}
    />
  );
}
