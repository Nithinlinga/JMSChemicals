import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  FlaskConical,
  HeartPulse,
  MapPin,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import {
  HospitalPartnersPreview,
  OrganizationsSection,
} from "@/components/organizations-section";
import { PageImage } from "@/components/page-image";
import { createPageMetadata } from "@/config/seo";
import { site } from "@/config/site";

export const metadata = {
  ...createPageMetadata(
    "Jamuna Manpower Services & Chemicals in Telangana",
    "Jamuna Manpower Services & Chemicals supports businesses across Telangana with contract manpower, housekeeping, security, cleaning chemicals and medical uniforms.",
    "/",
  ),
  title: {
    absolute: "Jamuna Manpower Services & JMS Chemicals in Hyderabad",
  },
};

const services = [
  {
    title: "Manpower Services in Hyderabad",
    href: "/manpower",
    description:
      "Contract staff for security, housekeeping and site support requirements.",
    icon: UsersRound,
    number: "01",
  },
  {
    title: "Housekeeping Services",
    href: "/housekeeping",
    description:
      "Trained teams and dependable daily cleaning for offices, hospitals and institutions.",
    icon: Sparkles,
    number: "02",
  },
  {
    title: "Security Services",
    href: "/security",
    description:
      "Disciplined security personnel and support for corporate, industrial and institutional sites.",
    icon: ShieldCheck,
    number: "03",
  },
  {
    title: "Cleaning Chemicals",
    href: "/chemicals",
    description:
      "Purpose-matched cleaning and hygiene products for hospitality and institutional use.",
    icon: FlaskConical,
    number: "04",
    badge: "Bulk quotes available",
  },
  {
    title: "Medical Uniforms",
    href: "/medical-uniforms",
    description:
      "Comfortable healthcare apparel with custom colours, sizing and branding options.",
    icon: HeartPulse,
    number: "05",
  },
];

const trustItems = [
  {
    title: "Workplace supplies",
    description: "Cleaning products and medical uniforms for business needs.",
    icon: BadgeCheck,
  },
  {
    title: "Staffing support",
    description: "Security, housekeeping and site support enquiries.",
    icon: UsersRound,
  },
  {
    title: "Local coordination",
    description: "Discuss site location, roles and schedules with the JMS team.",
    icon: BriefcaseBusiness,
  },
];

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: site.name,
            url: site.domain + "/",
            publisher: { "@id": site.domain + "/#localbusiness" },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <HospitalPartnersPreview />
            <div className="hero__eyebrow">
              <span className="hero__eyebrow-dot" />
              Serving all Telangana · rooted in Medchal
            </div>
            <h1>
              Jamuna Manpower
              <br />
              <span>Services</span>
            </h1>
            <p className="hero__tagline">{site.tagline}</p>
            <p className="hero__description">
              We provide contract staff, housekeeping, security and medical uniforms
              across Hyderabad, Medchal and Secunderabad. Request bulk cleaning
              supplies from <Link href="/chemicals">JMS Chemicals</Link>.
            </p>
            <div className="hero__actions">
              <Link className="button button--primary" href="#inquiry">
                Get a B2B quote <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link className="button button--outline" href="/quotation">
                Create a manpower quotation
              </Link>
              <a
                className="button button--outline"
                href={`https://wa.me/${site.contacts[0].whatsapp}?text=${encodeURIComponent("Hello JMS, I would like to discuss a business requirement.")}`}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
            <div className="hero__proof">
              <span className="hero__proof-icon">
                <MapPinIcon />
              </span>
              <span>
                <strong>Based in Medchal</strong>
                Serving Telangana, with a focus on the Hyderabad region
              </span>
            </div>
          </div>

          <div className="hero-showcase">
            <div className="hero-showcase__main">
              <div className="hero-showcase__top">
                <span className="hero-showcase__kicker">One trusted partner</span>
                <span className="hero-showcase__monogram">JMS</span>
              </div>
              <PageImage
                src="/assets/jms-team-showcase.svg"
                alt="Illustration of the JMS team supporting a modern workplace"
              />
              <div className="hero-showcase__caption">
                <span>People, products &amp; practical support.</span>
                <span className="hero-showcase__location">TELANGANA · INDIA</span>
              </div>
            </div>
            <div className="hero-showcase__badge">
              <span>{services.length}</span>
              <small>core<br />solutions</small>
            </div>
            <div className="hero-showcase__service">
              <span className="hero-showcase__service-icon">
                <ShieldCheck size={19} aria-hidden="true" />
              </span>
              <span>
                <strong>Service you can count on</strong>
                For workplaces that run every day
              </span>
            </div>
          </div>
        </div>
        <div className="hero__bottom-rule" />
      </section>

      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">Our services &amp; solutions</p>
            <h2>Everything your workplace needs, under one roof.</h2>
            <p>
              Flexible support for businesses, hospitals, offices and
              institutions across Telangana, with a primary focus on the
              Hyderabad region.
            </p>
          </div>
          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  className="service-card"
                  href={service.href}
                  key={service.href}
                >
                  <div className="service-card__top">
                    <span className="service-card__icon">
                      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="service-card__number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  {service.badge && (
                    <span className="service-card__badge">{service.badge}</span>
                  )}
                  <span className="service-card__link">
                    {service.title} <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <OrganizationsSection />

      <section className="section section--navy trust-section">
        <div className="container trust-layout">
          <div className="trust-intro">
            <p className="eyebrow eyebrow--light">Why choose JMS</p>
            <h2>A practical partner for the people behind your business.</h2>
            <p>
              We bring essential services together with local knowledge and a
              straightforward commitment to quality.
            </p>
          </div>
          <div className="trust-list">
            {trustItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div className="trust-item" key={item.title}>
                  <span className="trust-item__icon">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="trust-item__number">0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="trust-location">
            <span className="trust-location__pin">
              <MapPinIcon />
            </span>
            <div>
              <strong>Serving all Telangana, with a strong local presence.</strong>
              <p>{site.serviceAreas.join(" · ")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section inquiry-section" id="inquiry">
        <div className="container inquiry-layout">
          <div className="inquiry-copy">
            <p className="eyebrow">Start a conversation</p>
            <h2>Tell us what your team needs.</h2>
            <p>
              Share your requirements and preferred contact details. Our team
              will get back to you to talk through the right solution.
            </p>
            <div className="inquiry-assurance">
              <CheckCircleIcon />
              <span>No obligation. Just a helpful conversation.</span>
            </div>
          </div>
          <div className="inquiry-card">
            <InquiryForm compact />
          </div>
        </div>
      </section>
    </main>
  );
}

function MapPinIcon() {
  return <MapPin size={19} aria-hidden="true" />;
}

function CheckCircleIcon() {
  return <span className="check-icon"><BadgeCheck size={17} aria-hidden="true" /></span>;
}
