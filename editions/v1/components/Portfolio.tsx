"use client";

import Image from "next/image";
import PortfolioLink from "./PortfolioLink";
import { useState, useSyncExternalStore } from "react";
import { projects, type Project } from "@/editions/v1/data/projects";
import { credit } from "./PortfolioCredit";

const categories = [...new Set(projects.map((p) => p.category))];
const filters = ["q", "place", "status", "category"];

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("archivechange", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("archivechange", onChange);
  };
}

function update(field?: string, value?: string) {
  const url = new URL(location.href);
  if (!field) filters.forEach((key) => url.searchParams.delete(key));
  else if (value) url.searchParams.set(field, value);
  else url.searchParams.delete(field);
  history.replaceState(null, "", url);
  window.dispatchEvent(new Event("archivechange"));
}

function compact(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function Preview({ project }: { project: Project }) {
  const [{ ready, previous }, setFrame] = useState<{
    ready: Project;
    previous?: Project;
  }>({ ready: project });
  const underlay = ready === project ? previous : ready;
  // Keep the last decoded frame beneath the incoming image on slow connections.
  return (
    <figure
      className="archive-preview"
      style={{
        width: "min(100%, " + (63 * ready.width) / ready.height + "svh)",
      }}
    >
      <div
        className="preview-frame"
        style={{ aspectRatio: ready.width + "/" + ready.height }}
      >
        {underlay && (
          <Image
            key={underlay.id}
            src={underlay.image}
            alt=""
            width={underlay.width}
            height={underlay.height}
            unoptimized
          />
        )}
        <Image
          key={project.id}
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          data-plate={ready === project ? project.slug : undefined}
          unoptimized
          onLoad={() => {
            if (ready !== project)
              setFrame({ ready: project, previous: ready });
          }}
          className={ready === project ? "preview-ready" : "preview-loading"}
        />
      </div>
      <figcaption>
        <span>{ready.developer}</span>
        <span>{credit(ready)}</span>
      </figcaption>
    </figure>
  );
}

export default function Portfolio() {
  const query = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  const [selected, select] = useState<Project>();
  const params = new URLSearchParams(query);
  const category = params.get("category") || "";
  const gallery = params.get("view") === "gallery";
  const text = params.get("q") || "";
  const filtered = filters.some((k) => params.get(k));

  const matches = projects.filter((p) => {
    if (category && category !== p.category) return false;
    // Keep incoming client and location links from earlier editions usable.
    if (params.get("place") && params.get("place") !== p.place) return false;
    if (params.get("status") && params.get("status") !== p.status) return false;
    return (
      !text ||
      compact(
        [
          p.name,
          p.scope,
          p.place,
          p.category,
          p.developer,
          String(p.id).padStart(2, "0"),
        ].join(" "),
      ).includes(compact(text))
    );
  });
  const active = selected && matches.includes(selected) ? selected : matches[0];

  return (
    <>
      <header className="archive-head">
        <h1>
          Projects
          <sup role="status" aria-label={matches.length + " projects"}>
            {String(matches.length).padStart(2, "0")}
          </sup>
        </h1>
        <div className="archive-tools">
          <select
            aria-label="Project category"
            value={category}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <div role="group" aria-label="View">
            <button
              type="button"
              aria-pressed={!gallery}
              onClick={() => update("view")}
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                stroke="currentColor"
              >
                <path d="M0 2h14M0 7h14M0 12h14" />
              </svg>
              Index
            </button>
            <button
              type="button"
              aria-pressed={gallery}
              onClick={() => update("view", "gallery")}
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="currentColor"
              >
                <path d="M0 0h6v6H0zM8 0h6v6H8zM0 8h6v6H0zM8 8h6v6H8z" />
              </svg>
              Gallery
            </button>
          </div>
        </div>
      </header>
      {filtered && (
        <div className="archive-clear">
          <span>
            {[category, text, params.get("place"), params.get("status")]
              .filter(Boolean)
              .join(" · ")}
          </span>
          <button type="button" onClick={() => update()}>
            Clear filters ×
          </button>
        </div>
      )}
      {!matches.length ? (
        <p className="archive-empty">No projects match this selection.</p>
      ) : (
        <div className={gallery ? "archive-gallery" : "archive-index"}>
          {!gallery && <Preview project={active} />}
          <ul>
            {matches.map((p, index) => (
              <li
                key={p.id}
                data-format={p.width < p.height ? "portrait" : "wide"}
              >
                <PortfolioLink
                  slug={p.slug}
                  data-active={!gallery && p === active}
                  onPointerEnter={gallery ? undefined : () => select(p)}
                  onFocus={gallery ? undefined : () => select(p)}
                >
                  <span className="archive-number">
                    {String(p.id).padStart(2, "0")}
                  </span>
                  <span className="archive-image">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      width={p.width}
                      height={p.height}
                      data-plate={p.slug}
                      unoptimized={gallery}
                      sizes={
                        gallery ? undefined : "(max-width: 900px) 20vw, 96px"
                      }
                      loading={gallery && index < 2 ? "eager" : "lazy"}
                    />
                  </span>
                  <h2>{p.name}</h2>
                  <span className="archive-place">{p.place}</span>
                  <span className="archive-note">
                    {p.category} · {p.status}
                  </span>
                  <span className="archive-credit">{credit(p)}</span>
                  <span className="archive-arrow" aria-hidden="true">
                    ↗
                  </span>
                </PortfolioLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
