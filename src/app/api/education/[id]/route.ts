
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { updateEducationSchema } from "@/lib/validations/education.validation";
import {
  getEducationById,
  updateEducation,
  deleteEducation,
} from "@/services/education.service";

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
    const education = await getEducationById(session.user.id, id);

    if (!education) {
      return NextResponse.json(
        { success: false, message: "Education record not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: education },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET education error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve education record." },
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
    const validation = updateEducationSchema.safeParse(body);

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

    const education = await updateEducation(
      session.user.id,
      id,
      validation.data
    );

    return NextResponse.json(
      { success: true, data: education },
      { status: 200 }
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Education record not found."
    ) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 }
      );
    }

    console.error("PATCH education error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update education record." },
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
    const result = await deleteEducation(session.user.id, id);

    return NextResponse.json(
      { success: true, ...result },
      { status: 200 }
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Education record not found."
    ) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 }
      );
    }

    console.error("DELETE education error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete education record." },
      { status: 500 }
    );
  }
}
