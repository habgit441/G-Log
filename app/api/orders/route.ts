import { NextRequest, NextResponse } from "next/server";
import { orderService } from "@/services/orderService";
import { successResponse } from "@/lib/utils/api";
import { verifyToken, extractToken } from "@/lib/utils/jwt";

export async function POST(request: NextRequest) {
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

    const body = await request.json();
    const { items, shippingAddress } = body;

    if (!items || !Array.isArray(items) || !shippingAddress) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const order = await orderService.createOrder(
      decoded._id,
      items,
      shippingAddress
    );

    return NextResponse.json(
      successResponse(order, "Order created successfully"),
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create order error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Failed to create order" },
      { status: 500 }
    );
  }
}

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

    const orders = await orderService.getUserOrders(decoded._id);

    return NextResponse.json(
      successResponse(orders, "Orders retrieved successfully")
    );
  } catch (error: any) {
    console.error("Get orders error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Failed to get orders" },
      { status: 500 }
    );
  }
}
