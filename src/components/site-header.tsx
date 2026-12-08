"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { getWhatsAppLink, site } from "@/config/site";

const links = [
  { label: "Home", href: "/" },
  { label: "Manpower", href: "/manpower" },
  { label: "Housekeeping", href: "/housekeeping" },
  { label: "Security", href: "/security" },
  { label: "Cleaning Chemicals", href: "/chemicals" },
  { label: "Medical Uniforms", href: "/medical-uniforms" },
  { label: "Create Quotation", href: "/quotation" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <a href={`mailto:${site.email}`}>
            <Mail size={14} aria-hidden="true" />
            {site.email}
          </a>
          <span className="utility-bar__location">
            <MapPin size={14} aria-hidden="true" />
            {site.areaLabel}
          </span>
          <div className="utility-bar__phones">
            {site.contacts.map((contact) => (
              <a href={`tel:${contact.phoneLink}`} key={contact.phoneLink}>
                <Phone size={13} aria-hidden="true" />
                {contact.phone}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container navbar">
        <Link
          className="brand"
          href="/"
          aria-label="Jamuna Manpower Services home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand__symbol" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand__wordmark">
            <strong>JMS</strong>
            <small>MANPOWER &amp; CHEMICALS</small>
          </span>
        </Link>

        <button
          className="navbar__toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav className={`navbar__links${menuOpen ? " is-open" : ""}`}>
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="button button--nav"
            href="/contact#inquiry"
            onClick={() => setMenuOpen(false)}
          >
            Request Callback
          </Link>
          <a
            className="button button--nav button--nav-whatsapp"
            href={getWhatsAppLink("Hello JMS, I would like to enquire about your services.")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={14} aria-hidden="true" />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
