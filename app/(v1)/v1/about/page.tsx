import Image from "next/image";
import Link from "next/link";
import { history, people } from "@/editions/v1/data/company";
import { meta } from "@/editions/v1/lib/meta";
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
            src="/v1/work/11.webp"
            width={575}
            height={447}
            alt="Corner façade at Solaris, Andheri"
            unoptimized
          />
          <figcaption className="folio">Solaris · Andheri, Mumbai</figcaption>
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
      <Link href="/v1/projects" className="action">
        Explore our work ↗
      </Link>
    </main>
  );
}
