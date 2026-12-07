import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { organizations } from "@/config/organizations";

export function HospitalPartnersPreview() {
  const partners = organizations
    .filter((organization) => organization.relationship === "Hospital partner")
    .slice(0, 2);

  if (partners.length === 0) {
    return null;
  }

  return (
    <Link className="hero__partners" href="#organizations">
      <span>Hospitals we serve</span>
      <span className="hero__partner-logos">
        {partners.map((partner) => (
          <Image key={partner.logo} src={partner.logo} alt={partner.name} width={86} height={34} />
        ))}
      </span>
      <ArrowRight className="hero__partners-arrow" size={16} aria-hidden="true" />
    </Link>
  );
}

export function OrganizationsSection() {
  if (organizations.length === 0) {
    return null;
  }

  return (
    <section
      className="section section--tint"
      id="organizations"
      aria-labelledby="organizations-heading"
    >
      <div className="container">
        <div className="organization-section__header">
          <div className="section-heading">
            <h2 id="organizations-heading">Organizations we work with</h2>
          </div>
          <Link className="button button--outline" href="/contact#brand-collaborations">
            Request a feature <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="organization-grid">
          {organizations.map((organization) => (
            <li
              className="organization-card"
              key={`${organization.name}-${organization.location}`}
            >
              <div className="organization-card__top">
                <div className="organization-card__logo">
                  <Image src={organization.logo} alt="" fill sizes="150px" />
                </div>
                <span className="organization-card__relationship">
                  {organization.relationship}
                </span>
              </div>
              <h3>{organization.name}</h3>
              <p className="organization-card__location">{organization.location}</p>
              <p>{organization.description}</p>
              {organization.services?.length ? (
                <div className="organization-card__services">
                  <h4>JMS services</h4>
                  <ul>
                    {organization.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {organization.website && (
                <a
                  className="organization-card__website"
                  href={organization.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit website for ${organization.name}`}
                >
                  Visit website <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
