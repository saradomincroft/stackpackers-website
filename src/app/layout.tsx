import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stackpackers | Drum and Bass | UK | Melbourne | Australia",
  description:
    "⚡️ A storm in full force, shaking the scene with explosive sets and powerful soundscapes ⛈️",
  keywords:
    "bass music, drum and bass, DJ, dnb, electronic music, music production, Ableton Live, DJ mixes, Melbourne DJ, music events, music festivals, music community, music culture, music industry, music promotion, music marketing, music distribution, music licensing, music publishing, music rights management, music royalties, music streaming, music downloads, music sales, music charts, music awards",
  authors: [{ name: "Sara Catalano" }],

  metadataBase: new URL("https://www.stackpackers.com"),

  applicationName: "Stackpackers",

  appleWebApp: {
    title: "Stackpackers",
  },

  openGraph: {
    title: "Stackpackers | Drum and Bass | UK | Melbourne | Australia",
    description:
      "⚡️ A storm in full force, shaking the scene with explosive sets and powerful soundscapes ⛈️",
    url: "https://stackpackers.com",
    siteName: "Stackpackers | Drum and Bass | UK | Melbourne | Australia",
    images: [
      {
        url: "/img/og.jpg",
        width: 1200,
        height: 630,
        alt: "Stackpackers Open Graph Image",
        type: "image/jpeg",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#030218",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}