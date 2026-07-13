import Link from "next/link";
import { getCurrentUser } from "@/lib/dal";
import { logout } from "@/app/actions/auth";

export async function Nav() {
  const user = await getCurrentUser();
  if (!user) return null;

  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Ticketing System
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-50">
              Dashboard
            </Link>
            <Link href="/tickets/new" className="hover:text-zinc-900 dark:hover:text-zinc-50">
              New Ticket
            </Link>
            {user.role === "ADMIN" && (
              <Link href="/admin" className="hover:text-zinc-900 dark:hover:text-zinc-50">
                Maintain
              </Link>
            )}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            {user.name} &middot; <span className="uppercase">{user.role}</span>
          </span>
          <form action={logout}>
            <button
              type="submit"
              className="rounded-md border border-zinc-300 px-3 py-1.5 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Log out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
