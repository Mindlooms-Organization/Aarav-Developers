"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const story = [
  ["The mason", "Late Shri Harji Kanji Mavani began as a mason in 1970."],
  [
    "The contractors",
    "His family took on site labour, then the supply of materials.",
  ],
  [
    "The builders",
    "Today, the third generation builds towers and infrastructure across India.",
  ],
];
function Lines() {
  return (
    <svg
      className="lines"
      viewBox="0 0 1672 941"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {[
        [715, 540, 850, 445],
        [850, 308, 1072, 141],
        [1108, 231, 1265, 119],
        [1295, 122, 1377, 53],
      ].map(([l, t, r, b], i) => (
        <g key={l}>
          {[0, 0.05, 0.33, 0.65, 0.96, 1].map((f) => (
            <path
              pathLength={1}
              key={f}
              d={
                "M" +
                (l + (r - l) * f) +
                " " +
                (t + (b - t) * f) +
                "l" +
                (l - 940) * 0.07 +
                " 900"
              }
            />
          ))}
          {Array.from({ length: 16 }, (_, n) => (
            <path
              pathLength={1}
              key={n}
              d={
                "M" +
                (l + (l - 940) * 0.005 * n) +
                " " +
                (t + n * (i === 0 ? 47 : 54)) +
                "L" +
                (r + (r - 940) * 0.005 * n) +
                " " +
                (b + n * (i === 0 ? 50 : 58))
              }
            />
          ))}
        </g>
      ))}
      <path
        pathLength={1}
        d="M670 540L1118 202M780 361L1135 93M1377 53L1430 129L1448 941M603 307H1572M1203 53H1521M543 719H1645M1490 12V941"
      />
    </svg>
  );
}
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const container = root.current!;
    const video = container.querySelector("video")!;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        let progress = 0,
          frame = 0;
        function seek() {
          if (!video.duration || video.seeking) return;
          const target = progress * Math.max(0, video.duration - 0.045);
          if (Math.abs(target - video.currentTime) > 0.028)
            video.currentTime = target;
        }
        video.addEventListener("loadedmetadata", seek);
        video.addEventListener("seeked", seek);
        // Clipped layers may never intersect the native lazy-loading viewport.
        container
          .querySelectorAll<HTMLImageElement>(".graphite img,.elevation img")
          .forEach((plate) => {
            plate.loading = "eager";
          });
        const connection = (
          navigator as Navigator & { connection?: { saveData: boolean } }
        ).connection;
        if (!connection?.saveData) {
          video.preload = "auto";
          video.load();
        }
        const copy = container.querySelectorAll<HTMLElement>(".chapter");
        const stage = container.querySelector<HTMLElement>(".journeyFrame")!;
        const flow = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            onUpdate(self) {
              progress = Math.min(1, self.progress / 0.35);
              cancelAnimationFrame(frame);
              frame = requestAnimationFrame(seek);
              stage.style.setProperty("--distance", String(self.progress));
            },
          },
        });
        flow
          .to(".openingName", { opacity: 0, y: -28, duration: 12 }, 5)
          .to(".brick", { opacity: 0, duration: 15 }, 28)
          .fromTo(
            ".lines path",
            { strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              stagger: { amount: 9 },
              ease: "power1.inOut",
              duration: 16,
            },
            25,
          )
          .to(".lines", { opacity: 0, duration: 12 }, 51)
          .to(
            ".graphite",
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 25,
              ease: "power2.inOut",
            },
            43,
          )
          .to(
            ".elevation",
            {
              clipPath: "polygon(0% 0%,100% 0%,100% 100%,0% 100%)",
              ease: "power1.inOut",
              duration: 24,
            },
            66,
          )
          .to(".chapterBar", { color: "#222f29", duration: 1.5 }, 49)
          .to(".chapterBar", { color: "#fcf8ee", duration: 1.5 }, 81)
          .to(".buildingLink", { autoAlpha: 1, duration: 10 }, 90);
        copy.forEach((el, i) => {
          if (i)
            flow.fromTo(
              el,
              { autoAlpha: 0, y: 14 },
              { autoAlpha: 1, y: 0, duration: 6 },
              i === 1 ? 28 : 83,
            );
          if (i < 2)
            flow.to(
              el,
              { autoAlpha: 0, y: -12, duration: 5 },
              i === 0 ? 23 : 73,
            );
        });
        return () => {
          cancelAnimationFrame(frame);
          video.removeEventListener("loadedmetadata", seek);
          video.removeEventListener("seeked", seek);
        };
      },
      container,
    );
    return () => mm.revert();
  }, []);
  return (
    <section
      ref={root}
      className="journey"
      aria-label="Three generations of Arav Group"
    >
      <div className="journeyFrame">
        <div className="brick">
          <picture>
            <source
              media="(max-aspect-ratio: 4/5)"
              srcSet="/v2/media/mason-mobile.webp"
            />
            <Image
              src="/v2/media/mason.webp"
              alt="A red clay brick in raking light"
              unoptimized
              loading="eager"
              fetchPriority="high"
              fill
            />
          </picture>
          <video
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            onLoadedData={(e) => e.currentTarget.classList.add("hasFilm")}
          >
            {["mason-mobile", "mason"].map((src, i) =>
              ["webm", "mp4"].map((ext) => (
                <source
                  key={src + ext}
                  media={i ? undefined : "(max-aspect-ratio: 4/5)"}
                  src={"/v2/media/" + src + "." + ext}
                  type={"video/" + ext}
                />
              )),
            )}
          </video>
        </div>
        <Lines />
        {["trace", "west"].map((name, i) => (
          <div className={i ? "elevation" : "graphite"} key={name}>
            <picture>
              <source
                media="(max-width:700px)"
                srcSet={"/v2/media/" + name + "-mobile.webp"}
              />
              <Image
                fill
                unoptimized
                src={"/v2/media/" + name + ".webp"}
                alt={
                  i
                    ? "72 West in Andheri, architectural interpretation"
                    : "72 West architectural drawing"
                }
              />
            </picture>
          </div>
        ))}
        <div className="openingName">
          <div className="eyebrow">
            Mumbai, India <i /> Since 1970
          </div>
          <h1>
            Arav
            <br />
            <em>Contracts</em>
          </h1>
        </div>
        <Link className="buildingLink" href="/v2/projects/72-west">
          72 West <span>↗</span>
          <small>Andheri · AI visualisation</small>
        </Link>
        <div className="chapterBar">
          <div className="chapters">
            {story.map(([label, body], i) => (
              <div key={label} className="chapter">
                <div className="eyebrow">
                  0{i + 1} &nbsp; / &nbsp; {label}
                </div>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <a href="#works" className="jump eyebrow">
            Selected work <span>↓</span>
          </a>
        </div>
        <div className="distance" />
      </div>
      <noscript>
        <style>{".journey{height:auto}.journeyFrame{position:relative}"}</style>
      </noscript>
      <div className="staticStory">
        {story.slice(1).map(([label, text]) => (
          <p key={label}>{text}</p>
        ))}
        <Link href="/v2/projects/72-west">72 West, Andheri ↗</Link>
      </div>
    </section>
  );
}
