"use client";

import { useState } from "react";
import { CODE_PATTERN } from "@/lib/checkoutTotals";

/** The 25% first-box code from the list. The API checks it again when the order is placed. */
export function CodeField({ applied, onApply }: { applied: string | null; onApply: (code: string | null) => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const apply = () => {
    const clean = code.trim().toUpperCase();
    if (!CODE_PATTERN.test(clean)) return setError("Codes look like TEMPO25 or TEMPO25-7KQ2.");
    setError("");
    onApply(clean);
  };

  if (applied) {
    return (
      <div className="co-card">
        <h3>First box code</h3>
        <p className="code-ok" role="status">
          {applied} is on. You save 25% on one-time packs.
        </p>
        <button type="button" className="text-link" onClick={() => onApply(null)}>
          Remove code
        </button>
      </div>
    );
  }

  return (
    <div className="co-card">
      <h3>First box code</h3>
      <div className="code-row">
        <label className="sr" htmlFor="co-code">
          First box code
        </label>
        <input id="co-code" placeholder="TEMPO25" value={code} onChange={(e) => setCode(e.target.value)} aria-invalid={!!error} />
        <button type="button" className="zb zb-ghost" onClick={apply} disabled={code.trim().length < 4}>
          Apply
        </button>
      </div>
      {error && (
        <p className="form-err mt-2" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
