import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  company: z.string().trim().max(120).optional().default(""),
  projectType: z.enum([
    "documentary",
    "commercial",
    "music-video",
    "brand-film",
    "event",
    "post-production",
    "other",
  ]),
  budgetRange: z.enum([
    "under-25k",
    "25k-75k",
    "75k-150k",
    "150k-plus",
    "undecided",
  ]),
  timeline: z.string().trim().min(2, "Provide an approximate timeline.").max(80),
  description: z
    .string()
    .trim()
    .min(16, "Share at least a short production brief (16 characters or more).")
    .max(2500),
  consent: z.boolean().refine((val) => val === true, {
    message: "Confirm you understand this demonstration form policy.",
  }),
  website: z.string().max(0).optional().default(""),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(160),
  website: z.string().max(0).optional().default(""),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;

export const careerApplicationSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(120),
  email: z.string().trim().email("Enter a valid email address.").max(160),
  portfolioUrl: z.string().trim().url("Enter a valid URL starting with https://.").max(300),
  note: z.string().trim().min(20, "Include a short note (20 characters or more).").max(2000),
  roleSlug: z.string().trim().min(1),
  consent: z.boolean().refine((val) => val === true, {
    message: "Confirm you understand this demonstration submission policy.",
  }),
  website: z.string().max(0).optional().default(""),
});

export type CareerApplicationInput = z.infer<typeof careerApplicationSchema>;
