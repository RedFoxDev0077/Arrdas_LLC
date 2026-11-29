"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error();
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="row">
        <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required maxLength={100} /></div>
        <div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required maxLength={150} /></div>
      </div>
      <div className="row">
        <div className="field"><label htmlFor="phone">Phone</label><input id="phone" name="phone" type="tel" maxLength={30} /></div>
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" maxLength={100} /></div>
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="service">Service needed</label>
          <select id="service" name="service" defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Custom Website</option><option>E-commerce Store</option><option>Mobile App</option>
            <option>UI/UX Design</option><option>GoHighLevel / Funnels</option><option>Software Integration</option>
            <option>Maintenance Plan</option><option>Other</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="budget">Budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Under $2,000</option><option>$2,000 – $5,000</option><option>$5,000 – $10,000</option><option>$10,000+</option>
          </select>
        </div>
      </div>
      <div className="field"><label htmlFor="message">Project details *</label><textarea id="message" name="message" rows={5} required maxLength={5000} /></div>
      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
      <label className="consent">
        <input type="checkbox" name="consent" required />
        <span>I agree that Arrdas LLC may use the information I provide to respond to my inquiry, as described in the <Link href="/privacy-policy">Privacy Policy</Link>.</span>
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      {status === "ok" && <div className="form-success" style={{ display: "block" }}>Thank you, your message has been sent. We&apos;ll reply within one business day.</div>}
      {status === "error" && (
        <p className="form-note" style={{ color: "#b42318" }}>
          Sorry, your message could not be sent. Please email us at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  );
}
