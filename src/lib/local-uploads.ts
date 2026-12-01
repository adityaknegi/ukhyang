import "server-only";
import { randomBytes } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

// Development-only image storage in public/uploads, used when Cloudinary is
// not configured. Hosted deployments have no writable disk, so production
// needs the CLOUDINARY_* keys.

const DIR = path.join(process.cwd(), "public", "uploads");
const EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export async function saveLocalUpload(file: File): Promise<string> {
  const extension = EXTENSIONS[file.type];
  if (!extension) throw new Error("Choose a JPEG, PNG, WebP, AVIF or GIF image.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("That file is over 10 MB.");
  await mkdir(DIR, { recursive: true });
  // The name is generated here, never taken from the uploaded file.
  const name = `${randomBytes(12).toString("hex")}.${extension}`;
  await writeFile(path.join(DIR, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}

/** Best-effort removal. Ignores anything that is not one of our upload paths. */
export async function deleteLocalUpload(url: string) {
  const match = /^\/uploads\/([a-f0-9]{24}\.[a-z]+)$/.exec(url);
  if (!match) return;
  await unlink(path.join(DIR, match[1])).catch(() => {});
}
