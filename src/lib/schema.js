import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required")
  .email("Enter a valid email address");

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters");

export const httpUrlSchema = z
  .string()
  .trim()
  .min(1, "Destination URL is required")
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid HTTP or HTTPS URL (for example https://example.com)" }
  );

export const createLinkSchema = z.object({
  url: httpUrlSchema,
  isDynamic: z.boolean().default(false),
  isPrivate: z.boolean().default(false),
});

export const updateLinkSchema = z
  .object({
    url: httpUrlSchema.optional(),
    isDynamic: z.boolean().optional(),
    isPrivate: z.boolean().optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "Change at least one field before saving",
  });

export const profileUpdateSchema = z
  .object({
    firstName: z.string().trim().min(1, "First name cannot be empty").max(80, "First name is too long").optional(),
    lastName: z.string().trim().min(1, "Last name cannot be empty").max(80, "Last name is too long").optional(),
    email: emailSchema.optional(),
  })
  .refine((value) => Object.keys(value).length > 0, {
    message: "Update at least one profile field",
  });

export const signInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signUpSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  email: emailSchema,
  password: passwordSchema,
});
