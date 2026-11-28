import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Scudio.",
  alternates: {
    canonical: "/support",
  },
};

export default function SupportPage() {
  return (
    <main className="page">
      <section className="content-shell">
        <header className="topbar">
          <Link href="/" className="brand compact" aria-label="Scudio home">
            <Image
              src="/scudio-wordmark-light.svg"
              alt="Scudio"
              width={320}
              height={96}
              priority
            />
          </Link>
        </header>

        <div className="content">
          <p className="eyebrow">Support</p>

          <h1>How can we help?</h1>

          <p>
            If you need help with your Scudio account, records, documents,
            portfolio, or another part of the app, contact us and we&apos;ll
            help you resolve it.
          </p>

          <div className="support-card">
            <h2>Email support</h2>

            <p>
              Contact us at{" "}
              <a href="mailto:connect@novoken.net">connect@novoken.net</a>.
            </p>

            <p className="muted">
              Include a short description of the issue and, where relevant,
              the email address associated with your Scudio account.
            </p>
          </div>
        </div>

        <footer className="footer">
          <Link href="/">Home</Link>

          <div className="footer-links">
            <a href="https://app.scudio.org/privacy">Privacy</a>
            <a href="https://app.scudio.org/terms">Terms</a>
          </div>
        </footer>
      </section>
    </main>
  );
}