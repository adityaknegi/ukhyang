import { eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleForm } from "@/components/admin/forms";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { uploadMode } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditArticle({ params }: PageProps<"/admin/blog/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const rows = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
  if (!rows[0]) notFound();

  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Edit post</h1>
      <ArticleForm article={rows[0]} uploadMode={uploadMode()} />
    </>
  );
}
