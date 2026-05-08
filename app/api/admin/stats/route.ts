import { NextRequest, NextResponse } from "next/server";
import { orderService } from "@/services/orderService";
import { successResponse } from "@/lib/utils/api";

export async function GET(request: NextRequest) {
  try {
    const stats = await orderService.getDashboardStats();

    return NextResponse.json(
      successResponse(stats, "Dashboard stats retrieved successfully")
    );
  } catch (error: any) {
    console.error("Get stats error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Failed to get stats" },
      { status: 500 }
    );
  }
}
