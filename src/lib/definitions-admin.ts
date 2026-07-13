import * as z from "zod";

export const NewCategoryFormSchema = z.object({
  name: z.string().trim().min(2, "Category name must be at least 2 characters long."),
  picId: z.string().optional(),
});

export type NewCategoryFormState =
  | {
      errors?: { name?: string[]; picId?: string[] };
      message?: string;
    }
  | undefined;

export const NewUserFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters long."),
  email: z.email("Please enter a valid email.").trim(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .regex(/[a-zA-Z]/, "Password must contain at least one letter.")
    .regex(/[0-9]/, "Password must contain at least one number."),
  role: z.enum(["REQUESTER", "PIC", "ADMIN"]),
});

export type NewUserFormState =
  | {
      errors?: {
        name?: string[];
        email?: string[];
        password?: string[];
        role?: string[];
      };
      message?: string;
    }
  | undefined;
