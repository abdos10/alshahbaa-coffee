import type { Metadata } from "next";
import { arabicFont, displayFont } from "@/styles/fonts";
import { site } from "@/data/site";
import "./globals.css";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: `${site.url}/images/logo/logo.png`,
      foundingDate: String(site.foundedYear),
      address: {
        "@type": "PostalAddress",
        addressLocality: "حلب",
        addressCountry: "SY",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${site.whatsappNumber}`,
        contactType: "customer service",
      },
      sameAs: [
        `https://wa.me/${site.whatsappNumber}`,
      ],
    },
    {
      "@type": "LocalBusiness",
      name: site.name,
      description: "شركة متخصصة في تحميص وطحن وتعبئة القهوة في حلب",
      url: site.url,
      foundingDate: String(site.foundedYear),
      address: {
        "@type": "PostalAddress",
        addressLocality: "حلب",
        addressCountry: "SY",
      },
      telephone: `+${site.whatsappNumber}`,
      priceRange: "$$",
    },
    {
      "@type": "WebSite",
      name: site.name,
      url: site.url,
      inLanguage: "ar",
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: `${site.name} - خبرة في القهوة منذ ${site.foundedYear}`,
    template: `%s | ${site.name}`,
  },
  description:
    `شركة ${site.name} لتصنيع وطحن وتعبئة القهوة في ${site.location}. خبرة تمتد لأكثر من 25 عاماً في تحميص أجود أنواع البن.`,
  metadataBase: new URL(site.url),
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "ar_SY",
    siteName: site.name,
    title: `${site.name} - خبرة في القهوة منذ ${site.foundedYear}`,
    description:
      `شركة ${site.name} لتصنيع وطحن وتعبئة القهوة في ${site.location}.`,
    url: site.url,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: `شركة ${site.name} لتصنيع وطحن وتعبئة القهوة في ${site.location}.`,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: site.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html dir="rtl" lang="ar">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${arabicFont.variable} ${displayFont.variable} font-arabic antialiased`}>
        {children}
      </body>
    </html>
  );
}
