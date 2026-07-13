"use client";

import { useActionState } from "react";
import { createCategory } from "@/app/actions/admin";

type PicUser = { id: string; name: string };

export function CategoryForm({ picUsers }: { picUsers: PicUser[] }) {
  const [state, action, pending] = useActionState(createCategory, undefined);

  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          New category name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="mt-1 rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        />
        {state?.errors?.name && <p className="mt-1 text-sm text-red-600">{state.errors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="picId" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          PIC (optional)
        </label>
        <select
          id="picId"
          name="picId"
          defaultValue=""
          className="mt-1 rounded-md border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
        >
          <option value="">Unassigned</option>
          {picUsers.map((pic) => (
            <option key={pic.id} value={pic.id}>
              {pic.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        {pending ? "Adding..." : "Add category"}
      </button>

      {state?.message && <p className="w-full text-sm text-red-600">{state.message}</p>}
    </form>
  );
}
