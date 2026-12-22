"use client";

import React, { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { newsletterSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { FormStatus } from "@/components/ui/FormFields";

interface NewsletterFormProps {
  compact?: boolean;
}

export function NewsletterForm({ compact = false }: NewsletterFormProps) {
  const inputId = useId();
  const errorId = useId();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldError, setFieldError] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFieldError("");
    setMessage("");

    const parsed = newsletterSchema.safeParse({ email, website });
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      return;
    }

    setStatus("pending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as { ok: boolean; message: string; mode?: string };
      if (!response.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message ?? "Unable to process request right now.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error while testing newsletter submission.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="stack-3" noValidate>
      <label htmlFor={inputId} className="field-label">
        Dispatch email (development mode)
      </label>
      <div
        style={{
          display: "flex",
          flexDirection: compact ? "column" : "row",
          gap: "var(--space-2)",
        }}
      >
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@studio.example"
          aria-invalid={fieldError ? true : undefined}
          aria-describedby={fieldError ? errorId : undefined}
          className={`field-control${fieldError ? " is-invalid" : ""}`}
        />
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          className="sr-only"
          aria-hidden="true"
        />
        <Button type="submit" variant="primary" loading={status === "pending"}>
          <span>Subscribe</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Button>
      </div>
      {fieldError && (
        <p id={errorId} className="field-error" role="alert">
          {fieldError}
        </p>
      )}
      {status === "success" && (
        <FormStatus tone="info" title="Recorded in development mode" message={message} />
      )}
      {status === "error" && (
        <FormStatus tone="error" title="Submission failed" message={message} />
      )}
      <p className="field-description">
        External email delivery is not configured in this local build. No address is sent to a third-party list.
      </p>
    </form>
  );
}
