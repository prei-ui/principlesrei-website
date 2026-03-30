export default function PartnerSection() {
  return (
    <section id="partner" style={{
      position: "relative",
      minHeight: "600px",
      display: "flex",
      alignItems: "center",
      overflow: "hidden",
    }}>
      {/* Aerial luxury property background */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85')",
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
      }} />
      <div style={{
        position: "absolute", inset: 0,
        background: "linear-gradient(135deg, rgba(10,15,26,0.92) 0%, rgba(10,15,26,0.75) 100%)",
      }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "7rem 2rem", width: "100%", position: "relative", zIndex: 2 }}>
        <div style={{ maxWidth: "600px" }}>
          <div style={{
            borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1.5rem",
            display: "inline-block",
          }}>
            <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Partner Up
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 800, color: "#FFFFFF",
            letterSpacing: "-0.02em", lineHeight: 1.1,
            marginBottom: "1.5rem",
          }}>
            Exclusive off-market<br />investment opportunities.
          </h2>
          <p style={{
            color: "rgba(255,255,255,0.65)",
            fontSize: "1rem", lineHeight: 1.8,
            marginBottom: "2.5rem",
          }}>
            Whether you&apos;re expanding your portfolio, looking for your next deal, or funding one of our projects — our streamlined process allows you to focus on one thing: maximizing your returns.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#contact" style={{
              background: "#5B99B4",
              color: "white",
              padding: "0.9rem 2.2rem",
              borderRadius: "6px",
              fontWeight: 700,
              fontSize: "0.95rem",
              transition: "background 0.2s",
            }}>Get In Touch →</a>
            <a href="#strategies" style={{
              border: "1px solid rgba(255,255,255,0.3)",
              color: "rgba(255,255,255,0.85)",
              padding: "0.9rem 2.2rem",
              borderRadius: "6px",
              fontWeight: 600,
              fontSize: "0.95rem",
            }}>Our Strategies</a>
          </div>
        </div>
      </div>
    </section>
  );
}
