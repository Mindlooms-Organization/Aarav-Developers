"use client";
import { useEffect, useState, useRef } from "react";
export default function Material() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const manual = useRef<boolean | null>(null);
  useEffect(() => {
    const video = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (matchMedia("(max-width:700px)").matches)
      video.poster = "/v2/media/cast-mobile.webp";
    let visible = false;
    function sync() {
      if (visible && !document.hidden && (manual.current ?? !motion.matches))
        video.play().catch(() => {});
      else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, []);
  return (
    <figure className="material">
      <video
        ref={ref}
        aria-label="Computer-rendered study of sunlight across cast concrete"
        muted
        playsInline
        loop
        preload="none"
        poster="/v2/media/cast.webp"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source
          media="(max-width:700px)"
          src="/v2/media/cast-mobile.webm"
          type="video/webm"
        />
        <source
          media="(max-width:700px)"
          src="/v2/media/cast-mobile.mp4"
          type="video/mp4"
        />
        <source src="/v2/media/cast.webm" type="video/webm" />
        <source src="/v2/media/cast.mp4" type="video/mp4" />
      </video>
      <button
        onClick={() => {
          const video = ref.current!;
          manual.current = video.paused;
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        }}
        aria-label={playing ? "Pause film" : "Play film"}
      >
        {playing ? "Ⅱ" : "▷"}
      </button>
      <figcaption className="folio">
        Cast concrete · Material study in CGI
      </figcaption>
    </figure>
  );
}
