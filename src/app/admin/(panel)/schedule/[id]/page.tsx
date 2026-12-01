import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ScheduleForm } from "@/components/admin/forms";
import { db } from "@/db";
import { scheduleEntries, villages } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Edit dates" };

export default async function EditSchedule({ params }: PageProps<"/admin/schedule/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [rows, options] = await Promise.all([
    db.select().from(scheduleEntries).where(eq(scheduleEntries.id, id)).limit(1),
    db.select({ id: villages.id, nameEn: villages.nameEn }).from(villages).orderBy(asc(villages.nameEn)),
  ]);
  if (!rows[0]) notFound();

  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Edit dates</h1>
      <ScheduleForm entry={rows[0]} villages={options} defaultYear={rows[0].year} />
    </>
  );
}
