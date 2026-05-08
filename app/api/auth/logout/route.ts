import { NextRequest, NextResponse } from "next/server";
import { successResponse } from "@/lib/utils/api";

export async function POST(request: NextRequest) {
  try {
    // Logout is client-side; this endpoint is primarily for consistency
    // Client should clear localStorage auth tokens

    return NextResponse.json(
      successResponse(null, "Logout successful")
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Logout failed" },
      { status: 500 }
    );
  }
}
