
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { supabase } from "@/lib/supabase/server";

export const runtime = "nodejs";

const BUCKET = "workfolio";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const;

function isValidImage(buffer: Uint8Array, mimeType: string) {
  if (mimeType === "image/jpeg") {
    return (
      buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff
    );
  }

  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }

  if (mimeType === "image/webp") {
    return (
      String.fromCharCode(...buffer.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...buffer.slice(8, 12)) === "WEBP"
    );
  }

  return false;
}

export async function POST(request: NextRequest) {
  let uploadedPath: string | null = null;

  try {
    // 1. Authenticate user.
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    // 2. Read uploaded file.
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    // 3. Validate size.
    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 5 MB." },
        { status: 400 }
      );
    }

    // 4. Validate MIME type.
    if (!(file.type in ALLOWED_TYPES)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, and WebP are allowed." },
        { status: 400 }
      );
    }

    // 5. Validate actual file content.
    const buffer = new Uint8Array(await file.arrayBuffer());

    if (!isValidImage(buffer, file.type)) {
      return NextResponse.json(
        { error: "Invalid image content." },
        { status: 400 }
      );
    }

    // 6. Generate user-specific storage path.
    const extension =
      ALLOWED_TYPES[file.type as keyof typeof ALLOWED_TYPES];

    uploadedPath =
      `${session.user.id}/projects/${crypto.randomUUID()}.${extension}`;

    // 7. Upload to Supabase.
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(uploadedPath, buffer, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Project image upload error:", uploadError);

      return NextResponse.json(
        { error: "Image upload failed." },
        { status: 500 }
      );
    }

    // 8. Generate public URL.
    const { data } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(uploadedPath);

    return NextResponse.json(
      {
        message: "Project image uploaded successfully.",
        url: data.publicUrl,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Project image upload error:", error);

    // Compensate if upload succeeded but the operation failed afterward.
    if (uploadedPath) {
      const { error: cleanupError } = await supabase.storage
        .from(BUCKET)
        .remove([uploadedPath]);

      if (cleanupError) {
        console.error("Project image cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json(
      { error: "Something went wrong while uploading the project image." },
      { status: 500 }
    );
  }
}
