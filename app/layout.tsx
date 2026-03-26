import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Capital Dynamics | Real Estate Investing Nationwide",
  description:
    "Capital Dynamics is a nationwide real estate investment company helping property owners sell houses and land with a simple, professional process.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
