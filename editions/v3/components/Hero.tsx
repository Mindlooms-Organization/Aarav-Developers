"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
const scenes = [
  ["west", "72 West", "Andheri, Mumbai", "72-west"],
  [
    "gardens",
    "Hiranandani Palace Gardens",
    "Panvel",
    "hiranandani-palace-gardens",
  ],
  ["palm-blue-hour", "Palm Beach Residency", "Nerul", "palm-beach-residency"],
];
function Plate({ name, ready }: { name: string; ready?: () => void }) {
  return (
    <picture>
      {(name === "west" || name === "trace") && (
        <source
          media="(max-width:700px)"
          srcSet={"/v3/media/" + name + "-mobile.webp"}
        />
      )}
      <Image
        src={"/v3/media/" + name + ".webp"}
        alt=""
        fill
        unoptimized
        loading="eager"
        fetchPriority="high"
        onLoad={ready}
        onError={ready}
      />
    </picture>
  );
}
export default function Hero() {
  const [slide, select] = useState(0),
    [ready, setReady] = useState(false),
    [intro, finish] = useState(true);
  const [name, title, place, slug] = scenes[slide];
  function step(by: number) {
    finish(false);
    select((slide + by + scenes.length) % scenes.length);
  }
  return (
    <section
      className={"opening " + (ready ? "ready " : "") + (intro ? "intro" : "")}
      aria-label="Project views"
    >
      <div className="cinema">
        <Plate key={name} name={name} ready={() => setReady(true)} />
      </div>
      {intro && (
        <div
          className="sketch"
          onAnimationEnd={(e) => {
            if (e.animationName === "draw") finish(false);
          }}
        >
          <Plate name="trace" />
        </div>
      )}
      <div className="signature">
        <div className="eyebrow since">
          Arav Group &nbsp; · &nbsp; Since 1970
        </div>
        <h1>
          ARAV <span>CONTRACTS</span>
        </h1>
        <div className="rail">
          <a href="#origin" className="descend">
            <span>↓</span> Scroll to explore
          </a>
          <Link
            href={"/v3/projects/" + slug}
            aria-live="polite"
            className="subject"
          >
            {title} ↗<small>{place} · AI visualisation</small>
          </Link>
          <div className="switch">
            <button aria-label="Previous view" onClick={() => step(-1)}>
              ←
            </button>
            <button aria-label="Next view" onClick={() => step(1)}>
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
