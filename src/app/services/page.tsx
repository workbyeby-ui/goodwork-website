import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ClipReveal from "@/components/ClipReveal";
import Faq from "@/components/Faq";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Services — Good Work",
  description:
    "Direct recruitment from the Gulf, honest placement, and clear immigration guidance for Poland.",
};

const BULLETS_1 = [
  "Verified employers and genuine openings",
  "Interview prep and offer explained in full",
  "Clear, honest fees, no surprises",
];

const BULLETS_2 = [
  "Skills assessed by people, not just a form",
  "Role and region matched to your life",
  "Support that continues after you arrive",
];

const GUIDANCE_COLUMNS = [
  {
    title: "Work permits & visas",
    body: "The right permit for your role, prepared correctly the first time.",
  },
  {
    title: "Documents & timelines",
    body: "A clear checklist and realistic dates, no vague promises.",
  },
  {
    title: "Settling in Poland",
    body: "Registration and first steps once you land, with people nearby.",
  },
];

const PROCESS = [
  {
    n: "01",
    title: "Free consultation",
    body: "An honest look at where you stand and what's realistic.",
    active: true,
  },
  {
    n: "02",
    title: "Match & interview",
    body: "Verified roles presented, interviews prepared with you.",
  },
  {
    n: "03",
    title: "Permits & paperwork",
    body: "Permit, visa, and documents handled step by step.",
  },
  {
    n: "04",
    title: "Arrival & support",
    body: "You arrive with a job and a team you can still reach.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Who pays your fee, the employer or me?",
    answer:
      "The employer. Recruitment and matching are covered by the company hiring you, so there's no fee for candidates.",
  },
  {
    question: "How do you verify an employer?",
    answer:
      "We meet employers in person, confirm registration, and review the contract terms before any role is opened for candidates.",
  },
  {
    question: "Is the contract in a language I understand?",
    answer: "Yes. We walk through every clause with you in plain English before you sign anything.",
  },
  {
    question: "What if I only need immigration advice, not a job?",
    answer:
      "That's fine, our immigration guidance stands on its own for people who already have an offer or a route in mind.",
  },
];

const SECTOR_GALLERY = [
  images.sectorGallery1,
  images.sectorGallery2,
  images.sectorGallery3,
  images.sectorGallery4,
  images.sectorGallery5,
];

export default function ServicesPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section className="mx-auto max-w-[1200px] px-6 pb-10 pt-[74px] sm:px-10">
        <Reveal className="mb-4 text-[13px] font-bold uppercase tracking-[.14em] text-red">
          Our services
        </Reveal>
        <Reveal delay={80}>
          <h1 className="max-w-[780px] text-[36px] font-medium leading-[1.05] tracking-[-.02em] sm:text-[46px] lg:text-[56px]">
            Everything between a job in Poland and the plane you take to get there.
          </h1>
        </Reveal>
        <Reveal delay={160} className="mt-6 max-w-[600px] text-lg leading-relaxed text-brown-1">
          We keep our focus narrow on purpose: direct recruitment from the Gulf, honest
          placement, and clear immigration guidance. Done properly, that&apos;s enough.
        </Reveal>
      </section>

      {/* SERVICE 1 */}
      <section className="mx-auto max-w-[1200px] px-6 pt-10 sm:px-10">
        <Reveal className="grid grid-cols-1 gap-8 rounded-[20px] border border-border p-6 sm:p-11 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <div className="mb-2.5 text-[15px] text-red">Service 01</div>
            <h2 className="mb-4 text-[26px] font-semibold leading-[1.15] sm:text-[30px]">
              Direct recruitment, Dubai → Poland
            </h2>
            <p className="mb-[22px] text-base leading-relaxed text-brown-1">
              We work hand-in-hand with Polish employers, no chains of sub-agents taking a cut
              and blurring the truth. You get real vacancies, contracts written plainly, and one
              team that stays with you from the first interview to your first day at work.
            </p>
            <ul className="flex flex-col gap-3">
              {BULLETS_1.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" />
                  <span className="text-[15px] text-brown-3">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-[280px] overflow-hidden rounded-[14px] sm:h-[340px]">
            <Image
              src={images.svc1}
              alt="Direct recruitment, Dubai to Poland"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* SERVICE 2 */}
      <section className="mx-auto max-w-[1200px] px-6 pt-6 sm:px-10">
        <Reveal className="grid grid-cols-1 gap-8 rounded-[20px] border border-border p-6 sm:p-11 md:grid-cols-2 md:items-center md:gap-12">
          <div className="relative order-2 h-[280px] overflow-hidden rounded-[14px] sm:h-[340px] md:order-1">
            <Image
              src={images.svc2}
              alt="Job placement and employer matching"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="order-1 md:order-2">
            <div className="mb-2.5 text-[15px] text-red">Service 02</div>
            <h2 className="mb-4 text-[26px] font-semibold leading-[1.15] sm:text-[30px]">
              Job placement &amp; employer matching
            </h2>
            <p className="mb-[22px] text-base leading-relaxed text-brown-1">
              A good match lasts. We take the time to read your real experience, trade, sites,
              machinery, languages, and place you where the role and the region actually fit, so
              you&apos;re still happy well past the first month.
            </p>
            <ul className="flex flex-col gap-3">
              {BULLETS_2.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" />
                  <span className="text-[15px] text-brown-3">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* SERVICE 3: IMMIGRATION GUIDANCE */}
      <section className="mx-auto max-w-[1200px] px-6 pt-6 sm:px-10">
        <Reveal className="relative flex min-h-[420px] items-end overflow-hidden rounded-[20px]">
          <Image
            src={images.svc3}
            alt="Immigration guidance for individuals"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(21,71,36,.92) 20%, rgba(21,71,36,.55) 60%, rgba(21,71,36,.25))",
            }}
          />
          <div className="relative w-full p-6 text-white sm:p-11">
            <div className="mb-2.5 text-[15px] opacity-80">Service 03</div>
            <h2 className="mb-3.5 max-w-[560px] text-[26px] font-semibold leading-[1.15] sm:text-[30px]">
              Immigration guidance for individuals
            </h2>
            <p className="mb-[30px] max-w-[600px] text-base leading-relaxed opacity-90">
              Visas, work permits, and the small details that trip people up. We give
              plain-language advice for your exact situation, so you always know the next step
              and what it costs.
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {GUIDANCE_COLUMNS.map((col) => (
                <div key={col.title} className="border-t border-white/28 pr-5 pt-4">
                  <h4 className="mb-1.5 text-[16.5px] font-bold">{col.title}</h4>
                  <p className="text-sm leading-relaxed opacity-[.82]">{col.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTOR GALLERY */}
      <section className="mx-auto max-w-[1200px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[28px] font-medium tracking-[-.02em] sm:text-[32px]">
            Where you&apos;ll actually work.
          </h2>
          <span className="text-sm text-brown-4">Drop your own photos below</span>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" style={{ gridAutoRows: "190px" }}>
          <ClipReveal className="col-span-2 row-span-2 overflow-hidden rounded-[14px]">
            <div className="relative h-full w-full">
              <Image
                src={SECTOR_GALLERY[0]}
                alt="Sector photo"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </ClipReveal>
          {SECTOR_GALLERY.slice(1).map((src, i) => (
            <ClipReveal key={src} delay={60 + i * 60} className="overflow-hidden rounded-[14px]">
              <div className="relative h-full w-full">
                <Image
                  src={src}
                  alt="Sector photo"
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ClipReveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-[1200px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-3.5 text-[13px] font-bold uppercase tracking-[.14em] text-red">
          How we work
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mb-[46px] text-[30px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[38px]">
            A process you can actually follow.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 100}
              className={`border-t-2 pt-5 ${i === 0 ? "border-ink" : "border-border"}`}
            >
              <div
                className="text-[32px] font-semibold sm:text-[36px]"
                style={{ color: i === 0 ? "#154724" : "#969379" }}
              >
                {step.n}
              </div>
              <h4 className="mb-2 mt-3 text-[17px] font-bold">{step.title}</h4>
              <p className="text-[15px] leading-relaxed text-brown-2">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[860px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-[34px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
            Questions
          </div>
          <h2 className="text-[28px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[34px]">
            About our services.
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <Faq items={FAQ_ITEMS} />
        </Reveal>
      </section>

      {/* CTA BAND */}
      <section className="mx-auto mt-[90px] max-w-[1200px] px-6 sm:px-10">
        <Reveal className="dark-surface rounded-[20px] bg-ink px-7 py-16 text-white sm:px-14">
          <div className="max-w-[600px]">
            <h2 className="mb-4 text-[30px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
              Not sure which service you need?
            </h2>
            <p className="mb-7 text-[17px] leading-relaxed opacity-[.88]">
              Start with a free consultation. We&apos;ll point you the right way, even if
              that&apos;s not with us.
            </p>
            <Link
              href="/contact"
              className="inline-block rounded-lg bg-white px-[30px] py-[15px] text-base font-bold text-ink"
            >
              Book a free consultation
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
