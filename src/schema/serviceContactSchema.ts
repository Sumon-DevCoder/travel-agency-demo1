import { z } from "zod";

const emailContactSchema = z.object({
  designation: z
    .string()
    .min(1, "Designation is required")
    .max(100, "Designation must not exceed 100 characters")
    .trim(),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please provide a valid email address")
    .trim(),
});

const phoneContactSchema = z.object({
  designation: z
    .string()
    .min(1, "Designation is required")
    .max(100, "Designation must not exceed 100 characters")
    .trim(),
  number: z
    .string()
    .min(1, "Phone number is required")
    .max(20, "Phone number must not exceed 20 characters")
    .trim(),
});

export const createServiceContactSchema = z.object({
  contactCode: z
    .string()
    .min(1, "Contact code is required")
    .max(50, "Contact code must not exceed 50 characters")
    .trim()
    .transform((val) => val.toUpperCase()),
  serviceContactType: z.enum(["tour", "visa"], {
    message: "Service contact type must be either 'tour' or 'visa'",
  }),
  emailContacts: z.array(emailContactSchema).min(0),
  phoneContacts: z.array(phoneContactSchema).min(0),
});

export const updateServiceContactSchema = z
  .object({
    contactCode: z
      .string()
      .min(1, "Contact code is required")
      .max(50, "Contact code must not exceed 50 characters")
      .trim()
      .transform((val) => val.toUpperCase())
      .optional(),
    serviceContactType: z
      .enum(["tour", "visa"], {
        message: "Service contact type must be either 'tour' or 'visa'",
      })
      .optional(),
    emailContacts: z.array(emailContactSchema).optional(),
    phoneContacts: z.array(phoneContactSchema).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

export type CreateServiceContactFormData = z.infer<
  typeof createServiceContactSchema
>;
export type UpdateServiceContactFormData = z.infer<
  typeof updateServiceContactSchema
>;
export type EmailContact = z.infer<typeof emailContactSchema>;
export type PhoneContact = z.infer<typeof phoneContactSchema>;
