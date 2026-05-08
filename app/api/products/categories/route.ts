import { NextRequest, NextResponse } from "next/server";
import { productService } from "@/services/productService";
import { successResponse } from "@/lib/utils/api";

export async function GET(request: NextRequest) {
  try {
    const categories = await productService.getCategories();

    return NextResponse.json(
      successResponse(categories, "Categories retrieved successfully")
    );
  } catch (error: any) {
    console.error("Get categories error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Failed to get categories" },
      { status: 500 }
    );
  }
}
