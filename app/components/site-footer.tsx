import Image from "next/image";
import Link from "next/link";

import type { PublicPath } from "@/app/components/site-header";

type SiteFooterProps = {
  currentPath?: PublicPath;
};

export function SiteFooter({ currentPath }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-identity">
        <Link href="/" className="brand compact" aria-label="Scudio home">
          <Image
            src="/scudio-wordmark-light.svg"
            alt=""
            width={320}
            height={96}
          />
        </Link>
        <p>
          <span>A product by Novoken</span>
          <span>© 2026 Aayan Baig. All rights reserved.</span>
        </p>
      </div>

      <nav className="footer-links" aria-label="Footer navigation">
        <Link href="/" aria-current={currentPath === "/" ? "page" : undefined}>
          Home
        </Link>
        <Link
          href="/support"
          aria-current={currentPath === "/support" ? "page" : undefined}
        >
          Support
        </Link>
        <Link
          href="/contact"
          aria-current={currentPath === "/contact" ? "page" : undefined}
        >
          Contact
        </Link>
        <Link href="/privacy" aria-current={currentPath === "/privacy" ? "page" : undefined}>Privacy</Link>
        <Link href="/terms" aria-current={currentPath === "/terms" ? "page" : undefined}>Terms</Link>
      </nav>

      <p className="operator-note">
        Scudio is operated under Novoken, an unincorporated brand in India.
        Grievance Officer: Aayan Baig.
      </p>
    </footer>
  );
}

