import { NextResponse } from "next/server";
import { mockPredict } from "@/lib/predict";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("image");

  if (!file || !(file instanceof File)) {
    return NextResponse.json(
      { error: "Image file is required." },
      { status: 400 }
    );
  }

  // TODO: Replace mock response with real inference call.
  return NextResponse.json(mockPredict());
}
