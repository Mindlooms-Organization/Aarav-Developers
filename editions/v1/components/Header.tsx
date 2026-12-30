"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { links } from "@/editions/v1/data/company";
import NavMotion from "./NavMotion";
import Enquiry from "./Enquiry";

export function Crest() {
  return (
    <Link prefetch={false} href="/v1" aria-label="Arav Contracts home">
      <Image src="/v1/media/crest.svg" width={46} height={46} alt="" unoptimized />
    </Link>
  );
}
export default function Header() {
  const path = usePathname();
  return (
    <header className="mast">
      <NavMotion />
      <nav className="topLinks" aria-label="Main">
        <span className="navPointer" aria-hidden />
        {links.slice(1, 4).map(([name, url]) => (
          <Link
            prefetch={false}
            key={url}
            href={url}
            aria-current={path === url ? "page" : undefined}
          >
            {name}
          </Link>
        ))}
      </nav>
      <Dialog.Root>
        <Dialog.Trigger className="toggle">
          <i />
          Menu
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="veil" />
          <Dialog.Content className="unfold" aria-describedby={undefined}>
            <Dialog.Title className="sr-only">Navigation</Dialog.Title>
            <Dialog.Close className="toggle">
              <i />
              Close
            </Dialog.Close>
            <Dialog.Close asChild>
              <Link prefetch={false} href="/v1">
                <Image
                  src="/v1/media/crest.svg"
                  alt="Arav home"
                  width={46}
                  height={46}
                  unoptimized
                />
              </Link>
            </Dialog.Close>
            <nav>
              {links.map(([name, url], i) => (
                <Dialog.Close asChild key={url}>
                  <Link
                    prefetch={false}
                    href={url}
                    aria-current={path === url ? "page" : undefined}
                    style={{ animationDelay: i * 55 + "ms" }}
                  >
                    <small>0{i + 1}</small>
                    {name}
                    <span>↗</span>
                  </Link>
                </Dialog.Close>
              ))}
              <Dialog.Close asChild>
                <Link href="/v1#clients" prefetch={false}>
                  Clients <span>↗</span>
                </Link>
              </Dialog.Close>
              <Dialog.Close asChild>
                <a href="/">
                  Website versions <span aria-hidden="true">?</span>
                </a>
              </Dialog.Close>
              <Dialog.Close asChild>
                <a
                  href="/v1/documents/arav-profile.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Brochure <span aria-hidden="true">PDF</span>
                </a>
              </Dialog.Close>
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Crest />
      <div className="navEnd">
        <a
          href="/v1/documents/arav-profile.pdf"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View company brochure PDF in a new tab"
        >
          Brochure
        </a>
        <Link href="/v1#clients" prefetch={false}>
          Clients
        </Link>
        <Link href="/v1/contact" prefetch={false}>
          Contact
        </Link>
        <Enquiry />
      </div>
    </header>
  );
}
