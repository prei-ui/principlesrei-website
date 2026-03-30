import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Principles REI | Real Estate Investment Partner",
  description: "Atlanta-based real estate investment company specializing in distressed properties, wholesale deals, fix & flip, and creative financing strategies.",
  openGraph: {
    title: "Principles REI | Real Estate Investment Partner",
    description: "Partner with Principles REI for exclusive off-market investment opportunities across Atlanta and the Southeastern US.",
    type: "website",
    url: "https://principlesrei.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
