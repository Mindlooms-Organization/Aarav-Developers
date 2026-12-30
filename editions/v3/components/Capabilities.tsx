"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/editions/v3/data/company";
import { projects } from "@/editions/v3/data/projects";
import { credit } from "./PortfolioCredit";
const groups = [
  ["High-rise residential", 21, 0],
  ["Commercial", 4, 3],
  ["Infrastructure", 14, 8],
  ["Industrial steel", 12, 6],
  ["Turnkey construction", 16, 4],
  ["Project management", 10, 5],
] as const;
export default function Capabilities() {
  const [index, set] = useState(0);
  const [, id, service] = groups[index];
  const p = projects[id - 1];
  return (
    <section className="practice">
      <div>
        <h2 className="eyebrow">Our expertise</h2>
        {groups.map(([label], i) => (
          <button
            key={label}
            aria-pressed={index === i}
            onFocus={() => set(i)}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") set(i);
            }}
            onClick={() => set(i)}
          >
            {label}
            <span>↗</span>
          </button>
        ))}
        <Link className="action" href="/v3/services">
          All services &amp; equipment ↗
        </Link>
      </div>
      <figure>
        <Image
          className="example"
          key={p.slug}
          src={p.image}
          width={p.width}
          height={p.height}
          unoptimized
          alt={p.alt}
        />
        <figcaption aria-live="polite">
          <Link className="folio" href={"/v3/projects/" + p.slug}>
            {p.name} · {credit(p)} ↗
          </Link>
          <p>{services[service][1]}</p>
        </figcaption>
      </figure>
    </section>
  );
}
