"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useState } from "react";

type PaddleEvent = { name?: string };
type PaddleGlobal = {
  Initialize: (options: { token: string; eventCallback: (event: PaddleEvent) => void }) => void;
  PricePreview: (options: { items: { priceId: string; quantity: number }[] }) => Promise<{ data: { details: { lineItems: { price: { id: string }; formattedTotals: { total: string } }[] } } }>;
  Checkout: {
    open: (options: {
      items: { priceId: string; quantity: number }[];
      customData: Record<string, string>;
      settings: { variant: "one-page"; successUrl: string };
    }) => void;
  };
};

declare global {
  interface Window {
    Paddle?: PaddleGlobal;
  }
}

type CheckoutState = "preparing" | "missing" | "ready" | "completed" | "paymentFailed";
type BillingPeriod = "month" | "year";

const installationIDPattern = /^[A-Za-z0-9_-]{43}$/;

const statusText: Record<CheckoutState, string> = {
  preparing: "Preparing checkout…",
  missing: "Open checkout from Get Advanced in the hotkeygo menu.",
  ready: "",
  completed: "Payment received. Activating Advanced…",
  paymentFailed: "The payment didn’t go through. Try another card or payment method.",
};

function readInstallationID() {
  const value = new URLSearchParams(window.location.hash.slice(1)).get("installation_id") ?? "";
  return installationIDPattern.test(value) ? value : null;
}

function useBlinkingFace(open: string, shut: string) {
  const [face, setFace] = useState(open);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let reopen: number | undefined;
    const interval = window.setInterval(() => {
      setFace(shut);
      reopen = window.setTimeout(() => setFace(open), 170);
    }, 4200);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(reopen);
    };
  }, [open, shut]);
  return face;
}

export function CheckoutCard({
  token,
  priceIds,
  successUrl,
}: {
  token: string;
  priceIds: Record<BillingPeriod, string>;
  successUrl: string;
}) {
  const [installationID, setInstallationID] = useState<string | null>(null);
  const [paddleLoaded, setPaddleLoaded] = useState(false);
  const [state, setState] = useState<CheckoutState>("preparing");
  const [period, setPeriod] = useState<BillingPeriod>("month");
  const [prices, setPrices] = useState<Partial<Record<BillingPeriod, string>>>({});
  const face = useBlinkingFace("[ ¬_¬ ]", "[ -_- ]");

  useEffect(() => {
    const id = readInstallationID();
    const requestedPeriod = new URLSearchParams(window.location.hash.slice(1)).get("period");
    if (requestedPeriod === "month" || requestedPeriod === "year") setPeriod(requestedPeriod);
    setInstallationID(id);
    if (!id) setState("missing");
  }, []);

  const openCheckout = useCallback(() => {
    if (!installationID || !window.Paddle) return;
    setState("ready");
    window.Paddle.Checkout.open({
      items: [{ priceId: priceIds[period], quantity: 1 }],
      customData: { hotkeygo_installation_id: installationID },
      settings: {
        variant: "one-page",
        successUrl: `${successUrl}?installation_id=${encodeURIComponent(installationID)}`,
      },
    });
  }, [installationID, period, priceIds, successUrl]);

  useEffect(() => {
    if (!paddleLoaded || !installationID || !window.Paddle) return;
    window.Paddle.Initialize({
      token,
      eventCallback(event) {
        if (event.name === "checkout.completed") setState("completed");
        if (event.name === "checkout.payment.error") setState("paymentFailed");
      },
    });
    setState("ready");
    const paddle = window.Paddle;
    let active = true;
    void Promise.all((["month", "year"] as const).map(async (period) => {
      const result = await paddle.PricePreview({ items: [{ priceId: priceIds[period], quantity: 1 }] });
      return [period, result.data.details.lineItems[0]?.formattedTotals.total] as const;
    })).then((values) => {
      if (active) setPrices(Object.fromEntries(values));
    }).catch(() => {
      if (active) setPrices({});
    });
    return () => { active = false; };
  }, [paddleLoaded, installationID, token, priceIds]);

  const canOpen = state !== "preparing" && state !== "missing" && state !== "completed";

  return (
    <div className="checkout-shell">
      <Script
        src="https://cdn.paddle.com/paddle/v2/paddle.js"
        strategy="afterInteractive"
        onLoad={() => setPaddleLoaded(true)}
      />
      <header className="checkout-header">
        <Link href="/" aria-label="hotkeygo home">
          <Image
            src="/brand/hotkeygo/hotkeygo-logo-for-light-bg.svg"
            alt="hotkeygo"
            width={698}
            height={174}
            priority
            unoptimized
          />
        </Link>
      </header>
      <main className="checkout-main">
        <section className="checkout-card" aria-labelledby="checkout-title">
          <div className="checkout-row checkout-row--top">
            <span className="checkout-chip">ADVANCED</span>
            <span className="checkout-secure">
              <i aria-hidden />
              SECURE CHECKOUT
            </span>
          </div>
          <div className="checkout-row checkout-row--plan">
            <span className="checkout-face" aria-hidden>
              {face}
            </span>
            <div className="checkout-plan">
              <h1 id="checkout-title" className="checkout-price">
                {prices[period] ?? (period === "month" ? "USD $5.99" : "USD $39.99")}<small>/{period}</small>
              </h1>
              <span className="checkout-meter" aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
          <div className="checkout-row checkout-row--period">
            <fieldset className="checkout-period">
              <legend>Billing period</legend>
              <label><input type="radio" name="billing-period" checked={period === "month"} onChange={() => setPeriod("month")} /> Monthly <strong>{prices.month ?? "USD $5.99"}</strong></label>
              <label><input type="radio" name="billing-period" checked={period === "year"} onChange={() => setPeriod("year")} /> Yearly <strong>{prices.year ?? "USD $39.99"}</strong></label>
            </fieldset>
          </div>
          <p className="checkout-row checkout-row--pitch">
            More room to work. No action counter. Cancel anytime.
          </p>
          <div className="checkout-row checkout-row--actions">
            <button
              type="button"
              className="checkout-action"
              onClick={openCheckout}
              disabled={!canOpen}
            >
              <span className="checkout-action__inner">
                <span>Get Advanced</span>
                <span aria-hidden>→</span>
              </span>
            </button>
            <p className="checkout-status" role="status">
              {statusText[state]}
            </p>
            <span className="checkout-fineprint">TAXES INCLUDED · RENEWS AUTOMATICALLY · FINAL PRICE AT CHECKOUT</span>
          </div>
        </section>
        <nav className="checkout-links" aria-label="Legal">
          <Link href="/en/terms">Terms</Link>
          <Link href="/en/privacy">Privacy</Link>
          <a href="mailto:support@hotkeygo.app">support@hotkeygo.app</a>
        </nav>
      </main>
    </div>
  );
}
