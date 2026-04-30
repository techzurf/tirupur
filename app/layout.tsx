import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BizFinder",
  description: "Find the best businesses near you",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
