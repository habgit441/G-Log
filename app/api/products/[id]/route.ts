import { NextRequest, NextResponse } from "next/server";
import { productService } from "@/services/productService";
import { successResponse } from "@/lib/utils/api";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const product = await productService.getProductById(id);

    return NextResponse.json(
      successResponse(product, "Product retrieved successfully")
    );
  } catch (error: any) {
    console.error("Get product error:", error);

    if (error.message.includes("not found")) {
      return NextResponse.json(
        { success: false, error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || "Failed to get product" },
      { status: 500 }
    );
  }
}
