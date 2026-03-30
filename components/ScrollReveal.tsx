"use client";
import { useEffect, useRef, ReactNode, CSSProperties } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

interface Props {
  children: ReactNode;
  direction?: Direction;
  delay?: number;       // ms
  duration?: number;    // ms
  distance?: number;    // px
  threshold?: number;   // 0-1
  style?: CSSProperties;
  className?: string;
}

const TRANSLATE: Record<Direction, string> = {
  up:    "translateY(VALpx)",
  down:  "translateY(-VALpx)",
  left:  "translateX(VALpx)",
  right: "translateX(-VALpx)",
  none:  "none",
};

export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 600,
  distance = 32,
  threshold = 0.15,
  style,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const transform = TRANSLATE[direction].replace("VAL", String(distance));
    el.style.opacity = "0";
    el.style.transform = direction === "none" ? "none" : transform;
    el.style.transition = `opacity ${duration}ms cubic-bezier(0.4,0,0.2,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.4,0,0.2,1) ${delay}ms`;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "none";
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [direction, delay, duration, distance, threshold]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
