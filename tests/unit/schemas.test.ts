import { describe, expect, it } from "vitest";
import {
  careerApplicationSchema,
  inquirySchema,
  newsletterSchema,
} from "@/lib/schemas";

describe("form schemas", () => {
  it("validates a complete project inquiry", () => {
    const result = inquirySchema.safeParse({
      fullName: "Alex Rivera",
      email: "alex@example.com",
      company: "Studio North",
      projectType: "commercial",
      budgetRange: "25k-75k",
      timeline: "Q2 2027",
      description: "Need a 90-second launch film with 15-second cutdowns.",
      consent: true,
      website: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid inquiry missing consent and valid email", () => {
    const result = inquirySchema.safeParse({
      fullName: "A",
      email: "not-an-email",
      projectType: "commercial",
      budgetRange: "undecided",
      timeline: "",
      description: "Too short",
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("validates newsletter emails", () => {
    expect(newsletterSchema.safeParse({ email: "reader@example.com" }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: "invalid" }).success).toBe(false);
  });

  it("validates career application URL requirement", () => {
    const ok = careerApplicationSchema.safeParse({
      fullName: "Jordan Lee",
      email: "jordan@example.com",
      portfolioUrl: "https://vimeo.com/example",
      note: "Five years editing documentary and commercial campaigns.",
      roleSlug: "senior-editor",
      consent: true,
    });
    expect(ok.success).toBe(true);
  });
});
