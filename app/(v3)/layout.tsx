import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/geist";
import "./globals.css";
import Header, { Crest } from "@/editions/v3/components/Header";
import Enquiry from "@/editions/v3/components/Enquiry";
import Image from "next/image";
import Link from "next/link";
import { company, links } from "@/editions/v3/data/company";
const serif = localFont({
  src: [
    {
      path: "../../fonts/instrument-serif-latin-400-normal.woff2",
      weight: "400",
    },
    {
      path: "../../fonts/instrument-serif-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--display",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://arav.group"),
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={serif.variable}>
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <footer className="closing">
          <Image src="/v3/media/palm-blue-hour.webp" alt="" fill unoptimized />
          <div className="finalCopy">
            <h2>
              Let’s build <em>together.</em>
            </h2>
            <Enquiry label="Discuss a project" />
            <p className="folio">Palm Beach Residency · AI visualisation</p>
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
          <div className="legal">
            <span>
              © {new Date().getFullYear()} {company.name}
            </span>
            <Link prefetch={false} href="/v3/privacy">
              Privacy policy
            </Link>
            <a href="#top">Back to top ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
