import "server-only";
import { createHash } from "node:crypto";

const FOLDER = "ukhyang";

function config() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  if (!cloudName || !apiKey || !apiSecret) return null;
  return { cloudName, apiKey, apiSecret };
}

export type UploadMode = "cloudinary" | "local" | "none";

/**
 * Where the admin's file picker sends files:
 * - "cloudinary" when the CLOUDINARY_* keys are set
 * - "local" in development without keys (files go to public/uploads)
 * - "none" in production without keys (pasted image URLs only)
 */
export function uploadMode(): UploadMode {
  if (config() !== null) return "cloudinary";
  return process.env.NODE_ENV === "production" ? "none" : "local";
}

function sign(params: Record<string, string | number>, secret: string) {
  const payload = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1").update(payload + secret).digest("hex");
}

/** Parameters the browser needs to upload one file straight to Cloudinary. */
export function createUploadSignature() {
  const c = config();
  if (!c) return null;
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = sign({ folder: FOLDER, timestamp }, c.apiSecret);
  return {
    uploadUrl: `https://api.cloudinary.com/v1_1/${c.cloudName}/image/upload`,
    apiKey: c.apiKey,
    folder: FOLDER,
    timestamp,
    signature,
  };
}

/** Best-effort removal of an uploaded file. Never throws. */
export async function deleteCloudinaryImage(publicId: string) {
  const c = config();
  if (!c || !publicId) return;
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = sign({ public_id: publicId, timestamp }, c.apiSecret);
  const body = new URLSearchParams({
    public_id: publicId,
    timestamp: String(timestamp),
    api_key: c.apiKey,
    signature,
  });
  try {
    await fetch(`https://api.cloudinary.com/v1_1/${c.cloudName}/image/destroy`, {
      method: "POST",
      body,
    });
  } catch (error) {
    console.error("Could not delete Cloudinary image", publicId, error);
  }
}
