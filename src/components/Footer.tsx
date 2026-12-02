import { SITE_NAME, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-start sm:justify-between sm:px-8">
        <div>
          <p className="font-display text-xl text-navy">{SITE_NAME}</p>
          <p className="mt-1 text-sm text-muted">
            Women’s Health Physiotherapist · Hong Kong
          </p>
        </div>
        <div className="text-sm text-muted sm:text-right">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-navy transition-colors hover:text-navy-soft"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-muted/90 sm:ml-auto">
            Enquiries only. Information on this site is not a substitute for
            personalised medical advice, diagnosis, or treatment.
          </p>
        </div>
      </div>
    </footer>
  );
}
