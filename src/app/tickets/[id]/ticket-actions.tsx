"use client";

import { useState, useTransition } from "react";
import { performTicketAction } from "@/app/actions/tickets";
import type { TicketAction } from "@/lib/workflow";

export function TicketActions({
  ticketId,
  actions,
}: {
  ticketId: string;
  actions: { action: TicketAction; label: string }[];
}) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleAction(action: TicketAction) {
    setError(null);
    startTransition(async () => {
      try {
        await performTicketAction(ticketId, action, comment);
        setComment("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <div className="mt-4 flex flex-col gap-3">
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Optional comment"
        rows={3}
        className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex flex-wrap gap-2">
        {actions.map(({ action, label }) => (
          <button
            key={action}
            type="button"
            disabled={isPending}
            onClick={() => handleAction(action)}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
