import Link from "next/link";
import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/status-badge";

export default async function DashboardPage() {
  const user = await requireUser();

  const where =
    user.role === "ADMIN"
      ? {}
      : user.role === "PIC"
        ? { OR: [{ picId: user.id }, { requesterId: user.id }] }
        : { requesterId: user.id };

  const tickets = await prisma.ticket.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    include: {
      category: true,
      requester: { select: { name: true } },
      pic: { select: { name: true } },
    },
  });

  const heading =
    user.role === "ADMIN"
      ? "All tickets"
      : user.role === "PIC"
        ? "Your tickets"
        : "Your submitted tickets";

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{heading}</h1>
        <Link
          href="/tickets/new"
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          New Ticket
        </Link>
      </div>

      {tickets.length === 0 ? (
        <p className="mt-8 text-sm text-zinc-500 dark:text-zinc-400">
          No tickets yet.
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-zinc-200 bg-zinc-100 text-xs uppercase text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Requester</th>
                <th className="px-4 py-3 font-medium">PIC</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="bg-white hover:bg-zinc-50 dark:bg-zinc-950 dark:hover:bg-zinc-900">
                  <td className="px-4 py-3">
                    <Link href={`/tickets/${ticket.id}`} className="font-medium text-zinc-900 hover:underline dark:text-zinc-50">
                      {ticket.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{ticket.category.name}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{ticket.requester.name}</td>
                  <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{ticket.pic?.name ?? "Unassigned"}</td>
                  <td className="px-4 py-3 text-zinc-500 dark:text-zinc-500">
                    {ticket.updatedAt.toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
