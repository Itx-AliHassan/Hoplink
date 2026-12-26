import { z } from "zod";

const urlField = z
  .string()
  .trim()
  .min(1, "Destination URL is required.")
  .refine(
    (value) => {
      try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Enter a valid http:// or https:// URL." }
  );

const shortCodeField = z
  .string()
  .trim()
  .min(1, "Short code is required.");

const createLinkSchema = z.object({
  url: urlField,
  isDynamic: z.boolean(),
  isPrivate: z.boolean(),
});

const updateLinkSchema = z.object({
  shortCode: shortCodeField,
  url: urlField,
  isDynamic: z.boolean(),
  isPrivate: z.boolean(),
});

const redirectUserSchema = z.object({
  shortCode: shortCodeField,
});

const updateProfileSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80, "First name is too long."),
  lastName: z.string().trim().max(80, "Last name is too long.").optional().default(""),
  email: z.string().trim().email("Enter a valid email address."),
});

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

const signUpSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required.").max(80, "First name is too long."),
  lastName: z.string().trim().max(80, "Last name is too long.").optional().default(""),
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

const verifyCodeSchema = z.object({
  code: z.string().trim().min(6, "Enter the 6-digit verification code."),
});

export {
  createLinkSchema,
  updateLinkSchema,
  redirectUserSchema,
  updateProfileSchema,
  signInSchema,
  signUpSchema,
  verifyCodeSchema,
};
