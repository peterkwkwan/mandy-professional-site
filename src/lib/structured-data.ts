import {
  OG_IMAGE_PATH,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";

export function getStructuredData() {
  const personId = `${SITE_URL}/#person`;
  const practiceId = `${SITE_URL}/#practice`;
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        inLanguage: "en-HK",
        publisher: {
          "@id": personId,
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        jobTitle: "Physiotherapist & Women’s Health Practitioner",
        description:
          "Hong Kong physiotherapist specialising in women’s health (pregnancy, postpartum, and pelvic floor care) and musculoskeletal physiotherapy.",
        url: SITE_URL,
        image: `${SITE_URL}/images/mandy-headshot.png`,
        telephone: WHATSAPP_DISPLAY,
        knowsLanguage: ["en"],
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "McGill University",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "University of Melbourne",
          },
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Bachelor of Science in Physiology",
            recognizedBy: {
              "@type": "CollegeOrUniversity",
              name: "McGill University",
            },
          },
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "degree",
            name: "Doctor of Physiotherapy",
            recognizedBy: {
              "@type": "CollegeOrUniversity",
              name: "University of Melbourne",
            },
          },
        ],
        knowsAbout: [
          "Women’s Health Physiotherapy",
          "Pregnancy Physiotherapy",
          "Postpartum Physiotherapy",
          "Pelvic Floor Physiotherapy",
          "Musculoskeletal Physiotherapy",
        ],
        workLocation: {
          "@type": "AdministrativeArea",
          name: "Hong Kong",
        },
        worksFor: {
          "@id": practiceId,
        },
      },
      {
        "@type": ["MedicalBusiness", "ProfessionalService"],
        "@id": practiceId,
        name: `${SITE_NAME}, Physiotherapist`,
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: [
          `${SITE_URL}${OG_IMAGE_PATH}`,
          `${SITE_URL}/images/mandy-standing.png`,
          `${SITE_URL}/images/mandy-headshot.png`,
        ],
        telephone: WHATSAPP_DISPLAY,
        medicalSpecialty: "https://schema.org/Physiotherapy",
        areaServed: {
          "@type": "AdministrativeArea",
          name: "Hong Kong",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hong Kong",
          addressCountry: "HK",
        },
        founder: {
          "@id": personId,
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: WHATSAPP_DISPLAY,
          contactType: "customer service",
          url: WHATSAPP_URL,
          availableLanguage: ["English"],
          areaServed: "HK",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Physiotherapy Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Women’s Health Physiotherapy",
                serviceType: "Women’s Health Physiotherapy",
                description:
                  "Private clinic consults and home visits in Hong Kong for pregnancy, postpartum recovery, and pelvic floor physiotherapy.",
                areaServed: {
                  "@type": "AdministrativeArea",
                  name: "Hong Kong",
                },
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Musculoskeletal Physiotherapy",
                serviceType: "Musculoskeletal Physiotherapy",
                description:
                  "Assessment and physiotherapy for joint, muscle, and movement concerns via private clinic consults and home visits in Hong Kong.",
                areaServed: {
                  "@type": "AdministrativeArea",
                  name: "Hong Kong",
                },
              },
            },
          ],
        },
      },
    ],
  };
}
