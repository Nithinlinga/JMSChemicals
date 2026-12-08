import Link from "next/link";
import { Handshake, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { createPageMetadata } from "@/config/seo";
import { getWhatsAppLink, site } from "@/config/site";

export const metadata = createPageMetadata(
  "Contact Jamuna Manpower Services in Medchal",
  "Call, WhatsApp or request a quote from Jamuna Manpower Services in Gundla Pochampally, Medchal. Serving Hyderabad, Secunderabad and businesses across Telangana.",
  "/contact",
);

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    "H.No. 3-4, Gundla Pochampally, Medchal, Telangana 500014",
  );

  return (
    <main>
      <section className="contact-hero">
        <div className="container">
          <p className="eyebrow eyebrow--light">Contact JMS</p>
          <h1>Let&apos;s find the right solution for your business.</h1>
          <p>
            Tell us what you need. We&apos;re here to help businesses and
            institutions across Telangana, with a primary focus on Medchal,
            Hyderabad and Secunderabad.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-layout">
          <aside className="contact-information">
            <div className="section-heading">
              <p className="eyebrow">Talk to our team</p>
              <h2>Direct contact, no runaround.</h2>
            </div>
            <div className="contact-person-list">
              {site.contacts.map((contact) => (
                <article className="contact-person" key={contact.phoneLink}>
                  <div className="contact-person__initial" aria-hidden="true">
                    {contact.name.charAt(0)}
                  </div>
                  <div className="contact-person__details">
                    <h3>{contact.name}</h3>
                    <a href={`tel:${contact.phoneLink}`}>
                      <Phone size={15} aria-hidden="true" />
                      {contact.phone}
                    </a>
                    <a
                      className="contact-person__whatsapp"
                      href={getWhatsAppLink(
                        "Hello JMS, I would like to enquire about your services.",
                        contact,
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp {contact.name}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="contact-detail">
              <span className="contact-detail__icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Email us</span>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="contact-detail__icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Office address</span>
                <p>{site.address}</p>
              </div>
            </div>
            <section
              className="contact-detail brand-contact"
              id="brand-collaborations"
              aria-labelledby="brand-collaborations-heading"
            >
              <span className="contact-detail__icon">
                <Handshake size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 id="brand-collaborations-heading">Brand features and collaborations</h3>
                <p>Tell us about your organization and what you’d like us to feature.</p>
                <div className="brand-contact__links">
                  <a href={`mailto:${site.email}?subject=JMS%20brand%20feature%20inquiry`}>Email JMS</a>
                  <a
                    href={getWhatsAppLink("Hello JMS, I would like to discuss a brand feature or collaboration.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp JMS
                  </a>
                </div>
              </div>
            </section>
            <div className="contact-map">
              <iframe
                title="Map showing JMS in Gundla Pochampally, Medchal"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <Link
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
              >
                View directions in Google Maps
              </Link>
            </div>
          </aside>

          <div className="contact-form-card" id="inquiry">
            <p className="eyebrow">B2B inquiry &amp; callback</p>
            <h2>How can we support you?</h2>
            <p className="contact-form-card__intro">
              Give us a few details and we&apos;ll follow up about your
              requirement.
            </p>
            <InquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
