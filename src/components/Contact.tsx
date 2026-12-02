import { Reveal } from "@/components/Reveal";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/constants";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-sand py-20 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-mist/80 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="text-sm font-semibold tracking-[0.16em] text-sage uppercase">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 max-w-2xl font-display text-3xl leading-tight text-navy sm:text-4xl"
          >
            Ready to enquire? Message Mandy on WhatsApp.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Share a little about what you’re looking for — private clinic
            consult or home visit preferences across Hong Kong are welcome. This
            is an enquiry channel, not live booking.
          </p>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium tracking-wide text-muted uppercase">
                WhatsApp
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block font-display text-3xl text-navy transition-colors hover:text-navy-soft sm:text-4xl"
              >
                {WHATSAPP_DISPLAY}
              </a>
              <p className="mt-3 text-sm text-muted">
                Private clinic &amp; home visits · Hong Kong · English
              </p>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center justify-center rounded-md bg-navy px-7 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-lg"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
