import type { Metadata } from "next";
import { CleaningChemicalsQuotationBuilder } from "@/components/cleaning-chemicals-quotation-builder";
import { createPageMetadata } from "@/config/seo";

export const metadata: Metadata = {
  ...createPageMetadata(
    "Cleaning Chemicals Quotation",
    "Edit cleaning chemical item names, quantities, prices and line totals, then download a JMS quotation PDF.",
    "/quotation/cleaning-chemicals",
  ),
  robots: { index: false, follow: true },
};

export default function CleaningChemicalsQuotationPage() {
  return <CleaningChemicalsQuotationBuilder />;
}
