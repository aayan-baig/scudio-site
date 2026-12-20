import { LegalPage } from "@/app/components/legal-page";
import { createPageMetadata } from "@/app/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  socialTitle: "Scudio Privacy Policy",
  description: "How Scudio handles personal information, document processing, sharing, retention and privacy controls.",
  path: "/privacy",
});

export default function Page() {
  return <LegalPage currentPath="/privacy" />;
}
