"use client";

import { useTransition } from "react";
import { updateCategoryPic } from "@/app/actions/admin";

type Category = { id: string; name: string; pic: { id: string; name: string } | null };
type PicUser = { id: string; name: string };

export function CategoryList({
  categories,
  picUsers,
}: {
  categories: Category[];
  picUsers: PicUser[];
}) {
  const [isPending, startTransition] = useTransition();

  if (categories.length === 0) {
    return <p className="text-sm text-zinc-500 dark:text-zinc-400">No categories yet.</p>;
  }

  return (
    <table className="w-full text-left text-sm">
      <thead className="text-xs uppercase text-zinc-500 dark:text-zinc-400">
        <tr>
          <th className="py-2 font-medium">Category</th>
          <th className="py-2 font-medium">PIC</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {categories.map((category) => (
          <tr key={category.id}>
            <td className="py-2 text-zinc-800 dark:text-zinc-200">{category.name}</td>
            <td className="py-2">
              <select
                defaultValue={category.pic?.id ?? ""}
                disabled={isPending}
                onChange={(e) =>
                  startTransition(() => updateCategoryPic(category.id, e.target.value))
                }
                className="rounded-md border border-zinc-300 px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
              >
                <option value="">Unassigned</option>
                {picUsers.map((pic) => (
                  <option key={pic.id} value={pic.id}>
                    {pic.name}
                  </option>
                ))}
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
