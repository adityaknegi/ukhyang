import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import { ScheduleForm } from "@/components/admin/forms";
import { db } from "@/db";
import { villages } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Add dates" };

export default async function NewSchedule() {
  await requireAdmin();
  const options = await db
    .select({ id: villages.id, nameEn: villages.nameEn })
    .from(villages)
    .orderBy(asc(villages.nameEn));

  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Add dates</h1>
      <ScheduleForm villages={options} defaultYear={new Date().getFullYear()} />
    </>
  );
}
