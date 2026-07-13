import { notFound } from "next/navigation";
import { requireUser } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/status-badge";
import { availableActions, ACTION_LABELS } from "@/lib/workflow";
import { TicketActions } from "./ticket-actions";
import { ReassignPic } from "./reassign-pic";

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await requireUser();

  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: {
      category: true,
      requester: { select: { id: true, name: true, email: true } },
      pic: { select: { id: true, name: true, email: true } },
      events: {
        orderBy: { createdAt: "asc" },
        include: { user: { select: { name: true, role: true } } },
      },
    },
  });

  if (!ticket) notFound();

  const isOwner = ticket.requesterId === user.id;
  const isAssignedPic = ticket.picId === user.id;
  const canAct = user.role === "ADMIN" || (user.role === "PIC" && isAssignedPic);
  const canView = canAct || isOwner;
  if (!canView) notFound();

  const actions = canAct ? availableActions(ticket.status) : [];

  const picUsers =
    user.role === "ADMIN"
      ? await prisma.user.findMany({
          where: { role: "PIC" },
          select: { id: true, name: true },
          orderBy: { name: "asc" },
        })
      : [];

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{ticket.title}</h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {ticket.category.name} &middot; Priority: {ticket.priority}
          </p>
        </div>
        <StatusBadge status={ticket.status} />
      </div>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Description</h2>
        <p className="mt-2 whitespace-pre-wrap text-sm text-zinc-800 dark:text-zinc-200">
          {ticket.description}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">Requester</dt>
            <dd className="text-zinc-800 dark:text-zinc-200">
              {ticket.requester.name} ({ticket.requester.email})
            </dd>
          </div>
          <div>
            <dt className="text-zinc-500 dark:text-zinc-400">PIC</dt>
            <dd className="text-zinc-800 dark:text-zinc-200">
              {ticket.pic ? `${ticket.pic.name} (${ticket.pic.email})` : "Unassigned"}
            </dd>
          </div>
        </dl>

        {user.role === "ADMIN" && (
          <div className="mt-4">
            <ReassignPic ticketId={ticket.id} picUsers={picUsers} currentPicId={ticket.picId} />
          </div>
        )}
      </div>

      {canAct && actions.length > 0 && (
        <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Take action</h2>
          <TicketActions
            ticketId={ticket.id}
            actions={actions.map((action) => ({ action, label: ACTION_LABELS[action] }))}
          />
        </div>
      )}

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">History</h2>
        <ol className="mt-4 flex flex-col gap-4">
          {ticket.events.map((event) => (
            <li key={event.id} className="border-l-2 border-zinc-200 pl-4 text-sm dark:border-zinc-800">
              <p className="font-medium text-zinc-800 dark:text-zinc-200">
                {event.user.name} &mdash; {event.action.replace("_", " ")}
              </p>
              {event.comment && (
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{event.comment}</p>
              )}
              <p className="mt-1 text-xs text-zinc-400 dark:text-zinc-600">
                {event.createdAt.toLocaleString()}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
