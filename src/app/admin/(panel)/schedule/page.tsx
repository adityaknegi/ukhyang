import { asc, desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge, ListShell, td, th } from "@/components/admin/ListShell";
import { db } from "@/db";
import { scheduleEntries, villages } from "@/db/schema";
import { formatDateRange } from "@/lib/i18n";
import { requireAdmin } from "@/lib/session";
import { deleteSchedule } from "../../actions";

export const metadata: Metadata = { title: "Schedule" };

export default async function ScheduleAdmin() {
  await requireAdmin();
  const rows = await db
    .select({ entry: scheduleEntries, villageName: villages.nameEn })
    .from(scheduleEntries)
    .innerJoin(villages, eq(scheduleEntries.villageId, villages.id))
    .orderBy(desc(scheduleEntries.year), asc(scheduleEntries.startDate));

  return (
    <ListShell
      title="Schedule"
      addHref="/admin/schedule/new"
      addLabel="Add dates"
      empty="No dates yet. Add a village first, then its dates for the year."
      isEmpty={rows.length === 0}
    >
      <table className="w-full">
        <thead className="border-b border-line">
          <tr>
            <th className={th}>Year</th>
            <th className={th}>Village</th>
            <th className={th}>Dates</th>
            <th className={th}>Status</th>
            <th className={th} />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(({ entry, villageName }) => (
            <tr key={entry.id}>
              <td className={td}>{entry.year}</td>
              <td className={td}>
                <Link href={`/admin/schedule/${entry.id}`} className="font-medium text-pine hover:underline">
                  {villageName}
                </Link>
              </td>
              <td className={td}>{formatDateRange("en", entry.startDate, entry.endDate)}</td>
              <td className={td}>
                <Badge on={entry.confirmed} yes="Confirmed" no="Tentative" />
              </td>
              <td className={`${td} text-right`}>
                <DeleteButton
                  action={deleteSchedule}
                  id={entry.id}
                  what={`the ${entry.year} dates for ${villageName}`}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ListShell>
  );
}
