
import { NextResponse } from "next/server";

export function successResponse(
  message: string,
  data: unknown = null,
  status = 200
) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function errorResponse(error: unknown) {
  const isProduction = process.env.NODE_ENV === "production";

  if (error instanceof Error && "statusCode" in error) {
    const statusCode = Number(
      (error as Error & { statusCode: number }).statusCode
    );

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: statusCode }
    );
  }

  console.error("API Error:", error);

  return NextResponse.json(
    {
      success: false,
      message: isProduction
        ? "Internal server error"
        : error instanceof Error
          ? error.message
          : "Unknown error",
    },
    { status: 500 }
  );
}
