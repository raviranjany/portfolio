"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/profile";

export default function ContactForm() {
  const [copied, setCopied] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Email copied");
    } catch {
      setCopied("Select the email address above to copy it.");
    }
  }

  function draft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")).trim());
    const message = encodeURIComponent(String(data.get("message")).trim());
    window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + message;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <section className="min-w-0">
        <p className="section-label">Contact</p>
        <h1 className="section-title">Let’s work together.</h1>
        <p className="section-description">Have a role in mind or a question about one of my projects? Reach me by email or on LinkedIn.</p>
        <a className="mt-6 block w-fit break-all font-semibold underline underline-offset-4" href={"mailto:" + profile.email}>{profile.email}</a>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={copyEmail} className="btn-secondary">Copy email</button>
          <a className="btn-secondary" href={profile.linkedin}>LinkedIn ↗</a>
          <a className="btn-secondary" href={profile.github}>GitHub ↗</a>
        </div>
        <p className="mt-3 text-sm" role="status">{copied}</p>
      </section>
      <form onSubmit={draft} className="glass-card min-w-0 space-y-5 p-5 sm:p-8">
        <label className="block font-semibold">Subject
          <input className="mt-2 block w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 font-normal" name="subject" required maxLength={100} pattern=".*\S.*" placeholder="Full-stack developer opportunity" />
        </label>
        <label className="block font-semibold">Message
          <textarea name="message" required maxLength={1000} rows={6} className="mt-2 block w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 font-normal" placeholder="Tell me about your team or project…" />
        </label>
        <p className="text-sm text-[var(--text-muted)]">Review and send the draft in your email app. You can also copy my address and use webmail.</p>
        <button className="btn-primary" type="submit">Open email draft ↗</button>
      </form>
    </div>
  );
}
