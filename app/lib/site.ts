import type { Metadata } from "next";
import legalContent from "./legal-content.json";

export const SITE_URL = "https://www.scudio.org";
export const APP_URL = "https://app.scudio.org";
export const APP_STORE_URL =
  "https://apps.apple.com/us/app/scudio/id6837644066";
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=org.scudio.app";
export const PRIVACY_URL = legalContent.urls.privacy;
export const TERMS_URL = legalContent.urls.terms;
export const DELETE_ACCOUNT_URL = legalContent.urls.deletion;
export const SUPPORT_EMAIL = "connect@novoken.net";
export const APP_STORE_ID = "6837644066";
export const ANDROID_PACKAGE = "org.scudio.app";

export const SITE_NAME = "Scudio";
export const TAGLINE = "Your school journey. In one place.";
export const SOCIAL_IMAGE_PATH = "/opengraph-image";
export const SOCIAL_IMAGE_ALT =
  "Scudio — Your school journey. In one place.";

type PageMetadataOptions = {
  title: string;
  socialTitle: string;
  description: string;
  path: "/" | "/support" | "/contact" | "/privacy" | "/terms";
  absoluteTitle?: boolean;
};

export function createPageMetadata({
  title,
  socialTitle,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const url = new URL(path, SITE_URL).toString();

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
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
      title: socialTitle,
      description,
      images: [
        {
          url: SOCIAL_IMAGE_PATH,
          width: 1200,
          height: 630,
          alt: SOCIAL_IMAGE_ALT,
        },
      ],
    },
  };
}

