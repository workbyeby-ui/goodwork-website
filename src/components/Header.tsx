"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openedForPath, setOpenedForPath] = useState(pathname);

  if (pathname !== openedForPath) {
    setOpenedForPath(pathname);
    if (open) setOpen(false);
  }

  return (
    <header
      className="sticky top-0 border-b border-border bg-cream/92 backdrop-blur-md"
      style={{ zIndex: 60 }}
    >
      <nav className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-[18px] sm:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/brand/logo-mark.png" alt="" width={36} height={36} priority className="h-9 w-9" />
          <span className="text-[21px] font-semibold tracking-[-0.01em] text-ink">Good Work</span>
        </Link>

        <div className="hidden items-center gap-8 text-[15.5px] font-medium md:flex">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={active ? "text-red" : "text-brown-3 hover:text-red"}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="rounded-lg bg-ink px-5 py-[11px] font-semibold text-white hover:text-white/85"
          >
            Free consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-[5px] md:hidden"
        >
          <span
            className={`h-[1.5px] w-5 bg-ink transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`}
          />
          <span className={`h-[1.5px] w-5 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`h-[1.5px] w-5 bg-ink transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-cream md:hidden">
          <div className="flex flex-col gap-1 px-6 py-4 text-[15.5px] font-medium">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-3 transition-colors active:bg-ink/5 ${active ? "text-red" : "text-brown-3"}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-2 rounded-lg bg-ink px-5 py-3 text-center font-semibold text-white"
            >
              Free consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
