import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Scudio.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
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
          <p className="eyebrow">Contact</p>

          <h1>Get in touch.</h1>

          <p>
            For support, questions, feedback, or anything related to Scudio,
            contact us by email.
          </p>

          <div className="support-card">
            <h2>Email</h2>

            <p>
              <a href="mailto:connect@novoken.net">connect@novoken.net</a>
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