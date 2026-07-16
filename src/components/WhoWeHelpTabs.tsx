"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { images } from "@/lib/images";

const TABS = [
  {
    label: "Skilled workers",
    image: images.whoWorkers,
    heading: "Skilled workers in the Gulf",
    body: "You're in Dubai or across the UAE and ready for the next step. We match your skills to verified Polish employers and handle the paperwork, so you can focus on the move.",
    cta: "See recruitment →",
  },
  {
    label: "Immigration seekers",
    image: images.whoImmigration,
    heading: "Individuals seeking Poland immigration",
    body: "Visas, permits, and the details that trip people up. We give honest, plain-language guidance for your exact situation, so you always know what's next and what it costs.",
    cta: "See guidance →",
  },
];

export default function WhoWeHelpTabs() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <div>
      <div className="mb-9 flex gap-8 border-b border-border">
        {TABS.map((t, i) => (
          <button
            key={t.label}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={active === i}
            className={`cursor-pointer border-b-2 pb-3.5 pt-1 font-sans text-base font-semibold transition-colors ${
              active === i
                ? "border-gold text-ink"
                : "border-transparent text-brown-4 hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="overflow-hidden rounded-2xl">
          <Image
            src={tab.image}
            alt={tab.heading}
            width={900}
            height={720}
            className="block h-[360px] w-full object-cover"
          />
        </div>
        <div>
          <h3 className="mb-3.5 text-[28px] font-semibold">{tab.heading}</h3>
          <p className="mb-5 text-[16.5px] leading-relaxed text-brown-1">{tab.body}</p>
          <Link href="/services" className="text-[16px] font-semibold text-red">
            {tab.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}
