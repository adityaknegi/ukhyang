import { asc } from "drizzle-orm";
import type { Metadata } from "next";
import { PhotoForm } from "@/components/admin/forms";
import { db } from "@/db";
import { villages } from "@/db/schema";
import { uploadMode } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Add photo" };

export default async function NewPhoto() {
  await requireAdmin();
  const options = await db
    .select({ id: villages.id, nameEn: villages.nameEn })
    .from(villages)
    .orderBy(asc(villages.nameEn));

  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Add photo</h1>
      <PhotoForm villages={options} uploadMode={uploadMode()} />
    </>
  );
}
