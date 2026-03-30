import ScrollReveal from "./ScrollReveal";

const SERVICES = [
  {
    icon: "◈",
    title: "Property Acquisition",
    desc: "We identify and acquire off-market distressed properties that others overlook — providing exclusive access to hidden value at below-market prices.",
  },
  {
    icon: "⟳",
    title: "Wholesale Deals",
    desc: "Quick, efficient wholesale transactions that allow investors to acquire properties below market value without the complexity of lengthy negotiations.",
  },
  {
    icon: "▲",
    title: "Fix & Flip",
    desc: "Full-service renovation management from purchase through final sale. Strategic improvements that maximize value and ensure profitable exits.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" style={{ padding: "7rem 2rem", background: "#F6F8FA" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <ScrollReveal direction="up" duration={600}>
        <div style={{ marginBottom: "4rem" }}>
          <div style={{ borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1rem", display: "inline-block" }}>
            <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Our Services
            </span>
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0D1117", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
            What we offer.
          </h2>
        </div>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px", background: "#E2E8F0", borderRadius: "8px", overflow: "hidden" }}>
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.title} direction="up" delay={i * 150} duration={600}>
            <div className="service-card" style={{ background: "#FFFFFF", padding: "3rem 2.5rem", height: "100%" }}>
              <div style={{ fontSize: "1.5rem", color: "#5B99B4", marginBottom: "1.5rem", fontWeight: 300 }}>{s.icon}</div>
              <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0D1117", marginBottom: "1rem", letterSpacing: "-0.01em" }}>{s.title}</h3>
              <p style={{ color: "#4A5568", fontSize: "0.92rem", lineHeight: 1.75 }}>{s.desc}</p>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .service-card { transition: background 0.2s; }
        .service-card:hover { background: #F0F7FA !important; }
      `}</style>
    </section>
  );
}
