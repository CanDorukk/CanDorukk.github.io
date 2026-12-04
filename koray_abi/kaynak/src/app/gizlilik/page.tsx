import { LegalPage } from "@/components/legal/LegalPage";
import { legalPages } from "@/data/pages";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const p = legalPages["gizlilik"];

export const metadata = pageMetadata({
  title: p.title,
  description: p.description,
  path: routes.privacy,
});

export default function Page() {
  return <LegalPage slug="gizlilik" />;
}
