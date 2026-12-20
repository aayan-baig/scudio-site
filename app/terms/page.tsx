import { LegalPage } from "@/app/components/legal-page";
import { createPageMetadata } from "@/app/lib/site";

export const metadata = createPageMetadata({
  title: "Terms of Service",
  socialTitle: "Scudio Terms of Service",
  description: "Scudio Terms of Service for accounts, documents and sharing.",
  path: "/terms",
});

export default function Page() {
  return <LegalPage currentPath="/terms" />;
}
