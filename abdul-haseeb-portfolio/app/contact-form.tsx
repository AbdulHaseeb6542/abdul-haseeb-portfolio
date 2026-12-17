
"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";

const CONTACT_EMAIL = "abdulhaseeb6540@gmail.com";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const project = String(form.get("project") || "General enquiry");
    const message = String(form.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio enquiry: ${project}`);
    const body = encodeURIComponent(
      `Hi Abdul,\n\n${message}\n\nName: ${name}\nEmail: ${email}\nProject type: ${project}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setStatus("Your email app should open with the enquiry ready to send.");
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input name="name" autoComplete="name" placeholder="Jane Smith" required />
        </label>

        <label>
          Your email
          <input name="email" type="email" autoComplete="email" placeholder="jane@company.com" required />
        </label>
      </div>

      <label>
        What would you like help with?
        <select name="project" defaultValue="Solution architecture">
          <option>Solution architecture</option>
          <option>Dynamics 365 / Power Platform</option>
          <option>Azure integration / API development</option>
          <option>AI / Copilot implementation</option>
          <option>Ongoing consulting</option>
          <option>Other project</option>
        </select>
      </label>

      <label>
        Project details
        <textarea name="message" rows={5} placeholder="Tell me about your business challenge, goals and timeline…" required />
      </label>

      <button className="button button-primary form-submit" type="submit">
        Prepare enquiry <Send size={15} />
      </button>

      <p className="form-note" aria-live="polite">
        {status || "This form opens your email app with the details filled in. Nothing is stored on this website."}
      </p>

      <p className="form-fallback">
        Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <ArrowUpRight size={13} /></a>
      </p>
    </form>
  );
}
