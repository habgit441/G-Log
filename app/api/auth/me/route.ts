import { NextRequest, NextResponse } from "next/server";
import { authService } from "@/services/authService";
import { successResponse } from "@/lib/utils/api";
import { verifyToken, extractToken } from "@/lib/utils/jwt";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = extractToken(authHeader);

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Missing authorization" },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { success: false, error: "Invalid token" },
        { status: 401 }
      );
    }

    const user = await authService.getUserById(decoded._id);

    return NextResponse.json(successResponse(user, "User retrieved successfully"));
  } catch (error: any) {
    console.error("Get user error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Failed to get user" },
      { status: 500 }
    );
  }
}
