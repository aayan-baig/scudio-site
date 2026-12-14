import type { Metadata } from "next";
import Link from "next/link";

import { SiteShell } from "@/app/components/site-shell";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The requested Scudio page could not be found.",
};

export default function NotFound() {
  return (
    <SiteShell mainClassName="not-found-main">
      <p className="eyebrow">404</p>
      <h1>That page is not here.</h1>
      <p>
        The address may be incorrect or the page may have moved. You can return
        to Scudio or visit Support.
      </p>
      <div className="not-found-actions">
        <Link href="/" className="button button-primary">
          Return home
        </Link>
        <Link href="/support" className="button">
          Visit support
        </Link>
      </div>
    </SiteShell>
  );
}

