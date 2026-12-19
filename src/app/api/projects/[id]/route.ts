
import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { updateProjectSchema } from "@/lib/validations/project.validation";
import { deleteOwnedProjectImage } from "@/lib/supabase/project-image";

import {
  getProjectById,
  updateProject,
  deleteProject,
} from "@/services/project.service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(
  request: Request,
  { params }: RouteContext
) {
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

    const { id } = await params;

    const project = await getProjectById(session.user.id, id);

    if (!project) {
      return NextResponse.json(
        { error: "Project not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ project }, { status: 200 });
  } catch (error) {
    console.error("GET project error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: Request,
  { params }: RouteContext
) {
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

    const { id } = await params;
    const body = await request.json();

    const parsedData = updateProjectSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsedData.error },
        { status: 400 }
      );
    }

    // Get the existing image before updating the project.
    const existingProject = await getProjectById(
      session.user.id,
      id
    );

    if (!existingProject) {
      return NextResponse.json(
        { error: "Project not found." },
        { status: 404 }
      );
    }

    // Update the database first.
    const project = await updateProject(
      session.user.id,
      id,
      parsedData.data
    );

    // Delete the previous image only after successful DB update.
    const oldImageUrl = existingProject.imageUrl;
    const newImageUrl = project.imageUrl;

    if (oldImageUrl && oldImageUrl !== newImageUrl) {
      try {
        await deleteOwnedProjectImage(
          oldImageUrl,
          session.user.id
        );
      } catch (error) {
        // Project update succeeded; cleanup can be retried later.
        console.error(
          "Old project image could not be removed:",
          error
        );
      }
    }

    return NextResponse.json({ project }, { status: 200 });
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Project not found."
    ) {
      return NextResponse.json(
        { error: error.message },
        { status: 404 }
      );
    }

    console.error("PATCH project error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: RouteContext
) {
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

    const { id } = await params;

    // Retrieve image URL before deleting the project.
    const project = await getProjectById(
      session.user.id,
      id
    );

    if (!project) {
      return NextResponse.json(
        { error: "Project not found." },
        { status: 404 }
      );
    }

    // Delete database record first.
    await deleteProject(session.user.id, id);

    // Then remove its image from Supabase.
    if (project.imageUrl) {
      try {
        await deleteOwnedProjectImage(
          project.imageUrl,
          session.user.id
        );
      } catch (error) {
        // Database deletion succeeded; report cleanup failure in logs.
        console.error(
          "Project deleted, but image cleanup failed:",
          error
        );
      }
    }

    return NextResponse.json(
      { message: "Project deleted successfully." },
      { status: 200 }
    );
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "Project not found."
    ) {
      return NextResponse.json(
        { error: error.message },
        { status: 404 }
      );
    }

    console.error("DELETE project error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
