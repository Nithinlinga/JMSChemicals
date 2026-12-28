"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { BulkProducts } from "./bulk-products";
import { site } from "@/config/site";
import { getWhatsAppLink, site } from "@/config/site";

const serviceOptions = [
  "Manpower Services",
  "Housekeeping Services",
  "Security Services",
  "Cleaning Chemicals",
  "Medical Uniforms",
  "Multiple Services",
];

type InquiryFormProps = {
  defaultService?: string;
  compact?: boolean;
};

type InquiryValues = {
  full_name: string;
  company_or_hospital_name: string;
  phone_number: string;
  email: string;
  location_area: string;
  service_category: string;
  estimated_requirement: string;
  preferred_contact_mode: string;
  message: string;
};

function isInquirySuccess(value: unknown): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    value.success === true
  );
}

function getInquiryError(value: unknown): string | undefined {
  if (
    typeof value === "object" &&
    value !== null &&
    "error" in value &&
    typeof value.error === "string"
  ) {
    return value.error;
  }
}

function redirectToWhatsApp(values: InquiryValues) {
  const message = [
    "Hello JMS, my website inquiry could not be emailed. Please follow up with me:",
    "",
    `Name: ${values.full_name}`,
    `Company / hospital: ${values.company_or_hospital_name || "Not provided"}`,
    `Phone: ${values.phone_number}`,
    `Email: ${values.email || "Not provided"}`,
    `Location: ${values.location_area}`,
    `Service: ${values.service_category}`,
    `Estimated requirement: ${values.estimated_requirement || "Not provided"}`,
    `Preferred contact: ${values.preferred_contact_mode}`,
    "",
    `Message: ${values.message || "Not provided"}`,
  ].join("\n");

  window.location.assign(getWhatsAppLink(message));
}

export function InquiryForm({
  defaultService = "",
  compact = false,
}: InquiryFormProps) {
  const [service, setService] = useState(defaultService);
  const [submitting, setSubmitting] = useState(false);
  const [submittedValues, setSubmittedValues] =
    useState<InquiryValues | null>(null);
  const [error, setError] = useState("");
  const [databaseWarning, setDatabaseWarning] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values: InquiryValues = {
      full_name: String(formData.get("full_name") ?? "").trim(),
      company_or_hospital_name: String(
        formData.get("company_or_hospital_name") ?? "",
      ).trim(),
      phone_number: String(formData.get("phone_number") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      location_area: String(formData.get("location_area") ?? "").trim(),
      service_category: String(formData.get("service_category") ?? ""),
      estimated_requirement: String(
        formData.get("estimated_requirement") ?? "",
      ).trim(),
      preferred_contact_mode: String(
        formData.get("preferred_contact_mode") ?? "Callback",
      ),
      message: [
        formData.get("products"),
        formData.get("tender") && "Tender reference: " + formData.get("tender"),
        formData.get("deadline") && "Quote required by: " + formData.get("deadline"),
        String(formData.get("message") ?? "").trim(),
      ].filter(Boolean).join("\n"),
    };

    if (!/^[+\d][\d\s()-]{7,19}$/.test(values.phone_number)) {
      setError("Enter a valid phone number so our team can reach you.");
      return;
    }

    setSubmitting(true);
    try {
      let notificationResponse: Response;
      let notificationResult: unknown;
      try {
        notificationResponse = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });
        notificationResult = await notificationResponse.json();
      } catch (notificationError) {
        console.error(
          "Could not send JMS inquiry email:",
          notificationError,
        );
        redirectToWhatsApp(values);
        return;
      }

      if (!notificationResponse.ok || !isInquirySuccess(notificationResult)) {
        if (notificationResponse.status >= 500) {
          redirectToWhatsApp(values);
          return;
        }
        setError(
          getInquiryError(notificationResult) ??
            "We could not email JMS right now. Please contact JMS directly.",
        );
        return;
      }

      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const supabaseKey =
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (supabaseUrl && supabaseKey) {
        try {
          const supabase = createClient(supabaseUrl, supabaseKey);
          const { error: submissionError } = await supabase
            .from("b2b_inquiries")
            .insert(values);
          if (submissionError) {
            console.error("Could not save B2B inquiry:", submissionError.message);
            setDatabaseWarning(
              "Your inquiry was delivered to JMS, but we could not save a copy to the inquiry database.",
            );
          }
        } catch (databaseError) {
          console.error("Could not save B2B inquiry:", databaseError);
          setDatabaseWarning(
            "Your inquiry was delivered to JMS, but we could not save a copy to the inquiry database.",
          );
        }
      } else if (supabaseUrl || supabaseKey) {
        setDatabaseWarning(
          "Your inquiry was delivered to JMS, but the inquiry database configuration is incomplete.",
        );
      }

      setSubmittedValues(values);
      form.reset();
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedValues) {
    return (
      <div className="inquiry-success" role="status">
        <CheckCircle2 size={38} aria-hidden="true" />
        <h3>Thank you, {submittedValues.full_name}.</h3>
        <p>
          Your inquiry has been emailed to the JMS team. We&apos;ll be in touch
          soon.
        </p>
        {databaseWarning && (
          <p className="form-warning" role="status">
            {databaseWarning}
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      className={`inquiry-form${compact ? " inquiry-form--compact" : ""}`}
      onSubmit={handleSubmit}
    >
      <div className="form-grid">
        <label>
          <span className="form-grid__label">
            Full name{" "}
            <span className="form-grid__required" aria-hidden="true">
              *
            </span>
          </span>
          <input
            name="full_name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
        <label>
          <span className="form-grid__label">Company / hospital</span>
          <input
            name="company_or_hospital_name"
            type="text"
            autoComplete="organization"
            placeholder="Business or institution"
          />
        </label>
        <label>
          <span className="form-grid__label">
            Phone number{" "}
            <span className="form-grid__required" aria-hidden="true">
              *
            </span>
          </span>
          <input
            name="phone_number"
            type="tel"
            autoComplete="tel"
            placeholder="+91"
            required
          />
        </label>
        <label>
          <span className="form-grid__label">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
          />
        </label>
        <label>
          <span className="form-grid__label">
            Your location{" "}
            <span className="form-grid__required" aria-hidden="true">
              *
            </span>
          </span>
          <input
            name="location_area"
            type="text"
            placeholder="e.g. Medchal, Kompally, or elsewhere in Telangana"
            required
          />
        </label>
        <label>
          <span className="form-grid__label">
            Service required{" "}
            <span className="form-grid__required" aria-hidden="true">
              *
            </span>
          </span>
          <select
            name="service_category"
            value={service}
            onChange={event => setService(event.target.value)}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        {service === "Cleaning Chemicals" && <BulkProducts />}
        {!compact && (
          <>
            <label>
              <span className="form-grid__label">Estimated requirement</span>
              <input
                name="estimated_requirement"
                type="text"
                placeholder={service === "Cleaning Chemicals" ? "e.g. Monthly delivery" : "e.g. 10 staff, 100 uniforms"}
              />
            </label>
            <label>
              <span className="form-grid__label">Preferred contact</span>
              <select name="preferred_contact_mode" defaultValue="Callback">
                <option>Callback</option>
                <option>Email</option>
              </select>
            </label>
          </>
        )}
        <details className="form-grid__full tender-fields">
          <summary>Include a tender or RFQ deadline</summary>
          <div className="form-grid">
            <label>Reference number<input name="tender" maxLength={120} /></label>
            <label>Quote required by<input type="date" name="deadline" /></label>
          </div>
        </details>
        <label className="form-grid__full">
          <span className="form-grid__label">How can we help?</span>
          <textarea
            name="message"
            maxLength={1200}
            rows={compact ? 3 : 4}
            placeholder="Tell us a little about your requirement"
          />
        </label>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
          {" Call "}
          <a href={`tel:${site.contacts[0].phoneLink}`}>
            {site.contacts[0].phone}
          </a>
          .
        </p>
      )}
      <button className="button button--primary form-submit" type="submit" disabled={submitting}>
        {submitting ? (
          <>
            <LoaderCircle className="spin" size={18} aria-hidden="true" />
            Sending inquiry…
          </>
        ) : (
          <>
            Send B2B inquiry <ArrowRight size={17} aria-hidden="true" />
          </>
        )}
      </button>
      <p className="form-note">
        Your details are emailed to JMS. If email delivery fails, WhatsApp opens
        with a prefilled message for you to send.
      </p>
    </form>
  );
}
