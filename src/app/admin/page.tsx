import { requireRole } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { CategoryForm } from "./category-form";
import { CategoryList } from "./category-list";
import { UserForm } from "./user-form";
import { UserList } from "./user-list";

export default async function AdminPage() {
  await requireRole(["ADMIN"]);

  const [categories, users] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      include: { pic: { select: { id: true, name: true } } },
    }),
    prisma.user.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, email: true, role: true },
    }),
  ]);

  const picUsers = users.filter((u) => u.role === "PIC");

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Maintain</h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Manage workflow categories, PIC assignment, and user roles.
      </p>

      <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Categories &amp; PIC routing</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          New tickets in a category are automatically assigned to that category&apos;s PIC.
        </p>
        <div className="mt-4">
          <CategoryList categories={categories} picUsers={picUsers} />
        </div>
        <div className="mt-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <CategoryForm picUsers={picUsers} />
        </div>
      </section>

      <section className="mt-8 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Users &amp; roles</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Promote a user to PIC or Admin, or create a new account directly.
        </p>
        <div className="mt-4">
          <UserList users={users} />
        </div>
        <div className="mt-6 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          <UserForm />
        </div>
      </section>
    </main>
  );
}
