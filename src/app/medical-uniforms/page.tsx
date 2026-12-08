import Link from "next/link";
import {
  ArrowRight,
  Check,
  HeartPulse,
  Ruler,
  ShieldCheck,
  Shirt,
} from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { InquiryForm } from "@/components/inquiry-form";
import { PageImage } from "@/components/page-image";
import { createPageMetadata } from "@/config/seo";
import { getWhatsAppLink } from "@/config/site";

export const metadata = createPageMetadata(
  "Medical Uniforms & Scrubs in Hyderabad",
  "Bulk nursing uniforms, medical scrubs and patient wear for healthcare teams in Hyderabad and Telangana. Ask JMS about colours, sizing and customization.",
  "/medical-uniforms",
);

const products = [
  {
    title: "Nursing uniforms",
    description: "Multiple colours and fits for male and female nursing staff.",
    photo: "Nursing uniforms",
    image: "/assets/nursing-uniforms.svg",
  },
  {
    title: "Scrubs & Lycra scrubs",
    description: "Stretchable, breathable clinical scrubs for long shifts.",
    photo: "Scrubs and Lycra scrubs",
    image: "/assets/clinical-scrubs.svg",
  },
  {
    title: "Patient wear",
    description: "Comfortable hospital sets designed for ease of movement.",
    photo: "Hospital patient wear",
    image: "/assets/patient-wear.svg",
  },
  {
    title: "Patient wear wrap-around",
    description: "Easy-wear surgical and recovery gowns and wrap-arounds.",
    photo: "Wrap-around patient wear",
    image: "/assets/wraparound-gown.svg",
  },
];

const qualityPoints = [
  { title: "Fabric and sizing options", icon: ShieldCheck },
  { title: "Customization enquiries", icon: Ruler },
  { title: "Styles for healthcare teams", icon: Shirt },
  { title: "Bulk apparel enquiries", icon: HeartPulse },
];

const faqs = [
  {
    question: "Which medical uniforms can I enquire about?",
    answer:
      "JMS lists nursing uniforms, clinical scrubs, patient wear and wrap-around gowns. Contact the team to confirm current styles and availability.",
  },
  {
    question: "Can medical uniforms be customized for our hospital?",
    answer:
      "Bulk enquiries can include preferred colours, sizing and organization branding. Share your requirements to discuss the available customization options.",
  },
  {
    question: "Do you supply uniforms to healthcare teams in Hyderabad?",
    answer:
      "JMS accepts enquiries from hospitals and healthcare teams in Hyderabad and across Telangana. Include your delivery location and approximate quantities.",
  },
];

export default function MedicalUniformsPage() {
  return (
    <main>
      <section className="service-hero">
        <div className="container service-hero__grid">
          <div className="service-hero__copy">
            <p className="eyebrow">Medical uniforms &amp; apparel</p>
            <h1>All medical uniforms under one roof.</h1>
            <p className="service-hero__subtitle">
              Comfortable, considered apparel for healthcare teams.
            </p>
            <p className="service-hero__description">
              Explore everyday clinical wear for hospitals, clinics and care
              teams. Custom sizing, colour coding and hospital logos are
              available for bulk requirements.
            </p>
            <div className="hero__actions">
              <Link className="button button--primary" href="#catalog">
                Request a catalog &amp; quote{" "}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <a
                className="button button--outline"
                href={getWhatsAppLink(
                  "Hello JMS, please share your medical uniform catalog and bulk quote details.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
          <div className="service-hero__visual">
            <PageImage
              src="/assets/healthcare-apparel-collection.svg"
              alt="Healthcare team wearing a range of professional uniforms"
            />
            <div className="service-hero__trust">
              <HeartPulse size={23} aria-hidden="true" />
              <span>
                <strong>Made for care teams</strong>
                Bulk and customization inquiries welcome
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Our collection</p>
            <h2>Apparel for the people who care.</h2>
            <p>
              Ask our team about available colours, sizes and options for your
              organization.
            </p>
          </div>
          <div className="uniform-grid">
            {products.map((product) => (
              <article className="uniform-card" key={product.title}>
                <PageImage
                  src={product.image}
                  alt={product.photo}
                  aspectRatio="portrait"
                />
                <div className="uniform-card__copy">
                  <span className="uniform-card__icon">
                    <Shirt size={19} aria-hidden="true" />
                  </span>
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-detail-grid">
            <article className="service-detail-card">
              <h2>Bulk medical uniforms for healthcare teams</h2>
              <p>
                Hospitals, clinics and other healthcare organizations can
                enquire about nursing uniforms, clinical scrubs, patient wear
                and wrap-around gowns. Share the garments and approximate
                quantities you need when requesting a catalog or quote.
              </p>
              <p>
                JMS serves healthcare teams in Hyderabad and across Telangana.
                Include your location and any sizing or colour requirements so
                the team can respond to the specific order you have in mind.
              </p>
            </article>
            <article className="service-detail-card">
              <h2>Customization and ordering questions</h2>
              <p>
                If you are ordering for a hospital or clinic, let JMS know
                whether you need particular colours, sizing or organization
                branding. Custom requests can be discussed as part of a bulk
                enquiry.
              </p>
              <p>
                Product styles and availability can vary. Ask for the latest
                catalog and include the types of garments, size range and
                quantities your team requires before confirming an order.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container quality-layout">
          <div className="quality-intro">
            <p className="eyebrow">Made for everyday work</p>
            <h2>Comfort and quality in every detail.</h2>
          </div>
          <div className="quality-grid">
            {qualityPoints.map((point) => {
              const Icon = point.icon;
              return (
                <div className="quality-point" key={point.title}>
                  <span><Icon size={21} aria-hidden="true" /></span>
                  <p>{point.title}</p>
                  <Check className="quality-point__check" size={17} aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection title="Medical uniform ordering questions." faqs={faqs} />

      <section className="section quote-section" id="catalog">
        <div className="container quote-layout">
          <div className="quote-copy">
            <p className="eyebrow">Catalog &amp; bulk quotes</p>
            <h2>Let&apos;s outfit your healthcare team.</h2>
            <p>
              Tell us what garments and quantities you&apos;re looking for.
              Our team will help with the catalog and customization options.
            </p>
          </div>
          <div className="quote-card">
            <InquiryForm defaultService="Medical Uniforms" />
          </div>
        </div>
      </section>
    </main>
  );
}
