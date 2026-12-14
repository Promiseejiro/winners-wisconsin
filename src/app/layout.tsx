import type { Metadata } from "next";
import type { CSSProperties } from "react";
import "./globals.css";

import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { ChurchSettingsProvider } from "@/providers/church-settings-provider";

const siteUrl = "https://www.winnerschapelwi.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Winners Chapel International Wisconsin | Official Church Website",
    template: "%s | Winners Chapel International Wisconsin",
  },
  description:
    "Welcome to Winners Chapel International Wisconsin in Milwaukee. Join us for Sunday worship, prayer and fellowship. Explore our ministries, church events, sermons and plan your visit.",
  applicationName: "Winners Chapel International Wisconsin",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Winners Chapel International Wisconsin",
    title: "Winners Chapel International Wisconsin | Official Church Website",
    description:
      "Join Winners Chapel International Wisconsin in Milwaukee for worship, prayer and fellowship. Discover our service information, ministries, events and sermons.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Winners Chapel International Wisconsin | Official Church Website",
    description:
      "Join us in Milwaukee for worship, prayer and fellowship. Explore service information, ministries, church events and sermons.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const churchStructuredData = {
  "@context": "https://schema.org",
  "@type": "Church",
  name: "Winners Chapel International Wisconsin",
  url: siteUrl,
  description:
    "Winners Chapel International Wisconsin is a Christian church in Milwaukee, Wisconsin. Join us for Sunday worship, prayer and fellowship.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "8159 W Brown Deer Rd",
    addressLocality: "Milwaukee",
    addressRegion: "WI",
    postalCode: "53223",
    addressCountry: "US",
  },
  telephone: "+1-414-368-7753",
  email: "winnerschapelwisconsin@gmail.com",
  sameAs: ["https://www.winnerschapelwi.org"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(churchStructuredData),
          }}
        />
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
