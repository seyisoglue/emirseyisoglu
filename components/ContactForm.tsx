"use client";

import { useState } from "react";
import { getDict, type Lang } from "@/lib/i18n";

export default function ContactForm({ lang, endpoint, email }: { lang: Lang; endpoint: string; email: string }) {
  const d = getDict(lang).contact;
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // spam honeypot

    if (!endpoint) {
      const body = `${data.get("message")}\n\n— ${data.get("name")}${data.get("company") ? `, ${data.get("company")}` : ""}\n${data.get("email")}`;
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(String(data.get("subject") || ""))}&body=${encodeURIComponent(body)}`;
      return;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field-row">
        <label className="field">
          <span>
            {d.name} <abbr title={d.required}>*</abbr>
          </span>
          <input name="name" required autoComplete="name" maxLength={120} />
        </label>
        <label className="field">
          <span>
            {d.email} <abbr title={d.required}>*</abbr>
          </span>
          <input name="email" type="email" required autoComplete="email" maxLength={200} />
        </label>
      </div>
      <div className="field-row">
        <label className="field">
          <span>{d.company}</span>
          <input name="company" autoComplete="organization" maxLength={160} />
        </label>
        <label className="field">
          <span>
            {d.subject} <abbr title={d.required}>*</abbr>
          </span>
          <input name="subject" required maxLength={160} />
        </label>
      </div>
      <label className="field">
        <span>
          {d.message} <abbr title={d.required}>*</abbr>
        </span>
        <textarea name="message" required rows={6} maxLength={5000} />
      </label>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
      <div className="form-foot">
        <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
          {state === "sending" ? d.sending : d.send}
        </button>
        <p className="form-status" role="status" aria-live="polite">
          {state === "sent" ? d.sent : state === "error" ? d.error : !endpoint ? d.mailto : ""}
        </p>
      </div>
    </form>
  );
}
