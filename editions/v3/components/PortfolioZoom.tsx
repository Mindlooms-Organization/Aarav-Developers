"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { credit } from "./PortfolioCredit";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Project } from "@/editions/v3/data/projects";

export default function PortfolioZoom({ project }: { project: Project }) {
  const [large, setLarge] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const metaParts = [project.place, project.developer, project.scale].filter(
    Boolean,
  );

  function handlePanKey(event: KeyboardEvent<HTMLDivElement>) {
    if (!large || !stageRef.current) return;
    const step = event.shiftKey ? 180 : 90;
    const target = stageRef.current;
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        target.scrollBy({ left: step, behavior: "auto" });
        break;
      case "ArrowLeft":
        event.preventDefault();
        target.scrollBy({ left: -step, behavior: "auto" });
        break;
      case "ArrowDown":
        event.preventDefault();
        target.scrollBy({ top: step, behavior: "auto" });
        break;
      case "ArrowUp":
        event.preventDefault();
        target.scrollBy({ top: -step, behavior: "auto" });
        break;
    }
  }

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (!open) setLarge(false);
      }}
    >
      <Dialog.Trigger
        className="project-zoom"
        aria-label={"Enlarge view of " + project.name}
      >
        <span aria-hidden="true">＋</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="portfolio-shade" />
        <Dialog.Content className="portfolio-zoom">
          <div className="zoom-header">
            <div className="zoom-title-group">
              <Dialog.Title>{project.name}</Dialog.Title>
              <Dialog.Description className="zoom-meta">
                {metaParts.join(" · ")}
              </Dialog.Description>
            </div>
            <div className="zoom-actions">
              <button
                type="button"
                aria-pressed={large}
                onClick={() => setLarge((prev) => !prev)}
              >
                {large ? "Fit" : "Zoom in"}
              </button>
              <Dialog.Close className="zoom-close">Close ×</Dialog.Close>
            </div>
          </div>
          <div
            ref={stageRef}
            className={"zoom-stage" + (large ? " large" : "")}
            data-lenis-prevent=""
            tabIndex={0}
            role="region"
            aria-label={
              large
                ? "Zoomed project image — use arrow keys or scroll to pan"
                : "Project image"
            }
            onKeyDown={handlePanKey}
          >
            <Image
              src={project.image}
              alt={project.alt}
              width={project.width}
              height={project.height}
              unoptimized
            />
          </div>
          <div className="zoom-footer">
            <p>{credit(project)}</p>
            {large && (
              <p className="zoom-hint">Scroll or use arrow keys to pan</p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
