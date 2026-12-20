import Image from "next/image";
import Link from "next/link";

import { APP_URL } from "@/app/lib/site";

export type PublicPath = "/" | "/support" | "/contact" | "/privacy" | "/terms";

type SiteHeaderProps = {
  currentPath?: PublicPath;
};

const navigation: Array<{ href: PublicPath; label: string }> = [
  { href: "/", label: "Home" },
  { href: "/support", label: "Support" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteHeader({ currentPath }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Scudio home">
        <Image
          src="/scudio-wordmark-light.svg"
          alt=""
          width={320}
          height={96}
        />
      </Link>

      <nav className="site-nav" aria-label="Main navigation">
        {navigation.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={currentPath === href ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
        <a className="nav-app-link" href={APP_URL}>
          Web app
        </a>
      </nav>
    </header>
  );
}

