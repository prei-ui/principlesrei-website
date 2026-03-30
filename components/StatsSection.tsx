"use client";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { end: 47, suffix: "+", label: "Deals Closed", sub: "and counting" },
  { end: 3.2, suffix: "M+", label: "Total Deal Volume", sub: "across Atlanta metro", prefix: "$" },
  { end: 5, suffix: "+", label: "Years Operating", sub: "in Atlanta" },
  { end: 6, suffix: "", label: "Exit Strategies", sub: "executed successfully" },
  { end: 100, suffix: "%", label: "Off-Market Sourcing", sub: "no MLS dependency" },
  { end: 24, suffix: "hrs", label: "Response Time", sub: "guaranteed" },
];

function useCountUp(end: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, active]);
  return count;
}

function StatCard({ stat }: { stat: typeof STATS[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const count = useCountUp(stat.end, 1200, visible);
  const displayVal = stat.end % 1 !== 0 ? count.toFixed(1) : Math.round(count).toString();

  return (
    <div ref={ref} className="stat-card" style={{
      textAlign: "center",
      padding: "2.5rem 1.5rem",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: "10px",
      transition: "border-color 0.25s",
    }}>
      <div style={{
        fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
        fontWeight: 900,
        color: "#5B99B4",
        letterSpacing: "-0.03em",
        lineHeight: 1,
        marginBottom: "0.5rem",
      }}>
        {stat.prefix || ""}{displayVal}{stat.suffix}
      </div>
      <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.25rem" }}>{stat.label}</div>
      <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.3)" }}>{stat.sub}</div>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section style={{ padding: "5rem 2rem", background: "#0A0F1A", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
            By the numbers
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "1rem" }}>
          {STATS.map(s => <StatCard key={s.label} stat={s} />)}
        </div>
      </div>

      <style>{`
        .stat-card:hover { border-color: rgba(91,153,180,0.25) !important; }
      `}</style>
    </section>
  );
}
