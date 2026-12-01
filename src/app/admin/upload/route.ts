import { NextResponse } from "next/server";
import { uploadMode } from "@/lib/cloudinary";
import { saveLocalUpload } from "@/lib/local-uploads";
import { getSession } from "@/lib/session";

/** Local-development image upload. See src/lib/local-uploads.ts. */
export async function POST(request: Request) {
  if (!(await getSession())) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }
  if (uploadMode() !== "local") {
    return NextResponse.json({ error: "Local uploads are turned off." }, { status: 404 });
  }
  const file = (await request.formData()).get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file was sent." }, { status: 400 });
  }
  try {
    return NextResponse.json({ url: await saveLocalUpload(file) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
