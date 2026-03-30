import ScrollReveal from "./ScrollReveal";

const STEPS = [
  {
    num: "01",
    title: "Source",
    subtitle: "Find the deal",
    desc: "We identify distressed and off-market properties through direct-to-seller marketing, agent relationships, and our proprietary acquisition funnel — before they ever hit the MLS.",
    icon: "◉",
  },
  {
    num: "02",
    title: "Evaluate",
    subtitle: "Run the numbers",
    desc: "Every deal is rigorously underwritten: ARV, rehab scope, holding costs, and exit strategy modeled before a single offer is made. No guessing.",
    icon: "◈",
  },
  {
    num: "03",
    title: "Acquire",
    subtitle: "Move fast",
    desc: "Cash offers, no-contingency closings, and flexible timelines — we close in as little as 7 days when a seller needs speed. Our reputation is built on reliability.",
    icon: "▲",
  },
  {
    num: "04",
    title: "Execute",
    subtitle: "Add value",
    desc: "Whether it's a full renovation or a fast wholesale assignment, our in-house team and vetted contractor network execute on scope and budget.",
    icon: "⟳",
  },
  {
    num: "05",
    title: "Exit",
    subtitle: "Maximize returns",
    desc: "We select the optimal exit — retail sale, wholesale, novation, or hold — based on market conditions and deal structure to maximize every dollar.",
    icon: "◆",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" style={{ padding: "7rem 2rem", background: "#141B2B" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <ScrollReveal direction="up" duration={600}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", marginBottom: "5rem", alignItems: "end" }}>
            <div>
              <div style={{ borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1rem", display: "inline-block" }}>
                <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  Our Process
                </span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
                How every deal gets done.
              </h2>
            </div>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "1rem", lineHeight: 1.8 }}>
              From first contact to final close, our process is designed to move with precision and protect everyone in the transaction. Here&apos;s exactly how we operate.
            </p>
          </div>
        </ScrollReveal>

        {/* Steps */}
        <div style={{ position: "relative" }}>
          {/* Connecting line */}
          <div style={{
            position: "absolute",
            top: "2.2rem",
            left: "calc(10% + 0px)",
            right: "calc(10% + 0px)",
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(91,153,180,0.3) 15%, rgba(91,153,180,0.3) 85%, transparent)",
            zIndex: 0,
          }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "1.5rem", position: "relative", zIndex: 1 }}>
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.num} direction="up" delay={i * 100} duration={600}>
              <div className="process-step" style={{
                textAlign: "center",
                padding: "0 0.5rem",
              }}>
                {/* Circle */}
                <div style={{
                  width: "4.5rem",
                  height: "4.5rem",
                  borderRadius: "50%",
                  background: "rgba(91,153,180,0.1)",
                  border: "1px solid rgba(91,153,180,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.75rem",
                  position: "relative",
                  transition: "background 0.25s, border-color 0.25s",
                }}>
                  <span style={{ color: "#5B99B4", fontSize: "1.2rem" }}>{step.icon}</span>
                  <span style={{
                    position: "absolute",
                    top: "-0.5rem",
                    right: "-0.5rem",
                    background: "#5B99B4",
                    color: "white",
                    fontSize: "0.6rem",
                    fontWeight: 800,
                    width: "1.4rem",
                    height: "1.4rem",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    letterSpacing: "0.02em",
                  }}>{i + 1}</span>
                </div>

                <p style={{ fontSize: "0.65rem", fontWeight: 700, color: "#5B99B4", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.4rem" }}>{step.subtitle}</p>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "#FFFFFF", marginBottom: "1rem", letterSpacing: "-0.01em" }}>{step.title}</h3>
                <p style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.75 }}>{step.desc}</p>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <ScrollReveal direction="up" delay={200} duration={600}>
        <div style={{
          marginTop: "5rem",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          paddingTop: "3rem",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "2rem",
        }}>
          {[
            { val: "7 days", label: "Fastest close on record" },
            { val: "Zero", label: "Hidden fees or surprises" },
            { val: "100%", label: "Off-market sourcing" },
            { val: "5+", label: "Exit strategies available" },
          ].map(s => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "#5B99B4", letterSpacing: "-0.03em", marginBottom: "0.3rem" }}>{s.val}</div>
              <div style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.35)", fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
        </ScrollReveal>
      </div>

      <style>{`
        .process-step:hover > div:first-child {
          background: rgba(91,153,180,0.2) !important;
          border-color: rgba(91,153,180,0.6) !important;
        }
      `}</style>
    </section>
  );
}
