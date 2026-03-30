import ScrollReveal from "./ScrollReveal";

const PILLARS = [
  {
    tag: "For Agents & Sellers",
    title: "We Buy from Agents",
    desc: "We work directly with real estate agents and homeowners to acquire distressed, off-market, and hard-to-move properties — fast. No repairs required, no drawn-out timelines. We close on your schedule.",
    highlights: ["AS-IS purchases", "No inspection contingencies", "Quick close, cash offers", "Agent commissions fully honored"],
    accent: "#5B99B4",
  },
  {
    tag: "For Buyers & Investors",
    title: "We Sell to Buyers",
    desc: "Looking for your next investment property? We maintain an active inventory of wholesale deals and renovated properties ready to move. Get first access to deals before they hit the open market.",
    highlights: ["Wholesale pricing", "Renovated & rent-ready homes", "Atlanta metro market", "Priority buyer list available"],
    accent: "#5B99B4",
  },
  {
    tag: "For Capital Partners",
    title: "Capital Opportunities",
    desc: "Deploy your capital into Atlanta's thriving real estate market with a trusted operator. We offer structured lending and equity opportunities on vetted deals — consistent returns, backed by real assets.",
    highlights: ["Short-term private lending", "Equity partnership structures", "Deal-by-deal or fund basis", "Transparent reporting"],
    accent: "#5B99B4",
  },
];

export default function InvestSection() {
  return (
    <section id="invest" style={{ padding: "7rem 2rem", background: "#0A0F1A" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <ScrollReveal direction="up" duration={600}>
        <div style={{ marginBottom: "4.5rem" }}>
          <div style={{ borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1rem", display: "inline-block" }}>
            <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Invest With Us
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            maxWidth: "560px",
          }}>
            How we work with you.
          </h2>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "1rem", lineHeight: 1.8, marginTop: "1.25rem", maxWidth: "520px" }}>
            Whether you&apos;re a seller, buyer, or capital partner — there&apos;s a place for you in the Principles REI ecosystem.
          </p>
        </div>
        </ScrollReveal>

        {/* Pillars */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {PILLARS.map((p, i) => (
            <ScrollReveal key={p.title} direction="up" delay={i * 150} duration={600}>
            <div className="invest-card" style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "10px",
              padding: "2.5rem",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Numbered badge */}
              <div style={{
                position: "absolute", top: "2.5rem", right: "2.5rem",
                fontSize: "3.5rem", fontWeight: 900,
                color: "rgba(91,153,180,0.08)",
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}>
                {String(i + 1).padStart(2, "0")}
              </div>

              <div style={{
                display: "inline-block",
                background: "rgba(91,153,180,0.12)",
                color: "#5B99B4",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "0.3rem 0.75rem",
                borderRadius: "4px",
                marginBottom: "1.5rem",
              }}>
                {p.tag}
              </div>

              <h3 style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                marginBottom: "1rem",
              }}>{p.title}</h3>

              <p style={{
                color: "rgba(255,255,255,0.5)",
                fontSize: "0.9rem",
                lineHeight: 1.8,
                marginBottom: "2rem",
              }}>{p.desc}</p>

              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {p.highlights.map(h => (
                  <li key={h} style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                    <span style={{ color: "#5B99B4", fontSize: "0.75rem", fontWeight: 700 }}>→</span>
                    <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem" }}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal direction="up" delay={300} duration={600}>
        <div style={{
          marginTop: "4rem",
          padding: "2.5rem 3rem",
          background: "rgba(91,153,180,0.08)",
          border: "1px solid rgba(91,153,180,0.2)",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}>
          <div>
            <p style={{ color: "#FFFFFF", fontWeight: 700, fontSize: "1.1rem", marginBottom: "0.25rem" }}>Ready to get started?</p>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.9rem" }}>Tell us how you&apos;d like to work together and we&apos;ll be in touch within 24 hours.</p>
          </div>
          <a href="#contact" style={{
            background: "#5B99B4",
            color: "white",
            padding: "0.85rem 2rem",
            borderRadius: "6px",
            fontWeight: 700,
            fontSize: "0.9rem",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
            textDecoration: "none",
          }}>Get In Touch →</a>
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        .invest-card { transition: border-color 0.2s, background 0.2s; }
        .invest-card:hover { background: rgba(255,255,255,0.06) !important; border-color: rgba(91,153,180,0.25) !important; }
      `}</style>
    </section>
  );
}
