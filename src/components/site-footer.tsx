import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";

const serviceLinks = [
  { label: "Manpower Services", href: "/manpower" },
  { label: "Housekeeping Services", href: "/housekeeping" },
  { label: "Security Services", href: "/security" },
  { label: "Cleaning Chemicals", href: "/chemicals" },
  { label: "Medical Uniforms", href: "/medical-uniforms" },
];

export function SiteFooter() {
  const mapQuery = encodeURIComponent(
    "H.No. 3-4, Gundla Pochampally, Medchal, Telangana 500014",
  );

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand--footer" href="/">
            <span className="brand__symbol" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="brand__wordmark">
              <strong>JMS</strong>
              <small>MANPOWER &amp; CHEMICALS</small>
            </span>
          </Link>
          <p>{site.tagline}</p>
          <p className="footer-brand__coverage">
            Serving businesses across Telangana, with a primary focus on
            Medchal, Hyderabad, Secunderabad and nearby industrial corridors.
          </p>
        </div>

        <div>
          <h2>Our solutions</h2>
          <ul className="footer-links">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h2>Get in touch</h2>
          <p>
            <MapPin size={17} aria-hidden="true" />
            <span>{site.address}</span>
          </p>
          {site.contacts.map((contact) => (
            <a href={`tel:${contact.phoneLink}`} key={contact.phoneLink}>
              <Phone size={16} aria-hidden="true" />
              <span>
                {contact.name} · {contact.phone}
              </span>
            </a>
          ))}
          <a href={`mailto:${site.email}`}>
            <Mail size={16} aria-hidden="true" />
            <span>{site.email}</span>
          </a>
        </div>

        <div className="footer-map">
          <h2>Find us</h2>
          <iframe
            title="Map showing JMS in Gundla Pochampally, Medchal"
            src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            target="_blank"
            rel="noreferrer"
          >
            Open directions
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <span>
            © 2026 {site.shortName}. All rights reserved.
          </span>
          <span>
            Telangana-wide service · Main focus: Medchal, Hyderabad &amp;
            Secunderabad
          </span>
        </div>
      </div>
    </footer>
  );
}
