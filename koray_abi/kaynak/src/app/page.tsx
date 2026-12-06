import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { FeaturedCategories } from "@/components/sections/FeaturedCategories";
import { Hero } from "@/components/sections/Hero";
import { Listings } from "@/components/sections/Listings";
import { ServicesBlock } from "@/components/sections/ServicesBlock";
import { VideoStrip } from "@/components/sections/VideoStrip";
import { site } from "@/data/site";
import { routes } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";
import { seo } from "@/data/seo";

export const metadata = {
  ...pageMetadata({ description: seo.home.description, path: routes.home }),
  title: { absolute: `${seo.home.title} | ${site.brand.full}` },
};

/** Bölüm sırası Demo 6 ile aynı. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesBlock />
      <FeaturedCategories />
      <VideoStrip />
      <Listings />
      <AboutTeaser />
    </>
  );
}
