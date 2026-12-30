import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="opening">
      <div className="introRow">
        <h1>
          Building across
          <br />
          generations<span>.</span>
        </h1>
        <div>
          <p>
            Arav Contracts is a family-owned construction company in Mumbai. Our
            work spans residential towers, commercial buildings and
            infrastructure.
          </p>
          <Link prefetch={false} className="textLink" href="/v1/about">
            Our story <span>↗</span>
          </Link>
        </div>
      </div>
      <div className="openingImage">
        <picture>
          <Image
            alt="Complete towers of Hiranandani Palace Gardens, architectural illustration"
            src="/v1/media/gardens.webp"
            fill
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
        </picture>
        <div className="notch">
          <a href="#selected" className="action">
            Explore projects <span>↓</span>
          </a>
        </div>
        <small>Artist’s impression</small>
      </div>
    </section>
  );
}
