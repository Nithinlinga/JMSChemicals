import Link from "next/link";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { InquiryForm } from "@/components/inquiry-form";
import { PageImage } from "@/components/page-image";
import { site } from "@/config/site";

type ServiceImage = {
  label: string;
  src: string;
};

type ServiceDetail = {
  title: string;
  paragraphs: string[];
};

type ServiceFaq = {
  question: string;
  answer: string;
};

type ServicePageProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  serviceType: string;
  details: ServiceDetail[];
  faqs: ServiceFaq[];
  highlights: string[];
  gallery: ServiceImage[];
  defaultService: string;
};

export function ServicePage({
  eyebrow,
  title,
  subtitle,
  description,
  serviceType,
  details,
  faqs,
  highlights,
  gallery,
  defaultService,
}: ServicePageProps) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    serviceType,
    description,
    provider: { "@id": `${site.domain}/#localbusiness` },
    areaServed: ["Telangana", ...site.serviceAreas],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section className="service-hero">
        <div className="container service-hero__grid">
          <div className="service-hero__copy">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="service-hero__subtitle">{subtitle}</p>
            <p className="service-hero__description">{description}</p>
            <Link className="button button--primary" href="#quote">
              Request a service quote <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="service-hero__visual">
            <PageImage
              src={gallery[0].src}
              alt={gallery[0].label}
              aspectRatio="landscape"
            />
            <div className="service-hero__trust">
              <ShieldCheck size={23} aria-hidden="true" />
              <span>
                <strong>Serving businesses across Telangana</strong>
                Across Telangana · focused on Medchal, Hyderabad &amp; Secunderabad
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-detail-grid">
            {details.map((detail) => (
              <article className="service-detail-card" key={detail.title}>
                <h2>{detail.title}</h2>
                {detail.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Plan your service requirement</p>
            <h2>Discuss a staffing plan for your site.</h2>
          </div>
          <div className="offering-grid">
            {highlights.map((highlight) => (
              <div className="offering-card" key={highlight}>
                <span className="check-icon">
                  <Check size={16} aria-hidden="true" />
                </span>
                <p>{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqSection
        title={`Questions about ${defaultService.toLowerCase()}.`}
        faqs={faqs}
      />

      <section className="section section--tint">
        <div className="container">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">A closer look</p>
              <h2>Visuals for every service</h2>
            </div>
            <p>
              Illustrations showing the kinds of workplaces and service teams
              JMS supports.
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map(({ label, src }, index) => (
              <PageImage
                key={label}
                src={src}
                alt={label}
                aspectRatio={index === 0 ? "landscape" : "square"}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section quote-section" id="quote">
        <div className="container quote-layout">
          <div className="quote-copy">
            <p className="eyebrow">Let&apos;s discuss your requirement</p>
            <h2>Get a tailored {defaultService.toLowerCase()} quote.</h2>
            <p>
              Share a few details and our team will follow up to understand
              your requirements, schedule and location.
            </p>
          </div>
          <div className="quote-card">
            <InquiryForm defaultService={defaultService} />
          </div>
        </div>
      </section>
    </main>
  );
}
