import { count } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { articles, photos, scheduleEntries, villages } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

export default async function Dashboard() {
  await requireAdmin();

  const [[v], [s], [p], [a]] = await Promise.all([
    db.select({ n: count() }).from(villages),
    db.select({ n: count() }).from(scheduleEntries),
    db.select({ n: count() }).from(photos),
    db.select({ n: count() }).from(articles),
  ]);

  const cards = [
    { href: "/admin/villages", label: "Villages", n: v.n, add: "/admin/villages/new" },
    { href: "/admin/schedule", label: "Schedule entries", n: s.n, add: "/admin/schedule/new" },
    { href: "/admin/photos", label: "Photos", n: p.n, add: "/admin/photos/new" },
    { href: "/admin/blog", label: "Blog posts", n: a.n, add: "/admin/blog/new" },
  ];

  return (
    <>
      <h1 className="font-display text-3xl text-pine-deep">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.href} className="rounded-xl border border-line bg-paper p-5">
            <p className="text-sm text-muted">{card.label}</p>
            <p className="mt-1 font-display text-4xl text-pine-deep">{card.n}</p>
            <div className="mt-4 flex gap-4 text-sm font-medium">
              <Link href={card.href} className="text-pine hover:underline">
                Manage
              </Link>
              <Link href={card.add} className="text-rose hover:underline">
                Add new
              </Link>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 max-w-prose text-sm text-muted">
        Villages and blog posts stay hidden from the public site until you tick
        “Published”. Hindi fields are optional; the site shows English where
        Hindi is empty.
      </p>
    </>
  );
}
