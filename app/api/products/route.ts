import { NextRequest, NextResponse } from "next/server";
import { productService } from "@/services/productService";
import { successResponse } from "@/lib/utils/api";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort");

    const filter: any = {};
    if (search) filter.search = search;
    if (category) filter.category = category;
    if (minPrice) filter.minPrice = Number(minPrice);
    if (maxPrice) filter.maxPrice = Number(maxPrice);
    if (sort)
      filter.sort = sort as
        | "price-asc"
        | "price-desc"
        | "newest"
        | "rating";

    const result = await productService.getAllProducts(filter, page, limit);

    return NextResponse.json(
      successResponse(result, "Products retrieved successfully")
    );
  } catch (error: any) {
    console.error("Get products error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Failed to get products" },
      { status: 500 }
    );
  }
}
