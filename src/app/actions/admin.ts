"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/dal";
import {
  NewCategoryFormSchema,
  NewCategoryFormState,
  NewUserFormSchema,
  NewUserFormState,
} from "@/lib/definitions-admin";
import type { Role } from "@/generated/prisma/enums";

export async function createCategory(
  _state: NewCategoryFormState,
  formData: FormData
): Promise<NewCategoryFormState> {
  await requireRole(["ADMIN"]);

  const validatedFields = NewCategoryFormSchema.safeParse({
    name: formData.get("name"),
    picId: formData.get("picId") || undefined,
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { name, picId } = validatedFields.data;

  const existing = await prisma.category.findUnique({ where: { name } });
  if (existing) {
    return { message: "A category with this name already exists." };
  }

  await prisma.category.create({
    data: { name, picId: picId || null },
  });

  revalidatePath("/admin");
}

export async function updateCategoryPic(categoryId: string, picId: string) {
  await requireRole(["ADMIN"]);

  await prisma.category.update({
    where: { id: categoryId },
    data: { picId: picId || null },
  });

  revalidatePath("/admin");
}

export async function createUser(
  _state: NewUserFormState,
  formData: FormData
): Promise<NewUserFormState> {
  await requireRole(["ADMIN"]);

  const validatedFields = NewUserFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });

  if (!validatedFields.success) {
    return { errors: validatedFields.error.flatten().fieldErrors };
  }

  const { name, email, password, role } = validatedFields.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return { message: "An account with this email already exists." };
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: { name, email, passwordHash, role },
  });

  revalidatePath("/admin");
}

export async function updateUserRole(userId: string, role: Role) {
  await requireRole(["ADMIN"]);

  await prisma.user.update({
    where: { id: userId },
    data: { role },
  });

  revalidatePath("/admin");
}
