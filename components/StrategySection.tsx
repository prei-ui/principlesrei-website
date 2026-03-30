"use client";
import { useState } from "react";

const STRATEGIES = [
  {
    title: "Wholesale",
    desc: "We contract properties below market value and assign those contracts to end buyers — creating fast liquidity for sellers and instant equity for investors.",
  },
  {
    title: "Fix & Flip",
    desc: "Strategic acquisition and full renovation management. We handle every aspect from purchase through final sale, targeting maximum ARV and profitability.",
  },
  {
    title: "Novation",
    desc: "We step into the seller's shoes and list the property on the open market — often achieving higher net proceeds while eliminating the hassle for the seller.",
  },
  {
    title: "Wholetail",
    desc: "Light cosmetic improvements before an MLS listing — capturing the sweet spot between wholesale speed and retail pricing.",
  },
  {
    title: "BRRRR",
    desc: "Buy, Rehab, Rent, Refinance, Repeat. A proven wealth-building strategy for long-term portfolio growth with minimal out-of-pocket capital.",
  },
  {
    title: "Subject To",
    desc: "We take over existing mortgages subject to the current financing — providing sellers with fast relief while preserving favorable loan terms.",
  },
];

export default function StrategySection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="strategies" style={{
      padding: "7rem 2rem",
      background: "#0A0F1A",
      position: "relative", overflow: "hidden",
    }}>
      {/* Subtle background texture */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=30')",
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.04,
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>
          {/* Left: title */}
          <div style={{ position: "sticky", top: "120px" }}>
            <div style={{
              borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1.5rem",
              display: "inline-block",
            }}>
              <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                Our Approach
              </span>
            </div>
            <h2 style={{
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              fontWeight: 800, color: "#FFFFFF",
              letterSpacing: "-0.02em", lineHeight: 1.15,
              marginBottom: "1.5rem",
            }}>Diverse exit<br />strategies.</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.95rem", lineHeight: 1.8 }}>
              Our expertise lies in adapting to market conditions and investment goals. We execute across six proven exit strategies — matching each deal with the right approach.
            </p>
          </div>

          {/* Right: accordion */}
          <div>
            {STRATEGIES.map((s, i) => (
              <div key={s.title} className="strategy-item" style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: "100%", display: "flex", justifyContent: "space-between",
                    alignItems: "center", padding: "1.5rem 0",
                    background: "transparent", border: "none", cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{
                    color: open === i ? "#5B99B4" : "#FFFFFF",
                    fontSize: "1.05rem", fontWeight: 600,
                    letterSpacing: "-0.01em",
                    transition: "color 0.2s",
                  }}>{s.title}</span>
                  <span style={{
                    color: "#5B99B4", fontSize: "1.2rem", fontWeight: 300,
                    transform: open === i ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.2s",
                    lineHeight: 1,
                  }}>+</span>
                </button>
                {open === i && (
                  <p style={{
                    color: "rgba(255,255,255,0.55)",
                    fontSize: "0.92rem", lineHeight: 1.8,
                    paddingBottom: "1.5rem",
                    paddingRight: "2rem",
                  }}>{s.desc}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
