import { desc } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge, ListShell, td, th } from "@/components/admin/ListShell";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { formatDate } from "@/lib/i18n";
import { requireAdmin } from "@/lib/session";
import { deleteArticle } from "../../actions";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogAdmin() {
  await requireAdmin();
  const rows = await db.select().from(articles).orderBy(desc(articles.createdAt));

  return (
    <ListShell
      title="Blog"
      addHref="/admin/blog/new"
      addLabel="Write post"
      empty="No posts yet. Write the first one."
      isEmpty={rows.length === 0}
    >
      <table className="w-full">
        <thead className="border-b border-line">
          <tr>
            <th className={th}>Title</th>
            <th className={th}>Published on</th>
            <th className={th}>Status</th>
            <th className={th} />
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((a) => (
            <tr key={a.id}>
              <td className={td}>
                <Link href={`/admin/blog/${a.id}`} className="font-medium text-pine hover:underline">
                  {a.titleEn}
                </Link>
              </td>
              <td className={td}>{a.publishedAt ? formatDate("en", a.publishedAt) : "—"}</td>
              <td className={td}>
                <Badge on={a.published} yes="Published" no="Draft" />
              </td>
              <td className={`${td} text-right`}>
                <DeleteButton action={deleteArticle} id={a.id} what={`the post "${a.titleEn}"`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ListShell>
  );
}
