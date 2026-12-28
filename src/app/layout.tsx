import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppWidget } from "@/components/whatsapp-widget";
import { site } from "@/config/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Jamuna Manpower Services | JMS",
    template: "%s | JMS",
  },
  description:
    "Jamuna Manpower Services supplies contract staff, housekeeping, security, cleaning supplies and medical uniforms to businesses across Telangana, with a focus on Hyderabad, Medchal and Secunderabad.",
  icons: {
    icon: [
      {
        url: "/favicon.png",
        sizes: "96x96",
        type: "image/png",
      },
    ],
  },
  verification: {
    google: [
      "Vx3LZc1FpZaMXvxzWcn9IFIKxt8Bt_fcXhnm42NW6aQ",
      "Yos1l2ptZbDH1eyvtuPa0E8_-8_4FTpyYS_Zjy3VcXU",
    ],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: "Jamuna Manpower Services | JMS",
    description: site.tagline,
    url: site.domain,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jamuna Manpower Services | JMS",
    description: site.tagline,
    images: ["/opengraph-image"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.domain}/#website`,
  url: site.domain,
  name: site.name,
  alternateName: site.shortName,
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.domain}/#localbusiness`,
  name: site.name,
  url: site.domain,
  description:
    "Manpower supply, housekeeping, security personnel, cleaning products and medical uniforms for businesses and institutions across Telangana.",
  email: site.email,
  telephone: site.contacts.map((contact) => contact.phone),
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "H.No. 3-4, Gundla Pochampally",
    addressLocality: "Gundla Pochampally",
    addressRegion: "Telangana",
    postalCode: "500014",
    addressCountry: "IN",
  },
  areaServed: [
    "Telangana",
    "Medchal",
    "Hyderabad",
    "Secunderabad",
    "Kompally",
    "Jeedimetla",
    "Balanagar",
  ],
  knowsAbout: [
    "Contract manpower supply",
    "Housekeeping services",
    "Security guard services",
    "Institutional cleaning products",
    "Medical uniforms",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        {children}
        <SiteFooter />
        <WhatsAppWidget />
        <div className="sticky-contact-bar">
          <a href={`tel:${site.contacts[0].phoneLink}`}>
            <span>Call JMS</span>
            {site.contacts[0].phone}
          </a>
          <a
            href={`https://wa.me/${site.contacts[0].whatsapp}?text=${encodeURIComponent("Hello JMS, I would like to enquire about your services.")}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp us
          </a>
        </div>
      </body>
    </html>
  );
}
