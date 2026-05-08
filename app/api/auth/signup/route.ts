import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/services/authService";
import { successResponse, handleError } from "@/lib/utils/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name } = body;

    if (!email || !password || !name) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const result = await authService.register(email, password, name);

    return NextResponse.json(successResponse(result, "User registered successfully"), {
      status: 201,
    });
  } catch (error: any) {
    console.error("Signup error:", error);

    if (error.message.includes("User already exists")) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || "Signup failed" },
      { status: 500 }
    );
  }
}
