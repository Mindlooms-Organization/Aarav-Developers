import Image from "next/image";
import Link from "next/link";
import Hero from "@/editions/v3/components/Hero";
import Motion from "@/editions/v3/components/Motion";
import Material from "@/editions/v3/components/Material";
import Capabilities from "@/editions/v3/components/Capabilities";
import { Clients, Scale } from "@/editions/v3/components/Editorial";
import { projects } from "@/editions/v3/data/projects";
import { company } from "@/editions/v3/data/company";
import { safeJsonLd } from "@/editions/v3/lib/safe-json";
import "../home.css";
const title = "Arav Contracts Limited | Construction contractors in Mumbai";
const description =
  "Discover Arav Group’s three generations of construction experience through residential towers, civil works, industrial fabrication and infrastructure across India.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/v3" },
  openGraph: { url: "/v3", title, description, images: ["/v3/social/home.jpg"] },
};
const statement =
  "Three generations of our family have worked in construction, from the first courses of masonry to the towers of Mumbai.";
const selected = [1, 14, 21, 9, 3];
export default function Home() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd({
            "@context": "https://schema.org",
            "@type": "GeneralContractor",
            name: company.name,
            url: "https://arav.group",
            logo: "https://arav.group/media/arav.svg",
            parentOrganization: {
              "@type": "Organization",
              name: company.group,
              foundingDate: company.founded,
              founder: { "@type": "Person", name: company.founder },
            },
            address: company.office,
            telephone: company.phone,
            email: company.email,
          }),
        }}
      />
      <Hero />
      <Motion />
      <section className="origins" id="origin">
        <div className="eyebrow">
          Arav Contracts Limited &nbsp; / &nbsp; Mumbai, India
        </div>
        <h2 className="statement">
          {statement.split(" ").map((word, i) => (
            <span key={i}>{word} </span>
          ))}
        </h2>
        <div className="pair">
          <Image
            src="/v3/media/steel-bay.webp"
            alt="Editorial steel detail"
            width={570}
            height={670}
            unoptimized
          />
          <Image
            src="/v3/media/concrete-study.webp"
            alt="Concrete material study"
            width={770}
            height={530}
            unoptimized
          />
        </div>
        <div className="introCopy">
          <small>Steel and concrete · AI material studies</small>
          <p>
            As the family-owned contracting division of Arav Group, we undertake
            civil construction, steel fabrication and turnkey work for
            developers and infrastructure teams across India.
          </p>
        </div>
      </section>
      <section className="works" id="works">
        <div className="worksHead">
          <h2>
            Selected <em>works</em>
          </h2>
          <Link prefetch={false} className="action" href="/v3/projects">
            View all 25 projects ↗
          </Link>
        </div>
        <div className="plates">
          {selected.map((id, i) => {
            const p = projects[id - 1];
            return (
              <article key={id} className={"plate scene" + id}>
                <Link prefetch={false} href={"/v3/projects/" + p.slug}>
                  <div className="exposure">
                    <Image
                      alt={p.alt}
                      src={id === 1 ? "/v3/media/gardens.webp" : p.image}
                      fill
                      unoptimized
                    />
                  </div>
                  <div className="workCopy">
                    <div className="eyebrow">
                      0{i + 1} &nbsp; / &nbsp; {p.place}
                    </div>
                    <h3>
                      {id === 9 ? "Gagan Nu-Life" : p.name} <span>↗</span>
                    </h3>
                    <p>
                      {id === 14 ? "Steel structure" : p.scope} · {p.scale}
                    </p>
                    <p>{p.developer}</p>
                    <div className="folio">AI-assisted visualisation</div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
        <Link prefetch={false} className="action" href="/v3/projects">
          Complete project archive ↗
        </Link>
      </section>
      <section className="inheritance">
        <Material />
        <div>
          <span className="eyebrow">Our story &nbsp; / &nbsp; Since 1970</span>
          <h2>
            It began with <em>a mason.</em>
          </h2>
          <p>
            Our founder, Late Shri Harji Kanji Mavani, began as a mason. The
            family went on to organise site labour, supply materials and take
            responsibility for entire builds.
          </p>
          <Link prefetch={false} className="action" href="/v3/about">
            Meet the family business ↗
          </Link>
        </div>
      </section>
      <Capabilities />
      <Scale />
      <Clients />
    </main>
  );
}
