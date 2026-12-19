
import { NextRequest, NextResponse } from "next/server";
import {
  getTechnologies,
  getTechnologyCategories,
} from "@/services/technology.service";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const search = searchParams.get("search")?.trim() || undefined;
    const category = searchParams.get("category")?.trim() || undefined;

    const [technologies, categories] = await Promise.all([
      getTechnologies({ search, category }),
      getTechnologyCategories(),
    ]);

    return NextResponse.json(
      {
        success: true,
        count: technologies.length,
        categories,
        data: technologies,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET technologies error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve technologies.",
      },
      { status: 500 }
    );
  }
}
