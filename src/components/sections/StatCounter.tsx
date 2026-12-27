"use client";

import { useEffect, useRef, useState } from "react";

interface StatCounterProps {
  value: number;
  suffix?: string;
}

export function StatCounter({ value, suffix = "" }: StatCounterProps) {
  const elementRef = useRef<HTMLSpanElement>(null);
  const startedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const element = elementRef.current;
    if (!element || startedRef.current || !("IntersectionObserver" in window)) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || startedRef.current) return;

        startedRef.current = true;
        const startTime = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / 1200, 1);
          const easedProgress = 1 - (1 - progress) ** 3;
          setDisplayValue(Math.round(value * easedProgress));
          if (progress < 1) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={elementRef} className="tabular-nums">
      <span aria-hidden="true">
        {displayValue}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}
