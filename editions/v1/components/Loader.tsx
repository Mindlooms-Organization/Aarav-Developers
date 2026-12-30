"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
export default function Loader() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    const finish = () => {
      if (alive) setReady(true);
    };
    const timer = setTimeout(finish, 4000);
    const hero = document.querySelector<HTMLImageElement>(".openingImage img");
    Promise.all([
      document.fonts.ready,
      hero ? hero.decode().catch(() => {}) : Promise.resolve(),
    ]).then(finish);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);
  return (
    <>
      <div className="brandLoader" data-ready={ready} aria-hidden="true">
        <Image
          src="/v1/media/arav.svg"
          alt=""
          width={120}
          height={100}
          unoptimized
        />
      </div>
      <noscript>
        <style>{`.brandLoader{display:none}`}</style>
      </noscript>
    </>
  );
}
