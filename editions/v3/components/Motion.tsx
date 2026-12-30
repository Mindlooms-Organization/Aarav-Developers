"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".statement span", {
        opacity: 0.7,
        filter: "blur(5px)",
        stagger: 0.15,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".statement",
          start: "top 90%",
          end: "bottom 60%",
          scrub: 0.3,
        },
      });
      gsap.utils.toArray<HTMLElement>(".exposure").forEach((el) => {
        gsap.from(el, {
          clipPath: "inset(12% 9% 0% 9% round 45% 4% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "center 64%",
            scrub: 0.4,
          },
        });
      });
      gsap.to(".cinema", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".opening",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => media.revert();
  }, []);
  return null;
}
