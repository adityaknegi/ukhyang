import { asc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PhotoForm } from "@/components/admin/forms";
import { db } from "@/db";
import { photos, villages } from "@/db/schema";
import { uploadMode } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Edit photo" };

export default async function EditPhoto({ params }: PageProps<"/admin/photos/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [rows, options] = await Promise.all([
    db.select().from(photos).where(eq(photos.id, id)).limit(1),
    db.select({ id: villages.id, nameEn: villages.nameEn }).from(villages).orderBy(asc(villages.nameEn)),
  ]);
  if (!rows[0]) notFound();

  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Edit photo</h1>
      <PhotoForm photo={rows[0]} villages={options} uploadMode={uploadMode()} />
    </>
  );
}
