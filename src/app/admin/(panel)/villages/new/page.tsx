import type { Metadata } from "next";
import { VillageForm } from "@/components/admin/forms";
import { uploadMode } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Add village" };

export default async function NewVillage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Add village</h1>
      <VillageForm uploadMode={uploadMode()} />
      <p className="mt-6 text-sm text-muted">
        After saving, open the village again to add its photos.
      </p>
    </>
  );
}
