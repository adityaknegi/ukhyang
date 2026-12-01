import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge, ListShell, td, th } from "@/components/admin/ListShell";
import { db } from "@/db";
import { villages } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { deleteVillage } from "../../actions";

export const metadata: Metadata = { title: "Villages" };

export default async function VillagesAdmin() {
  await requireAdmin();
  const rows = await db.select().from(villages).orderBy(asc(villages.nameEn));

  return (
    <ListShell
      title="Villages"
      addHref="/admin/villages/new"
      addLabel="Add village"
      empty="No villages yet. Add the first one."
      isEmpty={rows.length === 0}
    >
      <table className="w-full">
        <thead className="border-b border-line">
          <tr>
            <th className={th}>Name</th>
            <th className={th}>Deity</th>
            <th className={th}>Status</th>
            <th className={th} />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((v) => (
            <tr key={v.id}>
              <td className={td}>
                <Link href={`/admin/villages/${v.id}`} className="font-medium text-pine hover:underline">
                  {v.nameEn}
                </Link>
                {v.nameHi && <span className="ml-2 text-muted" lang="hi">{v.nameHi}</span>}
              </td>
              <td className={td}>{v.deityEn || "—"}</td>
              <td className={td}>
                <Badge on={v.published} yes="Published" no="Draft" />
              </td>
              <td className={`${td} text-right`}>
                <DeleteButton
                  action={deleteVillage}
                  id={v.id}
                  what={`the village "${v.nameEn}" and its schedule entries`}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ListShell>
  );
}
