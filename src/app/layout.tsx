import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ChurchSettingsProvider } from "@/providers/church-settings-provider";

export const metadata: Metadata = {
  title: "Winners Chapel International Wisconsin | Milwaukee WI",
  description:
    "Located at 8159 W Brown Deer Road, Milwaukee, 53223 Religious organization. Time: 9:00 AM – 11:00 AM (CST) 📍 Venue: 8159 W Brown Deer Road, Milwaukee, WI 53223.",
};

const fontVariables: CSSProperties = {
  "--font-inter": "Arial, Helvetica, sans-serif",
  "--font-cormorant": "Georgia, 'Times New Roman', serif",
} as CSSProperties;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={fontVariables} className="antialiased bg-transparent">
        <ChurchSettingsProvider>
          <Header />
          <main className="max-w-screen overflow-hidden">{children}</main>
          <div id="modal-root" />
          <Footer />
        </ChurchSettingsProvider>
      </body>
    </html>
  );
}
