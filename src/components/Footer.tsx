import Image from "next/image";
import Link from "next/link";
import { DUBAI_OFFICES, POLAND_OFFICES } from "@/lib/offices";

export default function Footer() {
  return (
    <footer className="mx-auto mt-[90px] flex max-w-[1240px] flex-wrap items-start justify-between gap-8 border-t border-border px-6 py-10 pb-14 sm:px-10">
      <div className="max-w-[320px]">
        <div className="mb-3.5 flex items-center gap-2.5">
          <Image src="/brand/logo-mark.png" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="text-[19px] font-semibold text-ink">Good Work</span>
        </div>
        <p className="text-[14.5px] leading-relaxed text-brown-2">
          Direct recruitment and immigration guidance, from Dubai to Poland.
        </p>
      </div>

      <div className="flex flex-wrap gap-16">
        <div>
          <div className="mb-3.5 text-[12.5px] font-bold uppercase tracking-[.1em] text-brown-4">
            Pages
          </div>
          <div className="flex flex-col gap-2.5 text-[15px] text-brown-3">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <div className="mb-3.5 text-[12.5px] font-bold uppercase tracking-[.1em] text-brown-4">
            Get in touch
          </div>
          <div className="flex flex-col gap-2.5 text-[15px] text-brown-3">
            <a href="mailto:info@goodwork4u.com">info@goodwork4u.com</a>
          </div>
        </div>
        {[
          { region: "Dubai, UAE", offices: DUBAI_OFFICES },
          { region: "Poland", offices: POLAND_OFFICES },
        ].map((group) => (
          <div key={group.region} className="max-w-[260px]">
            <div className="mb-3.5 text-[12.5px] font-bold uppercase tracking-[.1em] text-brown-4">
              {group.region}
            </div>
            <div className="flex flex-col gap-3.5">
              {group.offices.map((office) => (
                <address key={office.name} className="text-[14px] not-italic leading-relaxed text-brown-3">
                  <span className="block font-semibold">{office.name}</span>
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="w-full pt-2.5 text-[13px] text-brown-4">
        © {new Date().getFullYear()} Good Work. All rights reserved.
      </div>
    </footer>
  );
}
