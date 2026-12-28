"use client";

import { useState } from "react";
import { getWhatsAppLink } from "@/config/site";

const products = [
  "Phenyl", "Floor cleaner", "Toilet cleaner", "Disinfectant",
  "Air freshener", "Brooms", "Floor wipers", "Other supplies",
];

export function BulkProducts() {
  const [amounts, setAmounts] = useState<Record<string, string>>({});
  const [pin, setPin] = useState("");
  const items = products.filter(name => amounts[name]?.trim())
    .map(name => name + ": " + amounts[name].trim());
  const summary = [...items, pin && "Delivery PIN: " + pin].filter(Boolean).join("\n");

  return (
    <fieldset className="form-grid__full bulk-products">
      <legend>Cleaning supplies</legend>
      <p>Enter quantities with units for the products you need. Leave the others blank.</p>
      <div className="form-grid">
        {products.map(name => (
          <label key={name}>
            {name}
            <input type="text" maxLength={50} placeholder={
              name === "Other supplies" ? "Item and quantity" :
              name === "Brooms" || name === "Floor wipers" ? "e.g. 12 pieces" : "e.g. 5 litres"
            } value={amounts[name] ?? ""} onChange={event =>
              setAmounts({ ...amounts, [name]: event.target.value })} />
          </label>
        ))}
        <label>Delivery PIN (optional)
          <input inputMode="numeric" pattern="[1-9][0-9]{5}" maxLength={6} placeholder="6 digits"
            value={pin} onChange={event => setPin(event.target.value.replace(/\D/g, ""))} />
        </label>
      </div>
      <input type="hidden" name="products" value={summary} />
      {items.length > 0 && (
        <div className="bulk-actions">
          <p aria-live="polite">{items.length} {items.length === 1 ? "item" : "items"} included in your enquiry.</p>
          {(!pin || /^[1-9]\d{5}$/.test(pin)) && (
            <a href={getWhatsAppLink("Hello JMS Chemicals, please quote for:\n" + summary)}
              target="_blank" rel="noreferrer">Share product list on WhatsApp</a>
          )}
          <button type="button" onClick={() => { setAmounts({}); setPin(""); }}>Clear list</button>
        </div>
      )}
    </fieldset>
  );
}
