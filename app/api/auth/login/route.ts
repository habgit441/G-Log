import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/services/authService";
import { successResponse } from "@/lib/utils/api";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const result = await authService.login(email, password);

    return NextResponse.json(successResponse(result, "Login successful"));
  } catch (error: any) {
    console.error("Login error:", error);

    if (error.message.includes("Invalid credentials")) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || "Login failed" },
      { status: 500 }
    );
  }
}
