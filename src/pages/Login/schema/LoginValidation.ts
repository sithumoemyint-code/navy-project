import { z } from "zod";

export const loginSchema = z.object({
  vmyCode: z.string().trim().min(1, "VMY code is required"),
  phoneNumber: z
    .string()
    .trim()
    .min(1, "Phone Number is required")
    .regex(/^09\d{7,9}$/, "Please enter a valid phone number"),
  password: z.string().trim().min(1, "Password is required"),
  captchaCode: z.string().trim().length(6, "Captcha must be 6 characters"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
