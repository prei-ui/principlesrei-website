"use client";
import { useState, useMemo, useEffect, useRef } from "react";

// ── Jumble animation hook ─────────────────────────────────────────────────────
// When `target` changes, display rapidly cycles through noisy intermediate
// values before settling — like a slot machine landing on a number.
function useJumble(target: number) {
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const from = prevRef.current;
    const to = target;
    if (from === to) return;
    prevRef.current = to;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const FRAMES = 9;
    const diff = to - from;
    let frame = 0;

    function tick() {
      frame++;
      if (frame < FRAMES) {
        const p = frame / FRAMES;
        // Ease-in so it accelerates toward the target
        const eased = p * p;
        const base = from + diff * eased;
        // Noise amplitude fades to zero as we approach target
        const noise = (Math.random() - 0.5) * Math.abs(diff) * (1 - p) * 0.75;
        setDisplay(Math.round(base + noise));
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(to);
      }
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target]);

  return display;
}

function fmtDollar(n: number) {
  if (n >= 1000000) return "$" + (n / 1000000).toFixed(2) + "M";
  if (n >= 1000) return "$" + (n / 1000).toFixed(1) + "K";
  return "$" + Math.round(n).toLocaleString();
}

function fmtFull(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

const COMPARISONS = [
  { label: "Principles REI", color: "#5B99B4", rateKey: "custom" as const },
  { label: "S&P 500 (avg)", color: "#a78bfa", rate: 10 },
  { label: "High-Yield Savings", color: "#94a3b8", rate: 5 },
  { label: "Traditional Rental", color: "#f59e0b", rate: 7.5 },
];

export default function CalculatorSection() {
  const [capital, setCapital] = useState(100000);
  const [annualRate, setAnnualRate] = useState(12);
  const [termMonths, setTermMonths] = useState(12);
  const [structure, setStructure] = useState<"debt" | "equity">("debt");

  const results = useMemo(() => {
    const termYears = termMonths / 12;
    // Simple interest (debt / private lending structure)
    const debtReturn = capital * (annualRate / 100) * termYears;
    // Compounded (equity structure)
    const equityReturn = capital * (Math.pow(1 + annualRate / 100, termYears) - 1);
    const earned = structure === "debt" ? debtReturn : equityReturn;
    const total = capital + earned;
    const monthly = earned / termMonths;

    // Comparisons — always simple interest for fairness
    const compRows = COMPARISONS.map(c => {
      const rate = c.rateKey === "custom" ? annualRate : c.rate!;
      const e = capital * (rate / 100) * termYears;
      return { ...c, earned: e, rate };
    });

    const maxEarned = Math.max(...compRows.map(r => r.earned));

    return { earned, total, monthly, compRows, maxEarned };
  }, [capital, annualRate, termMonths, structure]);

  // ── Jumble display values (slot-machine effect as sliders change) ─────────────
  const displayEarned  = useJumble(Math.round(results.earned));
  const displayTotal   = useJumble(Math.round(results.total));
  const displayMonthly = useJumble(Math.round(results.monthly));
  const displayComp0   = useJumble(Math.round(results.compRows[0]?.earned ?? 0));
  const displayComp1   = useJumble(Math.round(results.compRows[1]?.earned ?? 0));
  const displayComp2   = useJumble(Math.round(results.compRows[2]?.earned ?? 0));
  const displayComp3   = useJumble(Math.round(results.compRows[3]?.earned ?? 0));
  const displayComps   = [displayComp0, displayComp1, displayComp2, displayComp3];

  const SliderRow = ({
    label, value, setValue, min, max, step, format,
  }: {
    label: string; value: number; setValue: (v: number) => void;
    min: number; max: number; step: number; format: (v: number) => string;
  }) => (
    <div style={{ marginBottom: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "0.6rem" }}>
        <label style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(255,255,255,0.45)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
          {label}
        </label>
        <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
          {format(value)}
        </span>
      </div>
      <div style={{ position: "relative" }}>
        <div style={{
          position: "absolute", top: "50%", left: 0,
          width: `${((value - min) / (max - min)) * 100}%`,
          height: "3px",
          background: "linear-gradient(90deg, #5B99B4, #89c4dc)",
          transform: "translateY(-50%)",
          borderRadius: "2px",
          pointerEvents: "none",
        }} />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => setValue(Number(e.target.value))}
          style={{ width: "100%", accentColor: "#5B99B4", cursor: "pointer", position: "relative" }}
        />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.25rem" }}>
        <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.18)" }}>{format(min)}</span>
        <span style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.18)" }}>{format(max)}</span>
      </div>
    </div>
  );

  return (
    <section id="calculator" style={{ padding: "7rem 2rem", background: "#080D18", position: "relative", overflow: "hidden" }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "800px", height: "500px",
        background: "radial-gradient(ellipse, rgba(91,153,180,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.6rem",
            background: "rgba(91,153,180,0.08)",
            border: "1px solid rgba(91,153,180,0.18)",
            borderRadius: "100px",
            padding: "0.4rem 1rem 0.4rem 0.6rem",
            marginBottom: "1.5rem",
          }}>
            <span style={{ background: "#5B99B4", width: "6px", height: "6px", borderRadius: "50%", display: "inline-block" }} />
            <span style={{ color: "#5B99B4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              Capital Returns Calculator
            </span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "0.75rem" }}>
            See what your capital can do.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.4)", fontSize: "1rem", lineHeight: 1.8, maxWidth: "460px", margin: "0 auto" }}>
            Model your return as a private lender or equity partner on Atlanta real estate deals.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.5rem", alignItems: "start" }}>
          {/* Left: Inputs */}
          <div style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "16px",
            padding: "2.5rem",
            backdropFilter: "blur(8px)",
          }}>
            <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "2.5rem" }}>
              Your Investment Parameters
            </p>

            <SliderRow
              label="Capital to Deploy"
              value={capital} setValue={setCapital}
              min={10000} max={500000} step={5000}
              format={v => v >= 1000000 ? "$" + (v / 1000000).toFixed(1) + "M" : "$" + (v / 1000).toFixed(0) + "K"}
            />
            <SliderRow
              label="Annual Return Rate"
              value={annualRate} setValue={setAnnualRate}
              min={6} max={24} step={0.5}
              format={v => v.toFixed(1) + "%"}
            />
            <SliderRow
              label="Investment Term"
              value={termMonths} setValue={setTermMonths}
              min={3} max={36} step={1}
              format={v => v + (v === 1 ? " mo" : " mos")}
            />

            {/* Structure toggle */}
            <div style={{ marginTop: "1rem" }}>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
                Structure
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                {(["debt", "equity"] as const).map(s => (
                  <button
                    key={s}
                    onClick={() => setStructure(s)}
                    style={{
                      padding: "0.75rem",
                      borderRadius: "8px",
                      border: structure === s ? "1px solid rgba(91,153,180,0.5)" : "1px solid rgba(255,255,255,0.08)",
                      background: structure === s ? "rgba(91,153,180,0.15)" : "rgba(255,255,255,0.03)",
                      color: structure === s ? "#5B99B4" : "rgba(255,255,255,0.4)",
                      fontWeight: 700,
                      fontSize: "0.82rem",
                      cursor: "pointer",
                      transition: "all 0.18s",
                      letterSpacing: "0.04em",
                    }}>
                    {s === "debt" ? "🏦 Private Lending" : "📈 Equity Partner"}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: "0.72rem", color: "rgba(255,255,255,0.2)", marginTop: "0.6rem", lineHeight: 1.6 }}>
                {structure === "debt"
                  ? "Fixed-rate return on your principal. Simple interest, paid at maturity or monthly."
                  : "Compounded return as an equity partner. Profit grows with deal performance."}
              </p>
            </div>
          </div>

          {/* Right: Results */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {/* Main output */}
            <div style={{
              background: "linear-gradient(135deg, rgba(91,153,180,0.12) 0%, rgba(91,153,180,0.04) 100%)",
              border: "1px solid rgba(91,153,180,0.25)",
              borderRadius: "16px",
              padding: "2.25rem",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Decorative glow */}
              <div style={{
                position: "absolute", top: "-40px", right: "-40px",
                width: "200px", height: "200px",
                background: "radial-gradient(circle, rgba(91,153,180,0.15) 0%, transparent 70%)",
                pointerEvents: "none",
              }} />

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem", marginBottom: "2rem" }}>
                <div>
                  <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    You Earn
                  </p>
                  <p style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: "#22c55e", letterSpacing: "-0.04em", lineHeight: 1 }}>
                    +{fmtDollar(displayEarned)}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    Total at Maturity
                  </p>
                  <p style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.04em", lineHeight: 1 }}>
                    {fmtDollar(displayTotal)}
                  </p>
                </div>
              </div>

              <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between" }}>
                {[
                  { label: "Monthly Equiv.", val: fmtDollar(displayMonthly) + "/mo" },
                  { label: "Annual Rate", val: annualRate.toFixed(1) + "%" },
                  { label: "Term", val: termMonths + " mos" },
                ].map(s => (
                  <div key={s.label}>
                    <p style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.25rem" }}>{s.label}</p>
                    <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "rgba(255,255,255,0.7)" }}>{s.val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison bars */}
            <div style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "16px",
              padding: "2rem",
            }}>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.75rem" }}>
                vs. Alternatives ({termMonths} month return on {fmtFull(capital)})
              </p>

              {results.compRows.map((row, i) => (
                <div key={row.label} style={{ marginBottom: i < results.compRows.length - 1 ? "1.25rem" : 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: row.color, flexShrink: 0 }} />
                      <span style={{ fontSize: "0.82rem", color: i === 0 ? "#FFFFFF" : "rgba(255,255,255,0.5)", fontWeight: i === 0 ? 700 : 400 }}>
                        {row.label}
                      </span>
                    </div>
                    <span style={{ fontSize: "0.88rem", fontWeight: 700, color: i === 0 ? "#22c55e" : "rgba(255,255,255,0.4)" }}>
                      +{fmtDollar(displayComps[i])}
                    </span>
                  </div>
                  <div style={{ height: "5px", background: "rgba(255,255,255,0.05)", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: results.maxEarned > 0 ? `${(row.earned / results.maxEarned) * 100}%` : "0%",
                      background: row.color,
                      borderRadius: "3px",
                      transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)",
                    }} />
                  </div>
                </div>
              ))}
            </div>

            <a href="#contact" style={{
              background: "linear-gradient(135deg, #5B99B4, #4a85a0)",
              color: "white",
              padding: "1rem",
              borderRadius: "10px",
              fontWeight: 700,
              fontSize: "0.95rem",
              textAlign: "center",
              textDecoration: "none",
              letterSpacing: "0.02em",
              boxShadow: "0 4px 20px rgba(91,153,180,0.3)",
            }}>
              Deploy Your Capital With Us →
            </a>

            <p style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.2)", textAlign: "center", lineHeight: 1.6 }}>
              Returns are projections for illustrative purposes only. Actual performance varies by deal structure. Past results do not guarantee future returns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
