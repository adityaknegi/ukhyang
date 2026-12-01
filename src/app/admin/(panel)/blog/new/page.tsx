import type { Metadata } from "next";
import { ArticleForm } from "@/components/admin/forms";
import { uploadMode } from "@/lib/cloudinary";
import { requireAdmin } from "@/lib/session";

export const metadata: Metadata = { title: "Write post" };

export default async function NewArticle() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 font-display text-3xl text-pine-deep">Write post</h1>
      <ArticleForm uploadMode={uploadMode()} />
    </>
  );
}
