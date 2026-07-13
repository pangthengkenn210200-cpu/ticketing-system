"use client";

import { useTransition } from "react";
import { reassignTicketPic } from "@/app/actions/tickets";

export function ReassignPic({
  ticketId,
  picUsers,
  currentPicId,
}: {
  ticketId: string;
  picUsers: { id: string; name: string }[];
  currentPicId: string | null;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor="reassign-pic" className="text-zinc-500 dark:text-zinc-400">
        Reassign PIC:
      </label>
      <select
        id="reassign-pic"
        defaultValue={currentPicId ?? ""}
        disabled={isPending}
        onChange={(e) => {
          const picId = e.target.value;
          if (!picId) return;
          startTransition(() => reassignTicketPic(ticketId, picId));
        }}
        className="rounded-md border border-zinc-300 px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
      >
        <option value="" disabled>
          Choose a PIC
        </option>
        {picUsers.map((pic) => (
          <option key={pic.id} value={pic.id}>
            {pic.name}
          </option>
        ))}
      </select>
    </div>
  );
}
