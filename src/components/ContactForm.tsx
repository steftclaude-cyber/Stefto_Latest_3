"use client";

import { useState, type FormEvent } from "react";
import { EMAIL, SERVICES } from "@/lib/content";

/** No form service yet: the visitor's own email app sends the message */
export function ContactForm() {
  const [note, setNote] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Name: ${f.get("name") ?? ""}`,
      `Email: ${f.get("email") ?? ""}`,
      `Company: ${f.get("company") ?? ""}`,
      `Service: ${f.get("service") ?? ""}`,
      "",
      `${f.get("message") ?? ""}`,
    ];
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Call request: ${f.get("service")}`)}&body=${encodeURIComponent(lines.join("\r\n"))}`;
    setNote(`Your email app should open with the details filled in. Press send there, or write to ${EMAIL}.`);
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Work email
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <label>
        Company
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        I need help with
        <select name="service" defaultValue={SERVICES[0].name}>
          {SERVICES.map((s) => (
            <option key={s.id}>{s.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label>
        Anything we should know
        <textarea name="message" rows={3} />
      </label>
      <button type="submit" className="btn btn-accent form-submit">
        Book a call
      </button>
      <p className="form-note" aria-live="polite">
        {note || "We use these details only to reply to you."}
      </p>
    </form>
  );
}
