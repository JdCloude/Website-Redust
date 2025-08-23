"use client";

type NoiseOverlayProps = {
  className?: string;
  opacity?: number; // 0..1
};

export function NoiseOverlay({ className, opacity = 0.08 }: NoiseOverlayProps) {
  return (
    <svg
      className={className}
      aria-hidden
      focusable="false"
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ mixBlendMode: "soft-light", opacity }}
    >
      <filter id="noiseFilter">
        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch">
          <animate attributeName="seed" from="0" to="100" dur="8s" repeatCount="indefinite" />
        </feTurbulence>
      </filter>
      <rect width="100%" height="100%" filter="url(#noiseFilter)" />
    </svg>
  );
}


