import { site } from "./data/site";
import { PROJECTS } from "./data/portfolioData";

export default function sitemap() {
  // Navigation targets are sections of this page, and /resume is a redirect.
  return [
    {
      url: site.url,
      images: PROJECTS.map(({ mainImage }) => new URL(mainImage, site.url).href),
    },
  ];
}
