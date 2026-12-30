"use client";
import Image from "next/image";
import { useState, useRef } from "react";
const stages = [
  [
    "Planning",
    "The project team defines the scope, reviews drawings and plans the sequence of work.",
    "/v1/media/trace.webp",
    "An elevation study of a residential tower",
    "Artist’s impression",
  ],
  [
    "Fabrication",
    "Steel sections are cut and assembled to the specified dimensions before they travel to site.",
    "/v1/work/15.webp",
    "Steel sections at the Indiana fabrication facility",
    "Indiana · Jejuri · Artist’s impression",
  ],
  [
    "Erection",
    "The site team lifts the fabricated sections into position and connects them to form the structure.",
    "/v1/work/10.webp",
    "Scaffolding and steel structure at Mentor Graphics",
    "Mentor Graphics · Noida",
  ],
];
export default function Journey() {
  const [selected, select] = useState(0);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section className="journey">
      <h2>How we build</h2>
      <div className="steps">
        {stages.map(([name, description, image, alt, label], i) => (
          <article key={name} data-active={selected === i}>
            <button
              ref={(node) => {
                controls.current[i] = node;
              }}
              onClick={() => select(i)}
              aria-expanded={selected === i}
              aria-controls={"stage" + i}
              onKeyDown={(e) => {
                const keys: Record<string, number> = {
                  ArrowRight: 1,
                  ArrowDown: 1,
                  ArrowLeft: -1,
                  ArrowUp: -1,
                };
                if (!(e.key in keys)) return;
                e.preventDefault();
                const next = (i + keys[e.key] + 3) % 3;
                select(next);
                controls.current[next]?.focus();
              }}
            >
              <span>{name}</span>
              <i aria-hidden>{selected === i ? "−" : "+"}</i>
            </button>
            <div id={"stage" + i} aria-hidden={selected !== i}>
              <figure>
                <Image
                  src={image}
                  fill
                  sizes="(max-width:680px) 90vw, 60vw"
                  alt={alt}
                  unoptimized
                />
                <figcaption>{label}</figcaption>
              </figure>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
