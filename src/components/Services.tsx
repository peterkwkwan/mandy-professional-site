import { Reveal } from "@/components/Reveal";

const SERVICES = [
  {
    title: "Women’s health physiotherapy",
    emphasis: true,
    description:
      "Support through pregnancy, postpartum recovery, and pelvic floor physiotherapy — helping you rebuild strength, comfort, and confidence in everyday movement.",
  },
  {
    title: "Musculoskeletal physiotherapy",
    emphasis: false,
    description:
      "Individualised assessment and physiotherapy for joint, muscle, and movement concerns — so you can return to the activities that matter.",
  },
] as const;

export function Services() {
  return (
    <section
      id="services"
      className="relative bg-navy-deep py-20 text-white sm:py-28"
      aria-labelledby="services-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 15% 20%, rgba(109,128,111,0.35), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 80%, rgba(42,74,115,0.55), transparent 50%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.16em] text-sage-soft uppercase">
            Services
          </p>
          <h2
            id="services-heading"
            className="mt-3 max-w-2xl font-display text-3xl leading-tight sm:text-4xl"
          >
            Women’s health physiotherapy — with musculoskeletal support when you
            need it.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Available via private clinic consults and home visits across Hong
            Kong. Reach out on WhatsApp and Mandy will help you understand what
            fits your situation.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
          {SERVICES.map((service, index) => (
            <Reveal key={service.title} delayMs={index * 90}>
              <article className="border-t border-white/20 pt-8">
                {service.emphasis ? (
                  <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-sage-soft uppercase">
                    Lead focus
                  </p>
                ) : (
                  <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-white/45 uppercase">
                    Also available
                  </p>
                )}
                <h3 className="font-display text-2xl leading-snug text-white sm:text-[1.7rem]">
                  {service.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-white/75">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
