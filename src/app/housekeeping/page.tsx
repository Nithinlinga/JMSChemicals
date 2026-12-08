import { ServicePage } from "@/components/service-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "Housekeeping Services in Hyderabad & Medchal",
  "Housekeeping staff for offices, hospitals, apartments and institutions in Hyderabad, Medchal and Secunderabad. Ask Jamuna Manpower Services about site requirements.",
  "/housekeeping",
);

export default function HousekeepingPage() {
  return (
    <ServicePage
      eyebrow="Housekeeping services"
      title="Housekeeping Services in Hyderabad"
      subtitle="Housekeeping staff for offices, hospitals, apartments and institutions"
      description="Jamuna Manpower Services provides housekeeping and cleaning staff for workplaces across Hyderabad, Medchal, Secunderabad and Telangana. Share your site, location, staffing needs and preferred schedule to request a service quote."
      defaultService="Housekeeping Services"
      serviceType="Commercial housekeeping and cleaning staff"
      details={[
        {
          title: "Housekeeping teams for business sites",
          paragraphs: [
            "Offices, hospitals, apartments and other institutions can enquire about housekeeping staff for routine cleaning and day-to-day site support. Requirements differ from one property to another, so the enquiry form asks for your location and service needs.",
            "Tell us whether you need staff for offices, shared areas, washrooms or other parts of your premises. The JMS team can discuss the scope and staffing arrangement with you before you decide on a contract.",
          ],
        },
        {
          title: "Cleaning support shaped around your premises",
          paragraphs: [
            "Housekeeping requirements may include floor and bathroom cleaning, washroom upkeep, common-area cleaning, dishwashing and deep-cleaning support. Describe the tasks and areas that matter to your organization when you request a quote.",
            "The process starts with a discussion of your site requirements, followed by a quote and onboarding. JMS can discuss 8-hour and 12-hour staffing shifts for your housekeeping requirement.",
            "JMS serves businesses across Telangana, with a focus on Medchal, Kompally, Hyderabad and Secunderabad. Availability and the proposed staffing plan can be discussed for your site and schedule.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Do you provide housekeeping staff for hospitals in Hyderabad?",
          answer:
            "Hospitals and other institutions can enquire about housekeeping staff. Share your facility location, duties and staffing requirement so JMS can discuss a suitable arrangement.",
        },
        {
          question: "Can I request office or apartment housekeeping staff?",
          answer:
            "Yes. Offices, apartments and other commercial or institutional sites can submit a housekeeping enquiry with their location and service requirements.",
        },
        {
          question: "Can housekeeping staff work 8-hour or 12-hour shifts?",
          answer:
            "JMS can discuss both 8-hour and 12-hour staffing shifts based on your site and housekeeping requirements.",
        },
        {
          question: "Which areas do you serve?",
          answer:
            "JMS serves across Telangana, with a primary focus on Medchal, Kompally, Hyderabad and Secunderabad.",
        },
      ]}
      highlights={[
        "Housekeeping staff for offices, hospitals and apartments",
        "Floor, bathroom and washroom cleaning",
        "Dishwashing and common-area cleaning support",
        "Daily or shift-based staffing requirements",
        "Deep-cleaning enquiries for business premises",
        "Site schedules discussed before deployment",
      ]}
      gallery={[
        {
          label: "Housekeeping team cleaning a bright workplace",
          src: "/assets/housekeeping-team.svg",
        },
        {
          label: "Housekeeping staff operating a floor scrubber",
          src: "/assets/floor-scrubbing.svg",
        },
        {
          label: "Office housekeeping cart beside a clean office",
          src: "/assets/office-housekeeping.svg",
        },
      ]}
    />
  );
}
