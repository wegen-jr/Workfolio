
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { createExperienceSchema } from "@/lib/validations/experience.validation";
import {
  createExperience,
  getExperiences,
} from "@/services/experience.service";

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
    const validation = createExperienceSchema.safeParse(body);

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

    const experience = await createExperience(
      session.user.id,
      validation.data
    );

    return NextResponse.json(
      { success: true, data: experience },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST experience error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to create experience record." },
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

    const experiences = await getExperiences(session.user.id);

    return NextResponse.json(
      { success: true, count: experiences.length, data: experiences },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET experiences error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve experiences." },
      { status: 500 }
    );
  }
}
