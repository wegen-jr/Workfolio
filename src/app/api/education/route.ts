
import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { createEducationSchema } from "@/lib/validations/education.validation";
import {
  createEducation,
  getEducations,
} from "@/services/education.service";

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
    const validation = createEducationSchema.safeParse(body);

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

    const education = await createEducation(
      session.user.id,
      validation.data
    );

    return NextResponse.json(
      { success: true, data: education },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST education error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to create education record." },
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

    const educations = await getEducations(session.user.id);

    return NextResponse.json(
      { success: true, count: educations.length, data: educations },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET education error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to retrieve education records." },
      { status: 500 }
    );
  }
}
