"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { inquirySchema } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { CustomSelect } from "@/components/ui/CustomSelect";
import {
  CheckboxField,
  FormStatus,
  TextareaField,
  TextInput,
} from "@/components/ui/FormFields";

interface ProjectInquiryFormProps {
  defaultProjectType?: string;
}

export function ProjectInquiryForm({
  defaultProjectType = "commercial",
}: ProjectInquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [budgetRange, setBudgetRange] = useState("25k-75k");
  const [timeline, setTimeline] = useState("");
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrors({});
    setStatusMessage("");

    const parsed = inquirySchema.safeParse({
      fullName,
      email,
      company,
      projectType,
      budgetRange,
      timeline,
      description,
      consent,
      website,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setStatus("error");
      setStatusMessage("Please resolve the highlighted fields before submitting.");
      return;
    }

    setStatus("pending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as {
        ok: boolean;
        message: string;
        referenceId?: string;
        errors?: Record<string, string[]>;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) {
          const serverErrors: Record<string, string> = {};
          for (const [k, v] of Object.entries(data.errors)) {
            if (v?.[0]) serverErrors[k] = v[0];
          }
          setErrors(serverErrors);
        }
        setStatus("error");
        setStatusMessage(data.message ?? "Submission failed. Your input was preserved.");
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId ?? "");
      setStatusMessage(data.message);
      setFullName("");
      setEmail("");
      setCompany("");
      setTimeline("");
      setDescription("");
      setConsent(false);
    } catch {
      setStatus("error");
      setStatusMessage("Network error while contacting the local API route. Your input was preserved.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="stack-6" noValidate>
      <div className="cards-2" style={{ gap: "var(--space-5)" }}>
        <TextInput
          label="Full name"
          name="fullName"
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
          placeholder="Alex Rivera"
        />
        <TextInput
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          placeholder="alex@company.example"
        />
      </div>

      <div className="cards-2" style={{ gap: "var(--space-5)" }}>
        <TextInput
          label="Company or organization"
          name="company"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          error={errors.company}
          placeholder="Optional"
        />
        <TextInput
          label="Desired timeline"
          name="timeline"
          required
          value={timeline}
          onChange={(e) => setTimeline(e.target.value)}
          error={errors.timeline}
          placeholder="e.g., Q2 2027, 6 weeks"
        />
      </div>

      <div className="cards-2" style={{ gap: "var(--space-5)" }}>
        <CustomSelect
          label="Project type"
          name="projectType"
          required
          options={siteConfig.projectTypeOptions}
          value={projectType}
          onChange={setProjectType}
          error={errors.projectType}
        />
        <CustomSelect
          label="Estimated budget range"
          name="budgetRange"
          required
          options={siteConfig.budgetOptions}
          value={budgetRange}
          onChange={setBudgetRange}
          error={errors.budgetRange}
          description="Configured demo budget ranges for inquiry testing."
        />
      </div>

      <TextareaField
        label="Project description"
        name="description"
        required
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        placeholder="Share deliverables, target shoot location, creative references, and release goals."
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
        label="I understand this local build runs in development mode and does not send external emails."
      />

      {status === "success" && (
        <FormStatus
          tone="info"
          title={
            referenceId
              ? `Demo inquiry validated (${referenceId})`
              : "Demo inquiry validated"
          }
          message={statusMessage}
        />
      )}
      {status === "error" && (
        <FormStatus tone="error" title="Could not complete inquiry" message={statusMessage} />
      )}

      <div className="row-wrap" style={{ justifyContent: "space-between" }}>
        <Button type="submit" variant="primary" size="lg" loading={status === "pending"}>
          <span>Submit project brief</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
        <p className="type-metadata">Dev adapter: no external transmission</p>
      </div>
    </form>
  );
}
