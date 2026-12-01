import Link from "next/link";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/session";
import { logout } from "../actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/villages", label: "Villages" },
  { href: "/admin/schedule", label: "Schedule" },
  { href: "/admin/photos", label: "Photos" },
  { href: "/admin/blog", label: "Blog" },
];

// Admin pages always wait for the session and fresh data, so they opt out of
// Next.js's instant-navigation checks.
export const instant = false;

// The session cookie is only known at request time, so everything that
// depends on it renders inside this Suspense boundary.
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-8 text-sm text-muted">Loading…</p>}>
      <Panel>{children}</Panel>
    </Suspense>
  );
}

async function Panel({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link href="/admin" className="font-display text-xl text-pine-deep">
            Ukhyang admin
          </Link>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-muted hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-4 text-sm">
            <Link href="/" className="text-muted hover:text-ink">
              View site ↗
            </Link>
            <span className="hidden text-muted sm:inline">{session.email}</span>
            <form action={logout}>
              <button type="submit" className="font-medium text-pine hover:underline">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}
