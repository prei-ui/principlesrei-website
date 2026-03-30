import Image from "next/image";

export default function Footer() {
  return (
    <footer style={{ background: "#0A0F1A", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "3rem 2rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>

        <div style={{ display: "flex", alignItems: "center" }}>
          <Image src="/logo-dark.png" alt="Principles REI" width={160} height={48} style={{ objectFit: "contain", height: "auto" }} />
        </div>

        <div style={{ display: "flex", gap: "2rem" }}>
          {[
            { label: "About", href: "#about" },
            { label: "Process", href: "#process" },
            { label: "Invest", href: "#invest" },
            { label: "Portfolio", href: "#portfolio" },
            { label: "Calculator", href: "#calculator" },
            { label: "Contact", href: "#contact" },
          ].map(l => (
            <a key={l.href} href={l.href} className="footer-nav-link">{l.label}</a>
          ))}
        </div>

        <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.8rem" }}>
          © {new Date().getFullYear()} Principles REI. All rights reserved.
        </p>
      </div>

      <style>{`
        .footer-nav-link {
          color: rgba(255,255,255,0.4);
          font-size: 0.82rem;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-nav-link:hover {
          color: #5B99B4;
        }
      `}</style>
    </footer>
  );
}
