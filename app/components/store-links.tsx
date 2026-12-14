import Image from "next/image";

import {
  APP_STORE_URL,
  GOOGLE_PLAY_URL,
} from "@/app/lib/site";

type StoreLinksProps = {
  compact?: boolean;
};

export function StoreLinks({ compact = false }: StoreLinksProps) {
  return (
    <div
      className={`store-links${compact ? " store-links-compact" : ""}`}
      aria-label="Download Scudio"
    >
      <a href={APP_STORE_URL} aria-label="Download Scudio on the App Store">
        <Image
          className="app-store-badge"
          src="/badges/app-store.svg"
          alt="Download on the App Store"
          width={120}
          height={40}
        />
      </a>
      <a href={GOOGLE_PLAY_URL} aria-label="Get Scudio on Google Play">
        <Image
          className="google-play-badge"
          src="/badges/google-play.png"
          alt="Get it on Google Play"
          width={646}
          height={250}
        />
      </a>
    </div>
  );
}

