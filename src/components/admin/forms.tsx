import {
  saveArticle,
  savePhoto,
  saveSchedule,
  saveVillage,
} from "@/app/admin/actions";
import type { Article, Photo, ScheduleEntry, Village } from "@/db/schema";
import type { UploadMode } from "@/lib/cloudinary";
import { AdminForm } from "./AdminForm";
import { Checkbox, Pair, Section, SelectField, TextArea, TextField } from "./fields";
import { ImageField } from "./ImageField";
import { MarkdownField } from "./MarkdownField";

type VillageOption = { id: number; nameEn: string };

const SLUG_HINT = "used in the page address, e.g. sapni";

export function VillageForm({
  village,
  uploadMode,
}: {
  village?: Village;
  uploadMode: UploadMode;
}) {
  return (
    <AdminForm action={saveVillage} cancelHref="/admin/villages">
      <input type="hidden" name="id" value={village?.id ?? ""} />
      <Section title="Basics">
        <Pair>
          <TextField name="nameEn" label="Name (English)" defaultValue={village?.nameEn} required />
          <TextField name="nameHi" label="Name (Hindi)" defaultValue={village?.nameHi} lang="hi" />
        </Pair>
        <TextField name="slug" label="Slug" hint={SLUG_HINT} defaultValue={village?.slug} required />
        <Pair>
          <TextField name="deityEn" label="Village deity (English)" defaultValue={village?.deityEn} />
          <TextField name="deityHi" label="Village deity (Hindi)" defaultValue={village?.deityHi} lang="hi" />
        </Pair>
        <Pair>
          <TextArea name="summaryEn" label="Short summary (English)" hint="shown on cards" defaultValue={village?.summaryEn} />
          <TextArea name="summaryHi" label="Short summary (Hindi)" defaultValue={village?.summaryHi} lang="hi" />
        </Pair>
      </Section>
      <Section title="How this village keeps Ukhyang">
        <MarkdownField name="descriptionEn" label="Description (English)" defaultValue={village?.descriptionEn} />
        <MarkdownField name="descriptionHi" label="Description (Hindi)" defaultValue={village?.descriptionHi} />
      </Section>
      <Section title="Image and location">
        <ImageField
          name="coverImageUrl"
          label="Cover image"
          defaultValue={village?.coverImageUrl}
          uploadMode={uploadMode}
        />
        <Pair>
          <TextField name="lat" label="Latitude" hint="optional" inputMode="decimal" defaultValue={village?.lat ?? ""} />
          <TextField name="lng" label="Longitude" hint="optional" inputMode="decimal" defaultValue={village?.lng ?? ""} />
        </Pair>
      </Section>
      <Checkbox
        name="published"
        label="Published"
        hint="Untick to keep this village hidden from the public site."
        defaultChecked={village?.published ?? false}
      />
    </AdminForm>
  );
}

export function ScheduleForm({
  entry,
  villages,
  defaultYear,
}: {
  entry?: ScheduleEntry;
  villages: VillageOption[];
  defaultYear: number;
}) {
  return (
    <AdminForm action={saveSchedule} cancelHref="/admin/schedule">
      <input type="hidden" name="id" value={entry?.id ?? ""} />
      <Section title="Dates">
        <Pair>
          <SelectField name="villageId" label="Village" defaultValue={entry?.villageId ?? ""} required>
            <option value="" disabled>
              Choose a village
            </option>
            {villages.map((v) => (
              <option key={v.id} value={v.id}>
                {v.nameEn}
              </option>
            ))}
          </SelectField>
          <TextField
            name="year"
            label="Year"
            type="number"
            min={1990}
            max={2100}
            defaultValue={entry?.year ?? defaultYear}
            required
          />
        </Pair>
        <Pair>
          <TextField name="startDate" label="First day" type="date" defaultValue={entry?.startDate} required />
          <TextField name="endDate" label="Last day" type="date" defaultValue={entry?.endDate} required />
        </Pair>
        <Pair>
          <TextArea name="noteEn" label="Note (English)" hint="optional" defaultValue={entry?.noteEn} />
          <TextArea name="noteHi" label="Note (Hindi)" hint="optional" defaultValue={entry?.noteHi} lang="hi" />
        </Pair>
      </Section>
      <Checkbox
        name="confirmed"
        label="Dates are confirmed"
        hint="Leave unticked to show these dates as tentative."
        defaultChecked={entry?.confirmed ?? false}
      />
    </AdminForm>
  );
}

export function PhotoForm({
  photo,
  villages,
  uploadMode,
  fixedVillageId,
  returnTo = "/admin/photos",
  submitLabel,
}: {
  photo?: Photo;
  villages: VillageOption[];
  uploadMode: UploadMode;
  /** When set, the photo is tied to this village and the village picker is hidden. */
  fixedVillageId?: number;
  /** Admin page to go back to after saving. */
  returnTo?: string;
  submitLabel?: string;
}) {
  return (
    <AdminForm
      action={savePhoto}
      cancelHref={fixedVillageId ? undefined : returnTo}
      submitLabel={submitLabel}
    >
      <input type="hidden" name="id" value={photo?.id ?? ""} />
      <input type="hidden" name="returnTo" value={returnTo} />
      {fixedVillageId && <input type="hidden" name="villageId" value={fixedVillageId} />}
      <Section title="Photo">
        <ImageField
          name="url"
          label="Photo"
          defaultValue={photo?.url}
          defaultPublicId={photo?.cloudinaryPublicId}
          publicIdName="cloudinaryPublicId"
          uploadMode={uploadMode}
        />
        <Pair>
          <TextField name="captionEn" label="Caption (English)" defaultValue={photo?.captionEn} />
          <TextField name="captionHi" label="Caption (Hindi)" defaultValue={photo?.captionHi} lang="hi" />
        </Pair>
        <Pair>
          {!fixedVillageId && (
            <SelectField name="villageId" label="Village" defaultValue={photo?.villageId ?? ""}>
              <option value="">Not tied to a village</option>
              {villages.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.nameEn}
                </option>
              ))}
            </SelectField>
          )}
          <TextField name="year" label="Year taken" hint="optional" type="number" min={1900} max={2100} defaultValue={photo?.year ?? ""} />
        </Pair>
        <Pair>
          <TextField name="credit" label="Photographer credit" hint="optional; include the licence for borrowed photos" defaultValue={photo?.credit} />
          <TextField name="sourceUrl" label="Source link" hint="optional; e.g. the Wikimedia Commons page" type="url" defaultValue={photo?.sourceUrl} />
        </Pair>
      </Section>
    </AdminForm>
  );
}

export function ArticleForm({
  article,
  uploadMode,
}: {
  article?: Article;
  uploadMode: UploadMode;
}) {
  return (
    <AdminForm action={saveArticle} cancelHref="/admin/blog">
      <input type="hidden" name="id" value={article?.id ?? ""} />
      <Section title="Post">
        <Pair>
          <TextField name="titleEn" label="Title (English)" defaultValue={article?.titleEn} required />
          <TextField name="titleHi" label="Title (Hindi)" defaultValue={article?.titleHi} lang="hi" />
        </Pair>
        <TextField name="slug" label="Slug" hint="used in the page address, e.g. what-is-ukhyang" defaultValue={article?.slug} required />
        <Pair>
          <TextArea name="excerptEn" label="Excerpt (English)" hint="shown in lists" defaultValue={article?.excerptEn} />
          <TextArea name="excerptHi" label="Excerpt (Hindi)" defaultValue={article?.excerptHi} lang="hi" />
        </Pair>
        <ImageField
          name="coverImageUrl"
          label="Cover image"
          defaultValue={article?.coverImageUrl}
          uploadMode={uploadMode}
        />
      </Section>
      <Section title="Body">
        <MarkdownField name="bodyEn" label="Body (English)" defaultValue={article?.bodyEn} rows={20} />
        <MarkdownField name="bodyHi" label="Body (Hindi)" defaultValue={article?.bodyHi} rows={20} />
      </Section>
      <Checkbox
        name="published"
        label="Published"
        hint="Untick to keep this post as a draft."
        defaultChecked={article?.published ?? false}
      />
    </AdminForm>
  );
}
