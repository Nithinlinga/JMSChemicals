import type { Metadata } from "next";
import { QuotationBuilder } from "@/components/quotation-builder";
import { createPageMetadata } from "@/config/seo";

export const metadata: Metadata = {
  ...createPageMetadata(
    "Create a Manpower Quotation",
    "Build a customized JMS Manpower Services quotation with editable staffing rows and download it as a PDF.",
    "/quotation",
  ),
  robots: { index: false, follow: true },
};

export default function QuotationPage() {
  return <QuotationBuilder />;
}
