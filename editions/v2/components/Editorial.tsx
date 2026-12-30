import Image from "next/image";
import Link from "next/link";
import { clients, credits } from "@/editions/v2/data/company";
import { projects } from "@/editions/v2/data/projects";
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
              href={"/v2/projects/" + p.slug}
              aria-label={client + " — " + p.name}
            >
              <Image
                alt={client}
                width={150}
                height={84}
                unoptimized
                src={"/v2/clients/" + (i + 1) + ".png"}
              />
              <span>{p.name} ↗</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
