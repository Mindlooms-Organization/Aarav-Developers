"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { links } from "@/editions/v3/data/company";
import Enquiry from "./Enquiry";

export function Crest() {
  return (
    <Link href="/v3" aria-label="Arav Contracts home">
      <Image src="/v3/media/crest.svg" width={46} height={46} alt="" unoptimized />
    </Link>
  );
}
export default function Header() {
  const path = usePathname();
  return (
    <header className="mast">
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
              <Link href="/v3">
                <Image
                  src="/v3/media/crest.svg"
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
            </nav>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <Crest />
      <Enquiry />
    </header>
  );
}
