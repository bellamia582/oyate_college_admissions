import { z } from "zod";

export const StudentProfileSchema = z.object({
  interests: z.array(z.string()).min(1, "At least one interest is required"),
  activities: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      description: z.string().max(300),
    })
  ).min(1, "At least one activity is required"),
  values: z.array(z.string()).optional(),
});

export type StudentProfile = z.infer<typeof StudentProfileSchema>;

export const BrainstormOutputSchema = z.object({
  angles: z
    .array(
      z.object({
        angle: z.string(),
        reasoning: z.string(),
      })
    )
    .min(4)
    .max(6),
});

export type BrainstormOutput = z.infer<typeof BrainstormOutputSchema>;

export const LoginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const SignupSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const ToggleTimelineItemSchema = z.object({
  itemId: z.string().min(1),
  checked: z.boolean(),
});