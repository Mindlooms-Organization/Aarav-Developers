import type { Metadata } from "next";
import Portfolio from "@/editions/v1/components/Portfolio";
import { projects } from "@/editions/v1/data/projects";
import { safeJsonLd } from "@/editions/v1/lib/safe-json";
import "./portfolio.css";

const title = "Construction projects | Arav Contracts Limited";
const description =
  "Explore Arav’s work in civil construction, steel fabrication and infrastructure, from residential towers in Mumbai to the Kundali Toll Plaza in Haryana.";
const images = ["/v1/social/projects.jpg"];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/v1/projects" },
  openGraph: { title, description, url: "/v1/projects", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function ProjectsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Arav construction projects",
    description,
    url: "https://arav.group/projects",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.name,
        url: "https://arav.group/projects/" + project.slug,
      })),
    },
  };

  return (
    <main id="main" className="archive">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <Portfolio />
    </main>
  );
}
