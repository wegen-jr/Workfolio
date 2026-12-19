
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { supabase } from "@/lib/supabase/server";
import { getProfile, updateProfile } from "@/services/profile.service";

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
    return buffer[0] === 0xff &&
      buffer[1] === 0xd8 &&
      buffer[2] === 0xff;
  }

  if (mimeType === "image/png") {
    return buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47;
  }

  if (mimeType === "image/webp") {
    return (
      String.fromCharCode(...buffer.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...buffer.slice(8, 12)) === "WEBP"
    );
  }

  return false;
}

// Only allow deletion of this user's avatar inside our bucket.
function getOwnedAvatarPath(url: string | null, userId: string) {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    const projectUrl = new URL(process.env.SUPABASE_URL!);

    if (parsedUrl.origin !== projectUrl.origin) return null;

    const prefix = `/storage/v1/object/public/${BUCKET}/`;

    if (!parsedUrl.pathname.startsWith(prefix)) return null;

    const path = decodeURIComponent(
      parsedUrl.pathname.slice(prefix.length)
    );

    if (!path.startsWith(`${userId}/avatar/`)) return null;

    return path;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  let uploadedPath: string | null = null;
  let databaseUpdated = false;

  try {
    // 1. Authenticate.
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized." },
        { status: 401 }
      );
    }

    // 2. Get existing profile.
    const existingProfile = await getProfile(session.user.id);

    if (!existingProfile) {
      return NextResponse.json(
        { error: "Profile not found." },
        { status: 404 }
      );
    }

    // 3. Read and validate file.
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "Image must be between 1 byte and 5 MB." },
        { status: 400 }
      );
    }

    if (!(file.type in ALLOWED_TYPES)) {
      return NextResponse.json(
        { error: "Only JPEG, PNG, and WebP are allowed." },
        { status: 400 }
      );
    }

    const buffer = new Uint8Array(await file.arrayBuffer());

    if (!isValidImage(buffer, file.type)) {
      return NextResponse.json(
        { error: "Invalid image content." },
        { status: 400 }
      );
    }

    // 4. Upload new image.
    const extension =
      ALLOWED_TYPES[file.type as keyof typeof ALLOWED_TYPES];

    uploadedPath =
      `${session.user.id}/avatar/${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(uploadedPath, buffer, {
        contentType: file.type,
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase upload error:", uploadError);

      return NextResponse.json(
        { error: "Image upload failed." },
        { status: 500 }
      );
    }

    // 5. Get public URL.
    const { data } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(uploadedPath);

    const newAvatarUrl = data.publicUrl;

    // 6. Save new URL in PostgreSQL.
    await updateProfile(session.user.id, {
      avatarUrl: newAvatarUrl,
    });

    databaseUpdated = true;

    // 7. Delete previous avatar after successful DB update.
    const oldPath = getOwnedAvatarPath(
      existingProfile.avatarUrl,
      session.user.id
    );

    if (oldPath && oldPath !== uploadedPath) {
      const { error: deleteError } = await supabase.storage
        .from(BUCKET)
        .remove([oldPath]);

      if (deleteError) {
        console.error("Old avatar cleanup failed:", deleteError);
      }
    }

    return NextResponse.json({
      message: "Avatar updated successfully.",
      url: newAvatarUrl,
    });
  } catch (error) {
    console.error("Avatar update error:", error);

    // 8. Compensate if upload succeeded but DB update failed.
    if (uploadedPath && !databaseUpdated) {
      const { error: cleanupError } = await supabase.storage
        .from(BUCKET)
        .remove([uploadedPath]);

      if (cleanupError) {
        console.error("New avatar cleanup failed:", cleanupError);
      }
    }

    return NextResponse.json(
      { error: "Something went wrong while updating your avatar." },
      { status: 500 }
    );
  }
}
