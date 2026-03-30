export default function AboutSection() {
  return (
    <section id="about" style={{ padding: "7rem 2rem", background: "#FFFFFF" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
        {/* Left: photo */}
        <div style={{ position: "relative" }}>
          <div style={{
            position: "absolute", top: "-20px", left: "-20px",
            width: "100%", height: "100%",
            border: "2px solid #5B99B4",
            borderRadius: "4px",
            opacity: 0.3,
          }} />
          <div style={{
            borderRadius: "4px",
            overflow: "hidden",
            aspectRatio: "4/5",
            backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }} />
        </div>

        {/* Right: content */}
        <div>
          <div style={{
            display: "inline-block",
            borderLeft: "3px solid #5B99B4",
            paddingLeft: "0.85rem",
            marginBottom: "1.5rem",
          }}>
            <span style={{
              color: "#5B99B4",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}>About Us</span>
          </div>

          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 2.8rem)",
            fontWeight: 800,
            color: "#0D1117",
            marginBottom: "1.5rem",
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
          }}>Built on integrity.<br />Driven by results.</h2>

          <p style={{
            color: "#4A5568",
            fontSize: "1rem",
            lineHeight: 1.85,
            marginBottom: "1.25rem",
          }}>
            Based in Atlanta, Principles REI specializes in revitalizing distressed and undervalued properties across the Southeastern United States. Our vertically integrated approach streamlines every step — from acquisition to exit — so our partners can focus on returns.
          </p>
          <p style={{
            color: "#4A5568",
            fontSize: "1rem",
            lineHeight: 1.85,
            marginBottom: "2.5rem",
          }}>
            We work closely with investors, industry experts, and local stakeholders to create win-win scenarios for all parties — turning challenges into opportunities that drive growth, stability, and neighborhood revitalization.
          </p>

          <div style={{ display: "flex", gap: "3rem" }}>
            {[
              { num: "47+", label: "Properties Acquired" },
              { num: "$0", label: "Hidden Fees" },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: "2rem", fontWeight: 800, color: "#5B99B4", letterSpacing: "-0.03em" }}>{s.num}</div>
                <div style={{ fontSize: "0.8rem", color: "#64748B", fontWeight: 500, marginTop: "0.2rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
