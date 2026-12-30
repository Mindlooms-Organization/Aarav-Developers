import Image from "next/image";
import { equipment, equipmentBrands, services } from "@/editions/v1/data/company";
import { meta } from "@/editions/v1/lib/meta";
import "../../corporate.css";
export const metadata = meta(
  "services",
  "Construction expertise",
  "Explore civil engineering, high-rise work, infrastructure, steel fabrication, turnkey projects, project management and construction equipment.",
);
export default function Services() {
  return (
    <main id="main" className="inner">
      <div className="eyebrow">Contracting &amp; engineering</div>
      <h1>
        Our <em>expertise</em>
      </h1>
      <div className="story">
        <figure>
          <Image
            width={900}
            height={1040}
            src="/v1/media/steel-bay.webp"
            alt="Structural steel detail"
            unoptimized
          />
          <figcaption className="folio">
            Structural steel · Artist’s impression
          </figcaption>
        </figure>
        <div>
          {services.map(([name, body], i) => (
            <details key={name} open={i === 0}>
              <summary>{name}</summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      </div>
      <section id="machinery" className="listing">
        <h2>
          Plant &amp; <em>formwork</em>
        </h2>
        <p>
          Quantities are from our company profile. Please contact us to confirm
          availability for your programme.
        </p>
        {Array.from(new Set(equipment.map((e) => e[2]))).map((group) => (
          <details key={group}>
            <summary>{group}</summary>
            <dl>
              {equipment
                .filter((e) => e[2] === group)
                .map(([name, count]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{count}</dd>
                  </div>
                ))}
            </dl>
          </details>
        ))}
        <details>
          <summary>Equipment brands</summary>
          <p>{equipmentBrands.join(" · ")}</p>
        </details>
      </section>
    </main>
  );
}
