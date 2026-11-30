import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const CREDENTIALS = [
  "Bachelor of Science — Physiology, McGill University",
  "Doctor of Physiotherapy, University of Melbourne",
  "Women’s Health Practitioner",
] as const;

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-paper py-20 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-mist/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-sage-soft/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[1.5rem] bg-mist shadow-[0_24px_60px_-28px_rgba(16,35,63,0.45)] lg:mx-0">
            <Image
              src="/images/mandy-headshot.png"
              alt="Close-up portrait of Mandy Shum"
              fill
              sizes="(max-width: 1024px) 90vw, 420px"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.16em] text-sage uppercase">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-display text-3xl leading-tight text-navy sm:text-4xl"
            >
              Evidence-led care with a personal, unhurried approach.
            </h2>
          </Reveal>

          <Reveal delayMs={80}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Mandy works with women through pregnancy, postpartum, and pelvic
              floor recovery — and supports clients with general musculoskeletal
              concerns when movement feels harder than it should. Sessions are
              available in clinic or at home across Hong Kong, shaped around
              what you need next.
            </p>
          </Reveal>

          <Reveal delayMs={140}>
            <ul className="mt-8 space-y-3 border-t border-line pt-8">
              {CREDENTIALS.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm leading-relaxed text-ink sm:text-base"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
