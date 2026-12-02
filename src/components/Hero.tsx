import Image from "next/image";
import { SITE_NAME, SITE_TAGLINE, WHATSAPP_URL } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden"
    >
      <Image
        src="/images/mandy-standing.png"
        alt="Mandy Shum, women’s health physiotherapist in Hong Kong, standing in a bright clinic lobby"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[center_8%] sm:object-[center_12%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy-deep/88 via-navy-deep/55 to-navy-deep/15"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-navy-deep/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-5 pb-16 pt-28 sm:px-8 sm:pb-20 md:pb-24">
        <p className="animate-soft-rise font-display text-4xl leading-none tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          {SITE_NAME}
        </p>
        <p
          className="animate-soft-rise mt-3 text-sm font-medium tracking-[0.14em] text-sage-soft uppercase sm:text-base"
          style={{ animationDelay: "80ms" }}
        >
          {SITE_TAGLINE}
        </p>
        <h1
          id="hero-heading"
          className="animate-fade-up mt-8 max-w-xl font-display text-3xl leading-tight text-white sm:text-4xl md:text-[2.75rem]"
          style={{ animationDelay: "140ms" }}
        >
          Women’s health physiotherapy in Hong Kong — calm, capable care.
        </h1>
        <p
          className="animate-fade-up mt-5 max-w-lg text-base leading-relaxed text-white/88 sm:text-lg"
          style={{ animationDelay: "220ms" }}
        >
          Private clinic consults and home visits across Hong Kong — with
          thoughtful support for pregnancy, postpartum, pelvic floor, and
          everyday musculoskeletal needs.
        </p>
        <div
          className="animate-fade-up mt-9 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "300ms" }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-white px-6 py-3.5 text-sm font-semibold tracking-wide text-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-sand hover:shadow-lg"
          >
            Enquire on WhatsApp
          </a>
          <a
            href="#about"
            className="rounded-md border border-white/35 px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10"
          >
            About Mandy
          </a>
        </div>
      </div>
    </section>
  );
}
