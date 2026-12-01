"use client";

import { useState } from "react";
import { getUploadSignature } from "@/app/admin/actions";
import type { UploadMode } from "@/lib/cloudinary";
import { inputClass, Label } from "./fields";

const MAX_BYTES = 10 * 1024 * 1024;

async function uploadToCloudinary(file: File) {
  const sig = await getUploadSignature();
  if (!sig) throw new Error("Uploads are not configured.");
  const body = new FormData();
  body.append("file", file);
  body.append("api_key", sig.apiKey);
  body.append("timestamp", String(sig.timestamp));
  body.append("folder", sig.folder);
  body.append("signature", sig.signature);
  const response = await fetch(sig.uploadUrl, { method: "POST", body });
  const result = await response.json();
  if (!response.ok) throw new Error(result?.error?.message ?? "Upload failed.");
  return { url: result.secure_url as string, publicId: result.public_id as string };
}

async function uploadToLocal(file: File) {
  const body = new FormData();
  body.append("file", file);
  const response = await fetch("/admin/upload", { method: "POST", body });
  const result = await response.json();
  if (!response.ok) throw new Error(result?.error ?? "Upload failed.");
  return { url: result.url as string, publicId: "" };
}

/**
 * An image URL input with a file picker. Files go to Cloudinary when it is
 * configured, or to public/uploads during local development.
 */
export function ImageField({
  name,
  label,
  defaultValue = "",
  defaultPublicId = "",
  publicIdName,
  uploadMode,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  defaultPublicId?: string;
  /** If set, the Cloudinary public id is submitted under this field name. */
  publicIdName?: string;
  uploadMode: UploadMode;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [publicId, setPublicId] = useState(defaultPublicId);
  const [status, setStatus] = useState<"idle" | "uploading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setStatus("error");
      setMessage("That file is over 10 MB. Choose a smaller one.");
      return;
    }
    setStatus("uploading");
    setMessage("");
    try {
      const uploaded =
        uploadMode === "cloudinary" ? await uploadToCloudinary(file) : await uploadToLocal(file);
      setUrl(uploaded.url);
      setPublicId(uploaded.publicId);
      setStatus("idle");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      event.target.value = "";
    }
  }

  return (
    <div>
      <Label htmlFor={name} hint={uploadMode === "none" ? "paste an https:// image URL" : "choose a file or paste a URL"}>
        {label}
      </Label>
      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-start">
        {url && (
          // eslint-disable-next-line @next/next/no-img-element -- admin preview of an arbitrary URL
          <img src={url} alt="" className="h-24 w-32 shrink-0 rounded-lg border border-line object-cover" />
        )}
        <div className="flex-1 space-y-2">
          <input
            id={name}
            name={name}
            type="text"
            inputMode="url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setPublicId("");
            }}
            placeholder="https://…"
            className={inputClass.replace("mt-1 ", "")}
          />
          {publicIdName && <input type="hidden" name={publicIdName} value={publicId} />}
          {uploadMode !== "none" ? (
            <input
              type="file"
              accept="image/*"
              onChange={onFile}
              disabled={status === "uploading"}
              aria-label={`Upload ${label}`}
              className="block w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-marigold-soft file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-ink"
            />
          ) : (
            <p className="text-xs text-muted">
              File upload turns on once the CLOUDINARY_* keys are set.
            </p>
          )}
          {uploadMode === "local" && (
            <p className="text-xs text-muted">
              Files are saved on this computer for now. Set the CLOUDINARY_* keys before going live.
            </p>
          )}
          {status === "uploading" && <p className="text-xs text-muted">Uploading…</p>}
          {status === "error" && (
            <p role="alert" className="text-xs text-rose">
              {message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
