
import { NextRequest, NextResponse } from "next/server";
import { getPublicPortfolio } from "@/services/portfolio.service";

type RouteContext = {
  params: Promise<{
    username: string;
  }>;
};

export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    const { username } = await params;

    // Retrieve the public portfolio
    const portfolio = await getPublicPortfolio(username);

    // Username does not exist
    if (!portfolio) {
      return NextResponse.json(
        {
          success: false,
          message: "Portfolio not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: portfolio,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get public portfolio error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve portfolio.",
      },
      { status: 500 }
    );
  }
}
