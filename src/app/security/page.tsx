import { ServicePage } from "@/components/service-page";
import { createPageMetadata } from "@/config/seo";

export const metadata = createPageMetadata(
  "Security Guard Services in Hyderabad & Medchal",
  "Security guards and supervisors for offices, hospitals, apartments and industrial sites in Hyderabad, Medchal and Secunderabad. Request a staffing quote from JMS.",
  "/security",
);

export default function SecurityPage() {
  return (
    <ServicePage
      eyebrow="Security services"
      title="Security Guard Services in Hyderabad"
      subtitle="Security personnel for offices, hospitals, apartments and industrial sites"
      description="Jamuna Manpower Services supplies security personnel and supervisors for organizations across Telangana, with a focus on Hyderabad, Medchal and Secunderabad. Share your site location, staffing requirement and schedule to discuss a security services quote."
      defaultService="Security Services"
      serviceType="Security guard and supervisor staffing"
      details={[
        {
          title: "Security personnel for different workplaces",
          paragraphs: [
            "Corporate offices, hospitals, apartments, factories and other commercial sites can enquire about security guards and supervisors. The right staffing arrangement depends on the site, access points, operating hours and the duties your organization needs covered.",
            "When contacting JMS, include the location, number of personnel requested, shift pattern and any site-specific instructions. This helps the team understand your requirement before discussing availability and a contract.",
          ],
        },
        {
          title: "Security staffing across the Hyderabad region",
          paragraphs: [
            "JMS focuses on security staffing enquiries from Medchal, Kompally, Hyderabad and Secunderabad, and serves organizations across Telangana. Both new deployments and ongoing contract requirements can be discussed directly.",
            "Security roles and site procedures vary. Share the responsibilities expected at your premises so the JMS team can clarify the proposed scope and staffing plan with you.",
            "The process starts with a discussion of your requirement, followed by a quote and onboarding. Both 8-hour and 12-hour staffing shifts can be discussed for your site.",
          ],
        },
      ]}
      faqs={[
        {
          question: "Can I request security guards for an office or apartment?",
          answer:
            "Yes. Offices, apartments, hospitals and industrial sites can enquire about security personnel. Include the site location, number of guards and schedule in your request.",
        },
        {
          question: "Do you supply security supervisors?",
          answer:
            "You can include supervisors in your staffing enquiry. JMS will discuss the site requirements and availability with you.",
        },
        {
          question: "Can I request 8-hour or 12-hour security shifts?",
          answer:
            "Yes. JMS can discuss both 8-hour and 12-hour shifts as part of a security staffing requirement.",
        },
        {
          question: "Where does JMS provide security services?",
          answer:
            "JMS serves across Telangana, with a focus on Medchal, Kompally, Hyderabad and Secunderabad.",
        },
      ]}
      highlights={[
        "Security guards and supervisors",
        "Corporate office and hospital security",
        "Apartment and commercial site security",
        "Industrial and factory security enquiries",
        "Site-specific staffing requirements discussed",
        "Local coordination for site requirements",
      ]}
      gallery={[
        {
          label: "Security officer welcoming visitors at a workplace entrance",
          src: "/assets/security-team.svg",
        },
        {
          label: "Corporate security officer at a reception checkpoint",
          src: "/assets/corporate-security.svg",
        },
        {
          label: "Industrial security officer monitoring a facility",
          src: "/assets/industrial-security.svg",
        },
      ]}
    />
  );
}
