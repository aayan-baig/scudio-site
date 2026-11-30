import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.scudio.org"),
  title: {
    default: "Scudio",
    template: "%s | Scudio",
  },
  description:
    "Organize your academic records, achievements, projects, experiences, and portfolio in one place.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Scudio",
    description: "Your academic journey, all in one place.",
    url: "https://www.scudio.org",
    siteName: "Scudio",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f5f1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}