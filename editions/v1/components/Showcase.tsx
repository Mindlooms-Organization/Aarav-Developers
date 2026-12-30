import Link from "next/link";
import Image from "next/image";
import PortfolioLink from "./PortfolioLink";
import { credit } from "./PortfolioCredit";
import { projects } from "@/editions/v1/data/projects";
export default function Showcase() {
  return (
    <section id="selected">
      <div className="sectionTitle">
        <h2>Selected projects</h2>
        <Link prefetch={false} className="textLink" href="/v1/projects">
          All {projects.length} projects ↗
        </Link>
      </div>
      {[1, 21, 14].map((id) => {
        const p = projects[id - 1];
        return (
          <article key={id} className={"showcase reveal feature" + id}>
            <div className="facts">
              <p>{p.place}</p>
              <h3>
                <span>{p.name}</span>
              </h3>
              <dl>
                {[
                  ["Project by", p.developer],
                  ["Our scope", id === 14 ? "Steel structure" : p.scope],
                  [id === 14 ? "Height" : "Area", p.scale],
                ].map(([title, body]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{body}</dd>
                  </div>
                ))}
              </dl>
              <PortfolioLink className="textLink" slug={p.slug}>
                View project ↗
              </PortfolioLink>
            </div>
            <figure className="featurePhoto">
              <PortfolioLink slug={p.slug}>
                <Image
                  src={p.image}
                  data-plate={p.slug}
                  width={p.width}
                  height={p.height}
                  alt={p.alt}
                  unoptimized
                />
              </PortfolioLink>
              <figcaption>{credit(p)}</figcaption>
            </figure>
          </article>
        );
      })}
    </section>
  );
}
