"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormStatus, TextInput } from "@/components/ui/FormFields";

export default function ProtectedPage() {
  const [passcode, setPasscode] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="section" style={{ minHeight: "74vh", display: "flex", alignItems: "center" }}>
      <div className="container-narrow stack-8" style={{ maxWidth: "36rem" }}>
        <div className="stack-4">
          <div className="row-wrap" style={{ gap: "var(--space-2)", color: "var(--color-accent)" }}>
            <Lock size={18} aria-hidden="true" />
            <span className="type-eyebrow">Protected Screener UI (Demo Only)</span>
          </div>
          <h1 className="type-display-m">Private client review screen</h1>
          <p className="type-body">
            This route is a non-authenticating visual UI demonstration only. No protected media or real server-side access control is configured here.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="surface-card stack-5" style={{ padding: "var(--space-6)" }}>
          <TextInput
            label="Screening passcode (UI preview)"
            name="passcode"
            type="password"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            placeholder="Not validated against a real backend"
          />
          <Button type="submit" variant="primary">
            Preview locked state
          </Button>
          {submitted && (
            <FormStatus
              tone="info"
              title="Non-authenticating demonstration"
              message="Genuine private screeners require server-side authentication, session cookies, and rate limiting before serving protected assets."
            />
          )}
        </form>

        <Link href="/" className="editorial-link" style={{ width: "fit-content" }}>
          Return to homepage
        </Link>
      </div>
    </section>
  );
}
