import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  FlaskConical,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { InquiryForm } from "@/components/inquiry-form";
import { PageImage } from "@/components/page-image";
import { createPageMetadata } from "@/config/seo";
import { getWhatsAppLink } from "@/config/site";

export const metadata = createPageMetadata(
  "Cleaning Chemicals Supplier in Hyderabad & Medchal",
  "Bulk cleaning chemicals and housekeeping supplies in Hyderabad, Medchal and across Telangana. Enquire about phenyl, toilet cleaners, air fresheners and brooms.",
  "/chemicals",
);

const categories = [
  {
    name: "Phenyl and floor cleaners",
    description: "Ask about floor-cleaning products for commercial and institutional use.",
    color: "orange",
    icon: Droplets,
  },
  {
    name: "Toilet cleaners",
    description: "Enquire about Harpic and other washroom-cleaning products.",
    color: "green",
    icon: Sparkles,
  },
  {
    name: "Acid cleaners",
    description: "Ask about acid-based products for suitable cleaning tasks.",
    color: "blue",
    icon: Droplets,
  },
  {
    name: "Air fresheners and fragrances",
    description: "Scent and freshness products for business premises.",
    color: "red",
    icon: Sparkles,
  },
  {
    name: "Brooms and cleaning tools",
    description: "Enquire about ceiling brooms, broomsticks and other cleaning materials.",
    color: "navy",
    icon: FlaskConical,
  },
  {
    name: "Disinfectants",
    description: "Cleaning and hygiene products for institutions and workplaces.",
    color: "green",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "Can I enquire about bulk cleaning supplies?",
    answer:
      "Yes. Cleaning products are available on demand for bulk supply. Share the products and quantities you need, along with your site location, and JMS can discuss rates.",
  },
  {
    question: "Do you supply phenyl, Harpic and toilet cleaners?",
    answer:
      "These are among the cleaning products customers can enquire about. Contact JMS to confirm current availability and pricing.",
  },
  {
    question: "Can I request brooms and other cleaning materials?",
    answer:
      "Yes. Enquiries can include ceiling brooms, broomsticks and other housekeeping materials as well as cleaning chemicals.",
  },
  {
    question: "Which areas do you serve?",
    answer:
      "JMS serves businesses across Telangana, with a focus on Medchal, Kompally, Hyderabad and Secunderabad.",
  },
];

export default function ChemicalsPage() {
  return (
    <main>
      <section className="service-hero">
        <div className="container service-hero__grid">
          <div className="service-hero__copy">
            <p className="eyebrow">Cleaning chemicals supplier in Hyderabad</p>
            <h1>Cleaning chemicals and housekeeping supplies.</h1>
            <p className="service-hero__subtitle">
              Bulk cleaning products for hospitals, offices and institutions.
            </p>
            <blockquote className="chemical-quote">
              “In housekeeping, we don&apos;t just clean — we understand what
              we are using.”
            </blockquote>
            <Link className="button button--primary" href="#bulk-inquiry">
              Enquire about bulk rates <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-hero__visual">
            <PageImage
              src="/assets/institutional-cleaning-products.svg"
              alt="Professional cleaning product bottles for workplace hygiene"
            />
            <div className="service-hero__trust">
              <ShieldCheck size={23} aria-hidden="true" />
              <span>
                <strong>Cleanliness with purpose</strong>
                Match the product to the cleaning task
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Purpose-matched solutions</p>
            <h2>Cleaning products for workplace and institutional use.</h2>
            <p>
              Enquire about product availability and bulk rates for your site
              in Hyderabad, Medchal or elsewhere in Telangana.
            </p>
          </div>
          <div className="chemical-grid">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article className="chemical-card" key={category.name}>
                  <div className={`chemical-card__icon chemical-card__icon--${category.color}`}>
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span className={`chemical-badge chemical-badge--${category.color}`}>
                    {category.name}
                  </span>
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection
        title="Cleaning chemical and housekeeping supply questions."
        faqs={faqs}
      />

      <section className="section section--tint">
        <div className="container benefits-row">
          <div>
            <p className="eyebrow">More than a clean surface</p>
            <h2>Built around everyday hygiene.</h2>
          </div>
          <div className="benefit-pills">
            <span>Cleanliness</span>
            <span>Safety &amp; hygiene</span>
            <span>Guest satisfaction</span>
            <span>Long-term surface protection</span>
          </div>
        </div>
      </section>

      <section className="section ordering-section">
        <div className="container ordering-banner">
          <div className="ordering-banner__copy">
            <span className="ordering-banner__icon">
              <FlaskConical size={25} aria-hidden="true" />
            </span>
            <p className="eyebrow eyebrow--light">For B2B buyers</p>
            <h2>Online chemical ordering — coming soon!</h2>
            <p>
              Online checkout is being prepared. For now, ask us about product
              availability and bulk rates directly.
            </p>
            <a
              className="button button--whatsapp"
              href={getWhatsAppLink(
                "Hello JMS, I would like to enquire about bulk cleaning chemical rates and availability.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              Inquire bulk rates on WhatsApp{" "}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="ordering-banner__image">
            <PageImage
              src="/assets/cleaning-chemical-range.svg"
              alt="A range of cleaning chemical containers for professional use"
              aspectRatio="portrait"
            />
          </div>
        </div>
      </section>

      <section className="section quote-section" id="bulk-inquiry">
        <div className="container quote-layout">
          <div className="quote-copy">
            <p className="eyebrow">Bulk chemical inquiry</p>
            <h2>Tell us about your cleaning needs.</h2>
            <p>
              Share the product category, site location and approximate
              quantity. We&apos;ll help you find the right next step.
            </p>
          </div>
          <div className="quote-card">
            <InquiryForm defaultService="Cleaning Chemicals" />
          </div>
        </div>
      </section>
    </main>
  );
}
