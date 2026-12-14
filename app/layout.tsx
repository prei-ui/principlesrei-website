import type { Metadata } from "next";

// The home page itself is public/home.html (see next.config.ts). This layout only wraps the not-found page.
export const metadata: Metadata = {
  title: "Principles REI | Metro Atlanta Real Estate Investors",
  description: "Principles REI buys, renovates and sells homes across metro Atlanta, working with agents, buyers and investors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#08121C", color: "#F4EFE6", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
