"use client";
import { useRef, ReactNode } from "react";

interface Props {
  children: ReactNode;
  style?: React.CSSProperties;
  className?: string;
  maxTilt?: number;
  scale?: number;
}

export default function TiltCard({ children, style, className, maxTilt = 8, scale = 1.02 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -maxTilt;
    const rotateY = ((x - cx) / cx) * maxTilt;
    el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    el.style.transition = "transform 0.08s ease";

    // Shine effect
    const shine = el.querySelector(".tilt-shine") as HTMLElement | null;
    if (shine) {
      const pctX = (x / rect.width) * 100;
      const pctY = (y / rect.height) * 100;
      shine.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, rgba(255,255,255,0.08) 0%, transparent 60%)`;
      shine.style.opacity = "1";
    }
  }

  function onMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
    el.style.transition = "transform 0.4s cubic-bezier(0.4,0,0.2,1)";
    const shine = el.querySelector(".tilt-shine") as HTMLElement | null;
    if (shine) shine.style.opacity = "0";
  }

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ ...style, transformStyle: "preserve-3d", position: "relative" }}
    >
      <div
        className="tilt-shine"
        style={{
          position: "absolute", inset: 0, borderRadius: "inherit",
          opacity: 0, transition: "opacity 0.2s", pointerEvents: "none", zIndex: 10,
        }}
      />
      {children}
    </div>
  );
}
