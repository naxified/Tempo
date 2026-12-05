"use client";

import { US_STATES } from "@/data/usStates";
import type { CheckoutInput } from "@/zod/checkout.validation";

export type CheckoutForm = Omit<CheckoutInput, "discountCode">;

interface Props {
  form: CheckoutForm;
  invalid: keyof CheckoutForm | null;
  set: <K extends keyof CheckoutForm>(k: K, v: string) => void;
}

/** Email and US shipping address. Labels are visually hidden because the placeholders name each field. */
export function AddressFields({ form, invalid, set }: Props) {
  const field = (k: keyof CheckoutForm, label: string, auto: string, type = "text") => (
    <>
      <label className="sr" htmlFor={`co-${k}`}>
        {label}
      </label>
      <input
        id={`co-${k}`}
        type={type}
        placeholder={label}
        value={form[k] ?? ""}
        onChange={(e) => set(k, e.target.value)}
        autoComplete={auto}
        aria-invalid={invalid === k}
      />
    </>
  );

  return (
    <>
      <div className="co-card">
        <h3>Contact</h3>
        <div className="fld">{field("email", "Email address", "email", "email")}</div>
        <p className="co-note">Use this email with your order number to track it.</p>
      </div>
      <div className="co-card">
        <h3>Shipping address</h3>
        <div className="fld">
          {field("fullName", "Full name", "name")}
          {field("address1", "Street address", "address-line1")}
          {field("address2", "Apartment, suite (optional)", "address-line2")}
          <div className="co-row-3">
            <div>{field("city", "City", "address-level2")}</div>
            <div>
              <label className="sr" htmlFor="co-state">
                State
              </label>
              <select
                id="co-state"
                value={form.state}
                onChange={(e) => set("state", e.target.value)}
                autoComplete="address-level1"
                aria-invalid={invalid === "state"}
              >
                <option value="">State</option>
                {US_STATES.map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
            <div>{field("postalCode", "ZIP code", "postal-code")}</div>
          </div>
        </div>
        <p className="co-note">We ship to all 50 states. Orders ship cold in 1 to 2 business days from Austin.</p>
      </div>
    </>
  );
}
