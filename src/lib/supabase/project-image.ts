import "server-only";
import { supabase } from "@/lib/supabase/server";

const BUCKET = "workfolio";

export async function deleteOwnedProjectImage(
  imageUrl: string | null,
  userId: string
): Promise<void> {
  if (!imageUrl) return;

  try {
    const supabaseUrl = process.env.SUPABASE_URL;

    if (!supabaseUrl) {
      throw new Error("Missing SUPABASE_URL.");
    }

    const image = new URL(imageUrl);
    const configuredSupabase = new URL(supabaseUrl);

    // Only accept URLs from our own Supabase project.
    if (image.origin !== configuredSupabase.origin) {
      return;
    }

    const publicPrefix =
      `/storage/v1/object/public/${BUCKET}/`;

    if (!image.pathname.startsWith(publicPrefix)) {
      return;
    }

    const path = decodeURIComponent(
      image.pathname.slice(publicPrefix.length)
    );

    // Only allow files inside this user's projects folder.
    if (
      !path.startsWith(`${userId}/projects/`) ||
      path.includes("\\") ||
      path.split("/").includes("..")
    ) {
      return;
    }

    const { error } = await supabase.storage
      .from(BUCKET)
      .remove([path]);

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error("Project image deletion failed:", error);
    throw error;
  }
}