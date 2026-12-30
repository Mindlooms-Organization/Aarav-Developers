"use client";
import { useEffect } from "react";
export default function Reveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("arrived");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -5%" },
    );
    document.querySelectorAll(".reveal").forEach((section) => {
      if (section.getBoundingClientRect().top >= innerHeight) {
        section.classList.add("waiting");
        observer.observe(section);
      }
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
