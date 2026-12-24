"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

export type SendToMacCopy = {
  lead: string;
  send: string;
  email: string;
  copy: string;
  copied: string;
  copyFailed: string;
  typeHint: string;
  title: string;
  mailBody: string;
};

/** Hands the Mac download link from a phone to the visitor's own Mac. Nothing is sent to or stored by hotkeygo. */
export function SendToMac({ copy, locale }: { copy: SendToMacCopy; locale: Locale }) {
  const [status, setStatus] = useState("");
  const url = `${SITE_URL}/${locale}/mac`;
  const mailto = `mailto:?subject=${encodeURIComponent(copy.title)}&body=${encodeURIComponent(`${copy.mailBody}\n\n${url}`)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyFailed);
    }
  }

  async function send() {
    setStatus("");
    // Some in-app browsers have no share sheet.
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ title: copy.title, url });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  }

  return (
    <div className="send-to-mac">
      <p className="send-to-mac__lead">{copy.lead}</p>
      <button type="button" className="download-button" onClick={send}>
        <span className="download-button__inner">
          <span>{copy.send}</span>
        </span>
      </button>
      <div className="send-to-mac__more">
        <a href={mailto}>{copy.email}</a>
        <button type="button" onClick={copyLink}>
          {copy.copy}
        </button>
      </div>
      <p className="send-to-mac__type">
        {copy.typeHint} <b>hotkeygo.app/mac</b>
      </p>
      <p className="send-to-mac__status" role="status">
        {status}
      </p>
    </div>
  );
}
