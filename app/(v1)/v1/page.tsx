import Image from "next/image";
import Link from "next/link";
import Concrete from "@/editions/v1/components/Concrete";
import Hero from "@/editions/v1/components/Hero";
import Journey from "@/editions/v1/components/Journey";
import Showcase from "@/editions/v1/components/Showcase";
import Enquiry from "@/editions/v1/components/Enquiry";
import Reveal from "@/editions/v1/components/Reveal";
import { Clients } from "@/editions/v1/components/Editorial";

import { company } from "@/editions/v1/data/company";
import { safeJsonLd } from "@/editions/v1/lib/safe-json";
import "../home.css";
import "../features.css";

const title = "Arav Contracts Limited | Construction contractors in Mumbai";
const description =
  "Discover Arav Group’s three generations of construction experience through residential towers, civil works, industrial fabrication and infrastructure across India.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/v1" },
  openGraph: { url: "/v1", title, description, images: ["/v1/social/home.jpg"] },
};
export default function Home() {
  return (
    <main id="main" className="home">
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
      <Reveal />
      <Hero />
      <Clients />
      <section className="studio reveal">
        <div>
          <p className="eyebrow">About Arav</p>
          <h2>
            From a mason’s first course of bricks to high-rise construction.
          </h2>
          <p>
            Our founder, Shri Harji Kanji Mavani, began as a mason. Today, the
            third generation of our family works with developers across India
            through Arav Contracts Limited.
          </p>
          <Link prefetch={false} className="textLink" href="/v1/about">
            Meet Arav ↗
          </Link>
        </div>
        <div className="blocks">
          <div>
            <Image
              src="/v1/media/mason.webp"
              unoptimized
              fill
              alt="Brick material study rendered in Blender"
            />
            <strong>1970</strong>
            <span>Our family’s start in construction</span>
          </div>
          <div>
            <strong>55 m</strong>
            <i aria-hidden />
            <span>Steel structure at Kundali Toll Plaza</span>
          </div>
          <div>
            <strong>
              12,00,000 <small>sq ft</small>
            </strong>
            <span>Project area at Hiranandani Palace Gardens</span>
          </div>
        </div>
      </section>
      <Showcase />
      <section className="reveal">
        <div className="sectionTitle">
          <h2>Our capabilities</h2>
          <Link prefetch={false} href="/v1/services" className="textLink">
            All services ↗
          </Link>
        </div>
        <div className="capGrid">
          <article>
            <Concrete />
            <h3>Civil construction</h3>
            <p>
              From the base and podiums to upper floors, we undertake civil work
              on residential towers and commercial buildings.
            </p>
          </article>
          <article>
            <Image
              src="/v1/media/hoist.webp"
              alt="Illustrative crane hoist study"
              width={890}
              height={1112}
              unoptimized
            />
            <h3>Steel structures</h3>
            <p>
              We fabricate and erect steel for industrial facilities, buildings
              and transport infrastructure.
            </p>
          </article>
          <article>
            <i />
            <h3>Project delivery</h3>
            <p>
              We work under labour, material-inclusive and turnkey contracts,
              with project management support available.
            </p>
          </article>
        </div>
      </section>
      <section className="brief">
        <div>
          <h2>What are you building?</h2>
          <Enquiry label="Discuss a project" />
        </div>
        <figure>
          <Image
            src="/v1/work/5.webp"
            width={827}
            height={636}
            alt="Balconies at Gagan Unnatii, Pune"
            unoptimized
          />
          <figcaption>Gagan Unnatii · Artist’s impression</figcaption>
        </figure>
      </section>
      <Journey />
    </main>
  );
}
