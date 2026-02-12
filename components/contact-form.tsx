"use client";

import { Loader2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";

type ContactFormProps = {
  labels: {
    name: string;
    email: string;
    message: string;
    submit: string;
  };
  successMessage: string;
};

export function ContactForm({ labels, successMessage }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");

  const isDisabled = useMemo(() => submitting, [submitting]);

  function validate() {
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) nextErrors.email = "Please enter a valid email.";
    if (message.trim().length < 10) nextErrors.message = "Please add at least 10 characters.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setToast("");

    if (!validate()) return;

    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    setName("");
    setEmail("");
    setMessage("");
    setToast(successMessage);
  }

  return (
    <div>
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <label className="block space-y-1 text-sm">
          <span>{labels.name}</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border bg-background px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <span id="name-error" className="text-xs text-red-600">
              {errors.name}
            </span>
          ) : null}
        </label>

        <label className="block space-y-1 text-sm">
          <span>{labels.email}</span>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border bg-background px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <span id="email-error" className="text-xs text-red-600">
              {errors.email}
            </span>
          ) : null}
        </label>

        <label className="block space-y-1 text-sm">
          <span>{labels.message}</span>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            className="w-full rounded-xl border bg-background px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message ? (
            <span id="message-error" className="text-xs text-red-600">
              {errors.message}
            </span>
          ) : null}
        </label>

        <Button type="submit" magnetic disabled={isDisabled} className="min-w-36">
          {submitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" /> Sending
            </span>
          ) : (
            labels.submit
          )}
        </Button>
      </form>

      {toast ? (
        <p role="status" aria-live="polite" className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-3 py-2 text-sm">
          {toast}
        </p>
      ) : null}
    </div>
  );
}
