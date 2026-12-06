import { z } from "zod";

const emailSchema = z.email("Enter a valid email address");
const passwordSchema = z.string().min(8, "Password must be at least 8 characters");
const httpUrlSchema = z.url({
  protocol: /^https?$/,
  error: "Enter a valid HTTP or HTTPS URL",
});

const linkSchema = z.object({
  originalUrl: httpUrlSchema,
  isDynamic: z.boolean(),
  isPrivate: z.boolean(),
});

const linkUpdateSchema = z.object({
  url: httpUrlSchema.optional(),
  isDynamic: z.boolean().optional(),
  isPrivate: z.boolean().optional(),
}).refine((value) => Object.keys(value).length > 0, {
  message: "Change at least one field",
});

const profileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").optional(),
  lastName: z.string().trim().min(1, "Last name is required").optional(),
  email: emailSchema.optional(),
}).refine((value) => Object.keys(value).length > 0, {
  message: "Change at least one field",
});

export {
  emailSchema,
  httpUrlSchema,
  linkSchema,
  linkUpdateSchema,
  passwordSchema,
  profileSchema,
};
