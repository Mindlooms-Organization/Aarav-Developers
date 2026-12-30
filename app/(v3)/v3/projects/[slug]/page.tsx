import { credits } from "@/editions/v3/data/company";
import { credit } from "@/editions/v3/components/PortfolioCredit";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Enquiry from "@/editions/v3/components/Enquiry";
import PortfolioZoom from "@/editions/v3/components/PortfolioZoom";
import { projects, type Project } from "@/editions/v3/data/projects";
import { safeJsonLd } from "@/editions/v3/lib/safe-json";
import "../portfolio.css";

type Props = { params: Promise<{ slug: string }> };

function padId(id: number) {
  return String(id).padStart(2, "0");
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function readProject({ params }: Props) {
  const { slug } = await params;
  const item = projects.find((p) => p.slug === slug);
  if (!item) notFound();
  return item;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await readProject(props);
  const title = p.name + " | Arav Contracts Limited";
  const url = "/v3/projects/" + p.slug;
  const images = ["/v3/social/" + p.slug + ".jpg"];
  return {
    title: { absolute: title },
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { title, description: p.summary, url, images },
    twitter: {
      card: "summary_large_image",
      title,
      description: p.summary,
      images,
    },
  };
}

function projectSchema(p: Project) {
  const url = "https://arav.group/projects/" + p.slug;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: p.name,
        url,
        description: p.summary,
        mainEntity: {
          "@type": "Service",
          name: p.name + " — " + p.scope,
          serviceType: p.category,
          description: p.summary,
          image: "https://arav.group" + p.image,
          areaServed: { "@type": "Place", name: p.place },
          provider: {
            "@type": "Organization",
            name: "Arav Contracts Limited",
            url: "https://arav.group/",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://arav.group/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://arav.group/projects",
          },
          { "@type": "ListItem", position: 3, name: p.name, item: url },
        ],
      },
    ],
  };
}

const otherViews: Record<number, string> = {
  20: "An aerial visualisation of the roof and entrance to 27 East",
  23: "The Sayaji Elvira corner elevation illuminated at dusk",
};

export default async function ProjectPage(props: Props) {
  const p = await readProject(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const peers = projects.filter((item) => item !== p && item !== next);
  const related =
    peers.find((item) => item.developer === p.developer) ||
    peers.find((item) => item.category === p.category);
  const client = credits.findIndex(
    (id) =>
      projects.find((entry) => entry.id === id)?.developer === p.developer,
  );
  const form =
    p.height > p.width * 1.08
      ? "tower"
      : p.width > p.height * 1.1
        ? "landscape"
        : "square";
  const measure =
    p.category === "Fabrication"
      ? "Production"
      : p.scale.endsWith(" m")
        ? "Structure height"
        : "Project area";
  const extra = otherViews[p.id];

  return (
    <main id="main" className={"case-study case-" + form}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(projectSchema(p)) }}
      />
      <article>
        <header className="case-intro">
          <div className="case-heading">
            <Link href="/v3/projects" className="case-back">
              ← All projects
            </Link>
            <h1>{p.name}</h1>
            <p className="case-location">{p.place}</p>
          </div>
          <figure>
            <div className="case-image">
              <Image
                src={p.image}
                alt={p.alt}
                width={p.width}
                height={p.height}
                preload
                sizes={
                  form === "landscape"
                    ? "(max-width: 840px) 100vw, 80vw"
                    : "(max-width: 840px) 90vw, 44vw"
                }
              />
              <PortfolioZoom project={p} key={p.id} />
            </div>
            <figcaption>
              <span>{credit(p)}</span>
              <span>
                {p.category} &nbsp; / &nbsp; {padId(p.id)}
              </span>
            </figcaption>
          </figure>
        </header>
        <section className="case-record" aria-label="Construction scope">
          <div>
            <p>{p.summary}</p>
            <Enquiry label="Discuss a similar project" project={p.name} />
          </div>
          <dl>
            <div>
              <dt>Project by</dt>
              <dd>
                {p.developer}
                {client !== -1 && (
                  <Image
                    src={"/v3/clients/" + (client + 1) + ".png"}
                    alt=""
                    width={130}
                    height={60}
                    unoptimized
                  />
                )}
              </dd>
            </div>
            <div>
              <dt>Arav’s role</dt>
              <dd>{p.scope}</dd>
            </div>
            {p.scale && (
              <div>
                <dt>{measure}</dt>
                <dd>{p.scale}</dd>
              </div>
            )}
            <div>
              <dt>Profile status</dt>
              <dd>{p.status}</dd>
            </div>
          </dl>
        </section>
        {extra && (
          <figure className="case-extra">
            <div className="case-image">
              <Image
                src={"/v3/work/" + p.id + "-view.webp"}
                width={550}
                height={550}
                alt={extra}
                unoptimized
              />
              <PortfolioZoom
                project={{
                  ...p,
                  image: "/v3/work/" + p.id + "-view.webp",
                  width: 550,
                  height: 550,
                  alt: extra,
                }}
              />
            </div>
            <figcaption>
              <span>Architectural visualisation</span>
              <span>{p.id === 20 ? "Aerial view" : "Evening view"}</span>
            </figcaption>
          </figure>
        )}
      </article>
      <nav className="case-follow" aria-label="Explore projects">
        {related && (
          <Link className="case-related" href={"/v3/projects/" + related.slug}>
            <span>Related project</span>
            <span>{related.name} ↗</span>
          </Link>
        )}
        <Link className="case-next" href={"/v3/projects/" + next.slug}>
          <div>
            <span className="eyebrow">Next project</span>
            <h2>
              {next.name} <span aria-hidden="true">↗</span>
            </h2>
            <span>{next.place}</span>
          </div>
          <figure>
            <div>
              <Image
                src={next.image}
                alt={next.alt}
                width={next.width}
                height={next.height}
                sizes="(max-width: 720px) 78vw, 32vw"
              />
            </div>
            <figcaption>{credit(next)}</figcaption>
          </figure>
        </Link>
      </nav>
    </main>
  );
}
