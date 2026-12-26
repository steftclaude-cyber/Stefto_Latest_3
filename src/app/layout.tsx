import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--f-display", display: "swap", axes: ["opsz"] });
const body = Manrope({ subsets: ["latin"], variable: "--f-body", display: "swap" });

export const metadata: Metadata = {
  title: "Stefto Global | Bookkeeping, VAT and year-end accounts for UK businesses",
  description:
    "Bookkeeping, accounts payable and receivable, VAT, month-end and year-end accounts for UK businesses. Led by an ACCA professional, working UK hours.",
  icons: { icon: "/images/stefto-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
