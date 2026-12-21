"use client";

import { useState, type ReactNode } from "react";

type Period = "monthly" | "yearly";

/**
 * The Advanced plan's price with a Monthly / Yearly switch. The yearly price
 * shows its per-month equivalent and the saving against twelve monthly bills.
 */
export function BillingToggle({
  labels,
  monthly,
  yearly,
  children,
}: {
  labels: { monthly: string; yearly: string; perMonth: string; billedYearly: string; unit: string; year: string };
  monthly: { price: string; cents: number };
  yearly: { price: string; cents: number };
  children?: ReactNode;
}) {
  const [period, setPeriod] = useState<Period>("monthly");
  const saving = Math.round((1 - yearly.cents / (monthly.cents * 12)) * 100);

  return (
    <div className="billing" data-period={period}>
      <div className="billing__switch" role="radiogroup" aria-label={`${labels.monthly} / ${labels.yearly}`}>
        {(["monthly", "yearly"] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={period === value}
            className="billing__option"
            onClick={() => setPeriod(value)}
          >
            {labels[value]}
            {value === "yearly" && <i>−{saving}%</i>}
          </button>
        ))}
      </div>
      <p className="billing__price" aria-live="polite">
        <strong key={period}>{period === "monthly" ? monthly.price : yearly.price}</strong>
        <small>
          USD / {period === "monthly" ? labels.unit : labels.year}
          {period === "yearly" && (
            <span>
              {" "}
              · {labels.perMonth} · {labels.billedYearly}
            </span>
          )}
        </small>
      </p>
      {children}
    </div>
  );
}
