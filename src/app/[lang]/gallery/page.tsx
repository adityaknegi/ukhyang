import type { Metadata } from "next";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { PageIntro } from "@/components/site/SiteChrome";
import { getPhotos } from "@/lib/data";
import { getDictionary } from "@/lib/dictionaries";
import { pick } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.gallery.title, description: t.gallery.lead };
}

export default async function GalleryPage() {
  const { locale, t } = await getDictionary();
  const photos = await getPhotos();

  return (
    <>
      <PageIntro title={t.gallery.title} lead={t.gallery.lead} />
      <div className="mx-auto max-w-6xl px-4">
        <GalleryGrid
          labels={t.gallery}
          photos={photos.map((p) => ({
            id: p.id,
            url: p.url,
            caption: pick(locale, p.captionEn, p.captionHi),
            village: pick(locale, p.villageNameEn ?? "", p.villageNameHi ?? ""),
            year: p.year,
            credit: p.credit,
            sourceUrl: p.sourceUrl,
          }))}
        />
      </div>
    </>
  );
}
