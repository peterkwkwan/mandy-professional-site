const DEFAULT_SITE_URL = "https://mandy-shum.vercel.app";

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(normalized).toString().replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const WHATSAPP_URL = "https://wa.me/85260174382";
export const WHATSAPP_DISPLAY = "+852 6017 4382";
export const SITE_NAME = "Mandy Shum";
export const SITE_TAGLINE = "Physiotherapist · Women’s Health Practitioner";
export const SITE_TITLE =
  "Mandy Shum | Women’s Health Physiotherapist in Hong Kong";
export const SITE_DESCRIPTION =
  "Mandy Shum — Hong Kong women’s health physiotherapist offering private clinic consults and home visits for pregnancy, postpartum, pelvic floor, and MSK care.";
export const OG_IMAGE_PATH = "/images/og-image.jpg";
export const OG_IMAGE_ALT =
  "Mandy Shum, women’s health physiotherapist in Hong Kong — private clinic consults and home visits";

export const CREDENTIALS = [
  "Bachelor of Science — Physiology, McGill University",
  "Doctor of Physiotherapy, University of Melbourne",
  "Women’s Health Practitioner",
] as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
] as const;
