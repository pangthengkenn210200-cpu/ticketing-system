import * as z from "zod";

export const NewTicketFormSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters long."),
  description: z
    .string()
    .trim()
    .min(10, "Please describe the issue in at least 10 characters."),
  categoryId: z.string().min(1, "Please choose a category."),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]),
});

export type NewTicketFormState =
  | {
      errors?: {
        title?: string[];
        description?: string[];
        categoryId?: string[];
        priority?: string[];
      };
      message?: string;
    }
  | undefined;
