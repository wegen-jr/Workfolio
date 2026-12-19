
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { updateProfileSchema } from "@/lib/validations/profile.validation";
import { updateProfile } from "@/services/profile.service";
import {
  createProfileSchema,
} from "@/lib/validations/profile.validation";
import {
  createProfile,
  getProfile,
} from "@/services/profile.service";

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsedData = createProfileSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsedData.error },
        { status: 400 }
      );
    }

    const profile = await createProfile(
      session.user.id,
      parsedData.data
    );

    return NextResponse.json({ profile }, { status: 201 });

  } catch (error) {
    if (error instanceof Error) {
      if (
        error.message === "Profile already exists for this user." ||
        error.message === "Username is already taken."
      ) {
        return NextResponse.json(
          { error: error.message },
          { status: 409 }
        );
      }
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const profile = await getProfile(session.user.id);

    if (!profile) {
      return NextResponse.json(
        { error: "Profile not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ profile }, { status: 200 });

  } catch (error) {
    console.error("GET profile error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsedData = updateProfileSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          error: "Invalid input",
          details: parsedData.error,
        },
        { status: 400 }
      );
    }

    const updatedProfile = await updateProfile(
      session.user.id,
      parsedData.data
    );

    return NextResponse.json(
      { profile: updatedProfile },
      { status: 200 }
    );

  } catch (error) {
    console.error("PATCH profile error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

