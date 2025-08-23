"use client";

type SilkBGProps = {
  className?: string;
};

// Neutral gray/white silk-like layered gradients
export function SilkBG({ className }: SilkBGProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 ${className ?? ""}`}
      style={{
        backgroundImage:
          // two large soft radial gradients + subtle vertical wash
          `radial-gradient(900px 600px at 20% 0%, rgba(250,250,250,0.85), rgba(229,231,235,0.35) 45%, rgba(243,244,246,0.1) 70%, transparent 80%),
           radial-gradient(800px 500px at 85% 15%, rgba(241,245,249,0.8), rgba(209,213,219,0.25) 50%, rgba(243,244,246,0.08) 70%, transparent 80%),
           linear-gradient(180deg, rgba(249,250,251,0.55), rgba(243,244,246,0.25) 55%, rgba(255,255,255,0.02))`,
        filter: "saturate(0.9)",
      }}
    />
  );
}


