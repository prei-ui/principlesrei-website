import HeroCanvas from "./HeroCanvas";
import HouseScene from "./HouseScene";

export default function HeroSection() {
  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      position: "relative",
      overflow: "hidden",
      background: "#0A0F1A",
    }}>
      {/* Photo background — very subtle */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1499814375754-a481db8ab6c5?auto=format&fit=crop&w=1800&q=85')",
        backgroundSize: "cover",
        backgroundPosition: "center 40%",
        opacity: 0.07,
        zIndex: 0,
      }} />

      {/* Gradient overlay */}
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(10,15,26,0.98) 0%, rgba(10,15,26,0.85) 55%, rgba(10,15,26,0.6) 100%)",
        zIndex: 0,
      }} />

      {/* Particle network */}
      <HeroCanvas />

      {/* Left glow accent */}
      <div style={{
        position: "absolute", top: "20%", left: "-8%",
        width: "500px", height: "500px",
        background: "radial-gradient(circle, rgba(91,153,180,0.07) 0%, transparent 70%)",
        zIndex: 1, pointerEvents: "none",
      }} />

      {/* Bottom accent line */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        height: "2px",
        background: "linear-gradient(90deg, transparent, #5B99B4 35%, rgba(91,153,180,0.2) 100%)",
        zIndex: 3,
      }} />

      {/* Main content grid */}
      <div style={{
        maxWidth: "1280px", margin: "0 auto",
        padding: "0 2rem",
        paddingTop: "80px",
        paddingBottom: "3rem",
        width: "100%",
        position: "relative", zIndex: 2,
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2.5rem",
        alignItems: "center",
        minHeight: "100vh",
      }}>

        {/* ── LEFT: Headline ───────────────────────────────── */}
        <div style={{ paddingBottom: "2rem" }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "0.65rem",
            background: "rgba(91,153,180,0.08)",
            border: "1px solid rgba(91,153,180,0.22)",
            borderRadius: "100px",
            padding: "0.4rem 1rem 0.4rem 0.55rem",
            marginBottom: "2rem",
          }}>
            <span style={{
              background: "#5B99B4", width: "6px", height: "6px",
              borderRadius: "50%", display: "inline-block", flexShrink: 0,
              boxShadow: "0 0 6px #5B99B4",
            }} />
            <span style={{
              color: "#5B99B4", fontSize: "0.73rem", fontWeight: 600,
              letterSpacing: "0.14em", textTransform: "uppercase",
            }}>Atlanta-Based · Real Estate Investment</span>
          </div>

          <h1 style={{
            fontSize: "clamp(2.6rem, 4.5vw, 4rem)",
            fontWeight: 900,
            lineHeight: 1.06,
            color: "#FFFFFF",
            marginBottom: "1.6rem",
            letterSpacing: "-0.035em",
          }}>
            Your Real Estate<br />
            <span style={{
              color: "transparent",
              backgroundImage: "linear-gradient(135deg, #5B99B4 0%, #89c4dc 55%, #5B99B4 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}>Investment</span> Partner.
          </h1>

          <p style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: "1rem",
            lineHeight: 1.85,
            marginBottom: "2.5rem",
            maxWidth: "440px",
          }}>
            We specialize in revitalizing distressed properties through a seamless, vertically integrated approach — creating value for homeowners, investors, and communities across Atlanta.
          </p>

          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            <a href="#invest" style={{
              background: "linear-gradient(135deg, #5B99B4, #4a85a0)",
              color: "white",
              padding: "0.88rem 2rem",
              borderRadius: "6px",
              fontWeight: 700,
              fontSize: "0.9rem",
              letterSpacing: "0.02em",
              textDecoration: "none",
              boxShadow: "0 4px 20px rgba(91,153,180,0.4)",
            }}>Invest With Us →</a>
            <a href="#calculator" style={{
              border: "1px solid rgba(255,255,255,0.15)",
              background: "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.8)",
              padding: "0.88rem 2rem",
              borderRadius: "6px",
              fontWeight: 600,
              fontSize: "0.9rem",
              textDecoration: "none",
              backdropFilter: "blur(8px)",
            }}>Run the Numbers</a>
          </div>

          {/* Stats row */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            paddingTop: "2rem",
            maxWidth: "400px",
          }}>
            {[
              { num: "47+", label: "Deals Closed" },
              { num: "5+", label: "Years Active" },
              { num: "100%", label: "Off-Market" },
            ].map((s, i) => (
              <div key={s.label} style={{
                paddingRight: i < 2 ? "1.5rem" : 0,
                borderRight: i < 2 ? "1px solid rgba(255,255,255,0.07)" : "none",
                paddingLeft: i > 0 ? "1.5rem" : 0,
              }}>
                <div style={{ fontSize: "1.8rem", fontWeight: 900, color: "#5B99B4", letterSpacing: "-0.04em", lineHeight: 1 }}>{s.num}</div>
                <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.32)", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "0.25rem" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: 3D House + Glass cards ───────────────── */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", paddingBottom: "2rem" }}>

          {/* 3D house viewer */}
          <div style={{ position: "relative", height: "400px" }}>
            {/* Corner brackets */}
            {[
              { top: 0, left: 0, borderTop: "1px solid", borderLeft: "1px solid" },
              { top: 0, right: 0, borderTop: "1px solid", borderRight: "1px solid" },
              { bottom: 0, left: 0, borderBottom: "1px solid", borderLeft: "1px solid" },
              { bottom: 0, right: 0, borderBottom: "1px solid", borderRight: "1px solid" },
            ].map((corner, i) => (
              <div key={i} style={{
                position: "absolute", width: "18px", height: "18px",
                borderColor: "rgba(91,153,180,0.35)",
                zIndex: 5, pointerEvents: "none",
                ...corner,
              }} />
            ))}

            <div style={{ width: "100%", height: "100%", borderRadius: "2px", overflow: "hidden" }}>
              <HouseScene />
            </div>
          </div>

          {/* Glass info cards — two side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>

            {/* Active markets card */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(91,153,180,0.18)",
              borderRadius: "10px",
              padding: "1.25rem 1.4rem",
              backdropFilter: "blur(16px)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem" }}>
                <div style={{
                  width: "8px", height: "8px", borderRadius: "50%",
                  background: "#22c55e",
                  boxShadow: "0 0 7px #22c55e",
                  flexShrink: 0,
                }} />
                <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.35)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Active Markets
                </span>
              </div>
              {[
                { label: "Greater Metro Atlanta", star: true },
                { label: "Columbus", star: false },
                { label: "Athens", star: false },
                { label: "Augusta / Macon", star: false },
                { label: "Savannah", star: false },
              ].map((m, i, arr) => (
                <div key={m.label} style={{
                  display: "flex", alignItems: "center", gap: "0.5rem",
                  padding: "0.32rem 0",
                  borderBottom: i < arr.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}>
                  <span style={{ color: m.star ? "#f59e0b" : "#5B99B4", fontSize: "0.55rem", flexShrink: 0 }}>
                    {m.star ? "★" : "◆"}
                  </span>
                  <span style={{ color: m.star ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.55)", fontSize: "0.75rem", fontWeight: m.star ? 600 : 400 }}>
                    {m.label}
                  </span>
                  {m.star && (
                    <span style={{ marginLeft: "auto", fontSize: "0.58rem", color: "#f59e0b", fontWeight: 600, letterSpacing: "0.06em" }}>PRIORITY</span>
                  )}
                </div>
              ))}
            </div>

            {/* Key metrics card */}
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(91,153,180,0.18)",
              borderRadius: "10px",
              padding: "1.25rem 1.4rem",
              backdropFilter: "blur(16px)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}>
              {[
                { label: "Avg. Close", val: "47 days" },
                { label: "Capital Deployed", val: "$3.2M+" },
                { label: "Response Time", val: "< 24 hrs" },
              ].map((s, i) => (
                <div key={s.label} style={{
                  paddingBottom: i < 2 ? "0.65rem" : 0,
                  borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.05)" : "none",
                  marginBottom: i < 2 ? "0.65rem" : 0,
                }}>
                  <div style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.3)", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.2rem" }}>{s.label}</div>
                  <div style={{ fontSize: "1rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>{s.val}</div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
