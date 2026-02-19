import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SunPeak Solar — Power Your Home with Sunshine",
  description:
    "SunPeak Solar offers premium residential and commercial solar panel installation. Save up to 80% on electricity bills with clean, renewable energy. Get your free quote today.",
  keywords: "solar panels, solar installation, solar energy, residential solar, commercial solar, solar quotes",
  openGraph: {
    title: "SunPeak Solar — Power Your Home with Sunshine",
    description: "Save up to 80% on electricity bills with SunPeak Solar installations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
