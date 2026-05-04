import { NextRequest, NextResponse } from "next/server";
import { analyzeCropFromImage, identifyPlantFromImage } from "@/actions/crop-kindwise";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, image, lat, lon, method = "crop" } = body;

    if (!sessionId || !image) {
      return NextResponse.json(
        { error: "Missing required fields: sessionId, image" },
        { status: 400 }
      );
    }

    const result =
      method === "crop"
        ? await analyzeCropFromImage(sessionId, image, lat, lon)
        : await identifyPlantFromImage(sessionId, image, lat, lon);

return NextResponse.json(result);
  } catch (error) {
    console.error("API route error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}