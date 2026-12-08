"use client";

import Link from "next/link";
import { useState } from "react";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { Download, Plus, Trash2 } from "lucide-react";

type ChemicalRow = {
  id: string;
  name: string;
  quantity: string;
  amount: string;
  total: string;
};

const initialRows: ChemicalRow[] = [
  { id: "chemical-1", name: "Big Wiper", quantity: "5", amount: "150", total: "750" },
  { id: "chemical-2", name: "Ceiling broom", quantity: "6", amount: "150", total: "900" },
  { id: "chemical-3", name: "Harpic", quantity: "6", amount: "340", total: "2040" },
  { id: "chemical-4", name: "Floor Cleaner", quantity: "7", amount: "340", total: "2380" },
  { id: "chemical-5", name: "Phenyl", quantity: "8", amount: "140", total: "1120" },
  { id: "chemical-6", name: "Air Freshener", quantity: "8", amount: "340", total: "2720" },
  { id: "chemical-7", name: "Soft Broom", quantity: "15", amount: "100", total: "1500" },
  { id: "chemical-8", name: "Odonil Cakes", quantity: "30", amount: "45", total: "1350" },
  { id: "chemical-9", name: "Zippers", quantity: "40", amount: "45", total: "1800" },
  { id: "chemical-10", name: "Toby spray", quantity: "50", amount: "120", total: "6000" },
  { id: "chemical-11", name: "Washing Scrub", quantity: "30", amount: "25", total: "750" },
  { id: "chemical-12", name: "Washing Scrub (steel)", quantity: "36", amount: "20", total: "720" },
];

const company = {
  name: "JMS MANPOWER SERVICES",
  tagline: "Complete Facility Management & Security Solutions",
  address:
    "Registered Office Address: H.No. 3-4, Gundla Pochampally, Medchal Dist, Telangana, PIN Code 500014",
  contact: "Phone: +91-9866832749 | +91-9640846924 | Email: nagesh.lenga@gmail.com",
  website: "Website: https://jmschemicals.vercel.app",
  license: "License No.: SEA/MED/DCL/RR/1375387/2026",
};

function numberValue(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

function formatNumber(value: string) {
  if (!value) return "";
  return numberValue(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
}

function formatPdfRupees(value: string) {
  return value ? `Rs. ${formatNumber(value)}/-` : "Rs.";
}

export function CleaningChemicalsQuotationBuilder() {
  const [rows, setRows] = useState(initialRows);
  const [message, setMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const grandTotal = rows.reduce((sum, row) => sum + numberValue(row.total), 0);

  function updateRow(
    id: string,
    field: keyof Omit<ChemicalRow, "id">,
    value: string,
  ) {
    setRows((current) =>
      current.map((row) => {
        if (row.id !== id) return row;
        if (field === "total") return { ...row, total: value };

        const updated = { ...row, [field]: value };
        if (field === "quantity" || field === "amount") {
          updated.total =
            updated.quantity && updated.amount
              ? String(numberValue(updated.quantity) * numberValue(updated.amount))
              : "";
        }
        return updated;
      }),
    );
    setMessage("");
  }

  function addRow() {
    setRows((current) => [
      ...current,
      {
        id: `chemical-${Date.now()}-${current.length}`,
        name: "",
        quantity: "",
        amount: "",
        total: "",
      },
    ]);
    setMessage("");
  }

  function removeRow(id: string) {
    setRows((current) => current.filter((row) => row.id !== id));
    setMessage("");
  }

  function downloadPdf() {
    setIsGenerating(true);
    setMessage("");

    try {
      const document = new jsPDF({ format: "a4", unit: "mm" });
      const pageWidth = document.internal.pageSize.getWidth();
      const pageHeight = document.internal.pageSize.getHeight();
      const center = pageWidth / 2;
      let headerY = 14;

      document.setTextColor(15, 23, 42);
      document.setFont("helvetica", "bold");
      document.setFontSize(15);
      document.text(company.name, center, headerY, { align: "center" });
      headerY += 7;
      document.setFontSize(11);
      document.text(company.tagline, center, headerY, { align: "center" });
      headerY += 6;

      document.setFontSize(9);
      const addressLines = document.splitTextToSize(
        company.address,
        pageWidth - 26,
      );
      document.text(addressLines, center, headerY, {
        align: "center",
        maxWidth: pageWidth - 26,
      });
      headerY += addressLines.length * 4 + 1;
      document.text(company.contact, center, headerY, { align: "center" });
      headerY += 5;
      document.text(company.website, center, headerY, { align: "center" });
      headerY += 5;
      document.text(company.license, center, headerY, { align: "center" });
      headerY += 13;

      document.setFontSize(12);
      document.setTextColor(30, 58, 109);
      document.text("CLEANING CHEMICALS QUOTATION", center, headerY, {
        align: "center",
      });

      autoTable(document, {
        startY: headerY + 9,
        head: [["S. No.", "Item Names", "Qty", "Amount for each item", "Total"]],
        body: [
          ...rows.map((row, index) => [
            String(index + 1),
            row.name.trim(),
            row.quantity,
            formatPdfRupees(row.amount),
            formatPdfRupees(row.total),
          ]),
          ["", "", "", "Total", `Rs. ${grandTotal.toLocaleString("en-IN")}/-`],
        ],
        theme: "grid",
        headStyles: {
          fillColor: [197, 207, 218],
          textColor: [15, 23, 42],
          fontStyle: "bold",
        },
        alternateRowStyles: { fillColor: [226, 230, 235] },
        styles: {
          font: "helvetica",
          fontSize: 10,
          cellPadding: 3,
          textColor: [15, 23, 42],
          lineColor: [255, 255, 255],
          lineWidth: 0.35,
          overflow: "linebreak",
        },
        columnStyles: {
          0: { cellWidth: 18, halign: "center" },
          1: { cellWidth: "auto" },
          2: { cellWidth: 18, halign: "right" },
          3: { cellWidth: 39 },
          4: { cellWidth: 34, halign: "right" },
        },
        margin: { left: 14, right: 14, bottom: 18 },
        didParseCell(data) {
          if (data.section === "body" && data.row.index === rows.length) {
            data.cell.styles.fontStyle = "bold";
            data.cell.styles.fillColor = [210, 216, 223];
          }
        },
        didDrawPage(data) {
          const pageCount = document.getNumberOfPages();
          document.setFont("helvetica", "normal");
          document.setFontSize(8);
          document.setTextColor(100, 116, 139);
          document.text(
            `Page ${data.pageNumber} of ${pageCount}`,
            center,
            pageHeight - 8,
            { align: "center" },
          );
        },
      });

      document.save("JMS-Cleaning-Chemicals-Quotation.pdf");
      setMessage("Your cleaning chemicals quotation PDF has been downloaded.");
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
    <main className="chemical-quotation-page">
      <div className="container chemical-quotation-container">
        <nav className="chemical-quotation-switch" aria-label="Quotation category">
          <Link href="/quotation">Manpower Services</Link>
          <span aria-current="page">Cleaning Chemicals</span>
        </nav>

        <header className="chemical-quotation-company">
          <h1>{company.name}</h1>
          <p className="chemical-quotation-company__tagline">{company.tagline}</p>
          <p>{company.address}</p>
          <p>{company.contact}</p>
          <p>{company.website}</p>
          <p>{company.license}</p>
        </header>

        <section className="chemical-quotation-card" aria-labelledby="chemical-quotation-heading">
          <div className="chemical-quotation-heading">
            <div>
              <p className="eyebrow">Cleaning Chemicals</p>
              <h2 id="chemical-quotation-heading">Editable item quotation</h2>
            </div>
            <div className="chemical-quotation-actions">
              <button
                className="button button--outline"
                type="button"
                onClick={addRow}
              >
                <Plus size={16} aria-hidden="true" />
                Add row
              </button>
              <button
                className="button button--primary"
                type="button"
                onClick={downloadPdf}
                disabled={isGenerating}
              >
                <Download size={17} aria-hidden="true" />
                {isGenerating ? "Creating PDF…" : "Download PDF"}
              </button>
            </div>
          </div>

          <p className="chemical-quotation-help">
            Edit item names, quantities, unit amounts, and line totals. The
            final total updates from the values in the Total column.
          </p>

          <div className="chemical-quotation-table-scroll">
            <table className="chemical-quotation-table">
              <thead>
                <tr>
                  <th scope="col">S. No.</th>
                  <th scope="col">Item Names</th>
                  <th scope="col">Qty</th>
                  <th scope="col">Amount for each item</th>
                  <th scope="col">Total</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.id}>
                    <td>
                      <span>{index + 1}</span>
                      <button
                        className="chemical-quotation-remove"
                        type="button"
                        onClick={() => removeRow(row.id)}
                        aria-label={`Remove ${row.name || `row ${index + 1}`}`}
                      >
                        <Trash2 size={14} aria-hidden="true" />
                      </button>
                    </td>
                    <td>
                      <label className="sr-only" htmlFor={`${row.id}-name`}>
                        Item name for row {index + 1}
                      </label>
                      <input
                        id={`${row.id}-name`}
                        type="text"
                        value={row.name}
                        onChange={(event) =>
                          updateRow(row.id, "name", event.target.value)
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
                        step="any"
                        value={row.quantity}
                        onChange={(event) =>
                          updateRow(row.id, "quantity", event.target.value)
                        }
                      />
                    </td>
                    <td>
                      <label className="sr-only" htmlFor={`${row.id}-amount`}>
                        Amount for each item in row {index + 1}
                      </label>
                      <div className="chemical-quotation-money-input">
                        <span>₹</span>
                        <input
                          id={`${row.id}-amount`}
                          type="number"
                          min="0"
                          step="any"
                          value={row.amount}
                          onChange={(event) =>
                            updateRow(row.id, "amount", event.target.value)
                          }
                        />
                      </div>
                    </td>
                    <td>
                      <label className="sr-only" htmlFor={`${row.id}-total`}>
                        Total for row {index + 1}
                      </label>
                      <div className="chemical-quotation-money-input">
                        <span>₹</span>
                        <input
                          id={`${row.id}-total`}
                          type="number"
                          min="0"
                          step="any"
                          value={row.total}
                          onChange={(event) =>
                            updateRow(row.id, "total", event.target.value)
                          }
                        />
                      </div>
                    </td>
                  </tr>
                ))}
                <tr className="chemical-quotation-table__grand-total">
                  <td colSpan={3} />
                  <th scope="row">Total</th>
                  <td>₹{grandTotal.toLocaleString("en-IN", { maximumFractionDigits: 2 })}/-</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="chemical-quotation-footer">
            {message && <p className="quotation-message" role="status">{message}</p>}
            <button
              className="button button--primary"
              type="button"
              onClick={downloadPdf}
              disabled={isGenerating}
            >
              <Download size={17} aria-hidden="true" />
              {isGenerating ? "Creating PDF…" : "Download PDF"}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
