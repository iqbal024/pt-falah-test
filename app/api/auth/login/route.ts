import { NextRequest, NextResponse } from "next/server";
import { mockUser, mockCredentials } from "@/lib/mocks";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    await new Promise((resolve) => setTimeout(resolve, 1600));

    if (
      email === mockCredentials.email &&
      password === mockCredentials.password
    ) {
      return NextResponse.json({
        success: true,
        message: "Login berhasil",
        user: {
          id: mockUser.id,
          name: mockUser.name,
          email: mockUser.email,
          avatar: mockUser.avatar,
          bio: mockUser.bio,
        },
        token: "edurise-admin-token-" + Date.now(),
      });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Email atau password salah",
        },
        { status: 401 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan server",
      },
      { status: 500 },
    );
  }
}
