"use client";
import { useEffect, useRef, useState } from "react";
export default function ProjectModel({ index }: { index: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const view = useRef({ yaw: 0.4, tilt: 0.24, zoom: 1 });
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);
  const repaint = useRef<() => void>(() => {});
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    let alive = true,
      frame = 0;
    const element = canvas.current!;
    const lost = (event: Event) => { event.preventDefault(); setError(true); };
    element.addEventListener("webglcontextlost", lost);
    let observer: ResizeObserver | undefined;
    let renderer:
      | ReturnType<typeof import("../lib/model-renderer").createModelRenderer>
      | undefined;
    Promise.all([
      import("../lib/project-models"),
      import("../lib/model-renderer"),
    ])
      .then(([{ makeModels }, { createModelRenderer }]) => {
        if (!alive) return;
        const el = canvas.current!;
        renderer = createModelRenderer(el, makeModels()[index]);
        const draw = () => {
          frame = 0;
          renderer?.draw(view.current);
        };
        const schedule = () => {
          if (!frame) frame = requestAnimationFrame(draw);
        };
        repaint.current = schedule;
        observer = new ResizeObserver(schedule);
        observer.observe(el);
        schedule();
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
      element.removeEventListener("webglcontextlost", lost);
      observer?.disconnect();
      renderer?.dispose();
      cancelAnimationFrame(frame);
      repaint.current = () => {};
    };
  }, [enabled, index]);
  return (
    <section className="projectModel">
      <div>
        <p className="eyebrow">Architecture in perspective</p>
        <h2>Explore the form.</h2>
        <p>
          Interpretive 3D study. Artist’s impression. Simplified geometry
          illustrates the building form.
        </p>
      </div>
      {!enabled ? (
        <button className="action" onClick={() => setEnabled(true)}>
          Open 3D study
        </button>
      ) : error ? (
        <p>
          The interactive study could not load. Project photography remains
          available above.
        </p>
      ) : (
        <>
          <canvas
            ref={canvas}
            onContextMenu={(e) => e.preventDefault()}
            tabIndex={0}
            role="img"
            aria-label="Interactive architectural model. Drag to rotate. Arrow keys rotate and tilt. Plus and minus keys zoom. Home resets the view."
            aria-describedby={"model-help-" + index}
            onPointerDown={(e) => {
              if (e.pointerType === "mouse" && e.button !== 0) return;
              drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
              e.currentTarget.dataset.dragging = "true";
            }}
            onPointerMove={(e) => {
              const start = drag.current;
              if (!start || start.id !== e.pointerId) return;
              view.current.yaw += (e.clientX - start.x) * 0.009;
              view.current.tilt = Math.max(
                0.08,
                Math.min(
                  0.65,
                  view.current.tilt + (e.clientY - start.y) * 0.005,
                ),
              );
              drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
              repaint.current();
            }}
            onPointerUp={(e) => {
              drag.current = null;
              e.currentTarget.dataset.dragging = "false";
            }}
            onPointerCancel={(e) => {
              drag.current = null;
              e.currentTarget.dataset.dragging = "false";
            }}
            onLostPointerCapture={() => {
              drag.current = null;
            }}
            onKeyDown={(e) => {
              const v = view.current;
              if (e.key === "ArrowLeft") v.yaw -= 0.12;
              else if (e.key === "ArrowRight") v.yaw += 0.12;
              else if (e.key === "ArrowUp")
                v.tilt = Math.min(0.65, v.tilt + 0.06);
              else if (e.key === "ArrowDown")
                v.tilt = Math.max(0.08, v.tilt - 0.06);
              else if (e.key === "+" || e.key === "=")
                v.zoom = Math.min(1.25, v.zoom + 0.1);
              else if (e.key === "-") v.zoom = Math.max(0.7, v.zoom - 0.1);
              else if (e.key === "Home")
                view.current = { yaw: 0.4, tilt: 0.24, zoom: 1 };
              else return;
              e.preventDefault();
              repaint.current();
            }}
          />
          <p className="modelHint" id={"model-help-" + index}>
            Drag to explore. Use arrow keys when focused.
          </p>
        </>
      )}
    </section>
  );
}
