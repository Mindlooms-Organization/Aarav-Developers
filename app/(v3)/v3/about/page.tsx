import Image from "next/image";
import Link from "next/link";
import { history, people } from "@/editions/v3/data/company";
import { meta } from "@/editions/v3/lib/meta";
import "../../corporate.css";
export const metadata = meta(
  "about",
  "Our story",
  "From masonry to large-scale contracting, meet the three generations and directors behind Arav Contracts in Mumbai.",
);
export default function About() {
  return (
    <main id="main" className="inner">
      <div className="eyebrow">Our story &nbsp; / &nbsp; Arav Group</div>
      <h1>
        Three <em>generations</em>
      </h1>
      <div className="story">
        <figure>
          <Image
            alt="Study of cast concrete"
            width={820}
            height={970}
            src="/v3/media/concrete-study.webp"
            unoptimized
          />
          <figcaption className="folio">
            Concrete · AI material study
          </figcaption>
        </figure>
        <div>
          {history.map(([name, text, era]) => (
            <section key={name}>
              <span className="eyebrow">{era}</span>
              <h2>{name}</h2>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </div>
      <section className="listing">
        <h2>
          Our <em>directors</em>
        </h2>
        {people.map(([name, body]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{body}</p>
          </div>
        ))}
      </section>
      <Link href="/v3/projects" className="action">
        Explore our work ↗
      </Link>
    </main>
  );
}
