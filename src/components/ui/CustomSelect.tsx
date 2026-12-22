"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  label: string;
  name: string;
  options: readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  description?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export function CustomSelect({
  label,
  name,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  description,
  error,
  required = false,
  disabled = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  );
  const typeaheadRef = useRef("");
  const typeaheadTimerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();
  const labelId = useId();
  const errorId = useId();
  const descId = useId();

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    function handleOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [open]);

  useEffect(() => {
    return () => {
      if (typeaheadTimerRef.current) {
        window.clearTimeout(typeaheadTimerRef.current);
      }
    };
  }, []);

  function commitSelection(index: number) {
    const opt = options[index];
    if (!opt) return;
    onChange(opt.value);
    setActiveIndex(index);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        const current = options.findIndex((o) => o.value === value);
        setActiveIndex(current >= 0 ? current : 0);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        const current = options.findIndex((o) => o.value === value);
        setActiveIndex(current >= 0 ? current : options.length - 1);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
      return;
    }

    if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
      return;
    }

    if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
      } else {
        commitSelection(activeIndex);
      }
      return;
    }

    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "Tab" && open) {
      setOpen(false);
      return;
    }

    if (event.key.length === 1 && /^[a-z0-9]$/i.test(event.key)) {
      const next = (typeaheadRef.current + event.key).toLowerCase();
      typeaheadRef.current = next;
      if (typeaheadTimerRef.current) window.clearTimeout(typeaheadTimerRef.current);
      typeaheadTimerRef.current = window.setTimeout(() => {
        typeaheadRef.current = "";
      }, 500);
      const match = options.findIndex((o) => o.label.toLowerCase().startsWith(next));
      if (match >= 0) {
        setActiveIndex(match);
        if (!open) onChange(options[match].value);
      }
    }
  }

  const describedBy = [description ? descId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={containerRef} className="field-group" style={{ position: "relative" }}>
      <label id={labelId} htmlFor={`${listboxId}-trigger`} className="field-label">
        {label}
        {required && (
          <span aria-hidden="true" style={{ color: "var(--color-accent)", marginLeft: "0.25rem" }}>
            *
          </span>
        )}
      </label>
      <input type="hidden" name={name} value={value} />
      <button
        ref={triggerRef}
        id={`${listboxId}-trigger`}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-activedescendant={open ? `${listboxId}-opt-${activeIndex}` : undefined}
        disabled={disabled}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={cn("select-trigger", error && "is-invalid", open && "is-open")}
      >
        <span
          style={{
            color: selectedOption ? "var(--color-text-primary)" : "var(--color-text-muted)",
          }}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          aria-hidden="true"
          style={{
            flexShrink: 0,
            color: "var(--color-text-secondary)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform var(--duration-fast) var(--ease-standard)",
          }}
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="select-listbox"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isActive = idx === activeIndex;
            return (
              <li
                key={opt.value}
                id={`${listboxId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                className={cn(
                  "select-option",
                  isActive && "is-active",
                  isSelected && "is-selected"
                )}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  commitSelection(idx);
                }}
              >
                <span>{opt.label}</span>
                {isSelected && <Check size={14} aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}

      {description && (
        <p id={descId} className="field-description">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
