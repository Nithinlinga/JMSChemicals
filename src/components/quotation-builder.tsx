"use client";

import Link from "next/link";
import { useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Download, Plus, Trash2 } from "lucide-react";

type QuotationRow = {
  id: string;
  designation: string;
  category: string;
  shift: string;
  quantity: string;
  rate: string;
};

type QuotationDetails = {
  recipient: string;
  address: string;
  date: string;
  subject: string;
  note: string;
};

const initialRows: QuotationRow[] = [
  { id: "row-1", designation: "Security Supervisor", category: "Experienced", shift: "12 Hrs", quantity: "1", rate: "25000" },
  { id: "row-2", designation: "Security Supervisor", category: "Experienced", shift: "8 Hrs", quantity: "1", rate: "20000" },
  { id: "row-3", designation: "Security Guard", category: "Trained & Verified", shift: "12 Hrs", quantity: "1", rate: "20000" },
  { id: "row-4", designation: "Security Guard", category: "Trained & Verified", shift: "8 Hrs", quantity: "1", rate: "16000" },
  { id: "row-5", designation: "Lady Security Guard", category: "Trained & Verified", shift: "12 Hrs", quantity: "1", rate: "19000" },
  { id: "row-6", designation: "Lady Security Guard", category: "Trained & Verified", shift: "8 Hrs", quantity: "1", rate: "15000" },
  { id: "row-7", designation: "Housekeeping Supervisor", category: "", shift: "12 Hrs", quantity: "1", rate: "25000" },
  { id: "row-8", designation: "Housekeeping Supervisor", category: "", shift: "8 Hrs", quantity: "1", rate: "20000" },
  { id: "row-9", designation: "Housekeeping Boy", category: "", shift: "12 Hrs", quantity: "1", rate: "19000" },
  { id: "row-10", designation: "Housekeeping Boy", category: "", shift: "8 Hrs", quantity: "1", rate: "16000" },
  { id: "row-11", designation: "Housekeeping (Lady)", category: "", shift: "12 Hrs", quantity: "1", rate: "18500" },
  { id: "row-12", designation: "Housekeeping (Lady)", category: "", shift: "8 Hrs", quantity: "1", rate: "15500" },
];

const initialDetails: QuotationDetails = {
  recipient: "",
  address: "",
  date: "",
  subject:
    "Commercial Proposal & Quotation for Housekeeping and Security Manpower Services",
  note: "Week-off: 4 days | 26 working days per month",
};

const company = {
  name: "JMS MANPOWER SERVICES",
  tagline: "Complete Facility Management & Security Solutions",
  address:
    "H.No. 3-4, Gundla Pochampally, Medchal Dist, Telangana, PIN Code 500014",
  phones: "+91-9866832749 | +91-9640846924",
  email: "jms.serviceschemicals@gmail.com",
  license: "SEA/MED/DCL/RR/1375387/2026",
};

function numberValue(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPdfCurrency(value: number) {
  return `Rs. ${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}

function formatDate(value: string) {
  if (!value) return "Select a date";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function QuotationBuilder() {
  const [details, setDetails] = useState(initialDetails);
  const [rows, setRows] = useState(initialRows);
  const [message, setMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  function updateDetails(field: keyof QuotationDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setMessage("");
  }

  function updateRow(
    id: string,
    field: keyof Omit<QuotationRow, "id">,
    value: string,
  ) {
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
    setMessage("");
  }

  function addRow() {
    setRows((current) => [
      ...current,
      {
        id: `row-${current.reduce((max, row) => {
          const number = Number(row.id.replace("row-", ""));
          return Number.isFinite(number) ? Math.max(max, number) : max;
        }, current.length)}-${Date.now()}`,
        designation: "",
        category: "",
        shift: "",
        quantity: "1",
        rate: "",
      },
    ]);
    setMessage("");
  }

  function removeRow(id: string) {
    setRows((current) => current.filter((row) => row.id !== id));
    setMessage("");
  }

  function downloadPdf() {
    if (!details.recipient.trim()) {
      setMessage("Enter the recipient name before downloading the quotation.");
      return;
    }
    if (!details.date) {
      setMessage("Select a quotation date before downloading the quotation.");
      return;
    }

    setIsGenerating(true);
    setMessage("");

    try {
      const document = new jsPDF({ format: "a4", unit: "mm" });
      const pageWidth = document.internal.pageSize.getWidth();
      const pageHeight = document.internal.pageSize.getHeight();
      const left = 14;
      const right = pageWidth - left;

      document.setFillColor(30, 58, 109);
      document.rect(0, 0, pageWidth, 47, "F");
      document.setTextColor(255, 255, 255);
      document.setFont("helvetica", "bold");
      document.setFontSize(18);
      document.text(company.name, left, 14);
      document.setFont("helvetica", "normal");
      document.setFontSize(9);
      document.text(company.tagline, left, 21);
      document.setFontSize(8);
      document.text(company.address, left, 29, { maxWidth: pageWidth - 28 });
      document.text(`${company.phones}  |  ${company.email}`, left, 35, {
        maxWidth: pageWidth - 28,
      });
      document.text(`Labour License No.: ${company.license}`, left, 41);

      document.setTextColor(28, 43, 67);
      document.setFont("helvetica", "bold");
      document.setFontSize(13);
      document.text("COMMERCIAL PROPOSAL & QUOTATION", left, 58);
      document.setFont("helvetica", "normal");
      document.setFontSize(9);
      document.text(`Date: ${formatDate(details.date)}`, right, 58, {
        align: "right",
      });
      document.setFont("helvetica", "bold");
      document.text("Prepared for:", left, 68);
      document.setFont("helvetica", "normal");
      document.text(details.recipient.trim(), left, 74);
      let tableStart = 81;
      if (details.address.trim()) {
        const addressLines = document.splitTextToSize(
          details.address.trim(),
          pageWidth - 28,
        );
        document.text(addressLines, left, 79);
        tableStart = 83 + addressLines.length * 4;
      }

      document.setFont("helvetica", "bold");
      document.text("Subject:", left, tableStart);
      document.setFont("helvetica", "normal");
      const subjectLines = document.splitTextToSize(
        details.subject.trim() || "Manpower Services Quotation",
        pageWidth - 43,
      );
      document.text(subjectLines, left + 14, tableStart);
      tableStart += Math.max(8, subjectLines.length * 4 + 5);

      autoTable(document, {
        startY: tableStart,
        head: [[
          "S. No.",
          "Designation / Category",
          "Shift / Duty Hours",
          "Qty",
          "Basic + VDA (Per Head)",
        ]],
        body: rows.length
          ? rows.map((row, index) => [
              String(index + 1),
              [row.designation.trim(), row.category.trim()]
                .filter(Boolean)
                .join("\n"),
              row.shift.trim() || "—",
              numberValue(row.quantity).toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              }),
              formatPdfCurrency(numberValue(row.rate)),
            ])
          : [["—", "No manpower rows added", "—", "—", "—"]],
        theme: "grid",
        headStyles: { fillColor: [30, 58, 109], textColor: 255, fontStyle: "bold" },
        alternateRowStyles: { fillColor: [239, 243, 248] },
        styles: {
          font: "helvetica",
          fontSize: 8,
          cellPadding: 3,
          textColor: [28, 43, 67],
          lineColor: [214, 222, 232],
          lineWidth: 0.2,
          overflow: "linebreak",
        },
        columnStyles: {
          0: { cellWidth: 14, halign: "center" },
          1: { cellWidth: "auto" },
          2: { cellWidth: 34 },
          3: { cellWidth: 14, halign: "right" },
          4: { cellWidth: 38, halign: "right" },
        },
        margin: { left, right: left },
      });

      const tableEnd =
        (document as jsPDF & { lastAutoTable?: { finalY: number } }).lastAutoTable
          ?.finalY ?? tableStart;

      if (details.note.trim()) {
        const noteTop = tableEnd + 10;
        const noteLines = document.splitTextToSize(
          `Note: ${details.note.trim()}`,
          pageWidth - 28,
        );
        if (noteTop + noteLines.length * 4 > pageHeight - 18) {
          document.addPage();
          document.setFont("helvetica", "normal");
          document.setFontSize(9);
          document.text(noteLines, left, 20);
        } else {
          document.setFont("helvetica", "normal");
          document.setFontSize(9);
          document.text(noteLines, left, noteTop);
        }
      }

      const pageCount = document.getNumberOfPages();
      for (let page = 1; page <= pageCount; page += 1) {
        document.setPage(page);
        document.setFont("helvetica", "normal");
        document.setFontSize(8);
        document.setTextColor(100, 116, 139);
        document.text(
          `JMS Manpower Services  |  Page ${page} of ${pageCount}`,
          pageWidth / 2,
          pageHeight - 8,
          { align: "center" },
        );
      }

      const filename = details.recipient
        .trim()
        .replace(/[^a-z0-9]+/gi, "-")
        .replace(/^-|-$/g, "")
        .toLowerCase();
      document.save(`JMS-Quotation-${filename || "client"}.pdf`);
      setMessage("Your quotation PDF has been downloaded.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? `Could not generate the PDF: ${error.message}`
          : "Could not generate the PDF. Please try again.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <main className="quotation-page">
      <div className="container quotation-container">
        <div className="quotation-heading">
          <div>
            <p className="eyebrow">JMS Manpower Services</p>
            <h1>Create a manpower quotation</h1>
            <p>
              Enter the client details, customize the staffing lines, then
              download a ready-to-share PDF.
            </p>
            <Link
              className="quotation-category-link"
              href="/quotation/cleaning-chemicals"
            >
              Create a Cleaning Chemicals quotation
            </Link>
          </div>
          <button
            className="button button--primary quotation-download"
            type="button"
            onClick={downloadPdf}
            disabled={isGenerating}
          >
            <Download size={17} aria-hidden="true" />
            {isGenerating ? "Creating PDF…" : "Download PDF"}
          </button>
        </div>

        <div className="quotation-workspace">
          <section className="quotation-editor" aria-labelledby="quotation-details-heading">
            <div className="quotation-card-heading">
              <div>
                <p className="eyebrow">Quotation details</p>
                <h2 id="quotation-details-heading">Customize your quote</h2>
              </div>
            </div>

            <div className="quotation-fields">
              <label className="quotation-field">
                <span>Recipient / client name</span>
                <input
                  type="text"
                  value={details.recipient}
                  onChange={(event) => updateDetails("recipient", event.target.value)}
                  placeholder="Company or contact name"
                />
              </label>
              <label className="quotation-field">
                <span>Quotation date</span>
                <input
                  type="date"
                  value={details.date}
                  onChange={(event) => updateDetails("date", event.target.value)}
                />
              </label>
              <label className="quotation-field quotation-field--full">
                <span>Client address</span>
                <textarea
                  value={details.address}
                  onChange={(event) => updateDetails("address", event.target.value)}
                  placeholder="Address to include in the quotation"
                  rows={2}
                />
              </label>
              <label className="quotation-field quotation-field--full">
                <span>Quotation subject</span>
                <input
                  type="text"
                  value={details.subject}
                  onChange={(event) => updateDetails("subject", event.target.value)}
                />
              </label>
            </div>

            <div className="quotation-table-heading">
              <div>
                <p className="eyebrow">Monthly billing structure</p>
                <h3>Staffing and rates</h3>
              </div>
              <button
                className="button button--outline quotation-add-row"
                type="button"
                onClick={addRow}
              >
                <Plus size={16} aria-hidden="true" />
                Add row
              </button>
            </div>

            <div className="quotation-table-scroll">
              <table className="quotation-edit-table">
                <thead>
                  <tr>
                    <th scope="col">Designation</th>
                    <th scope="col">Category</th>
                    <th scope="col">Shift / duty hours</th>
                    <th scope="col">Qty</th>
                    <th scope="col">Amount / head</th>
                    <th scope="col"><span className="sr-only">Remove row</span></th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => (
                    <tr key={row.id}>
                      <td>
                        <label className="sr-only" htmlFor={`${row.id}-designation`}>
                          Designation for row {index + 1}
                        </label>
                        <input
                          id={`${row.id}-designation`}
                          value={row.designation}
                          onChange={(event) =>
                            updateRow(row.id, "designation", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <label className="sr-only" htmlFor={`${row.id}-category`}>
                          Category for row {index + 1}
                        </label>
                        <input
                          id={`${row.id}-category`}
                          value={row.category}
                          onChange={(event) =>
                            updateRow(row.id, "category", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <label className="sr-only" htmlFor={`${row.id}-shift`}>
                          Shift or duty hours for row {index + 1}
                        </label>
                        <input
                          id={`${row.id}-shift`}
                          value={row.shift}
                          onChange={(event) =>
                            updateRow(row.id, "shift", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <label className="sr-only" htmlFor={`${row.id}-quantity`}>
                          Quantity for row {index + 1}
                        </label>
                        <input
                          id={`${row.id}-quantity`}
                          type="number"
                          min="0"
                          step="1"
                          value={row.quantity}
                          onChange={(event) =>
                            updateRow(row.id, "quantity", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <label className="sr-only" htmlFor={`${row.id}-rate`}>
                          Amount per head for row {index + 1}
                        </label>
                        <input
                          id={`${row.id}-rate`}
                          type="number"
                          min="0"
                          step="any"
                          value={row.rate}
                          onChange={(event) =>
                            updateRow(row.id, "rate", event.target.value)
                          }
                        />
                      </td>
                      <td>
                        <button
                          className="quotation-remove-row"
                          type="button"
                          onClick={() => removeRow(row.id)}
                          aria-label={`Remove row ${index + 1}`}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="quotation-fields quotation-fields--footer">
              <label className="quotation-field quotation-field--full">
                <span>Quotation note</span>
                <input
                  type="text"
                  value={details.note}
                  onChange={(event) => updateDetails("note", event.target.value)}
                />
              </label>
            </div>

            <button
              className="button button--primary quotation-download quotation-download--mobile"
              type="button"
              onClick={downloadPdf}
              disabled={isGenerating}
            >
              <Download size={17} aria-hidden="true" />
              {isGenerating ? "Creating PDF…" : "Download PDF"}
            </button>
            {message && (
              <p className="quotation-message" role="status">
                {message}
              </p>
            )}
          </section>

          <section
            className="quotation-preview"
            id="quotation-print-preview"
            aria-label="Live quotation preview"
          >
            <div className="quotation-preview__toolbar">
              <span><span className="quotation-live-dot" /> Live preview</span>
              <button type="button" onClick={downloadPdf} disabled={isGenerating}>
                <Download size={15} aria-hidden="true" />
                Download PDF
              </button>
            </div>
            <article className="quotation-document">
              <header className="quotation-document__header">
                <strong>{company.name}</strong>
                <span>{company.tagline}</span>
                <p>{company.address}</p>
                <p>{company.phones} | {company.email}</p>
                <p>Labour License No.: {company.license}</p>
              </header>
              <div className="quotation-document__body">
                <div className="quotation-document__title">
                  <div>
                    <span>Commercial proposal</span>
                    <h2>Manpower Services Quotation</h2>
                  </div>
                  <div className="quotation-document__date">
                    <span>Date</span>
                    <strong>{formatDate(details.date)}</strong>
                  </div>
                </div>

                <div className="quotation-document__recipient">
                  <span>Prepared for</span>
                  <strong>{details.recipient.trim() || "Client name"}</strong>
                  {details.address.trim() && <p>{details.address}</p>}
                </div>

                <p className="quotation-document__subject">
                  <strong>Subject:</strong>{" "}
                  {details.subject.trim() || "Manpower Services Quotation"}
                </p>
                <p className="quotation-document__intro">
                  With reference to your requirements, JMS Manpower Services is
                  pleased to submit the following commercial proposal.
                </p>

                <div className="quotation-preview__table-scroll">
                  <table className="quotation-preview-table">
                    <thead>
                      <tr>
                        <th scope="col">S. No.</th>
                        <th scope="col">Designation / Category</th>
                        <th scope="col">Shift / Duty Hours</th>
                        <th scope="col">Qty</th>
                        <th scope="col">Basic + VDA (Per Head)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.length ? (
                        rows.map((row, index) => (
                          <tr key={row.id}>
                            <td>{index + 1}</td>
                            <td>
                              <strong>{row.designation || "Designation"}</strong>
                              {row.category && <span>{row.category}</span>}
                            </td>
                            <td>{row.shift || "—"}</td>
                            <td>
                              {numberValue(row.quantity).toLocaleString("en-IN", {
                                maximumFractionDigits: 2,
                              })}
                            </td>
                            <td>{formatCurrency(numberValue(row.rate))}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="quotation-preview-table__empty">
                            Add a staffing row to begin your quotation.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {details.note.trim() && (
                  <p className="quotation-document__note">
                    <strong>Note:</strong> {details.note}
                  </p>
                )}
              </div>
              <footer className="quotation-document__footer">
                {company.name} · Registered in Telangana, India
              </footer>
            </article>
          </section>
        </div>
      </div>
    </main>
  );
}
