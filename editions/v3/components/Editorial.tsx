import Image from "next/image";
import Link from "next/link";
import { clients, credits } from "@/editions/v3/data/company";
import { projects } from "@/editions/v3/data/projects";
export function Clients() {
  return (
    <section className="clients" id="clients">
      <h2>
        Our <em>clients</em>
      </h2>
      <div>
        {clients.map((client, i) => {
          const p = projects[credits[i] - 1];
          return (
            <Link
              prefetch={false}
              key={client}
              href={"/v3/projects/" + p.slug}
              aria-label={client + " — " + p.name}
            >
              <Image
                alt={client}
                width={150}
                height={84}
                unoptimized
                src={"/v3/clients/" + (i + 1) + ".png"}
              />
              <span>{p.name} ↗</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
export function Scale() {
  return (
    <section className="scale">
      <h2 className="eyebrow">Scale &amp; precision</h2>
      <Link prefetch={false} href="/v3/projects/indiana">
        <span>
          2,500 <em>tons</em>
        </span>
        <p>
          Steel fabricated for Indiana Gratings in Jejuri from October 2019 to
          December 2020. ↗
        </p>
      </Link>
      <Link prefetch={false} href="/v3/projects/kundali-toll-plaza">
        <span>
          55 <em>metres</em>
        </span>
        <p>
          The height of the steel structure at Kundali Toll Plaza on the Eastern
          Peripheral Expressway. ↗
        </p>
      </Link>
    </section>
  );
}
