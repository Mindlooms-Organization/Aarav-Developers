"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/editions/v2/data/projects";
import PortfolioLink from "./PortfolioLink";
import { credit } from "./PortfolioCredit";
type Stage = ReturnType<typeof import("./models").mount>;
export default function Gallery({ selection }: { selection: Project[] }) {
  const [index, setIndex] = useState(0),
    [photo, showPhoto] = useState(false),
    [night, setNight] = useState(false),
    [loaded, setLoaded] = useState(false),
    [zoom, setZoom] = useState(false);
  const stage = useRef<Stage | null>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    drag = useRef<number | null>(null);
  const [angle, turn] = useState(-0.43);
  const p = selection[index];
  useEffect(() => {
    const el = canvas.current!;
    let alive = true;
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observer.disconnect();
        if (!el.getContext("webgl", { alpha: true, antialias: true })) return;
        import("./models")
          .then(({ mount }) => {
            if (!alive) return;
            stage.current = mount(el);
            setLoaded(true);
          })
          .catch(() => {});
      },
      { rootMargin: "550px" },
    );
    observer.observe(el);
    function lost() {
      setLoaded(false);
    }
    el.addEventListener("webglcontextlost", lost);
    return () => {
      alive = false;
      observer.disconnect();
      el.removeEventListener("webglcontextlost", lost);
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);
  useEffect(() => {
    stage.current?.update(index, angle, zoom ? 1.55 : 1, night);
  }, [index, angle, zoom, night, loaded]);
  const model = loaded && !photo;
  return (
    <section
      className={"gallery " + (model && night ? "night" : "")}
      id="works"
    >
      <div className="bench">
        {!model && (
          <Image
            alt={p.alt}
            key={p.slug}
            data-plate={p.slug}
            src={p.image}
            fill
            unoptimized
          />
        )}
        <canvas
          ref={canvas}
          style={{ visibility: model ? "visible" : "hidden" }}
          tabIndex={model ? 0 : -1}
          role="img"
          aria-label={
            p.name + " scale study. Drag or use left and right keys to rotate."
          }
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = e.clientX;
          }}
          onPointerMove={(e) => {
            if (drag.current === null) return;
            const diff = e.clientX - drag.current;
            drag.current = e.clientX;
            turn((x) => Math.max(-1.28, Math.min(1.28, x + diff * 0.009)));
          }}
          onLostPointerCapture={() => (drag.current = null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              turn((x) =>
                Math.max(
                  -1.28,
                  Math.min(1.28, x + (e.key === "ArrowRight" ? 0.16 : -0.16)),
                ),
              );
            }
          }}
        />
        {loaded && (
          <div className="viewTools">
            <button aria-pressed={!photo} onClick={() => showPhoto(false)}>
              Model
            </button>
            <button aria-pressed={photo} onClick={() => showPhoto(true)}>
              Image
            </button>
          </div>
        )}
        {model && (
          <div className="lightTools">
            <button aria-pressed={night} onClick={() => setNight(!night)}>
              {night ? "Daylight" : "Evening"}
            </button>
            <button
              aria-label={zoom ? "Zoom out" : "Zoom in"}
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? "−" : "+"}
            </button>
          </div>
        )}
        <span className="caption">
          {model ? "Interpretive scale study · Drag to turn" : credit(p)}
        </span>
      </div>
      <div className="curator">
        <h2 className="eyebrow">Selected projects</h2>
        <div className="choices">
          {selection.map((entry, i) => (
            <button
              key={entry.id}
              aria-pressed={i === index}
              onClick={() => {
                const scene = canvas.current?.parentElement;
                if (scene && scene.getBoundingClientRect().bottom < 130)
                  scene.scrollIntoView({ block: "center" });
                setIndex(i);
                turn(i === 1 ? 0.22 : -0.43);
                setZoom(false);
              }}
            >
              <small>0{i + 1}</small>
              {entry.name}
            </button>
          ))}
        </div>
        <div className="notes" key={p.id} aria-live="polite">
          <p>
            {p.place} · {p.scale}
          </p>
          <p>{p.summary}</p>
          <PortfolioLink slug={p.slug} className="action">
            View project ↗
          </PortfolioLink>
        </div>
        <Link className="action archiveLink" href="/v2/projects">
          All 25 projects ↗
        </Link>
      </div>
    </section>
  );
}
