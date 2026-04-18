import { NextResponse } from "next/server";
import { mockMyCourses } from "@/lib/mocks";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 800)); // simulasi delay
  return NextResponse.json(mockMyCourses);
}
