import { credits } from "@/editions/v2/data/company";
import { credit } from "@/editions/v2/components/PortfolioCredit";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Enquiry from "@/editions/v2/components/Enquiry";
import PortfolioLink from "@/editions/v2/components/PortfolioLink";
import PortfolioZoom from "@/editions/v2/components/PortfolioZoom";
import { projects, type Project } from "@/editions/v2/data/projects";
import { safeJsonLd } from "@/editions/v2/lib/safe-json";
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
  const url = "/v2/projects/" + p.slug;
  const images = ["/v2/social/" + p.slug + ".jpg"];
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

type Plate = Pick<Project, "image" | "alt" | "width" | "height">;
const panoramas: Partial<Record<number, Plate>> = {
  1: {
    image: "/v2/media/gardens.webp",
    width: 1672,
    height: 941,
    alt: "A golden-hour panorama over the gardens and towers of Hiranandani Palace Gardens",
  },
  3: {
    image: "/v2/media/palm-blue-hour.webp",
    width: 1774,
    height: 887,
    alt: "Palm Beach Residency and the shoreline in blue evening light",
  },
};
const secondViews: Partial<Record<number, Plate>> = {
  20: {
    image: "/v2/work/20-view.webp",
    width: 550,
    height: 550,
    alt: "An aerial visualisation of the roof and entrance to 27 East",
  },
  21: {
    image: "/v2/media/west.webp",
    width: 1672,
    height: 941,
    alt: "Upper façade of 72 West in low afternoon light",
  },
  23: {
    image: "/v2/work/23-view.webp",
    width: 550,
    height: 550,
    alt: "The Sayaji Elvira corner elevation illuminated at dusk",
  },
};

function CaseImage({
  project,
  cover = false,
}: {
  project: Project;
  cover?: boolean;
}) {
  return (
    <div className="case-image">
      <Image
        id={cover ? "plate-" + project.slug : undefined}
        style={
          cover ? { viewTransitionName: "arav-" + project.slug } : undefined
        }
        src={project.image}
        alt={project.alt}
        width={project.width}
        height={project.height}
        preload={cover}
        unoptimized
      />
      <PortfolioZoom project={project} key={project.image} />
    </div>
  );
}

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
  const panorama = panoramas[p.id];
  const extra = panorama ? p : secondViews[p.id];
  const showScale = [9, 14, 21].includes(p.id);

  return (
    <main
      id="main"
      className={"case-study case-" + (panorama ? "panorama" : form)}
      data-project={p.id}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(projectSchema(p)) }}
      />
      <article>
        <header className="case-intro">
          <div className="case-heading">
            <Link href="/v2/projects" className="case-back">
              ← All projects
            </Link>
            <h1>{p.name}</h1>
            <p className="case-location">{p.place}</p>
            {showScale && (
              <div className="case-measure">
                <span>{measure}</span>
                <strong>{p.scale}</strong>
              </div>
            )}
          </div>
          <figure
            style={
              { "--plate-ratio": p.width / p.height } as React.CSSProperties
            }
          >
            <CaseImage project={panorama ? { ...p, ...panorama } : p} cover />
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
            {extra && (
              <figure className="case-extra">
                <CaseImage project={{ ...p, ...extra }} />
                <figcaption>
                  <span>{credit(p)}</span>
                  <span>
                    {p.id === 20
                      ? "Aerial view"
                      : p.id === 23
                        ? "Evening view"
                        : p.id === 21
                          ? "Façade detail"
                          : "Elevation"}
                  </span>
                </figcaption>
              </figure>
            )}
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
                    src={"/v2/clients/" + (client + 1) + ".png"}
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
            {p.scale && !showScale && (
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
      </article>
      <nav className="case-follow" aria-label="Explore projects">
        {related && (
          <Link className="case-related" href={"/v2/projects/" + related.slug}>
            <span>Related project</span>
            <span>{related.name} ↗</span>
          </Link>
        )}
        <PortfolioLink className="case-next" slug={next.slug}>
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
                data-plate={next.slug}
                alt={next.alt}
                width={next.width}
                height={next.height}
                unoptimized
              />
            </div>
            <figcaption>{credit(next)}</figcaption>
          </figure>
        </PortfolioLink>
      </nav>
    </main>
  );
}
