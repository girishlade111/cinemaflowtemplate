"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { careerApplicationSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import {
  CheckboxField,
  FormStatus,
  TextareaField,
  TextInput,
} from "@/components/ui/FormFields";

interface CareerApplicationFormProps {
  roleSlug: string;
  roleTitle: string;
}

export function CareerApplicationForm({
  roleSlug,
  roleTitle,
}: CareerApplicationFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrors({});
    setMessage("");

    const parsed = careerApplicationSchema.safeParse({
      fullName,
      email,
      portfolioUrl,
      note,
      roleSlug,
      consent,
      website,
    });

    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setStatus("pending");
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message ?? "Submission failed.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setFullName("");
      setEmail("");
      setPortfolioUrl("");
      setNote("");
      setConsent(false);
    } catch {
      setStatus("error");
      setMessage("Network error while testing demo application.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="stack-5" noValidate>
      <p className="type-body-small">
        Demo application form for <strong>{roleTitle}</strong>. Candidate information stays local in development mode.
      </p>
      <TextInput
        label="Full name"
        name="fullName"
        required
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={errors.fullName}
      />
      <TextInput
        label="Email address"
        name="email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <TextInput
        label="Reel or portfolio URL"
        name="portfolioUrl"
        type="url"
        required
        placeholder="https://vimeo.com/example"
        value={portfolioUrl}
        onChange={(e) => setPortfolioUrl(e.target.value)}
        error={errors.portfolioUrl}
      />
      <TextareaField
        label="Short introduction"
        name="note"
        required
        value={note}
        onChange={(e) => setNote(e.target.value)}
        error={errors.note}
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
      <CheckboxField
        name="consent"
        checked={consent}
        onChange={(e) => setConsent(e.target.checked)}
        error={errors.consent}
        label="I acknowledge this is a demonstration vacancy and no real application is transmitted."
      />
      {status === "success" && (
        <FormStatus tone="info" title="Validated locally" message={message} />
      )}
      {status === "error" && (
        <FormStatus tone="error" title="Review required" message={message} />
      )}
      <Button type="submit" variant="primary" loading={status === "pending"}>
        <span>Test application submit</span>
        <ArrowRight size={15} aria-hidden="true" />
      </Button>
    </form>
  );
}
