import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { PhotoForm, VillageForm } from "@/components/admin/forms";
import { db } from "@/db";
import { photos, villages } from "@/db/schema";
import { uploadMode } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/session";
import { deletePhoto } from "../../../actions";

export const metadata: Metadata = { title: "Edit village" };

export default async function EditVillage({ params }: PageProps<"/admin/villages/[id]">) {
  await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [rows, villagePhotos] = await Promise.all([
    db.select().from(villages).where(eq(villages.id, id)).limit(1),
    db.select().from(photos).where(eq(photos.villageId, id)).orderBy(desc(photos.createdAt)),
  ]);
  const village = rows[0];
  if (!village) notFound();
  const here = `/admin/villages/${village.id}`;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h1 className="font-display text-3xl text-pine-deep">Edit {village.nameEn}</h1>
        <div className="flex gap-4 text-sm font-medium">
          <a href="#photos" className="text-pine hover:underline">
            Photos ({villagePhotos.length})
          </a>
          {village.published && (
            <Link href={`/en/villages/${village.slug}`} className="text-rose hover:underline">
              View page ↗
            </Link>
          )}
        </div>
      </div>

      <VillageForm village={village} uploadMode={uploadMode()} />

      <section id="photos" className="mt-12 scroll-mt-6 border-t border-line pt-8">
        <h2 className="font-display text-2xl text-pine-deep">Photos of {village.nameEn}</h2>
        <p className="mt-1 text-sm text-muted">
          These appear in the gallery on the village&apos;s page. The cover image above is separate.
        </p>

        {villagePhotos.length > 0 && (
          <ul className="mt-5 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {villagePhotos.map((photo) => (
              <li key={photo.id} className="overflow-hidden rounded-lg border border-line bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin thumbnail of an arbitrary URL */}
                <img src={photo.url} alt={photo.captionEn} loading="lazy" className="h-32 w-full object-cover" />
                <div className="space-y-1.5 p-2.5 text-sm">
                  <p className="line-clamp-2">
                    {photo.captionEn || <span className="text-muted">No caption</span>}
                  </p>
                  <div className="flex items-center justify-between">
                    <Link href={`/admin/photos/${photo.id}`} className="font-medium text-pine hover:underline">
                      Edit
                    </Link>
                    <DeleteButton action={deletePhoto} id={photo.id} what="this photo" returnTo={here} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold text-pine">Add a photo</h3>
          <PhotoForm
            // A new key after each save gives a fresh, empty form.
            key={villagePhotos.length}
            villages={[]}
            uploadMode={uploadMode()}
            fixedVillageId={village.id}
            returnTo={here}
            submitLabel="Add photo"
          />
        </div>
      </section>
    </>
  );
}
