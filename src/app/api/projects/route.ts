
import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { createProjectSchema } from "@/lib/validations/project.validation";
import {
  createProject,
  getProjects,
} from "@/services/project.service";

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
    const parsedData = createProjectSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsedData.error },
        { status: 400 }
      );
    }

    const project = await createProject(
      session.user.id,
      parsedData.data
    );

    return NextResponse.json({ project }, { status: 201 });

  } catch (error) {
    console.error("POST project error:", error);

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

    const projects = await getProjects(session.user.id);

    return NextResponse.json({ projects }, { status: 200 });

  } catch (error) {
    console.error("GET projects error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
