"use client";
import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise(r => setTimeout(r, 1000));
    setStatus("sent");
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "0.85rem 1rem",
    border: "1px solid #E2E8F0",
    borderRadius: "6px",
    fontSize: "0.92rem",
    color: "#0D1117",
    background: "#FFFFFF",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ padding: "7rem 2rem", background: "#F6F8FA" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>
        {/* Left */}
        <div>
          <div style={{
            borderLeft: "3px solid #5B99B4", paddingLeft: "0.85rem", marginBottom: "1.5rem", display: "inline-block",
          }}>
            <span style={{ color: "#5B99B4", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase" }}>
              Contact
            </span>
          </div>
          <h2 style={{
            fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 800, color: "#0D1117",
            letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: "1.5rem",
          }}>Let&apos;s build something together.</h2>
          <p style={{ color: "#4A5568", fontSize: "0.95rem", lineHeight: 1.8, marginBottom: "3rem" }}>
            Ready to explore off-market deals, discuss a partnership, or learn how we can help you achieve your investment goals? Reach out — we respond within 24 hours.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {[
              { label: "Location", value: "Atlanta, Georgia" },
              { label: "Response Time", value: "Within 24 hours" },
            ].map(c => (
              <div key={c.label} style={{ display: "flex", gap: "1rem", alignItems: "baseline" }}>
                <span style={{ color: "#5B99B4", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", minWidth: "90px" }}>{c.label}</span>
                <span style={{ color: "#4A5568", fontSize: "0.92rem" }}>{c.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div style={{
          background: "#FFFFFF",
          borderRadius: "8px",
          padding: "3rem",
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
        }}>
          {status === "sent" ? (
            <div style={{ textAlign: "center", padding: "2rem 0" }}>
              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>✓</div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#0D1117", marginBottom: "0.5rem" }}>Message received.</h3>
              <p style={{ color: "#64748B" }}>We&apos;ll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem", letterSpacing: "0.03em" }}>Name *</label>
                  <input required style={inputStyle} placeholder="Full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem", letterSpacing: "0.03em" }}>Phone</label>
                  <input style={inputStyle} placeholder="(000) 000-0000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem", letterSpacing: "0.03em" }}>Email *</label>
                <input required type="email" style={inputStyle} placeholder="you@example.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem", letterSpacing: "0.03em" }}>I&apos;m interested in</label>
                <select style={inputStyle} value={form.interest} onChange={e => setForm({...form, interest: e.target.value})}>
                  <option value="">Select an option</option>
                  <option>Partnering / Joint Venture</option>
                  <option>Wholesale Deals</option>
                  <option>Fix &amp; Flip Opportunities</option>
                  <option>Private Lending / Funding</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#374151", marginBottom: "0.4rem", letterSpacing: "0.03em" }}>Message</label>
                <textarea rows={4} style={{...inputStyle, resize: "vertical"}} placeholder="Tell us about your goals..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} />
              </div>
              <button type="submit" disabled={status === "sending"} style={{
                background: "#5B99B4",
                color: "white",
                padding: "0.9rem",
                borderRadius: "6px",
                fontWeight: 700,
                fontSize: "0.95rem",
                border: "none",
                cursor: status === "sending" ? "wait" : "pointer",
                transition: "background 0.2s",
                opacity: status === "sending" ? 0.7 : 1,
              }}>
                {status === "sending" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
