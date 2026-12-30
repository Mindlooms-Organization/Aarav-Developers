import Image from "next/image";
import { clients } from "@/editions/v1/data/company";
export function Clients() {
  return (
    <section className="clients" id="clients" aria-label="Our clients">
      <div className="clientHeading">
        <h2>Our clients</h2>
      </div>
      <div className="logoMarquee">
        {[0, 1].map((row) => (
          <div className="logoTrack" key={row}>
            {[0, 1].map((copy) => (
              <div
                className="logoSet"
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
              >
                {clients
                  .map((name, i) => ({ name, i }))
                  .filter(({ i }) => i % 2 === row)
                  .map(({ name, i }) => (
                    <div className="logoTile" key={name}>
                      <Image
                        src={"/v1/clients/" + (i + 1) + ".png"}
                        alt={copy === 0 ? name : ""}
                        width={148}
                        height={75}
                        unoptimized
                      />
                    </div>
                  ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
