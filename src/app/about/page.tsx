import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About — Good Work",
  description:
    "We built the agency we wished existed for workers: direct, honest, with real people on both ends of the journey.",
};

const VALUES = [
  {
    n: "01",
    title: "Honesty first",
    body: "If a role or a route isn't right for you, we'll say so. Clear fees, real timelines, no comfortable lies.",
    active: true,
  },
  {
    n: "02",
    title: "Direct, not layered",
    body: "We deal with employers ourselves. Fewer hands in the chain means fewer things lost and fewer surprises.",
  },
  {
    n: "03",
    title: "Present on both sides",
    body: "Offices in Dubai and Poland mean support doesn't end at departures. We're there when you land, too.",
  },
];

const TEAM = [
  { image: images.team1, role: "Founder & CEO", office: "Dubai office" },
  { image: images.team2, role: "Head of Recruitment", office: "Dubai office" },
  { image: images.team3, role: "Immigration Lead", office: "Poland office" },
  { image: images.team4, role: "Client Success", office: "Poland office" },
];

const MILESTONES = [
  {
    title: "Founded",
    body: "Started in Dubai to fix a broken recruitment chain.",
  },
  {
    title: "Poland office opened",
    body: "A team on the ground for employer liaison and permits.",
  },
  {
    title: "Six sectors, one standard",
    body: "Grew our coverage without loosening how we vet employers.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* HEADER */}
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-6 pb-10 pt-[74px] sm:px-10 md:grid-cols-[1.1fr_.9fr] md:gap-14">
        <div>
          <Reveal className="mb-4 text-[13px] font-bold uppercase tracking-[.14em] text-red">
            About Good Work
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[36px] font-medium leading-[1.06] tracking-[-.02em] sm:text-[44px] lg:text-[52px]">
              We built the agency we wished existed for workers.
            </h1>
          </Reveal>
          <Reveal delay={160} className="mt-6 max-w-[500px] text-lg leading-relaxed text-brown-1">
            Too many people leave the Gulf on the strength of a promise that falls apart on
            arrival. We started Good Work to do it differently, directly, honestly, and with
            real people on both ends of the journey.
          </Reveal>
        </div>
        <Reveal delay={120} className="relative h-[300px] overflow-hidden rounded-2xl sm:h-[420px]">
          <Image
            src={images.aboutHero}
            alt="Good Work team"
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
        </Reveal>
      </section>

      {/* VALUES */}
      <section className="mx-auto max-w-[1200px] px-6 pb-5 pt-[90px] sm:px-10">
        <Reveal className="mb-3.5 text-[13px] font-bold uppercase tracking-[.14em] text-red">
          What we stand for
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mb-[46px] max-w-[560px] text-[30px] font-medium leading-[1.1] tracking-[-.02em] sm:text-[38px]">
            Three promises we don&apos;t bend on.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal
              key={v.n}
              delay={i * 100}
              className={`border-t-2 pt-5 ${i === 0 ? "border-ink" : "border-border"}`}
            >
              <div
                className="text-[32px] font-semibold sm:text-[36px]"
                style={{ color: i === 0 ? "#154724" : "#969379" }}
              >
                {v.n}
              </div>
              <h3 className="mb-2 mt-3.5 text-[19px] font-bold">{v.title}</h3>
              <p className="text-[15px] leading-relaxed text-brown-1">{v.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* BRIDGE / OFFICES */}
      <section className="mx-auto max-w-[1200px] px-6 pb-5 pt-[90px] sm:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
          <Reveal>
            <h2 className="mb-[18px] text-[28px] font-medium leading-[1.12] tracking-[-.02em] sm:text-[34px]">
              A bridge, not a booking desk.
            </h2>
            <p className="mb-4 text-base leading-relaxed text-brown-1">
              Good Work sits between two worlds, the Gulf, where skilled people are ready for
              more, and Poland, where good employers need them. Our whole job is to make that
              crossing safe and clear.
            </p>
            <p className="text-base leading-relaxed text-brown-1">
              That means we stay small enough to know your name and steady enough to answer the
              phone months after you&apos;ve arrived.
            </p>
          </Reveal>
          <div className="flex flex-col gap-4">
            <Reveal delay={60} className="relative h-[160px] overflow-hidden rounded-[14px]">
              <Image
                src={images.aboutDubai}
                alt="Dubai, UAE"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(0deg, rgba(21,71,36,.8), transparent 60%)" }}
              />
              <div className="absolute bottom-0 left-0 p-5 text-white">
                <div className="text-[15px] font-bold">Dubai, UAE</div>
                <div className="text-[13px] opacity-[.82]">Where your journey begins</div>
              </div>
            </Reveal>
            <Reveal delay={120} className="relative h-[160px] overflow-hidden rounded-[14px]">
              <Image
                src={images.aboutPoland}
                alt="Poland"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(0deg, rgba(21,71,36,.8), transparent 60%)" }}
              />
              <div className="absolute bottom-0 left-0 p-5 text-white">
                <div className="text-[15px] font-bold">Poland</div>
                <div className="text-[13px] opacity-[.82]">Where your new chapter starts</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="mx-auto max-w-[1200px] px-6 pb-5 pt-[90px] sm:px-10">
        <Reveal className="mb-10 max-w-[600px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.14em] text-red">
            The team
          </div>
          <h2 className="text-[30px] font-medium leading-[1.1] tracking-[-.02em] sm:text-[38px]">
            The people you&apos;ll actually talk to.
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {TEAM.map((member, i) => (
            <Reveal key={member.role} delay={i * 80}>
              <div className="relative mb-3.5 h-[180px] overflow-hidden rounded-[14px] sm:h-[220px]">
                <Image
                  src={member.image}
                  alt={member.role}
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="text-[15.5px] font-bold">{member.role}</div>
              <div className="text-[13.5px] text-brown-4">{member.office}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MILESTONES */}
      <section className="mt-[90px] border-y border-border">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 py-[54px] sm:grid-cols-3 sm:px-10">
          {MILESTONES.map((m, i) => (
            <Reveal key={m.title} delay={i * 120}>
              <div className="mb-1.5 text-[24px] font-semibold sm:text-[26px]">{m.title}</div>
              <div className="text-[14.5px] text-brown-2">{m.body}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA BAND */}
      <section className="mx-auto mt-[90px] max-w-[1200px] px-6 sm:px-10">
        <Reveal className="dark-surface rounded-[20px] bg-ink px-7 py-16 text-white sm:px-14">
          <div className="max-w-[600px]">
            <h2 className="mb-4 text-[30px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
              Let&apos;s talk about your move.
            </h2>
            <p className="mb-7 text-[17px] leading-relaxed opacity-[.88]">
              A free consultation is the simplest way to see if we&apos;re the right team for
              your journey.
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
