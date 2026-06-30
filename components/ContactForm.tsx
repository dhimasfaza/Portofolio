"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No backend integration — replace with an API route, email service,
    // or form provider (e.g. Formspree) to actually deliver submissions.
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-success/30 bg-success/5 px-6 py-12 text-center">
        <CheckCircle2 className="text-success" size={32} />
        <p className="mt-4 text-sm font-medium text-foreground">Message ready to send.</p>
        <p className="mt-1 text-xs text-muted">
          This form has no backend connected yet — wire it up to an API route or form service to deliver submissions.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" type="text" placeholder="Jane Doe" />
        <Field id="email" label="Email" type="email" placeholder="jane@example.com" />
      </div>
      <Field id="subject" label="Subject" type="text" placeholder="Let's talk about..." />
      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell me a bit about what you're looking for."
          className="w-full resize-none rounded-md border border-border-color bg-surface-light px-4 py-3 text-sm text-foreground placeholder:text-muted-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-light"
      >
        Send Message <Send size={15} />
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  placeholder,
}: {
  id: string;
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-md border border-border-color bg-surface-light px-4 py-3 text-sm text-foreground placeholder:text-muted-2 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
      />
    </div>
  );
}
