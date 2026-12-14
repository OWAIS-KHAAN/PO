"use client";

import { Check, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { profile } from "@/data/profile";

type FormState = { status: "idle" | "sending" | "success" | "error"; message: string; emailFallback?: boolean };

export function ContactForm() {
  const [formState, setFormState] = useState<FormState>({ status: "idle", message: "" });

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState({ status: "sending", message: "Sending your note…" });
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok || !result.success) {
        setFormState({
          status: "error",
          message: result.error || "Your message could not be saved. Please try again.",
          emailFallback: response.status >= 500,
        });
        return;
      }
      setFormState({ status: "success", message: "Your message is in. Thanks for reaching out." });
      form.reset();
    } catch {
      setFormState({ status: "error", message: "Could not reach the contact form. Please email directly.", emailFallback: true });
    }
  }

  return (
    <form className="contact-form" onSubmit={submitContact}>
      <div className="form-heading"><span className="form-eyebrow">THE SHORT VERSION IS FINE</span><span className="form-step">FORM 01 <i /> MESSAGE</span></div>
      <div className="form-row"><label>Full name<input name="fullName" type="text" placeholder="Your name" autoComplete="name" required minLength={2} maxLength={100} /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} /></label></div>
      <div className="form-row"><label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required minLength={2} maxLength={150} /></label><label>Company <span className="optional-label">OPTIONAL</span><input name="company" type="text" placeholder="Company or team" autoComplete="organization" maxLength={120} /></label></div>
      <label className="message-label">Your message<textarea name="message" placeholder="A few lines about the idea, challenge, or opportunity…" rows={5} required minLength={10} maxLength={5000} /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      <div className="form-submit-row"><p className="form-privacy">Your note is used only to respond to your inquiry.</p><button className="button button-primary form-submit" type="submit" disabled={formState.status === "sending"}>{formState.status === "sending" ? "Sending…" : "Send message"}{formState.status === "success" ? <Check size={16} /> : <Send size={15} />}</button></div>
      <p className={`form-feedback form-feedback-${formState.status}`} aria-live="polite">
        {formState.message}
        {formState.emailFallback && <> <a className="form-email-fallback" href={`mailto:${profile.email}`}>{profile.email}</a></>}
      </p>
    </form>
  );
}
