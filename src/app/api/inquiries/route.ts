import nodemailer from "nodemailer";

type Inquiry = {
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

const serviceOptions = [
  "Manpower Services",
  "Housekeeping Services",
  "Security Services",
  "Cleaning Chemicals",
  "Medical Uniforms",
  "Multiple Services",
];

const contactModes = ["Callback", "Email"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s()-]{7,19}$/;

type EmailDeliveryStatus = "sent" | "not_configured" | "failed";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hasInquiryStrings(
  value: Record<string, unknown>,
): value is Record<keyof Inquiry, string> {
  const stringFields: (keyof Inquiry)[] = [
    "full_name",
    "company_or_hospital_name",
    "phone_number",
    "email",
    "location_area",
    "service_category",
    "estimated_requirement",
    "preferred_contact_mode",
    "message",
  ];

  return stringFields.every((field) => typeof value[field] === "string");
}

function isInquiry(value: unknown): value is Inquiry {
  if (!isRecord(value) || !hasInquiryStrings(value)) {
    return false;
  }

  return (
    value.full_name.trim().length > 0 &&
    value.full_name.length <= 120 &&
    value.company_or_hospital_name.length <= 160 &&
    phonePattern.test(value.phone_number.trim()) &&
    value.email.length <= 254 &&
    (!value.email || emailPattern.test(value.email)) &&
    value.location_area.trim().length > 0 &&
    value.location_area.length <= 160 &&
    serviceOptions.includes(value.service_category) &&
    value.estimated_requirement.length <= 300 &&
    contactModes.includes(value.preferred_contact_mode) &&
    value.message.length <= 2000
  );
}

async function sendEmailInquiry(
  inquiry: Inquiry,
): Promise<EmailDeliveryStatus> {
  const smtpUser = process.env.SMTP_USER;
  const smtpAppPassword = process.env.SMTP_APP_PASSWORD;
  if (!smtpUser || !smtpAppPassword) {
    console.error(
      "Inquiry email settings are missing SMTP_USER or SMTP_APP_PASSWORD.",
    );
    return "not_configured";
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpAppPassword,
    },
  });

  const emailText = [
    "New B2B inquiry from the JMS website",
    "",
    `Name: ${inquiry.full_name}`,
    `Company / hospital: ${inquiry.company_or_hospital_name || "Not provided"}`,
    `Phone: ${inquiry.phone_number}`,
    `Email: ${inquiry.email || "Not provided"}`,
    `Location: ${inquiry.location_area}`,
    `Service: ${inquiry.service_category}`,
    `Estimated requirement: ${inquiry.estimated_requirement || "Not provided"}`,
    `Preferred contact: ${inquiry.preferred_contact_mode}`,
    "",
    "Message:",
    inquiry.message || "Not provided",
  ].join("\n");

  try {
    await transporter.sendMail({
      from: { name: "JMS Website", address: smtpUser },
      to: "nithinlinga46@gmail.com",
      replyTo: inquiry.email || undefined,
      subject: "New JMS website inquiry",
      text: emailText,
    });
    return "sent";
  } catch (error) {
    console.error(
      "Could not send JMS inquiry notification:",
      error instanceof Error ? error.message : "Unknown email delivery error",
    );
    return "failed";
  }
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The inquiry request was invalid." }, { status: 400 });
  }

  if (!isInquiry(payload)) {
    return Response.json(
      { error: "Please check the inquiry details and try again." },
      { status: 400 },
    );
  }

  const emailStatus = await sendEmailInquiry(payload);
  if (emailStatus !== "sent") {
    return Response.json(
      {
        error:
          "We could not email your inquiry right now. Please try again or contact JMS directly.",
      },
      { status: emailStatus === "not_configured" ? 503 : 502 },
    );
  }

  return Response.json({ success: true });
}
