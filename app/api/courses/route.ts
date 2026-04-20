import { NextResponse } from "next/server";
import { mockAllCourses } from "@/lib/mocks";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.toLowerCase() || "";
  const category = searchParams.get("category") || "all";

  let filteredCourses = mockAllCourses;

  if (search) {
    filteredCourses = filteredCourses.filter(
      (course) =>
        course.title.toLowerCase().includes(search) ||
        course.instructor.toLowerCase().includes(search),
    );
  }

  if (category !== "all") {
    filteredCourses = filteredCourses.filter(
      (course) => course.category.toLowerCase() === category.toLowerCase(),
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json(filteredCourses);
}
