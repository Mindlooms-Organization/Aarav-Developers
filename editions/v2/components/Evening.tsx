"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
// Screen the original illuminated pixels back in successive groups.
// Sampling the supplied plate keeps light inside the actual window openings.
export default function Evening() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!,
      img = el.querySelector("img")!;
    const motion = matchMedia("(prefers-reduced-motion:reduce)");
    let alive = true,
      frame = 0;
    const screens = Array.from(el.querySelectorAll("canvas"));
    function paint() {
      frame = 0;
      const pos = el.getBoundingClientRect();
      const t = motion.matches
        ? 1
        : Math.min(
            1,
            Math.max(
              0,
              (innerHeight - pos.top) / Math.min(innerHeight, pos.height),
            ),
          );
      el.style.setProperty("--dusk", String(t));
      screens.forEach(
        (s, i) =>
          (s.style.opacity = String(
            Math.min(1, Math.max(0, t * 5 - i * 0.86)),
          )),
      );
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) {
          window.removeEventListener("scroll", schedule);
          return;
        }
        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
        if (el.dataset.lit || motion.matches) return;
        el.dataset.lit = "true";
        img
          .decode()
          .then(() => {
            if (!alive) return;
            const source = document.createElement("canvas");
            const w = (source.width = img.naturalWidth),
              h = (source.height = img.naturalHeight);
            const ctx = source.getContext("2d")!;
            ctx.drawImage(img, 0, 0);
            const pixels = ctx.getImageData(0, 0, w, h);
            const groups = screens.map((s) => {
              s.width = w;
              s.height = h;
              return ctx.createImageData(w, h);
            });
            for (let y = Math.round(h * 0.14); y < h * 0.81; y++)
              for (let x = 0; x < w * 0.435; x++) {
                const k = 4 * (x + y * w),
                  r = pixels.data[k],
                  g = pixels.data[k + 1],
                  b = pixels.data[k + 2];
                if (r < 128 || g < 85 || r - b < 24) continue;
                const d =
                  groups[
                    (Math.floor(x / 29) * 17 +
                      Math.floor(y / 21) * 23 +
                      Math.floor(x / 51)) %
                      groups.length
                  ].data;
                d[k] = r;
                d[k + 1] = g;
                d[k + 2] = b;
                d[k + 3] = Math.min(255, (r - 125) * 2);
              }
            screens.forEach((s, i) =>
              s.getContext("2d")!.putImageData(groups[i], 0, 0),
            );
            schedule();
          })
          .catch(() => {});
      },
      { rootMargin: "180px" },
    );
    observer.observe(el);
    motion.addEventListener("change", schedule);
    return () => {
      alive = false;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      motion.removeEventListener("change", schedule);
      delete el.dataset.lit;
    };
  }, []);
  return (
    <div className="evening" ref={ref} aria-hidden="true">
      <Image src="/v2/media/palm-blue-hour.webp" alt="" fill unoptimized />
      {[0, 1, 2, 3, 4].map((n) => (
        <canvas key={n} />
      ))}
    </div>
  );
}
