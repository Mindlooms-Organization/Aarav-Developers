"use client";

import Link from "next/link";
import { memo, useEffect, useId, useRef, useState } from "react";
import styles from "./Assembly.module.css";

const layers = [
  [
    "Footings",
    "Civil construction",
    "The footings spread the load from each column into the ground. The position of each starter bar sets the alignment for the frame above.",
  ],
  [
    "Columns",
    "Reinforced concrete",
    "Steel ties hold the vertical bars in place. Formwork encloses the cage while the concrete is poured and gains strength.",
  ],
  [
    "Steelwork",
    "Fabrication and erection",
    "Fabricated beams seat on steel plates above the columns. Secondary members shorten the span of the deck.",
  ],
  [
    "Floor slab",
    "Formwork and concreting",
    "The cutaway reveals the decking and reinforcing mesh beneath the finished surface. Temporary support stays in place until the slab has sufficient strength.",
  ],
] as const;

// One parallel projection keeps the anchor bolts, beam seats and cutaway aligned.
const project = (x: number, y: number, z: number) =>
  [x - y, +((x + y) * 0.42 - z).toFixed(2)].join(",");
const sequence = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
const plate = (x: number, y: number, z: number, w: number, d: number) =>
  "M" +
  project(x, y, z) +
  " " +
  project(x + w, y, z) +
  " " +
  project(x + w, y + d, z) +
  " " +
  project(x, y + d, z) +
  "Z";

function Block({
  x,
  y,
  z,
  w,
  d,
  h,
  hatch = false,
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  hatch?: boolean;
}) {
  return (
    <g>
      <path
        fill="var(--west)"
        d={
          "M" +
          project(x, y + d, z) +
          "v-" +
          h +
          "L" +
          project(x + w, y + d, z + h) +
          "v" +
          h +
          "Z"
        }
      />
      <path
        fill="var(--east)"
        d={
          "M" +
          project(x + w, y + d, z) +
          "v-" +
          h +
          "L" +
          project(x + w, y, z + h) +
          "v" +
          h +
          "Z"
        }
      />
      <path fill="var(--top)" d={plate(x, y, z + h, w, d)} />
      {hatch && (
        <path stroke="none" fill="var(--hatch)" d={plate(x, y, z + h, w, d)} />
      )}
    </g>
  );
}

function Beam({ length: l }: { length: number }) {
  return (
    <g>
      <Block x={-l / 2} y={-9} z={222} w={l} d={18} h={3} />
      <Block x={-l / 2} y={-1} z={225} w={l} d={2} h={24} />
      {[-1, 1].map((side) => (
        <g key={side}>
          <Block x={side * (l / 2 - 11)} y={1} z={225} w={1.5} d={7} h={24} />
          {[230, 237, 244].map((z) => (
            <circle
              key={z}
              cx={side * (l / 2 - 5) - 1}
              cy={(side * (l / 2 - 5) + 1) * 0.42 - z}
              r="1.65"
              fill="var(--top)"
            />
          ))}
        </g>
      ))}
      <Block x={-l / 2} y={-9} z={249} w={l} d={18} h={3} />
    </g>
  );
}
const positions = [
  [-141, -91],
  [-141, 91],
  [141, -91],
  [141, 91],
];
function Cage() {
  return (
    <g fill="none">
      <path
        strokeWidth="1.65"
        d={sequence(4, (i) =>
          sequence(4, (j) =>
            i === 0 || j === 0 || i === 3 || j === 3
              ? "M" + project(i * 8 - 12, j * 8 - 12, 65) + "v-149"
              : "",
          ),
        )}
      />
      <path
        strokeWidth="1.2"
        d={sequence(15, (i) => plate(-13, -13, 71 + 10 * i, 26, 26))}
      />
    </g>
  );
}

function Floor() {
  return (
    <g>
      <Block x={-169} y={-121} z={252} w={338} d={242} h={4} />
      <path
        strokeWidth=".8"
        d={sequence(
          23,
          (i) => "M" + project(i * 14 - 154, 10, 256) + "l-111,46.62",
        )}
      />
      <path
        strokeWidth="1.4"
        d={
          sequence(
            27,
            (i) => "M" + project(i * 12 - 156, 10, 265) + "l-105,44.1v6",
          ) +
          sequence(
            9,
            (i) => "M" + project(-163, 14 + i * 12, 263) + "l326,136.92",
          )
        }
      />
      <Block x={-169} y={-121} z={256} w={338} d={145} h={23} hatch />
      <Block x={-169} y={24} z={256} w={133} d={97} h={23} hatch />
      <path
        d={
          sequence(11, (i) => "M" + project(-35, 28 + i * 9, 279) + "v23") +
          sequence(23, (i) => "M" + project(-33 + i * 9, 24, 279) + "v23")
        }
        strokeOpacity=".5"
      />
      <Block x={-169} y={121} z={252} w={338} d={3} h={27} />
      <Block x={169} y={-121} z={252} w={3} d={245} h={27} />
      <path
        d={
          sequence(21, (i) => "M" + project(i * 16 - 163, 124, 279) + "v27") +
          sequence(15, (i) => "M" + project(172, i * 16 - 114, 279) + "v27")
        }
      />
    </g>
  );
}

const Drawing = memo(function Drawing() {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  const ref = (name: string) => "#" + id + name;
  return (
    <svg
      viewBox="0 0 700 820"
      className={styles.drawing}
      role="img"
      aria-label="Illustrative cutaway of a structural bay, from concrete footings through a reinforced column cage and bolted steel frame to a partly cast floor slab."
    >
      <defs>
        <pattern
          id={id + "lines"}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(67)"
        >
          <path d="M0 0V4" stroke="#0e2130" strokeWidth="1.35" opacity=".4" />
        </pattern>
        <g id={id + "base"}>
          <Block x={-35} y={-35} z={0} w={70} d={70} h={6} />
          <Block x={-31} y={-31} z={6} w={62} d={62} h={34} hatch />
          <path
            d={sequence(
              10,
              (i) =>
                "M" +
                project(i * 6 - 27, 31, 40) +
                "v34M" +
                project(31, i * 6 - 27, 40) +
                "v34",
            )}
            opacity=".55"
          />
          <Block x={-21} y={-21} z={40} w={42} d={42} h={23} />
          <path
            d={
              sequence(3, (i) => plate(-12, -12, 66 + i * 5, 24, 24)) +
              sequence(4, (i) =>
                sequence(4, (j) =>
                  i === 0 || j === 0 || i === 3 || j === 3
                    ? "M" + project(i * 8 - 12, j * 8 - 12, 63) + "v-18"
                    : "",
                ),
              )
            }
          />
        </g>
        <g id={id + "cap"}>
          <Block x={-22} y={-22} z={214} w={44} d={44} h={8} />
          {[-17, 17].map((x) =>
            [-17, 17].map((y) => (
              <Block
                key={x + "," + y}
                x={x - 2}
                y={y - 2}
                z={222}
                w={4}
                d={4}
                h={5}
              />
            )),
          )}
        </g>
        <g id={id + "pier"}>
          <Block x={-16} y={-16} z={63} w={32} d={32} h={151} />
          <path
            d={sequence(
              4,
              (i) =>
                "M" + project(-16, 16, 78 + 40 * i) + "l32,13.44 32,-13.44",
            )}
            opacity=".58"
          />
          <use href={ref("cap")} />
        </g>
        <g id={id + "primary"}>
          <Beam length={310} />
        </g>
        <g id={id + "secondary"} transform="scale(-1 1)">
          <Beam length={164} />
        </g>
      </defs>
      <g
        transform="translate(340 651)"
        style={
          { "--hatch": "url(" + ref("lines") + ")" } as React.CSSProperties
        }
      >
        <g className={styles.bay} fill="none" strokeLinejoin="round">
          <path
            stroke="#abc3cd"
            strokeWidth=".8"
            opacity=".3"
            d={
              sequence(
                13,
                (i) => "M" + project(i * 30 - 180, -141, 0) + "l-282,118.44",
              ) +
              sequence(
                9,
                (i) => "M" + project(-201, i * 30 - 120, 0) + "l402,168.84",
              )
            }
          />
          <path
            stroke="#e6e3cd"
            strokeDasharray="5 6"
            opacity=".44"
            d={positions
              .map(
                ([x, y]) =>
                  "M" + project(x, y, 0) + "V" + ((x + y) * 0.42 - 475),
              )
              .join("")}
          />
          {layers.map(([label], index) => (
            <g key={label} className={styles.part} data-layer={index}>
              {index === 0 &&
                positions.map(([x, y]) => (
                  <use
                    key={x + "," + y}
                    href={ref("base")}
                    transform={"translate(" + project(x, y, 0) + ")"}
                  />
                ))}
              {index === 1 &&
                positions.map(([x, y], i) => (
                  <g
                    key={x + "," + y}
                    transform={"translate(" + project(x, y, 0) + ")"}
                  >
                    {i === 3 ? (
                      <>
                        <Cage />
                        <Block x={-16} y={-16} z={63} w={32} d={32} h={48} />
                        <use href={ref("cap")} />
                      </>
                    ) : (
                      <use href={ref("pier")} />
                    )}
                  </g>
                ))}
              {index === 2 && (
                <>
                  <use
                    href={ref("primary")}
                    transform={"translate(" + project(0, -91, 0) + ")"}
                  />
                  {[-141, -47, 47, 141].map((x) => (
                    <use
                      key={x}
                      href={ref("secondary")}
                      transform={"translate(" + project(x, 0, 0) + ")"}
                    />
                  ))}
                  <use
                    href={ref("primary")}
                    transform={"translate(" + project(0, 91, 0) + ")"}
                  />
                </>
              )}
              {index === 3 && <Floor />}
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
});

export default function Assembly() {
  const root = useRef<HTMLElement>(null);
  const [active, select] = useState(0);
  const override = useRef<number | null>(null);
  const [name, discipline, description] = layers[active];
  useEffect(() => {
    const section = root.current!;
    const follow = matchMedia(
      "(prefers-reduced-motion:no-preference) and (min-height:680px)",
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const distance = height - section.firstElementChild!.clientHeight;
      if (!follow.matches || distance < 1) {
        section.style.removeProperty("--spread");
        return;
      }
      if (
        override.current !== null &&
        Math.abs(window.scrollY - override.current) < 48
      )
        return;
      override.current = null;
      const t = Math.max(0, Math.min(1, -top / distance));
      section.style.setProperty("--spread", String(Math.min(1, t * 1.22)));
      select(Math.min(3, Math.floor(t * 4)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    follow.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      follow.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section
      className={styles.scene}
      ref={root}
      aria-label="Construction expertise"
    >
      <div className={styles.stage} data-selected={active}>
        <div className={styles.model}>
          <Drawing />
        </div>
        <div className={styles.copy}>
          <h2 className="eyebrow">
            Engineering &nbsp; / &nbsp; Structural study
          </h2>
          <div
            className={styles.controls}
            role="group"
            aria-label="Explore a structural layer"
          >
            {layers.map(([label], i) => (
              <button
                type="button"
                aria-pressed={i === active}
                key={label}
                onClick={() => {
                  override.current = window.scrollY;
                  root.current?.style.setProperty("--spread", "1");
                  select(i);
                }}
              >
                <span>0{i + 1}</span>
                {label}
              </button>
            ))}
          </div>
          <div className={styles.description} key={name}>
            <h3>{discipline}</h3>
            <p>{description}</p>
          </div>
          <Link href="/v2/services#machinery" className="action">
            Plant and machinery ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
