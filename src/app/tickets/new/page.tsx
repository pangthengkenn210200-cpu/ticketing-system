import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { NewTicketForm } from "./new-ticket-form";

export default async function NewTicketPage() {
  await requireUser();

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-10">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Submit a ticket</h1>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Describe the issue and we&apos;ll route it to the right person.
      </p>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <NewTicketForm categories={categories} />
      </div>
    </main>
  );
}
