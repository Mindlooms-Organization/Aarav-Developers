import Image from "next/image";
import Link from "next/link";
import Hero from "@/editions/v2/components/Hero";
import Assembly from "@/editions/v2/components/Assembly";
import Gallery from "@/editions/v2/components/Gallery";
import PortfolioLink from "@/editions/v2/components/PortfolioLink";
import { Clients } from "@/editions/v2/components/Editorial";
import { projects } from "@/editions/v2/data/projects";
import { company } from "@/editions/v2/data/company";
import { safeJsonLd } from "@/editions/v2/lib/safe-json";
import "../home.css";
import "../journey.css";
const title = "Arav Contracts Limited | Construction contractors in Mumbai";
const description =
  "Discover Arav Group’s three generations of construction experience through residential towers, civil works, industrial fabrication and infrastructure across India.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/v2" },
  openGraph: { url: "/v2", title, description, images: ["/v2/social/home.jpg"] },
};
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

      <section className="family">
        <div className="eyebrow">Arav Contracts Limited</div>
        <p>
          From laying brick to building <em>36 storeys</em> in Andheri,
          construction has been our family’s work for three generations.
        </p>
        <Link href="/v2/about" className="action">
          Our story ↗
        </Link>
      </section>
      <Gallery selection={[projects[20], projects[13], projects[3]]} />
      <section className="panorama">
        <PortfolioLink slug="hiranandani-palace-gardens">
          <Image
            data-plate="hiranandani-palace-gardens"
            src="/v2/media/gardens.webp"
            width={1672}
            height={941}
            unoptimized
            alt="Panvel towers and hills in evening sunlight"
          />
          <div>
            <span className="eyebrow">Panvel · 12,00,000 sq ft</span>
            <h2>Hiranandani Palace Gardens ↗</h2>
            <p className="folio">
              Civil work for Hiranandani Construction · AI visualisation
            </p>
          </div>
        </PortfolioLink>
      </section>
      <Assembly />
      <section className="industry">
        <div className="workshop">
          <Image
            src="/v2/media/fabrication.webp"
            width={1672}
            height={941}
            unoptimized
            alt="A steel connection being assembled inside a fabrication hall"
          />
          <div>
            <div className="eyebrow">Industrial fabrication</div>
            <h2>Steel, at scale.</h2>
            <p>
              In Jejuri, Arav fabricated 2,500 tons of steel for Indiana
              Gratings between October 2019 and December 2020.
            </p>
            <Link className="action" href="/v2/projects/indiana">
              Indiana Gratings ↗
            </Link>
          </div>
        </div>
        <div className="plant">
          <figure>
            <Image
              src="/v2/media/hoist.webp"
              width={890}
              height={1112}
              unoptimized
              alt="Close study of a crane’s pulley and lifting hook"
            />
            <figcaption>Hoist and fabrication hall · AI studies</figcaption>
          </figure>
          <div>
            <h2>On site</h2>
            <p>
              Tower cranes lift steel into position. Concrete pumps carry the
              mix up through the floors. Formwork gives each pour its shape.
            </p>
            <Link className="action" href="/v2/services#machinery">
              Plant &amp; machinery ↗
            </Link>
          </div>
        </div>
      </section>
      <Clients />
    </main>
  );
}
