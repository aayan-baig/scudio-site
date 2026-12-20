import Link from "next/link";
import { SiteShell } from "@/app/components/site-shell";
import legalContent from "@/app/lib/legal-content.json";

type LegalPath = "/privacy" | "/terms";

export function LegalPage({ currentPath }: { currentPath: LegalPath }) {
  const document = currentPath === "/privacy" ? legalContent.privacy : legalContent.terms;
  const relatedPath = currentPath === "/privacy" ? "/terms" : "/privacy";
  const relatedLabel = currentPath === "/privacy" ? "Terms of Service" : "Privacy Policy";

  return (
    <SiteShell currentPath={currentPath} mainClassName="legal-main">
      <article aria-labelledby="legal-title">
        <h1 id="legal-title">{document.title}</h1>
        <p className="legal-date">
          Last updated: <time dateTime={document.effectiveDate}>{document.updated}</time>
          <br />
          Effective date: {document.effectiveDate}
        </p>
        <nav className="legal-contents" aria-labelledby="legal-contents-heading">
          <h2 id="legal-contents-heading">Contents</h2>
          <ol>
            {document.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title.replace(/^\d+\. /, "")}</a>
              </li>
            ))}
          </ol>
        </nav>
        {document.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>{section.title}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </section>
        ))}
        <div className="legal-links">
          <a href={`mailto:${document.privacyContact}`}>{document.privacyContact}</a>
          <a href={legalContent.urls.deletion}>Request account deletion</a>
          <Link href={relatedPath}>{relatedLabel}</Link>
          <a href="#legal-title">Back to top</a>
        </div>
      </article>
    </SiteShell>
  );
}
