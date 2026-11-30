import Image from "next/image";
import Link from "next/link";

const APP_URL = "https://app.scudio.org";
const PRIVACY_URL = "https://app.scudio.org/privacy";
const TERMS_URL = "https://app.scudio.org/terms";
const DELETE_ACCOUNT_URL = "https://app.scudio.org/delete-account";

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3.5 7A1.5 1.5 0 0 1 5 5.5h4.2l2 2H19A1.5 1.5 0 0 1 20.5 9v9A1.5 1.5 0 0 1 19 19.5H5A1.5 1.5 0 0 1 3.5 18V7Z" />
    </svg>
  );
}

function ScanIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M16 3h3a2 2 0 0 1 2 2v3" />
      <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

function ReviewIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 2.5 2.5L16 9" />
    </svg>
  );
}

function SaveIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h12l2 2v16H5V3Z" />
      <path d="M8 3v6h8V3" />
      <path d="M8 21v-7h8v7" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="site">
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
          <Link href="/support">Support</Link>
          <a href={PRIVACY_URL}>Privacy</a>
          <a href={TERMS_URL}>Terms</a>
        </nav>
      </header>

      <section className="intro">
        <div className="intro-copy">
          <h1>Your academic journey, all in one place.</h1>

          <p className="intro-description">
            Keep your records, documents, achievements, projects, and portfolio
            work organized from everyday schoolwork to long-term milestones.
          </p>

          <div className="intro-actions">
            <a href={APP_URL} className="button button-primary">
              Open Scudio
            </a>

            <Link href="/support" className="button">
              Support
            </Link>
          </div>
        </div>

        <div className="phone-composition" aria-label="Scudio app screenshots">
          <div className="phone phone-primary">
            <Image
              src="/screenshots/home.png"
              alt="Scudio Home screen"
              fill
              sizes="(max-width: 640px) 55vw, 310px"
              className="phone-image"
              priority
            />
          </div>

          <div className="phone-side-column">
            <div className="phone phone-secondary">
              <Image
                src="/screenshots/vault.png"
                alt="Scudio Vault screen"
                fill
                sizes="(max-width: 640px) 28vw, 150px"
                className="phone-image"
              />
            </div>

            <div className="phone phone-secondary">
              <Image
                src="/screenshots/portfolio.png"
                alt="Scudio Portfolio screen"
                fill
                sizes="(max-width: 640px) 28vw, 150px"
                className="phone-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="journey">
        <div className="journey-intro">
          <h2>From documents to a complete academic story.</h2>

          <p>
            Scudio brings your academic life together so you can preserve your
            records, understand your progress over time, and turn what you have
            done into something useful.
          </p>
        </div>

        <div className="journey-flow">
          <article>
            <div className="journey-heading">
              <h3>Vault</h3>
              <span aria-hidden="true">→</span>
            </div>

            <p>
              Keep academic records, documents, certificates, and other
              important work together.
            </p>
          </article>

          <article>
            <div className="journey-heading">
              <h3>Timeline</h3>
              <span aria-hidden="true">→</span>
            </div>

            <p>
              See exams, projects, experiences, and achievements in the order
              they happened.
            </p>
          </article>

          <article>
            <div className="journey-heading">
              <h3>Portfolio</h3>
            </div>

            <p>
              Bring selected work together into a portfolio you can shape and
              share.
            </p>
          </article>
        </div>
      </section>

      <section className="workflow" aria-labelledby="workflow-title">
        <p id="workflow-title" className="eyebrow">
          A simple, focused workflow
        </p>

        <ol>
          <li>
            <FolderIcon />
            <span>Open</span>
          </li>

          <li className="workflow-arrow" aria-hidden="true">
            →
          </li>

          <li>
            <ScanIcon />
            <span>Scan</span>
          </li>

          <li className="workflow-arrow" aria-hidden="true">
            →
          </li>

          <li>
            <ReviewIcon />
            <span>Review</span>
          </li>

          <li className="workflow-arrow" aria-hidden="true">
            →
          </li>

          <li>
            <SaveIcon />
            <span>Save</span>
          </li>
        </ol>
      </section>

      <section className="control">
        <div className="control-mark" aria-hidden="true">
          <span />
        </div>

        <div>
          <h2>You keep control over your records.</h2>

          <p>
            Your information remains yours. Review our{" "}
            <a href={PRIVACY_URL}>Privacy Policy</a> and{" "}
            <a href={TERMS_URL}>Terms</a>, get help through{" "}
            <Link href="/support">Support</Link>, or{" "}
            <a href={DELETE_ACCOUNT_URL}>delete your account</a>.
          </p>
        </div>
      </section>

      <footer className="site-footer">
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
          <Link href="/support">Support</Link>
          <a href={PRIVACY_URL}>Privacy</a>
          <a href={TERMS_URL}>Terms</a>
          <Link href="/contact">Contact</Link>
        </div>
      </footer>
    </main>
  );
}