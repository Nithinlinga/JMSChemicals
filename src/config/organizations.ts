type Organization = {
  name: string;
  relationship: "Customer" | "Hospital partner" | "Supplier" | "Brand partner";
  location: string;
  description: string;
  services?: readonly string[];
  logo: `/${string}`;
  website?: `https://${string}`;
};

const hospitalServices = [
  "Cleaning chemicals",
  "Medical uniforms",
  "Housekeeping",
] as const;

export const organizations: readonly Organization[] = [
  {
    name: "Jade Speciality Hospitals",
    relationship: "Hospital partner",
    location: "Kompally, Medchal",
    description:
      "Multispeciality hospital offering surgery, diagnostics and emergency care.",
    services: hospitalServices,
    logo: "/assets/organizations/jade-speciality-hospitals.webp",
    website: "https://jadespecialityhospitals.com/",
  },
  {
    name: "Konark Hospitals",
    relationship: "Hospital partner",
    location: "Jeedimetla, Hyderabad",
    description:
      "Multispeciality hospital offering fertility, maternity and emergency care.",
    services: hospitalServices,
    logo: "/assets/organizations/konark-hospitals-logo.png",
    website: "https://www.konarkhospitals.com/",
  },
];
