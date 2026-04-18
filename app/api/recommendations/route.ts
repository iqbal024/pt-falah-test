import { NextResponse } from "next/server";
import { mockRecommendations } from "@/lib/mocks";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return NextResponse.json(mockRecommendations);
}
