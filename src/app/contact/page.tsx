import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { images } from "@/lib/images";
import { DUBAI_OFFICES, POLAND_OFFICES } from "@/lib/offices";

export const metadata: Metadata = {
  title: "Contact — Good Work",
  description:
    "Book a free consultation. We'll come back with honest, specific next steps, no obligation.",
};

const STEPS = [
  {
    n: "01",
    title: "We review your details",
    body: "Usually within one working day.",
    active: true,
  },
  {
    n: "02",
    title: "A short call or WhatsApp chat",
    body: "To understand your goals properly.",
  },
  {
    n: "03",
    title: "Honest next steps",
    body: "Whether that's with us or not.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 pb-8 pt-[74px] sm:px-10 md:grid-cols-[.85fr_1.15fr] md:gap-[60px]">
        {/* LEFT: intro + details */}
        <div>
          <Reveal className="mb-4 text-[13px] font-bold uppercase tracking-[.14em] text-red">
            Free consultation
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-[34px] font-medium leading-[1.08] tracking-[-.02em] sm:text-[46px]">
              Let&apos;s plan your move to Poland.
            </h1>
          </Reveal>
          <Reveal delay={160} className="mt-5 max-w-[420px] text-[17px] leading-relaxed text-brown-1">
            Tell us a little about yourself and what you&apos;re looking for. We&apos;ll come
            back with honest, specific next steps, no obligation.
          </Reveal>

          <Reveal delay={240} className="mt-[34px] flex flex-col gap-3.5">
            <a
              href="mailto:info@goodwork4u.com"
              className="flex items-center justify-between rounded-xl border border-border px-5 py-[18px]"
            >
              <div>
                <div className="text-[12.5px] font-semibold uppercase tracking-[.06em] text-brown-4">
                  Email us
                </div>
                <div className="mt-1 text-base font-semibold">info@goodwork4u.com</div>
              </div>
              <span>→</span>
            </a>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="relative h-[130px] overflow-hidden rounded-xl">
                <Image
                  src={images.contactDubai}
                  alt="Dubai office"
                  fill
                  sizes="(min-width: 640px) 220px, 45vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(0deg, rgba(21,71,36,.82), transparent 60%)" }}
                />
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <div className="text-[13.5px] font-bold">Dubai, UAE</div>
                  <div className="text-xs opacity-80">Sheikh Zayed Road</div>
                </div>
              </div>
              <div className="relative h-[130px] overflow-hidden rounded-xl">
                <Image
                  src={images.contactPoland}
                  alt="Poland office"
                  fill
                  sizes="(min-width: 640px) 220px, 45vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(0deg, rgba(21,71,36,.82), transparent 60%)" }}
                />
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <div className="text-[13.5px] font-bold">Poland</div>
                  <div className="text-xs opacity-80">Bydgoszcz · Olsztyn</div>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-border px-5 py-[18px]">
              {[
                { region: "Dubai, UAE", offices: DUBAI_OFFICES },
                { region: "Poland", offices: POLAND_OFFICES },
              ].map((group, gi) => (
                <div key={group.region} className={gi > 0 ? "mt-5 border-t border-border pt-5" : ""}>
                  <div className="text-[12.5px] font-semibold uppercase tracking-[.06em] text-brown-4">
                    {group.region}
                  </div>
                  <div className="mt-2 flex flex-col gap-3.5">
                    {group.offices.map((office) => (
                      <address key={office.name} className="text-[14.5px] not-italic leading-relaxed text-brown-1">
                        <span className="font-semibold text-ink">{office.name}</span>
                        {office.note && <span className="text-brown-4"> ({office.note})</span>}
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
          </Reveal>
        </div>

        {/* RIGHT: form */}
        <Reveal delay={120} className="rounded-[20px] border border-border p-7 sm:p-[42px]">
          <ContactForm />
        </Reveal>
      </section>

      {/* WHAT TO EXPECT */}
      <section className="mx-auto max-w-[1200px] px-6 pb-5 pt-[90px] sm:px-10">
        <Reveal className="mb-10 max-w-[600px]">
          <div className="mb-3.5 text-[13px] font-bold uppercase tracking-[.14em] text-red">
            What happens next
          </div>
          <h2 className="text-[28px] font-medium leading-[1.1] tracking-[-.02em] sm:text-[34px]">
            Three steps after you submit.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <Reveal
              key={step.n}
              delay={i * 100}
              className={`border-t-2 pt-5 ${i === 0 ? "border-ink" : "border-border"}`}
            >
              <div
                className="text-[28px] font-semibold sm:text-[32px]"
                style={{ color: i === 0 ? "#154724" : "#969379" }}
              >
                {step.n}
              </div>
              <h4 className="mb-2 mt-3 text-[16.5px] font-bold">{step.title}</h4>
              <p className="text-[14.5px] leading-relaxed text-brown-2">{step.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
