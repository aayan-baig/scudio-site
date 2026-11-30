import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const PRIVACY_URL = "https://app.scudio.org/privacy";
const TERMS_URL = "https://app.scudio.org/terms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Scudio.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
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
          <Link href="/support">Support</Link>
          <a href={PRIVACY_URL}>Privacy</a>
          <a href={TERMS_URL}>Terms</a>
        </nav>
      </header>

      <section className="utility-main">
        <div className="utility-heading">
          <p className="eyebrow">Contact</p>

          <h1>Get in touch.</h1>

          <p>
            Questions, feedback, support, or anything else related to Scudio
            can be sent directly by email.
          </p>
        </div>

        <div className="contact-address">
          <span>Email</span>

          <a href="mailto:connect@novoken.net">
            connect@novoken.net
          </a>
        </div>

        <p className="contact-note">
          For account or product issues, you can also visit{" "}
          <Link href="/support">Scudio Support</Link>.
        </p>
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
          <Link href="/support">Support</Link>
          <a href={PRIVACY_URL}>Privacy</a>
          <a href={TERMS_URL}>Terms</a>
        </div>
      </footer>
    </main>
  );
}