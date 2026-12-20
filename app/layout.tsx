import type { Metadata, Viewport } from "next";

import { JsonLd } from "@/app/components/json-ld";
import {
  ANDROID_PACKAGE,
  APP_STORE_ID,
  APP_STORE_URL,
  APP_URL,
  GOOGLE_PLAY_URL,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE_ALT,
  SOCIAL_IMAGE_PATH,
  TAGLINE,
} from "@/app/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: "Aayan Baig", url: SITE_URL }],
  creator: "Aayan Baig",
  publisher: "Novoken",
  category: "education",
  title: {
    default: `${SITE_NAME} — ${TAGLINE}`,
    template: "%s | Scudio",
  },
  description:
    "Scudio helps students capture, organize, understand, and preserve their school journey with intelligent document processing, Vault, Timeline, Search, and Portfolio.",
  alternates: {
    canonical: "/",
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
  openGraph: {
    title: `${SITE_NAME} — ${TAGLINE}`,
    description:
      "A free student workspace for school records, documents, progress, search, and portfolios.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: SOCIAL_IMAGE_ALT,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${TAGLINE}`,
    description:
      "A free student workspace for school records, documents, progress, search, and portfolios.",
    images: [
      {
        url: SOCIAL_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: SOCIAL_IMAGE_ALT,
      },
    ],
  },
  itunes: {
    appId: APP_STORE_ID,
    appArgument: APP_URL,
  },
  appLinks: {
    ios: {
      url: APP_STORE_URL,
      app_store_id: APP_STORE_ID,
      app_name: SITE_NAME,
    },
    android: {
      package: ANDROID_PACKAGE,
      app_name: SITE_NAME,
      url: GOOGLE_PLAY_URL,
    },
    web: {
      url: APP_URL,
      should_fallback: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#f6f5f1",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Novoken",
  url: SITE_URL,
  description:
    "Scudio is a product of Novoken, an unincorporated operating brand in India.",
  logo: `${SITE_URL}/icon.png`,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Privacy and grievance",
    email: "privacy@novoken.net",
  },
  sameAs: [APP_STORE_URL, GOOGLE_PLAY_URL],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  description: TAGLINE,
  inLanguage: "en-US",
  publisher: {
    "@id": `${SITE_URL}/#organization`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        {children}
      </body>
    </html>
  );
}
