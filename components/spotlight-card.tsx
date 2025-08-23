"use client";

import { useRef } from "react";

type SpotlightCardProps = {
  className?: string;
  children?: React.ReactNode;
  radiusPx?: number;
  tint?: "gray" | "white";
};

export function SpotlightCard({ className, children, radiusPx = 260, tint = "gray" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
  };

  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spot-x", `-500px`);
    el.style.setProperty("--spot-y", `-500px`);
  };

  const spotColor = tint === "gray" ? "rgba(156,163,175,0.25)" : "rgba(255,255,255,0.35)"; // gray-400 / white

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={`relative overflow-hidden rounded-2xl border border-[--border] bg-[--surface-secondary] p-6 shadow-sm backdrop-blur-sm dark:border-[--dark-border] dark:bg-[--dark-surface-secondary] ${className ?? ""}`}
      style={{
        // spotlight gradient
        backgroundImage: `radial-gradient(${radiusPx}px ${radiusPx}px at var(--spot-x, -500px) var(--spot-y, -500px), ${spotColor}, transparent 60%)`,
        backgroundBlendMode: "soft-light",
      }}
    >
      {/* subtle inner border for clarity */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl [box-shadow:inset_0_0_0_1px_rgba(255,255,255,0.04)]" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}


