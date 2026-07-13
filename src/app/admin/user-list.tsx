"use client";

import { useTransition } from "react";
import { updateUserRole } from "@/app/actions/admin";
import type { Role } from "@/generated/prisma/enums";

type User = { id: string; name: string; email: string; role: Role };

const ROLES: Role[] = ["REQUESTER", "PIC", "ADMIN"];

export function UserList({ users }: { users: User[] }) {
  const [isPending, startTransition] = useTransition();

  return (
    <table className="w-full text-left text-sm">
      <thead className="text-xs uppercase text-zinc-500 dark:text-zinc-400">
        <tr>
          <th className="py-2 font-medium">Name</th>
          <th className="py-2 font-medium">Email</th>
          <th className="py-2 font-medium">Role</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {users.map((user) => (
          <tr key={user.id}>
            <td className="py-2 text-zinc-800 dark:text-zinc-200">{user.name}</td>
            <td className="py-2 text-zinc-600 dark:text-zinc-400">{user.email}</td>
            <td className="py-2">
              <select
                defaultValue={user.role}
                disabled={isPending}
                onChange={(e) =>
                  startTransition(() => updateUserRole(user.id, e.target.value as Role))
                }
                className="rounded-md border border-zinc-300 px-2 py-1 text-sm dark:border-zinc-700 dark:bg-zinc-900"
              >
                {ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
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
