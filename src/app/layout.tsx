import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mandy-professional-site.vercel.app"),
  title: {
    default: `${SITE_NAME} | Physiotherapist in Hong Kong`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Mandy Shum",
    "physiotherapist Hong Kong",
    "women's health physiotherapy",
    "pelvic floor",
    "pregnancy physiotherapy",
    "postpartum physiotherapy",
    "home visit physiotherapist",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  openGraph: {
    type: "website",
    locale: "en_HK",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/images/mandy-standing.png",
        width: 1024,
        height: 1536,
        alt: "Mandy Shum, physiotherapist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Physiotherapist in Hong Kong`,
    description: SITE_DESCRIPTION,
    images: ["/images/mandy-standing.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full font-sans text-ink">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
