type Contact = {
  name: string;
  phone: string;
  phoneLink: string;
  whatsapp: string;
};

export const site = {
  name: "Jamuna Manpower Services",
  shortName: "JMS",
  tagline: "Quality People. Quality Chemicals. Trusted Service.",
  domain: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://jmschemicals.vercel.app"
  ).replace(/\/+$/, ""),
  email: "nagesh.lenga@gmail.com",
  address:
    "H.No. 3-4, Gundla Pochampally, Medchal Dist., Telangana - 500 014",
  areaLabel:
    "Serving Telangana · Focused on Medchal, Kompally, Hyderabad & Secunderabad",
  serviceAreas: [
    "Medchal",
    "Gundla Pochampally",
    "Kompally",
    "Bowenpally",
    "Secunderabad",
    "Hyderabad",
    "Jeedimetla",
    "Balanagar",
  ],
  contacts: [
    {
      name: "Nagesh Lenga",
      phone: "+91 98668 32749",
      phoneLink: "+919866832749",
      whatsapp: "919866832749",
    },
    {
      name: "Jamuna",
      phone: "+91 96408 46924",
      phoneLink: "+919640846924",
      whatsapp: "919640846924",
    },
  ],
} as const;

export function getWhatsAppLink(
  message: string,
  contact: Contact = site.contacts[0],
): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
