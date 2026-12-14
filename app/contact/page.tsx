import Link from "next/link";

import { SiteShell } from "@/app/components/site-shell";
import { SUPPORT_EMAIL, createPageMetadata } from "@/app/lib/site";

export const metadata = createPageMetadata({
  title: "Contact",
  socialTitle: "Contact Scudio",
  description:
    "Contact Scudio for product questions, feedback, support, privacy inquiries, or collaboration discussions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <SiteShell currentPath="/contact" mainClassName="utility-main">
      <div className="utility-heading">
        <p className="eyebrow">Contact</p>
        <h1>Get in touch.</h1>
        <p>
          Questions, feedback, support, or anything else related to Scudio can
          be sent directly by email.
        </p>
      </div>
      <div className="contact-details">
        <div className="contact-address">
          <span>Email</span>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </div>
        <p className="contact-note">
          For account or product issues, you can also visit{" "}
          <Link href="/support">Scudio Support</Link>. Please do not send
          passwords, verification codes, or private school documents by email.
        </p>
      </div>
    </SiteShell>
  );
}

