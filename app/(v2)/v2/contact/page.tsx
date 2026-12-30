import { company, questions } from "@/editions/v2/data/company";
import { meta } from "@/editions/v2/lib/meta";
import Enquiry from "@/editions/v2/components/Enquiry";
import "../../corporate.css";
export const metadata = meta(
  "contact",
  "Contact our Mumbai office",
  "Discuss a project with Arav Contracts in Ghatkopar, Mumbai. Find contact details and answers to common contracting questions.",
);
export default function Contact() {
  return (
    <main id="main" className="inner">
      <span className="eyebrow">Contact &nbsp; / &nbsp; Mumbai office</span>
      <h1>
        Discuss <em>a project</em>
      </h1>
      <div className="story reach">
        <div>
          <p>
            Tell us where you plan to build, the scale of the work and when you
            expect to start.
          </p>
          <Enquiry label="Send a project brief" />
        </div>
        <address>
          <a href={"mailto:" + company.email}>{company.email}</a>
          <a href={company.phoneHref}>{company.phone}</a>
          <p>{company.office}</p>
        </address>
      </div>
      <section id="faq" className="listing">
        <h2>
          Common <em>questions</em>
        </h2>
        {questions.map(([name, text]) => (
          <details key={name}>
            <summary>{name}</summary>
            <p>{text}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
