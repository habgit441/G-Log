import { NextRequest, NextResponse } from "next/server";
import { ApiResponse } from "@/types";

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export function successResponse<T>(
  data: T,
  message: string = "Success"
): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
  };
}

export function errorResponse(
  error: string,
  message: string = "Error"
): ApiResponse {
  return {
    success: false,
    error,
    message,
  };
}

export function handleError(
  error: unknown,
  defaultMessage: string = "Internal Server Error"
) {
  if (error instanceof ApiError) {
    return NextResponse.json(
      errorResponse(error.message),
      { status: error.statusCode }
    );
  }

  if (error instanceof Error) {
    return NextResponse.json(
      errorResponse(error.message, defaultMessage),
      { status: 500 }
    );
  }

  return NextResponse.json(
    errorResponse(defaultMessage),
    { status: 500 }
  );
}

export async function requireAuth(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader) {
    throw new ApiError(401, "Missing authorization header");
  }

  const token = authHeader.replace("Bearer ", "");
  if (!token) {
    throw new ApiError(401, "Invalid authorization header");
  }

  return token;
}

export async function requireAdmin(request: NextRequest) {
  const authHeader = request.headers.get("authorization");

  if (!authHeader) {
    throw new ApiError(401, "Missing authorization header");
  }

  const token = authHeader.replace("Bearer ", "");
  if (!token) {
    throw new ApiError(401, "Invalid authorization header");
  }

  // Token verification would be done in middleware
  return token;
}
