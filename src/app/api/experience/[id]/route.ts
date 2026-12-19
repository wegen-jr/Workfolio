
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { updateExperienceSchema } from "@/lib/validations/experience.validation";
import {
  getExperienceById,
  updateExperience,
  deleteExperience,
} from "@/services/experience.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const experience = await getExperienceById(session.user.id, id);

    if (!experience) {
      return NextResponse.json(
        { success: false, message: "Experience record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: experience },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET experience error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve experience." },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const validation = updateExperienceSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed.",
          errors: validation.error.flatten(),
        },
        { status: 400 }
      );
    }

    const experience = await updateExperience(
      session.user.id,
      id,
      validation.data
    );

    return NextResponse.json(
      { success: true, data: experience },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === "Experience record not found.") {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 404 }
        );
      }

      if (error.message === "Invalid experience dates.") {
        return NextResponse.json(
          { success: false, message: error.message },
          { status: 400 }
        );
      }
    }

    console.error("PATCH experience error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update experience." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const result = await deleteExperience(session.user.id, id);

    return NextResponse.json(
      { success: true, ...result },
      { status: 200 }
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Experience record not found."
    ) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 }
      );
    }

    console.error("DELETE experience error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete experience." },
      { status: 500 }
    );
  }
}
