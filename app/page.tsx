import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/app/components/json-ld";
import { SiteShell } from "@/app/components/site-shell";
import { StoreLinks } from "@/app/components/store-links";
import {
  APP_STORE_URL,
  APP_URL,
  DELETE_ACCOUNT_URL,
  GOOGLE_PLAY_URL,
  PRIVACY_URL,
  SITE_URL,
  TAGLINE,
  TERMS_URL,
  createPageMetadata,
} from "@/app/lib/site";

export const metadata = createPageMetadata({
  title: `Scudio — ${TAGLINE}`,
  socialTitle: `Scudio — ${TAGLINE}`,
  description:
    "Scudio is a free student workspace for intelligent document processing, Vault, Timeline, Search, and Portfolio across iOS, Android, and the web.",
  path: "/",
  absoluteTitle: true,
});

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#application`,
  name: "Scudio",
  url: SITE_URL,
  applicationCategory: "EducationalApplication",
  applicationSubCategory: "Student records and portfolio",
  operatingSystem: "iOS, iPadOS, Android, Web",
  description:
    "Scudio helps students capture, organize, understand, search, and preserve their school records, documents, progress, and portfolio.",
  featureList: [
    "Intelligent document processing",
    "Vault",
    "Timeline",
    "Search",
    "Portfolio",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    category: "Free",
  },
  installUrl: [APP_STORE_URL, GOOGLE_PLAY_URL],
  sameAs: [APP_STORE_URL, GOOGLE_PLAY_URL, APP_URL],
  author: { "@id": `${SITE_URL}/#organization` },
  copyrightHolder: { "@type": "Person", name: "Aayan Baig" },
};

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

const features = [
  {
    name: "Vault",
    description:
      "Keep school records, documents, certificates, and important work together in a private workspace.",
  },
  {
    name: "Intelligent document processing",
    description:
      "Scudio reads supported documents, organizes useful details, and keeps the original. Review and correct details when needed.",
  },
  {
    name: "Timeline",
    description:
      "See exams, projects, experiences, and achievements in the order they happened.",
  },
  {
    name: "Search",
    description:
      "Find saved records and documents when you need them without sorting through scattered files.",
  },
  {
    name: "Portfolio",
    description:
      "Choose saved work, shape a focused portfolio, and export it as a PDF when you are ready.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={softwareApplicationJsonLd} />
      <SiteShell currentPath="/">
        <section className="intro" aria-labelledby="intro-title">
          <div className="intro-copy">
            <p className="eyebrow">A product by Novoken</p>
            <h1 id="intro-title">
              Your school journey.
              <span className="intro-tagline">In one place.</span>
            </h1>
            <p className="intro-description">
              Scudio helps students capture, organize, understand, and preserve
              their educational journey—from everyday documents to long-term
              milestones and portfolio work.
            </p>
            <p className="availability">
              Free for students. Available on iOS, Android, and the web.
            </p>
            <StoreLinks />
            <div className="intro-actions">
              <a href={APP_URL} className="button button-primary">
                Open the web app
              </a>
              <Link href="/support" className="button">
                Get support
              </Link>
            </div>
          </div>

          <figure className="phone-composition">
            <div className="phone phone-primary">
              <Image
                src="/screenshots/home.png"
                alt="Scudio Home screen showing a student workspace"
                fill
                sizes="(max-width: 640px) 55vw, 310px"
                className="phone-image"
                preload
              />
            </div>
            <div className="phone-side-column">
              <div className="phone phone-secondary">
                <Image
                  src="/screenshots/vault.png"
                  alt="Scudio Vault screen with organized records"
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
            <figcaption className="visually-hidden">
              Genuine Scudio application screens for Home, Vault, and
              Portfolio.
            </figcaption>
          </figure>
        </section>

        <section className="journey" aria-labelledby="journey-title">
          <div className="journey-intro">
            <p className="eyebrow">One connected journey</p>
            <h2 id="journey-title">From documents to a complete school story.</h2>
            <p>
              Scudio brings records and progress together so you can understand
              what you have done, find it again, and preserve it for what comes
              next.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature, index) => (
              <article key={feature.name}>
                <span className="feature-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{feature.name}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="workflow" aria-labelledby="workflow-title">
          <div>
            <p id="workflow-title" className="eyebrow">
              A simple, focused workflow
            </p>
            <p className="workflow-note">
              Automated suggestions remain yours to review and correct.
            </p>
          </div>
          <ol>
            <li><FolderIcon /><span>Open</span></li>
            <li className="workflow-arrow" aria-hidden="true">→</li>
            <li><ScanIcon /><span>Scan</span></li>
            <li className="workflow-arrow" aria-hidden="true">→</li>
            <li><ReviewIcon /><span>Review</span></li>
            <li className="workflow-arrow" aria-hidden="true">→</li>
            <li><SaveIcon /><span>Save</span></li>
          </ol>
        </section>

        <section className="control" aria-labelledby="control-title">
          <div className="control-mark" aria-hidden="true"><span /></div>
          <div>
            <h2 id="control-title">You keep control over your records.</h2>
            <p>
              Your workspace is private by default. Review the{" "}
              <a href={PRIVACY_URL}>Privacy Policy</a> and{" "}
              <a href={TERMS_URL}>Terms of Service</a>, get help through{" "}
              <Link href="/support">Support</Link>, or{" "}
              <a href={DELETE_ACCOUNT_URL}>request account deletion</a>.
            </p>
          </div>
        </section>

        <section className="download-panel" aria-labelledby="download-title">
          <div>
            <p className="eyebrow">Start with Scudio</p>
            <h2 id="download-title">Your journey is yours to keep.</h2>
            <p>
              Download Scudio for iOS or Android, or continue in your browser.
              Scudio is free for students.
            </p>
          </div>
          <div className="download-actions">
            <StoreLinks compact />
            <a href={APP_URL} className="button">Use Scudio on the web</a>
          </div>
        </section>
      </SiteShell>
    </>
  );
}

