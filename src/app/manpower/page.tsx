import { ServicePage } from "@/components/service-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "Contract Manpower Supply in Hyderabad & Medchal",
  "Contract manpower and staff supply for offices, hospitals, factories and apartments in Hyderabad, Medchal and Telangana. Request a quote from Jamuna Manpower Services.",
  "/manpower",
);

export default function ManpowerPage() {
  return (
    <ServicePage
      eyebrow="Manpower services in Hyderabad"
      title="Contract manpower for businesses and institutions."
      subtitle="Staffing support for offices, hospitals, factories and apartments"
      description="Jamuna Manpower Services supplies people for security, housekeeping and other site requirements. Tell us the roles, number of workers, working hours and location you need covered to discuss a manpower quote."
      defaultService="Manpower Services"
      serviceType="Contract manpower and workforce supply"
      details={[
        {
          title: "Manpower supply for different sites",
          paragraphs: [
            "Businesses and institutions can enquire about contract staff for corporate offices, hospitals, factories, warehouses and apartment communities. Requirements can include security guards and supervisors, housekeeping staff, cleaners and other workforce roles.",
            "Hospitals can also ask about ward support and nursing staff requirements. Share the roles, expected headcount and location so JMS can discuss availability and the staffing arrangement with you.",
          ],
        },
        {
          title: "Discuss your contract staffing requirement",
          paragraphs: [
            "A useful enquiry includes the job roles, number of people required, shift or working hours, site location and whether the need is temporary or ongoing. This helps the team understand the scope before discussing a contract or next steps.",
            "The process starts with a discussion of your requirements, followed by a quote and onboarding. JMS can discuss 8-hour or 12-hour shifts and staffing deployments of up to 200 workers at a single site.",
            "Jamuna Manpower Services focuses on Medchal, Kompally, Hyderabad and Secunderabad, and serves businesses across Telangana. Availability depends on the specific role and requirement, so contact the team to confirm details.",
          ],
        },
      ]}
      faqs={[
        {
          question: "What types of manpower can I enquire about?",
          answer:
            "You can enquire about security guards and supervisors, housekeeping staff, cleaning workers and hospital ward or nursing support roles. Share your exact requirement for a discussion.",
        },
        {
          question: "Can I request staff for a hospital or factory?",
          answer:
            "Yes. Hospitals, factories, warehouses, offices and apartment communities can submit a staffing enquiry with the role, headcount, schedule and site location.",
        },
        {
          question: "Does JMS provide contract or temporary manpower?",
          answer:
            "You can discuss temporary or ongoing staffing needs with JMS. Include the expected duration and working hours so the team can understand your requirement.",
        },
        {
          question: "Can you staff a site with up to 200 workers?",
          answer:
            "JMS can discuss staffing deployments of up to 200 workers at one site. Share the roles, location and shift requirements to start a discussion.",
        },
        {
          question: "Are 8-hour and 12-hour shifts available?",
          answer:
            "JMS can discuss both 8-hour and 12-hour staffing shifts as part of your site requirement.",
        },
        {
          question: "Which locations do you cover?",
          answer:
            "JMS serves across Telangana, with a focus on Medchal, Kompally, Hyderabad and Secunderabad.",
        },
      ]}
      highlights={[
        "Security guards and supervisors",
        "Housekeeping and cleaning staff",
        "Hospital ward and nursing support enquiries",
        "Workforce requirements for offices and factories",
        "Temporary and ongoing staffing enquiries",
        "Deployment discussions shaped around your site",
      ]}
      gallery={[
        {
          label: "Housekeeping team supporting a workplace",
          src: "/assets/housekeeping-team.svg",
        },
        {
          label: "Security staff at a corporate workplace",
          src: "/assets/corporate-security.svg",
        },
        {
          label: "Security staff at an industrial site",
          src: "/assets/industrial-security.svg",
        },
      ]}
    />
  );
}
