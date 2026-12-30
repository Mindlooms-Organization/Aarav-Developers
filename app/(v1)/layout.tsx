import type { Metadata } from "next";
import Image from "next/image";
import "@fontsource-variable/geist";
import "./globals.css";
import "./details.css";
import Loader from "@/editions/v1/components/Loader";
import Header, { Crest } from "@/editions/v1/components/Header";
import Enquiry from "@/editions/v1/components/Enquiry";

import Link from "next/link";
import { company, links } from "@/editions/v1/data/company";
export const metadata: Metadata = {
  metadataBase: new URL("https://arav.group"),
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Loader />
        <Header />
        {children}
        <footer className="closing">
          <div className="footerTop">
            <div className="finalCopy">
              <h2>
                Let’s build <em>together.</em>
              </h2>
              <Enquiry label="Discuss a project" />
            </div>
            <figure>
              <Image
                src="/v1/media/gardens.webp"
                width={1672}
                height={941}
                alt="Palace Gardens towers in Panvel"
                unoptimized
              />
              <figcaption>
                Hiranandani Palace Gardens · Artist’s impression
              </figcaption>
            </figure>
          </div>
          <div className="directory">
            <Crest />
            <nav>
              {links.map(([n, u]) => (
                <Link prefetch={false} href={u} key={u}>
                  {n}
                </Link>
              ))}
            </nav>
            <div>
              <a href={"mailto:" + company.email}>{company.email}</a>
              <br />
              <a href={company.phoneHref}>{company.phone}</a>
            </div>
            <address>{company.office}</address>
          </div>
          <div className="wordmark" aria-hidden="true">
            ARAV
          </div>
          <div className="legal">
            <span>© 2027 {company.name}</span>
            <Link prefetch={false} href="/v1/privacy">
              Privacy policy
            </Link>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
