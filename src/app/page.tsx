import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ClipReveal from "@/components/ClipReveal";
import Counter from "@/components/Counter";
import WhoWeHelpTabs from "@/components/WhoWeHelpTabs";
import Faq from "@/components/Faq";
import { images } from "@/lib/images";

const TRUST_POINTS = [
  "Verified employers only",
  "No candidate fees, ever",
  "Offices in Dubai & Poland",
];

const SECTORS = [
  { image: images.sectorWarehouse, label: "Warehouse & logistics" },
  { image: images.sectorConstruction, label: "Construction & trades" },
  { image: images.sectorManufacturing, label: "Manufacturing" },
  { image: images.sectorHospitality, label: "Hospitality" },
  { image: images.sectorDrivers, label: "Professional drivers" },
  { image: images.sectorAgriculture, label: "Agriculture & food" },
];

const JOURNEY = [
  {
    n: "01",
    title: "Free consultation",
    body: "Tell us your skills and goals. We tell you honestly where you stand.",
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
    body: "Work permit, visa, and documents, step by step with you.",
  },
  {
    n: "04",
    title: "Arrival in Poland",
    body: "You land with a job, a contract, and a team you can call.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "They found me a warehouse role in Wrocław in six weeks. The contract matched exactly what I was told upfront.",
    image: images.testimonial1,
    name: "Farhan A.",
    role: "Warehouse operative, Wrocław",
  },
  {
    quote:
      "I'd been quoted absurd agency fees elsewhere. Good Work walked me through the real permit process for free.",
    image: images.testimonial2,
    name: "Meera S.",
    role: "Immigration client, Kraków",
  },
  {
    quote:
      "Direct contact with the employer before I even flew out. No surprises when I landed.",
    image: images.testimonial3,
    name: "Rizwan K.",
    role: "Machine operator, Łódź",
  },
];

const GUIDES = [
  {
    image: images.guideDocuments,
    title: "Work permit types, explained",
    body: "Type A, seasonal, and the EU Blue Card — what applies to your role.",
  },
  {
    image: images.guideCost,
    title: "Cost of living, Poland vs. the Gulf",
    body: "What your salary actually stretches to once you land.",
  },
  {
    image: images.guideChecklist,
    title: "Documents checklist before you fly",
    body: "Everything to have ready, in the order you'll need it.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Do I pay any recruitment fees?",
    answer: "No. Employers cover our recruitment fee. You never pay to be placed in a job.",
  },
  {
    question: "How long does the process take?",
    answer:
      "Most candidates go from first call to a signed contract in six to ten weeks, depending on the sector and permit type.",
  },
  {
    question: "Do you help with the visa and permit?",
    answer:
      "Yes. We prepare and file the work permit application with the employer and guide you through the visa appointment.",
  },
  {
    question: "What happens after I arrive in Poland?",
    answer:
      "Our Poland office stays reachable for the first months, for anything from housing questions to employer issues.",
  },
];

const PARTNER_SLOTS = 5;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-cream pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-start gap-12 px-6 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* LEFT: copy */}
          <div>
            <Reveal className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[.14em] text-red">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              Dubai — Poland
            </Reveal>
            <Reveal delay={80}>
              <h1 className="max-w-[600px] text-[36px] font-medium leading-[1.1] tracking-[-.02em] text-ink sm:text-[46px] lg:text-[54px]">
                A better job and a new home, the honest way.
              </h1>
            </Reveal>
            <Reveal delay={160} className="mt-6 max-w-[480px] text-lg leading-relaxed text-brown-1">
              We connect skilled workers in the Gulf with verified jobs in Poland, and guide you
              through every step. No middlemen. No false promises.
            </Reveal>
            <Reveal delay={240} className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="rounded-lg bg-ink px-7 py-[15px] text-base font-bold text-white"
              >
                Book a free consultation
              </Link>
              <Link
                href="/services"
                className="rounded-lg border border-ink/20 px-6 py-[15px] text-base font-semibold text-ink transition-colors hover:bg-ink/5"
              >
                Explore services
              </Link>
            </Reveal>
            <Reveal delay={320} className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
              {TRUST_POINTS.map((point) => (
                <div key={point} className="flex items-center gap-2 text-[14.5px] font-medium text-brown-1">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="shrink-0 text-gold"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.16" />
                    <path
                      d="M4.5 8.2L6.8 10.5L11.5 5.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {point}
                </div>
              ))}
            </Reveal>
          </div>

          {/* RIGHT: framed photo */}
          <Reveal delay={200} className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
            <div
              className="pointer-events-none absolute -right-5 -top-5 h-[70%] w-[70%] rounded-full border-[10px] border-gold/25 sm:-right-8 sm:-top-8"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-xl">
              <Image
                src={images.heroHome}
                alt="A tradesperson on site, ready for the next step"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                priority
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl border border-border bg-cream-light px-5 py-4 shadow-lg sm:-left-8">
              <div className="text-2xl font-semibold text-ink">100%</div>
              <div className="text-[13px] text-brown-2">Direct — no middlemen</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTORS */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[90px] sm:px-10">
        <Reveal className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
          Sectors we recruit for
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mb-10 max-w-[640px] text-[32px] font-medium leading-[1.1] tracking-[-.02em] sm:text-[38px]">
            Real, verified openings across six industries.
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SECTORS.map((s, i) => (
            <Reveal key={s.label} delay={i * 60} className="text-center">
              <div className="relative mb-3 h-[130px] overflow-hidden rounded-[14px]">
                <Image
                  src={s.image}
                  alt={s.label}
                  fill
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="text-[14.5px] font-semibold">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="mt-[90px] border-y border-border">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-6 py-[54px] text-center sm:grid-cols-3 sm:px-10">
          <Reveal>
            <div className="text-[44px] font-semibold leading-none sm:text-[52px]">
              <Counter target={2} />
            </div>
            <div className="mt-2 text-[14.5px] text-brown-2">Offices — Dubai &amp; Poland</div>
          </Reveal>
          <Reveal delay={120} className="border-border sm:border-x">
            <div className="text-[44px] font-semibold leading-none sm:text-[52px]">
              <Counter target={6} />
            </div>
            <div className="mt-2 text-[14.5px] text-brown-2">Sectors we recruit for</div>
          </Reveal>
          <Reveal delay={240}>
            <div className="text-[44px] font-semibold leading-none sm:text-[52px]">
              <Counter target={100} suffix="%" />
            </div>
            <div className="mt-2 text-[14.5px] text-brown-2">Direct — no middlemen</div>
          </Reveal>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-10 max-w-[640px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
            Who we help
          </div>
          <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
            Two journeys, one team beside you.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <WhoWeHelpTabs />
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
          What we do
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mb-10 max-w-[640px] text-[32px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
            Direct recruitment and honest placement.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              image: images.svcDirect,
              n: "01",
              title: "Direct recruitment, Dubai → Poland",
              body: "We work directly with Polish employers. Real vacancies, clear contracts, one team from interview to arrival.",
            },
            {
              image: images.svcPlacement,
              n: "02",
              title: "Job placement & employer matching",
              body: "We read your experience properly and match you to the right role and region, so the fit lasts.",
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 120}>
              <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[18px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(0deg, rgba(21,71,36,.86) 12%, transparent 62%)",
                  }}
                />
                <div className="relative p-8 text-white">
                  <div className="mb-2 text-sm opacity-75">{card.n}</div>
                  <h3 className="mb-2.5 text-[24px] font-semibold sm:text-[26px]">{card.title}</h3>
                  <p className="max-w-[400px] text-[15.5px] leading-relaxed opacity-90">
                    {card.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* JOURNEY */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
          The journey
        </Reveal>
        <Reveal delay={60}>
          <h2 className="mb-[46px] text-[32px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
            Four steps, clearly explained.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 100}
              className={`border-t-2 pt-5 ${i === 0 ? "border-ink" : "border-border"}`}
            >
              <div
                className="text-[34px] font-semibold sm:text-[38px]"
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

      {/* OFFICES */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-10 max-w-[620px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
            On both sides
          </div>
          <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
            Present in Dubai and Poland.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            {
              image: images.officeDubai,
              title: "DUBAI, UAE",
              body: "Your first meeting, interviews, and Gulf-side documents.",
              location: "Downtown Business Center, Sheikh Zayed Road",
            },
            {
              image: images.officePoland,
              title: "POLAND",
              body: "Employer liaison, permits, and support once you arrive.",
              location: "Bydgoszcz · Olsztyn",
            },
          ].map((office, i) => (
            <Reveal key={office.title} delay={i * 120}>
              <div className="relative h-[320px] overflow-hidden rounded-[18px]">
                <Image
                  src={office.image}
                  alt={office.title}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(0deg, rgba(21,71,36,.82), transparent 55%)" }}
                />
                <div className="absolute bottom-0 left-0 p-[30px] text-white">
                  <div className="mb-1.5 font-bold tracking-[.04em]">{office.title}</div>
                  <p className="max-w-[320px] text-[14.5px] opacity-[.88]">{office.body}</p>
                  <div className="mt-2.5 text-[13px] font-semibold opacity-[.75]">{office.location}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[28px] font-medium tracking-[-.02em] sm:text-[32px]">
            Life on the other side.
          </h2>
          <span className="text-sm text-brown-4">Drop your own photos below</span>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4" style={{ gridAutoRows: "190px" }}>
          <ClipReveal className="col-span-2 row-span-2 overflow-hidden rounded-[14px]">
            <div className="relative h-full w-full">
              <Image
                src={images.gallery1}
                alt="Gallery photo"
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </ClipReveal>
          {[images.gallery2, images.gallery3, images.gallery4, images.gallery5].map((src, i) => (
            <ClipReveal key={src} delay={60 + i * 60} className="overflow-hidden rounded-[14px]">
              <div className="relative h-full w-full">
                <Image
                  src={src}
                  alt="Gallery photo"
                  fill
                  sizes="(min-width: 640px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            </ClipReveal>
          ))}
          {[images.gallery6, images.gallery7].map((src, i) => (
            <ClipReveal key={src} delay={300 + i * 60} className="col-span-2 overflow-hidden rounded-[14px]">
              <div className="relative h-full w-full">
                <Image
                  src={src}
                  alt="Gallery photo"
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </ClipReveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-10 max-w-[620px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
            In their words
          </div>
          <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
            People we&apos;ve placed.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="rounded-2xl border border-border p-[30px]">
              <p className="mb-6 text-[19px] italic leading-snug">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                  <Image src={t.image} alt={t.name} fill sizes="44px" className="object-cover" />
                </div>
                <div>
                  <div className="text-[14.5px] font-bold">{t.name}</div>
                  <div className="text-[13px] text-brown-4">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* GUIDES */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-10 max-w-[620px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.12em] text-red">
            Before you go
          </div>
          <h2 className="text-[32px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[40px]">
            A few things worth knowing.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {GUIDES.map((guide, i) => (
            <Reveal key={guide.title} delay={i * 100}>
              <Link href="/services" className="block">
                <div className="relative mb-4 h-[190px] overflow-hidden rounded-[14px]">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h4 className="mb-2 text-[17px] font-bold">{guide.title}</h4>
                <p className="text-[14.5px] leading-relaxed text-brown-2">{guide.body}</p>
              </Link>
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
          <h2 className="text-[30px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[36px]">
            Frequently asked.
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <Faq items={FAQ_ITEMS} />
        </Reveal>
      </section>

      {/* PARTNERS */}
      <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-[100px] sm:px-10">
        <Reveal className="mb-[30px] text-center text-sm font-semibold text-brown-4">
          Trusted by employers across Poland
        </Reveal>
        <Reveal delay={80} className="grid grid-cols-2 gap-4 sm:grid-cols-5">
          {Array.from({ length: PARTNER_SLOTS }).map((_, i) => (
            <div
              key={i}
              className="flex h-[78px] items-center justify-center rounded-[10px] border border-border bg-cream-light text-[13px] font-semibold text-brown-4"
            >
              Employer {i + 1}
            </div>
          ))}
        </Reveal>
      </section>

      {/* CTA */}
      <section className="mx-auto mt-[100px] max-w-[1240px] px-6 sm:px-10">
        <Reveal className="dark-surface rounded-[20px] bg-ink px-7 py-[68px] text-white sm:px-14">
          <div className="max-w-[620px]">
            <h2 className="mb-4 text-[32px] font-medium leading-[1.06] tracking-[-.02em] sm:text-[44px]">
              Ready to make the move to Poland?
            </h2>
            <p className="mb-[30px] text-[17px] leading-relaxed opacity-[.88]">
              Book a free, no-pressure consultation. We&apos;ll look at your situation honestly
              and tell you exactly what&apos;s possible.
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
