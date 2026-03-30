interface Deal {
  address: string;
  type: string;
  bought: number;
  rehab: number;
  sold: number;
  days: number;
  badge: string;
  photo: string;
  monthlyRent?: number;
  monthlyCashFlow?: number;
}

const DEALS: Deal[] = [
  {
    address: "SW Atlanta, GA",
    type: "Fix & Flip",
    bought: 78000,
    rehab: 52000,
    sold: 189000,
    days: 94,
    badge: "Sold",
    photo: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=600&q=80",
  },
  {
    address: "Decatur, GA",
    type: "Wholesale",
    bought: 95000,
    rehab: 0,
    sold: 118000,
    days: 11,
    badge: "Assigned",
    photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
  },
  {
    address: "College Park, GA",
    type: "Fix & Flip",
    bought: 64000,
    rehab: 38000,
    sold: 159000,
    days: 78,
    badge: "Sold",
    photo: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",
  },
  {
    address: "East Point, GA",
    type: "BRRRR",
    bought: 71000,
    rehab: 44000,
    sold: 0,
    days: 0,
    badge: "Rented",
    photo: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=600&q=80",
    monthlyRent: 1650,
    monthlyCashFlow: 318,
  },
  {
    address: "Morrow, GA",
    type: "Wholesale",
    bought: 55000,
    rehab: 0,
    sold: 72000,
    days: 7,
    badge: "Assigned",
    photo: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80",
  },
  {
    address: "Riverdale, GA",
    type: "Novation",
    bought: 0,
    rehab: 29000,
    sold: 148000,
    days: 62,
    badge: "Closed",
    photo: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
  },
];

const BADGE_COLORS: Record<string, string> = {
  Sold: "#22c55e",
  Assigned: "#5B99B4",
  Rented: "#a78bfa",
  Closed: "#f59e0b",
};

import TiltCard from "./TiltCard";

function fmt(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function calcProfit(d: Deal) {
  if (d.type === "Wholesale") return d.sold - d.bought;
  if (d.type === "BRRRR") return null; // hold
  if (d.type === "Novation") return d.sold - d.rehab;
  return d.sold - d.bought - d.rehab;
}

export default function PortfolioSection() {
  return (
    <section id="portfolio" style={{ padding: "7rem 2rem", background: "#F6F8FA" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3.5rem", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <div style={{ borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1rem", display: "inline-block" }}>
              <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                Track Record
              </span>
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0D1117", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
              Deals we&apos;ve closed.
            </h2>
          </div>

          {/* Summary pills */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {[
              { label: "Avg. Hold Time", value: "47 days" },
              { label: "Strategies Used", value: "6" },
              { label: "Total Volume", value: "$3.2M+" },
            ].map(s => (
              <div key={s.label} style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "8px", padding: "0.75rem 1.25rem", textAlign: "center" }}>
                <div style={{ fontSize: "1.1rem", fontWeight: 800, color: "#0D1117" }}>{s.value}</div>
                <div style={{ fontSize: "0.7rem", color: "#64748B", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {DEALS.map(d => {
            const profit = calcProfit(d);
            return (
              <TiltCard key={d.address} maxTilt={6} scale={1.02} style={{
                background: "#FFFFFF",
                borderRadius: "10px",
                overflow: "hidden",
                border: "1px solid #E2E8F0",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              }}>
                {/* Photo */}
                <div style={{ position: "relative", height: "180px", overflow: "hidden" }}>
                  <img
                    src={d.photo}
                    alt={d.address}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,15,26,0.6), transparent)" }} />
                  {/* Badges */}
                  <div style={{ position: "absolute", top: "0.75rem", left: "0.75rem", display: "flex", gap: "0.4rem" }}>
                    <span style={{
                      background: BADGE_COLORS[d.badge] || "#5B99B4",
                      color: "white",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      padding: "0.25rem 0.6rem",
                      borderRadius: "4px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}>{d.badge}</span>
                    <span style={{
                      background: "rgba(10,15,26,0.7)",
                      color: "rgba(255,255,255,0.85)",
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      padding: "0.25rem 0.6rem",
                      borderRadius: "4px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}>{d.type}</span>
                  </div>
                  <div style={{ position: "absolute", bottom: "0.75rem", left: "0.85rem" }}>
                    <p style={{ color: "rgba(255,255,255,0.9)", fontSize: "0.82rem", fontWeight: 600 }}>{d.address}</p>
                  </div>
                </div>

                {/* Stats */}
                <div style={{ padding: "1.25rem 1.5rem" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem", marginBottom: "1rem" }}>
                    {d.bought > 0 && (
                      <div>
                        <div style={{ fontSize: "0.65rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>Acquired</div>
                        <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0D1117" }}>{fmt(d.bought)}</div>
                      </div>
                    )}
                    {d.rehab > 0 && (
                      <div>
                        <div style={{ fontSize: "0.65rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>Rehab</div>
                        <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0D1117" }}>{fmt(d.rehab)}</div>
                      </div>
                    )}
                    {d.sold > 0 && (
                      <div>
                        <div style={{ fontSize: "0.65rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>
                          {d.type === "Wholesale" ? "Assigned" : "Sold"}
                        </div>
                        <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0D1117" }}>{fmt(d.sold)}</div>
                      </div>
                    )}
                    {d.days > 0 && (
                      <div>
                        <div style={{ fontSize: "0.65rem", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>Days</div>
                        <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "#0D1117" }}>{d.days}d</div>
                      </div>
                    )}
                  </div>

                  {profit !== null && (
                    <div style={{
                      borderTop: "1px solid #F1F5F9",
                      paddingTop: "0.85rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}>
                      <span style={{ fontSize: "0.72rem", color: "#64748B", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Net Gain</span>
                      <span style={{ fontSize: "1rem", fontWeight: 800, color: profit >= 0 ? "#22c55e" : "#ef4444" }}>
                        {profit >= 0 ? "+" : ""}{fmt(profit)}
                      </span>
                    </div>
                  )}
                  {profit === null && (
                    <div style={{ borderTop: "1px solid #F1F5F9", paddingTop: "0.85rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                        <span style={{ fontSize: "0.65rem", color: "#64748B", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Monthly Rent</span>
                        <span style={{ fontSize: "0.92rem", fontWeight: 700, color: "#a78bfa" }}>{d.monthlyRent ? fmt(d.monthlyRent) : "—"}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "0.65rem", color: "#64748B", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Cash Flow / mo</span>
                        <span style={{ fontSize: "0.92rem", fontWeight: 700, color: "#22c55e" }}>{d.monthlyCashFlow ? `+${fmt(d.monthlyCashFlow)}` : "—"}</span>
                      </div>
                    </div>
                  )}
                </div>
            </TiltCard>
            );
          })}
        </div>

        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: "0.8rem", marginTop: "2rem" }}>
          Representative sample of completed transactions. All figures approximate.
        </p>
      </div>
    </section>
  );
}
