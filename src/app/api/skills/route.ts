
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import {
  createSkillSchema,
} from "@/lib/validations/skill.validation";
import {
  createSkill,
  getSkills,
} from "@/services/skill.service";
import { Prisma } from "@/generated/prisma/client";
export async function POST(request: NextRequest) {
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

    const body = await request.json();
    const validation = createSkillSchema.safeParse(body);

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

    const skill = await createSkill(
      session.user.id,
      validation.data
    );

    return NextResponse.json(
      { success: true, data: skill },
      { status: 201 }
    );
  } catch (error) {
  console.error("POST SKILL ERROR:", error);

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    console.error("PRISMA ERROR CODE:", error.code);
    console.error("PRISMA ERROR META:", error.meta);

    if (error.code === "P2002") {
      return NextResponse.json(
        {
          success: false,
          message: "You have already added this technology.",
        },
        { status: 409 }
      );
    }

    if (error.code === "P2003") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid technology reference.",
        },
        { status: 400 }
      );
    }
  }

  return NextResponse.json(
    { success: false, message: "Failed to create skill." },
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
        { success: false, message: "Unauthorized." },
        { status: 401 }
      );
    }

    const skills = await getSkills(session.user.id);

    return NextResponse.json(
      { success: true, count: skills.length, data: skills },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET skills error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve skills." },
      { status: 500 }
    );
  }
}
