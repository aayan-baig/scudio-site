import type { ReactNode } from "react";

import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader, type PublicPath } from "@/app/components/site-header";

type SiteShellProps = {
  currentPath?: PublicPath;
  children: ReactNode;
  mainClassName?: string;
};

export function SiteShell({
  currentPath,
  children,
  mainClassName,
}: SiteShellProps) {
  return (
    <div className="site site-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <SiteHeader currentPath={currentPath} />
      <main id="main-content" className={mainClassName} tabIndex={-1}>
        {children}
      </main>
      <SiteFooter currentPath={currentPath} />
    </div>
  );
}

