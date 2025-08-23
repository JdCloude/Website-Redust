"use client";

import { useEffect, useState } from "react";

type RotatingTextProps = {
  prefix?: string;
  words: string[];
  intervalMs?: number;
  className?: string;
  colorHex?: string;
};

export function RotatingText({
  prefix = "Let's:",
  words,
  intervalMs = 1600,
  className,
  colorHex = "#D946EF",
}: RotatingTextProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length === 0) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [words, intervalMs]);

  const current = words[index] ?? "";

  return (
    <div className={`flex items-baseline justify-center gap-2 ${className ?? ""}`}>
      <span className="text-base font-medium text-[--text-secondary] dark:text-[--dark-text-secondary]">{prefix}</span>
      <span
        className="text-2xl md:text-3xl font-semibold transition-all duration-500 will-change-transform"
        style={{ color: colorHex }}
      >
        {current}
      </span>
    </div>
  );
}


