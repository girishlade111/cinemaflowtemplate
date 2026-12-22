"use client";

import React, { useId } from "react";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface BaseFieldProps {
  label: string;
  description?: string;
  error?: string;
  required?: boolean;
}

export interface TextInputProps
  extends BaseFieldProps,
    React.InputHTMLAttributes<HTMLInputElement> {}

export function TextInput({
  label,
  description,
  error,
  required,
  id,
  className,
  ...rest
}: TextInputProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = `${fieldId}-desc`;
  const errorId = `${fieldId}-err`;
  const describedBy = [description ? descId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="field-group">
      <label htmlFor={fieldId} className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" style={{ color: "var(--color-accent)", marginLeft: "0.25rem" }}>
            *
          </span>
        )}
      </label>
      <input
        id={fieldId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn("field-control", error && "is-invalid", className)}
        {...rest}
      />
      {description && (
        <p id={descId} className="field-description">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

export interface TextareaFieldProps
  extends BaseFieldProps,
    React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export function TextareaField({
  label,
  description,
  error,
  required,
  id,
  className,
  rows = 5,
  ...rest
}: TextareaFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const descId = `${fieldId}-desc`;
  const errorId = `${fieldId}-err`;
  const describedBy = [description ? descId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="field-group">
      <label htmlFor={fieldId} className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" style={{ color: "var(--color-accent)", marginLeft: "0.25rem" }}>
            *
          </span>
        )}
      </label>
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn("field-control field-textarea", error && "is-invalid", className)}
        {...rest}
      />
      {description && (
        <p id={descId} className="field-description">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

interface CheckboxFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string;
}

export function CheckboxField({
  label,
  error,
  id,
  className,
  ...rest
}: CheckboxFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-err`;

  return (
    <div className="field-group">
      <label htmlFor={fieldId} className={cn("checkbox-label", className)}>
        <input
          id={fieldId}
          type="checkbox"
          className="checkbox-input"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          {...rest}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p id={errorId} className="field-error" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

interface FormStatusProps {
  tone: "success" | "error" | "info";
  title: string;
  message: string;
}

export function FormStatus({ tone, title, message }: FormStatusProps) {
  const Icon =
    tone === "success" ? CheckCircle2 : tone === "error" ? AlertCircle : Info;
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn("form-status", `form-status-${tone}`)}
    >
      <Icon size={18} aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }} />
      <div className="stack-2" style={{ gap: "0.25rem" }}>
        <strong style={{ fontSize: "var(--text-body-small)", fontWeight: 600 }}>
          {title}
        </strong>
        <p style={{ fontSize: "var(--text-body-small)", lineHeight: 1.5 }}>{message}</p>
      </div>
    </div>
  );
}
