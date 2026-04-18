import { NextResponse } from "next/server";
import { mockUser } from "@/lib/mocks";

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return NextResponse.json(mockUser);
}
