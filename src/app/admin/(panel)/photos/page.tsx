import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { ListShell } from "@/components/admin/ListShell";
import { db } from "@/db";
import { photos, villages } from "@/db/schema";
import { requireAdmin } from "@/lib/session";
import { deletePhoto } from "../../actions";

export const metadata: Metadata = { title: "Photos" };

export default async function PhotosAdmin() {
  await requireAdmin();
  const rows = await db
    .select({ photo: photos, villageName: villages.nameEn })
    .from(photos)
    .leftJoin(villages, eq(photos.villageId, villages.id))
    .orderBy(desc(photos.createdAt));

  return (
    <ListShell
      title="Photos"
      addHref="/admin/photos/new"
      addLabel="Add photo"
      empty="No photos yet."
      isEmpty={rows.length === 0}
    >
      <ul className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map(({ photo, villageName }) => (
          <li key={photo.id} className="overflow-hidden rounded-lg border border-line bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail of an arbitrary URL */}
            <img src={photo.url} alt={photo.captionEn} className="h-40 w-full object-cover" loading="lazy" />
            <div className="space-y-2 p-3 text-sm">
              <p className="line-clamp-2">{photo.captionEn || <span className="text-muted">No caption</span>}</p>
              <p className="text-xs text-muted">
                {[villageName, photo.year].filter(Boolean).join(" · ") || "No village or year"}
              </p>
              <div className="flex items-center justify-between">
                <Link href={`/admin/photos/${photo.id}`} className="font-medium text-pine hover:underline">
                  Edit
                </Link>
                <DeleteButton action={deletePhoto} id={photo.id} what="this photo" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </ListShell>
  );
}
