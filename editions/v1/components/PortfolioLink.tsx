"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps } from "react";

// Wait only for the destination image. A cold route can finish without a transition.
function waitForPlate(slug: string) {
  return new Promise<void>((resolve) => {
    const done = () => {
      observer.disconnect();
      clearTimeout(deadline);
      resolve();
    };
    const observer = new MutationObserver(() => {
      const picture = document.getElementById("plate-" + slug);
      if (!(picture instanceof HTMLImageElement)) return;
      observer.disconnect();
      picture.decode().then(done, done);
    });
    const deadline = setTimeout(done, 650);
    observer.observe(document.body, { childList: true, subtree: true });
  });
}

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  slug: string;
};
export default function PortfolioLink({ slug, ...props }: Props) {
  const router = useRouter();
  const href = "/v1/projects/" + slug;
  return (
    <Link
      {...props}
      prefetch={false}
      href={href}
      onNavigate={(event) => {
        if (
          !document.startViewTransition ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const plate = Array.from(
          document.querySelectorAll<HTMLImageElement>(
            '[data-plate="' + slug + '"]',
          ),
        ).find((image) => image.naturalWidth && image.clientWidth);
        if (!plate) return;
        event.preventDefault();
        plate.style.viewTransitionName = "arav-" + slug;
        const transition = document.startViewTransition(() => {
          const loaded = waitForPlate(slug);
          router.push(href);
          return loaded;
        });
        const clear = () => plate.style.removeProperty("view-transition-name");
        transition.finished.then(clear, clear);
      }}
    />
  );
}
