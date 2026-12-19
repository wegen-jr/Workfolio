
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { updateSkillSchema } from "@/lib/validations/skill.validation";
import {
  getSkillById,
  updateSkill,
  deleteSkill,
} from "@/services/skill.service";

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
    const skill = await getSkillById(session.user.id, id);

    if (!skill) {
      return NextResponse.json(
        { success: false, message: "Skill not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: skill },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET skill error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve skill." },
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
    const validation = updateSkillSchema.safeParse(body);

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

    const skill = await updateSkill(
      session.user.id,
      id,
      validation.data
    );

    return NextResponse.json(
      { success: true, data: skill },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "Skill not found.") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 }
      );
    }

    console.error("PATCH skill error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update skill." },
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
    const result = await deleteSkill(session.user.id, id);

    return NextResponse.json(
      { success: true, ...result },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "Skill not found.") {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 404 }
      );
    }

    console.error("DELETE skill error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to delete skill." },
      { status: 500 }
    );
  }
}
