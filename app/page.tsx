import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="page">
      <section className="hero">
        <Link href="/" className="brand" aria-label="Scudio home">
          <Image
            src="/scudio-wordmark-light.svg"
            alt="Scudio"
            width={320}
            height={96}
            priority
          />
        </Link>

        <div className="hero-content">
          <p className="eyebrow">Website in progress</p>

          <h1>Your academic journey, all in one place.</h1>

          <p className="subtitle">
            Scudio helps students organize their academic records,
            achievements, projects, experiences, and portfolio.
          </p>

          <div className="actions">
            <Link href="/support" className="button primary">
              Support
            </Link>

            <Link href="/contact" className="button">
              Contact
            </Link>
          </div>
        </div>

        <footer className="footer">
          <span>© 2026 Aayan Baig</span>

          <div className="footer-links">
            <a href="https://app.scudio.org/privacy">Privacy</a>
            <a href="https://app.scudio.org/terms">Terms</a>
          </div>
        </footer>
      </section>
    </main>
  );
}