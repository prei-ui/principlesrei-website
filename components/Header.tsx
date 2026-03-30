"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
// Note: keeping "use client" for scroll detection useEffect

const NAV = [
  { label: "About", href: "#about" },
  { label: "Process", href: "#process" },
  { label: "Invest", href: "#invest" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Calculator", href: "#calculator" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(10,15,26,0.97)" : "rgba(10,15,26,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: scrolled ? "1px solid rgba(91,153,180,0.15)" : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{
        maxWidth: "1200px", margin: "0 auto",
        padding: "0 2rem", height: "72px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <a href="#hero">
          <Image src="/logo-dark.png" alt="Principles REI" width={210} height={63} style={{ objectFit: "contain", height: "auto" }} />
        </a>

        <nav className="nav-links" style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
          {NAV.map(n => (
            <a key={n.href} href={n.href} className="header-nav-link">{n.label}</a>
          ))}
          <a href="#contact" className="header-cta">Partner Up</a>
        </nav>
      </div>
    </header>
  );
}
