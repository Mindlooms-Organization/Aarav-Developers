"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function NavMotion() {
  const path = usePathname();
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".topLinks")!;
    const dot = nav.querySelector<HTMLElement>(".navPointer")!;
    let cancelled = false;
    let release = () => {};
    import("gsap").then(({ gsap }) => {
      if (cancelled) return;
      const reduced = matchMedia("(prefers-reduced-motion:reduce)");
      const active = nav.querySelector<HTMLElement>("[aria-current]");
      function follow(item: HTMLElement | null) {
        gsap.to(dot, {
          x: item?.offsetLeft ?? 0,
          width: item?.offsetWidth ?? 0,
          opacity: item ? 1 : 0,
          duration: reduced.matches ? 0 : 0.38,
          ease: "power3.out",
          overwrite: true,
        });
      }
      function point(e: Event) {
        if (e.target instanceof HTMLAnchorElement) follow(e.target);
      }
      function reset() {
        follow(active);
      }
      reset();
      nav.addEventListener("pointerover", point);
      nav.addEventListener("focusin", point);
      nav.addEventListener("pointerleave", reset);
      nav.addEventListener("focusout", reset);
      window.addEventListener("resize", reset);
      release = () => {
        gsap.killTweensOf(dot);
        nav.removeEventListener("pointerover", point);
        nav.removeEventListener("focusin", point);
        nav.removeEventListener("pointerleave", reset);
        nav.removeEventListener("focusout", reset);
        window.removeEventListener("resize", reset);
      };
    });
    return () => {
      cancelled = true;
      release();
    };
  }, [path]);
  return null;
}
