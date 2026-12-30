import "./catalog.css";

const EDITIONS = [
  {
    num: "01",
    title: "Editorial Bright",
    href: "/v1",
    img: "/catalog/edition-01-current.jpg",
    alt: "Editorial Bright website preview",
    desc: "Clean white layout with Palace Gardens hero, client marquee, and brochure link.",
  },
  {
    num: "02",
    title: "Material Study",
    href: "/v2",
    img: "/catalog/edition-02-material.jpg",
    alt: "Material Study website preview",
    desc: "Dark brick hero leading into warm stone sections and structural-layer tabs.",
  },
  {
    num: "03",
    title: "Evening Classic",
    href: "/v3",
    img: "/catalog/edition-03-previous.jpg",
    alt: "Evening Classic website preview",
    desc: "Full-screen dusk tower slider with a dark navy editorial design.",
  },
];

export default function CatalogPage() {
  return (
    <main className="catalog-main">
      <header className="catalog-header">
        <img src="/catalog/arav-logo.svg" alt="Arav Contracts Limited" />
        <div>
          <h1>Arav Contracts Limited</h1>
          <p>Select a website version to view</p>
        </div>
      </header>

      <section className="catalog-grid">
        {EDITIONS.map((ed) => (
          <a key={ed.href} className="catalog-card" href={ed.href}>
            <div className="catalog-thumb">
              <img src={ed.img} alt={ed.alt} />
            </div>
            <div className="catalog-body">
              <span className="catalog-num">{ed.num}</span>
              <h2>{ed.title}</h2>
              <p className="catalog-desc">{ed.desc}</p>
              <span className="catalog-cta">Open website ↗</span>
            </div>
          </a>
        ))}
      </section>
    </main>
  );
}
