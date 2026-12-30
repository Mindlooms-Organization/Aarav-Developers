import type { Metadata } from "next";

import { company } from "@/editions/v3/data/company";
import "../../corporate.css";

const title = "Privacy policy | Arav Contracts Limited";
const description =
  "How Arav Contracts handles project enquiries, contact details, record storage and requests to access or correct your information.";
const images = ["/v3/social/privacy.jpg"];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/v3/privacy" },
  openGraph: { title, description, url: "/v3/privacy", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function PrivacyPage() {
  return (
    <main id="main" className="band privacyPage">
      

      <aside className="privacySidebar">
        <p className="kicker">Legal &amp; Governance</p>
        <h1>
          Privacy <em>policy</em>
        </h1>
        <dl className="privacyMetaList">
          <div>
            <dt>Entity</dt>
            <dd>{company.name}</dd>
          </div>
          <div>
            <dt>Scope</dt>
            <dd>Website enquiries</dd>
          </div>
          <div>
            <dt>Rate window</dt>
            <dd>15 minutes</dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>{company.email}</dd>
          </div>
        </dl>
      </aside>

      <div className="privacyBody">
        <p className="privacyIntroLead">
          Arav Contracts Limited uses the details you send to review the work you need, contact you
          and manage your business enquiry.
        </p>

        <section className="privacySection">
          <span className="privacyNum" aria-hidden="true">
            01
          </span>
          <div>
            <h2>Information you provide</h2>
            <p>
              The form asks for your name, company, email, telephone number, project location, type
              of work and project description. We record the time we receive the enquiry and, where
              relevant, the portfolio project you selected.
            </p>
            <p>
              Please leave confidential drawings, financial information and other people’s personal
              details out of your initial description.
            </p>
          </div>
        </section>

        <section className="privacySection">
          <span className="privacyNum" aria-hidden="true">
            02
          </span>
          <div>
            <h2>Who handles your enquiry</h2>
            <p>
              Our team can review the submitted details in private storage. Our hosting and storage
              providers process the information to operate this service. If we use email
              notifications or a client management system, those providers also process your
              enquiry to deliver it to the team.
            </p>
          </div>
        </section>

        <section className="privacySection">
          <span className="privacyNum" aria-hidden="true">
            03
          </span>
          <div>
            <h2>Abuse prevention</h2>
            <p>
              We limit repeated submissions over a 15-minute window. We use coded identifiers
              derived from your email and, where available, your network address to count attempts.
            </p>
          </div>
        </section>

        <section className="privacySection">
          <span className="privacyNum" aria-hidden="true">
            04
          </span>
          <div>
            <h2>Storage and removal</h2>
            <p>
              Enquiry records remain in storage until deleted. To ask about a record, request a
              correction or ask us to remove your details, email{" "}
              <a className="under" href={"mailto:" + company.email} style={{ marginTop: 0, paddingBlock: 2 }}>
                {company.email}
              </a>{" "}
              from the address you used for your enquiry. Include your company name and the
              approximate date you contacted us so we can find the record.
            </p>
            <address className="privacyContactBox">
              <strong>{company.name}</strong>
              <span>{company.office}</span>
              <span>
                <a href={company.phoneHref}>{company.phone}</a> ·{" "}
                <a href={"mailto:" + company.email}>{company.email}</a>
              </span>
            </address>
          </div>
        </section>
      </div>
    </main>
  );
}
