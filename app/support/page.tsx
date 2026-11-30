import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const PRIVACY_URL = "https://app.scudio.org/privacy";
const TERMS_URL = "https://app.scudio.org/terms";
const DELETE_ACCOUNT_URL = "https://app.scudio.org/delete-account";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Scudio.",
  alternates: {
    canonical: "/support",
  },
};

export default function SupportPage() {
  return (
    <main className="site utility-site">
      <header className="site-header">
        <Link href="/" className="brand" aria-label="Scudio home">
          <Image
            src="/scudio-wordmark-light.svg"
            alt="Scudio"
            width={320}
            height={96}
            priority
          />
        </Link>

        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/">Home</Link>
          <a href={PRIVACY_URL}>Privacy</a>
          <a href={TERMS_URL}>Terms</a>
        </nav>
      </header>

      <section className="utility-main">
        <div className="utility-heading">
          <p className="eyebrow">Support</p>

          <h1>How can we help?</h1>

          <p>
            If you need help with your Scudio account, records, documents,
            portfolio, or another part of the app, contact us and we&apos;ll
            help you resolve it.
          </p>
        </div>

        <div className="support-details">
          <div className="support-row">
            <span className="support-label">Email</span>

            <div>
              <a
                className="support-email"
                href="mailto:connect@novoken.net"
              >
                connect@novoken.net
              </a>

              <p>
                Include a short description of the issue and, where relevant,
                the email address associated with your Scudio account.
              </p>
            </div>
          </div>

          <div className="support-row">
            <span className="support-label">Account</span>

            <div>
              <a
                className="support-link"
                href={DELETE_ACCOUNT_URL}
              >
                Request account deletion →
              </a>

              <p>
                Account deletion is available from within Scudio as well as
                through the public deletion page.
              </p>
            </div>
          </div>

          <div className="support-row">
            <span className="support-label">Policies</span>

            <div className="support-policy-links">
              <a href={PRIVACY_URL}>Privacy Policy</a>
              <a href={TERMS_URL}>Terms of Service</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer utility-footer">
        <div className="footer-brand">
          <Link href="/" className="brand compact" aria-label="Scudio home">
            <Image
              src="/scudio-wordmark-light.svg"
              alt="Scudio"
              width={320}
              height={96}
            />
          </Link>

          <span>© 2026 Aayan Baig</span>
        </div>

        <div className="footer-links">
          <Link href="/">Home</Link>
          <Link href="/contact">Contact</Link>
          <a href={PRIVACY_URL}>Privacy</a>
          <a href={TERMS_URL}>Terms</a>
        </div>
      </footer>
    </main>
  );
}