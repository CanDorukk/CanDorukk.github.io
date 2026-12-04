import { LegalPage } from "@/components/legal/LegalPage";
import { legalPages } from "@/data/pages";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

const p = legalPages["cerez-politikasi"];

export const metadata = pageMetadata({
  title: p.title,
  description: p.description,
  path: routes.cookies,
});

export default function Page() {
  return <LegalPage slug="cerez-politikasi" />;
}
