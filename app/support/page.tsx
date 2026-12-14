import Link from "next/link";

import { SiteShell } from "@/app/components/site-shell";
import {
  DELETE_ACCOUNT_URL,
  PRIVACY_URL,
  SUPPORT_EMAIL,
  TERMS_URL,
  createPageMetadata,
} from "@/app/lib/site";

export const metadata = createPageMetadata({
  title: "Support",
  socialTitle: "Scudio Support",
  description:
    "Get help with your Scudio account, school records, documents, search, Timeline, Vault, or Portfolio.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <SiteShell currentPath="/support" mainClassName="utility-main">
      <div className="utility-heading">
        <p className="eyebrow">Support</p>
        <h1>How can we help?</h1>
        <p>
          If you need help with your Scudio account, records, documents,
          search, Timeline, Vault, Portfolio, or another part of the app,
          contact us and we will help you resolve it.
        </p>
      </div>
      <div className="support-details">
        <div className="support-row">
          <span className="support-label">Email</span>
          <div>
            <a className="support-email" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
            <p>
              Include a short description and, where relevant, the email
              associated with your Scudio account. Do not send passwords,
              verification codes, or private documents.
            </p>
          </div>
        </div>
        <div className="support-row">
          <span className="support-label">Account</span>
          <div>
            <a className="support-link" href={DELETE_ACCOUNT_URL}>
              Request account deletion <span aria-hidden="true">→</span>
            </a>
            <p>
              Account deletion is available from within Scudio and through the
              public deletion page.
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
        <p className="support-contact-note">
          For general questions or feedback, visit the{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </div>
    </SiteShell>
  );
}

