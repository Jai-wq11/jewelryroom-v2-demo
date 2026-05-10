import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AppProvider, ToastDock } from "@/components/AppProvider";
import { ChangelogDrawer } from "@/components/v2/ChangelogDrawer";
import { LiveBidSimulator } from "@/components/auction/LiveBidSimulator";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JewelryRoom v2 — Client Demo",
  description: "Interactive preview of the JewelryRoom v2 rebuild. Inline annotations map every change back to the v2 review document.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} h-full antialiased`}>
      <head>
        <style>{`
          :root { font-family: var(--font-inter), system-ui, sans-serif; }
          h1, h2, h3, h4, h5 { font-family: var(--font-serif), Georgia, serif; }
        `}</style>
      </head>
      <body className="min-h-full bg-ivory text-onyx">
        <AppProvider>
          {children}
          <LiveBidSimulator />
          <ChangelogDrawer />
          <ToastDock />
        </AppProvider>
      </body>
    </html>
  );
}
